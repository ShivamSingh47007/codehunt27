#!/usr/bin/env node
/**
 * Static build for GitHub Pages / any static host.   Usage:  npm run build:static
 *
 *   BASE_PATH=/codehunt27 npm run build:static     (project page: user.github.io/codehunt27/)
 *   npm run build:static                           (root domain / user page)
 *
 * Output: ./out  (index.html + assets, ready to upload).
 *
 * `output: 'export'` cannot include API route handlers, so this script moves
 * src/app/api out of the way for the build and ALWAYS puts it back afterwards
 * (even on failure). It likewise strips the ISR `export const revalidate` lines from pages
 * (meaningless for a static site and rejected by the exporter) and restores them. Pages already render from src/data/fallbackData.js, and the UI
 * degrades gracefully without an API: no click counter, contact form opens the
 * visitor's email app. Use the normal `npm run build` + `npm start` for the full
 * server with MongoDB.
 */

import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { cp, mkdtemp, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const API_DIR = path.join(ROOT, 'src', 'app', 'api');
const OUT_DIR = path.join(ROOT, 'out');

let basePath = (process.env.BASE_PATH || '').trim();
if (basePath && !basePath.startsWith('/')) basePath = `/${basePath}`;
basePath = basePath.replace(/\/+$/, '');

// Pages that opt in to ISR for the server build.
async function findPages(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await findPages(full)));
    else if (entry.name === 'page.js') found.push(full);
  }
  return found;
}
const REVALIDATE_RE = /^export const revalidate = [^\n]*;[ \t]*\r?\n/m;
const originals = new Map();

const run = (args) => {
  const r = spawnSync(process.execPath, args, {
    cwd: ROOT,
    stdio: 'inherit',
    env: { ...process.env, STATIC_EXPORT: '1', BASE_PATH: basePath },
  });
  return r.status ?? 1;
};

const stash = await mkdtemp(path.join(tmpdir(), 'codehunt-api-'));
const stashedApi = path.join(stash, 'api');
let moved = false;
let status = 1;

try {
  await rm(OUT_DIR, { recursive: true, force: true });
  await rm(path.join(ROOT, '.next'), { recursive: true, force: true });

  if (existsSync(API_DIR)) {
    await cp(API_DIR, stashedApi, { recursive: true });
    await rm(API_DIR, { recursive: true, force: true });
    moved = true;
  }

  for (const file of await findPages(path.join(ROOT, 'src', 'app'))) {
    const text = await readFile(file, 'utf8');
    if (REVALIDATE_RE.test(text)) {
      originals.set(file, text);
      await writeFile(file, text.replace(REVALIDATE_RE, ''));
    }
  }

  console.log(`[static] Building static export (basePath: "${basePath || '/'}")...`);
  const nextBin = path.join(ROOT, 'node_modules', 'next', 'dist', 'bin', 'next');
  status = run([nextBin, 'build']);

  if (status === 0) {
    // GitHub Pages: do not run Jekyll (it would hide the _next directory).
    await writeFile(path.join(OUT_DIR, '.nojekyll'), '');
    console.log(`[static] Done. Static site written to ${OUT_DIR}`);
  }
} finally {
  for (const [file, text] of originals) await writeFile(file, text);
  if (originals.size) console.log(`[static] Restored ${originals.size} page file(s).`);
  if (moved) {
    await cp(stashedApi, API_DIR, { recursive: true });
    console.log('[static] API routes restored.');
  }
  await rm(stash, { recursive: true, force: true });
  // Leave a clean slate so a following `npm run dev/build` does not reuse export artefacts.
  await rm(path.join(ROOT, '.next'), { recursive: true, force: true });
}

process.exit(status);
