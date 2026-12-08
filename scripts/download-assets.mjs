#!/usr/bin/env node
/**
 * CodeHunt 2027 - media pipeline.   Usage:  npm run download-assets
 *
 * Downloads royalty-free / openly licensed motorsport media from Wikimedia
 * Commons into public/assets/{video,gifs,images}/ using the exact filenames the
 * site expects. Files are selected to avoid identifiable drivers and team
 * branding wherever possible (cockpits, pit crews from above, circuits).
 *
 *   hero-race.mp4        transcoded to <5 MB (needs ffmpeg)
 *   hero-poster.webp     frame grab of the hero video (needs ffmpeg)
 *   checkered-flag.gif   downloaded as-is
 *   pit-stop.gif         animated from a pit-stop photo (needs ffmpeg)
 *   speed-blur.gif       short loop cut from the hero video (needs ffmpeg)
 *   driver-*.jpg, circuit-night.jpg, pit-wall.jpg   photos
 *
 * ffmpeg is auto-detected on PATH, or set FFMPEG_PATH=/path/to/ffmpeg.
 * Without ffmpeg the photos + checkered-flag.gif still download and the site
 * falls back gracefully (poster image / CSS carbon backdrop) for the rest.
 *
 * Attribution for every file is written to public/assets/CREDITS.md.
 */

import { createWriteStream } from 'node:fs';
import { mkdir, stat, writeFile, rm, copyFile, mkdtemp } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { pipeline } from 'node:stream/promises';
import { Readable } from 'node:stream';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'assets');
const DIRS = { video: path.join(OUT, 'video'), gifs: path.join(OUT, 'gifs'), images: path.join(OUT, 'images') };

// Wikimedia asks automated clients for a descriptive, generic User-Agent.
const USER_AGENT = 'CodeHuntAssetFetcher/1.0 (student competition website; open-licence media download)';
const MAX_VIDEO_BYTES = 5 * 1024 * 1024;

/* ------------------------------------------------------------------ manifest */

const commons = (file, width) => ({ file, width });

const IMAGES = [
  { out: 'circuit-night.jpg', candidates: [commons('1 singapore f1 night race 2012 city skyline.jpg', 1800), commons('Singapore Street Circuit before race.jpg', 1600)] },
  { out: 'pit-wall.jpg', candidates: [commons('Singapore F1 Grand Prix Pit Lane (4448666252).jpg', 1800), commons('Fórmula 4 pit stop.jpg', 1800)] },
  { out: 'driver-speedster.jpg', candidates: [commons('Formule Renault - GTRO RACING - Circuit Los Arcos Navarra Espagne Spain - Image Picture Photography (15685088522).jpg', 900)] },
  { out: 'driver-strategist.jpg', candidates: [commons('Brawn BGP 001 Steering Wheel Silverstone Museum.jpg', 900)] },
  { out: 'driver-engineer.jpg', candidates: [commons('Marussia MR02 Jerez 2013 Testing.jpg', 900), commons('Fórmula 4 pit stop.jpg', 900)] },
  { out: 'driver-constructor.jpg', candidates: [commons('Inside Sprint Car (3710760657).jpg', 900)] },
];

// Aerial flyover of a speedway (CC BY 3.0, 1080p, no watermark). Only the first ~40 MB is
// fetched with an HTTP Range request - plenty for a 12 s loop, and the full file is ~160 MB.
const VIDEO_SOURCE = commons('Drone fly by of the Bristol Motor Speedway - Bristol, Tennessee - 03.18.2022.webm');
const VIDEO_HEAD_BYTES = 40 * 1024 * 1024;
// Darken + slightly desaturate so the clip sits in the dark asphalt theme.
const GRADE = 'eq=brightness=-0.07:contrast=1.12:saturation=0.75';
const PIT_SOURCE = commons('Fórmula 4 pit stop.jpg', 1400);
const FLAG_SOURCE = commons('F1 chequered flag Animated.gif'); // public domain

/* ------------------------------------------------------------------- helpers */

const log = (...a) => console.log('[assets]', ...a);
const warn = (...a) => console.warn('[assets] WARN', ...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const kb = (n) => `${(n / 1024).toFixed(0)} KB`;

const filePathUrl = ({ file, width }) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}${width ? `?width=${width}` : ''}`;

async function download(url, dest, attempts = 4, headBytes = 0) {
  for (let i = 1; i <= attempts; i += 1) {
    try {
      const headers = { 'User-Agent': USER_AGENT };
      if (headBytes) headers.Range = `bytes=0-${headBytes - 1}`;
      const res = await fetch(url, { headers, redirect: 'follow' });
      if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);
      await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
      const { size } = await stat(dest);
      if (size < 1024) throw new Error(`suspiciously small file (${size} bytes)`);
      return size;
    } catch (error) {
      if (i === attempts) throw error;
      const wait = 1500 * i;
      warn(`download retry ${i}/${attempts - 1} (${error.message}) in ${wait}ms`);
      await sleep(wait);
    }
  }
  return 0;
}

function findFfmpeg() {
  const candidates = [process.env.FFMPEG_PATH, 'ffmpeg'].filter(Boolean);
  for (const bin of candidates) {
    const r = spawnSync(bin, ['-version'], { stdio: 'ignore' });
    if (r.status === 0) return bin;
  }
  return null;
}

function ffmpeg(bin, args) {
  const r = spawnSync(bin, ['-hide_banner', '-loglevel', 'error', '-y', ...args], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr?.trim() || `ffmpeg exited with ${r.status}`);
}

const credits = []; // collected for CREDITS.md

async function fetchCredit(source, usedAs) {
  try {
    const api = new URL('https://commons.wikimedia.org/w/api.php');
    api.search = new URLSearchParams({
      action: 'query',
      titles: `File:${source.file}`,
      prop: 'imageinfo',
      iiprop: 'extmetadata|url',
      format: 'json',
    }).toString();
    const res = await fetch(api, { headers: { 'User-Agent': USER_AGENT } });
    const json = await res.json();
    const page = Object.values(json.query?.pages ?? {})[0];
    const meta = page?.imageinfo?.[0]?.extmetadata ?? {};
    const strip = (s) => String(s ?? '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
    credits.push({
      usedAs,
      title: source.file,
      author: strip(meta.Artist?.value) || 'Unknown',
      license: strip(meta.LicenseShortName?.value) || 'See source',
      url: page?.imageinfo?.[0]?.descriptionurl || `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(source.file.replace(/ /g, '_'))}`,
    });
  } catch {
    credits.push({
      usedAs,
      title: source.file,
      author: 'See source',
      license: 'See source',
      url: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(source.file.replace(/ /g, '_'))}`,
    });
  }
}

async function exists(file) {
  try {
    return (await stat(file)).size > 0;
  } catch {
    return false;
  }
}

/* ---------------------------------------------------------------------- main */

const results = [];
const record = (name, ok, note = '') => results.push({ name, ok, note });

async function main() {
  await Promise.all(Object.values(DIRS).map((d) => mkdir(d, { recursive: true })));
  const work = await mkdtemp(path.join(tmpdir(), 'codehunt-assets-'));
  const ffbin = findFfmpeg();
  if (ffbin) log(`ffmpeg found (${ffbin}).`);
  else warn('ffmpeg not found - video, poster and two GIFs will be skipped (set FFMPEG_PATH to enable them).');

  try {
    /* ---- photos ---- */
    for (const img of IMAGES) {
      const dest = path.join(DIRS.images, img.out);
      let done = false;
      for (const cand of img.candidates) {
        try {
          const size = await download(filePathUrl(cand), dest);
          log(`ok   images/${img.out}  (${kb(size)})  <- ${cand.file}`);
          await fetchCredit(cand, `images/${img.out}`);
          record(`images/${img.out}`, true);
          done = true;
          break;
        } catch (error) {
          warn(`images/${img.out}: "${cand.file}" failed (${error.message}), trying next source`);
        }
      }
      if (!done) record(`images/${img.out}`, false, 'all sources failed');
      await sleep(400);
    }

    /* ---- checkered flag gif ---- */
    const flagDest = path.join(DIRS.gifs, 'checkered-flag.gif');
    try {
      const size = await download(filePathUrl(FLAG_SOURCE), flagDest);
      log(`ok   gifs/checkered-flag.gif  (${kb(size)})`);
      await fetchCredit(FLAG_SOURCE, 'gifs/checkered-flag.gif');
      record('gifs/checkered-flag.gif', true);
    } catch (error) {
      warn(`gifs/checkered-flag.gif failed (${error.message})`);
      record('gifs/checkered-flag.gif', false, error.message);
    }

    /* ---- hero video + derived media (ffmpeg) ---- */
    const srcVideo = path.join(work, 'source.webm');
    let haveVideo = false;
    if (ffbin) {
      try {
        log('downloading first 40 MB of the source video (can take a minute)...');
        const size = await download(filePathUrl(VIDEO_SOURCE), srcVideo, 4, VIDEO_HEAD_BYTES);
        log(`     source video downloaded (${kb(size)})`);
        haveVideo = true;
        await fetchCredit(VIDEO_SOURCE, 'video/hero-race.mp4, images/hero-poster.webp, gifs/speed-blur.gif (derived, colour-graded)');
      } catch (error) {
        warn(`source video failed (${error.message})`);
      }
    }

    // hero-race.mp4: <5 MB, muted, looping background
    const mp4 = path.join(DIRS.video, 'hero-race.mp4');
    if (haveVideo) {
      try {
        const ladder = [
          { crf: 30, w: 1280, t: 12 },
          { crf: 33, w: 1280, t: 10 },
          { crf: 35, w: 1024, t: 10 },
          { crf: 38, w: 854, t: 8 },
        ];
        let ok = false;
        for (const step of ladder) {
          ffmpeg(ffbin, [
            '-ss', '8', '-t', String(step.t), '-i', srcVideo, '-an',
            '-vf', `${GRADE},scale=${step.w}:-2,fps=24`,
            '-c:v', 'libx264', '-preset', 'slow', '-crf', String(step.crf),
            '-pix_fmt', 'yuv420p', '-movflags', '+faststart', mp4,
          ]);
          const { size } = await stat(mp4);
          if (size <= MAX_VIDEO_BYTES) {
            log(`ok   video/hero-race.mp4  (${kb(size)}, crf ${step.crf}, ${step.w}px, ${step.t}s)`);
            ok = true;
            break;
          }
          log(`     ${kb(size)} is over the 5 MB budget at crf ${step.crf}; compressing harder...`);
        }
        record('video/hero-race.mp4', ok, ok ? '' : 'could not get under 5 MB');
      } catch (error) {
        warn(`video/hero-race.mp4 failed (${error.message})`);
        record('video/hero-race.mp4', false, error.message);
      }

      // hero-poster.webp: frame grab
      try {
        ffmpeg(ffbin, ['-ss', '14', '-i', srcVideo, '-frames:v', '1', '-vf', `${GRADE},scale=1600:-2`, '-c:v', 'libwebp', '-quality', '80', path.join(DIRS.images, 'hero-poster.webp')]);
        const { size } = await stat(path.join(DIRS.images, 'hero-poster.webp'));
        log(`ok   images/hero-poster.webp  (${kb(size)})`);
        record('images/hero-poster.webp', true);
      } catch (error) {
        warn(`images/hero-poster.webp failed (${error.message})`);
        record('images/hero-poster.webp', false, error.message);
      }

      // speed-blur.gif: short loop from the video
      try {
        ffmpeg(ffbin, [
          '-ss', '8', '-t', '9', '-i', srcVideo,
          '-vf', `${GRADE},setpts=PTS/3,fps=10,scale=400:-1:flags=lanczos,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none`,
          '-loop', '0', path.join(DIRS.gifs, 'speed-blur.gif'),
        ]);
        const { size } = await stat(path.join(DIRS.gifs, 'speed-blur.gif'));
        log(`ok   gifs/speed-blur.gif  (${kb(size)})`);
        record('gifs/speed-blur.gif', true);
      } catch (error) {
        warn(`gifs/speed-blur.gif failed (${error.message})`);
        record('gifs/speed-blur.gif', false, error.message);
      }
    } else {
      record('video/hero-race.mp4', false, 'needs ffmpeg + source video');
      record('gifs/speed-blur.gif', false, 'needs ffmpeg + source video');
      // Degraded poster: reuse the night-circuit photo so hero never shows an empty box.
      const night = path.join(DIRS.images, 'circuit-night.jpg');
      if (await exists(night)) {
        await copyFile(night, path.join(DIRS.images, 'hero-poster.webp'));
        warn('images/hero-poster.webp: used circuit-night.jpg bytes as a stand-in (install ffmpeg for a true WebP).');
        record('images/hero-poster.webp', true, 'stand-in (JPEG data)');
      } else {
        record('images/hero-poster.webp', false, 'needs ffmpeg');
      }
    }

    // pit-stop.gif: slow push-in/out loop over a pit-stop photo
    const pitDest = path.join(DIRS.gifs, 'pit-stop.gif');
    if (ffbin) {
      try {
        const pitSrc = path.join(work, 'pit.jpg');
        await download(filePathUrl(PIT_SOURCE), pitSrc);
        await fetchCredit(PIT_SOURCE, 'gifs/pit-stop.gif (animated from photo)');
        ffmpeg(ffbin, [
          '-i', pitSrc,
          '-vf',
          "scale=1000:-2,zoompan=z='1+0.3*sin(PI*on/35)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=36:s=384x256:fps=10,split[a][b];[a]palettegen=max_colors=64[p];[b][p]paletteuse=dither=none",
          '-loop', '0', pitDest,
        ]);
        const { size } = await stat(pitDest);
        log(`ok   gifs/pit-stop.gif  (${kb(size)})`);
        record('gifs/pit-stop.gif', true);
      } catch (error) {
        warn(`gifs/pit-stop.gif failed (${error.message})`);
        record('gifs/pit-stop.gif', false, error.message);
      }
    } else {
      record('gifs/pit-stop.gif', false, 'needs ffmpeg');
    }

    /* ---- credits ---- */
    const lines = [
      '# Media credits',
      '',
      'Generated by `scripts/download-assets.mjs` from Wikimedia Commons.',
      'Files are used under their respective open licences; attribution is listed below.',
      'Derived files (video transcode, poster, GIFs) are adaptations of the sources shown.',
      '',
      '| Used as | Source file | Author | Licence |',
      '| --- | --- | --- | --- |',
      ...credits.map((c) => `| ${c.usedAs} | [${c.title}](${c.url}) | ${c.author.replace(/\|/g, '/')} | ${c.license} |`),
      '',
    ];
    await writeFile(path.join(OUT, 'CREDITS.md'), lines.join('\n'), 'utf8');
  } finally {
    await rm(work, { recursive: true, force: true });
  }

  /* ---- verification ---- */
  console.log('\n[assets] Summary');
  let missing = 0;
  for (const r of results) {
    const full = path.join(OUT, r.name);
    const present = await exists(full);
    const size = present ? (await stat(full)).size : 0;
    const status = r.ok && present ? 'OK     ' : 'MISSING';
    if (!(r.ok && present)) missing += 1;
    console.log(`  ${status} ${r.name.padEnd(28)} ${present ? kb(size).padStart(9) : '        -'} ${r.note}`);
  }
  console.log(
    missing === 0
      ? '\n[assets] All assets present. Credits written to public/assets/CREDITS.md\n'
      : `\n[assets] ${missing} asset(s) missing. The site still renders using its built-in fallbacks.\n`
  );
}

main().catch((error) => {
  console.error('[assets] Fatal:', error);
  process.exit(1);
});
