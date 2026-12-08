'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import SafeImage from '@/components/ui/SafeImage';
import LiveBadge from '@/components/ui/LiveBadge';
import DRSButton from '@/components/ui/DRSButton';
import UnstopRedirectButton from '@/components/ui/UnstopRedirectButton';
import { useCountdown } from '@/hooks/useCountdown';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { withBase } from '@/lib/paths';

const UNITS = [
  { key: 'days', label: 'Days' },
  { key: 'hours', label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
];

function HudCorner({ className, children }) {
  return (
    <div
      aria-hidden="true"
      className={`telemetry-text pointer-events-none absolute hidden text-[0.7rem] uppercase tracking-wider text-white/60 lg:block ${className}`}
    >
      {children}
    </div>
  );
}

export default function HeroGridLineup({ raceDate, event }) {
  const countdown = useCountdown(raceDate);
  const reduced = useReducedMotion();
  const videoRef = useRef(null);
  const [videoOk, setVideoOk] = useState(true);
  const [saveData, setSaveData] = useState(false);

  useEffect(() => {
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (conn?.saveData) setSaveData(true);
  }, []);

  // Some browsers refuse autoplay; if so, fall back to the poster image.
  useEffect(() => {
    const el = videoRef.current;
    if (!el || reduced || saveData) return;
    const p = el.play?.();
    if (p && typeof p.catch === 'function') p.catch(() => {});
  }, [reduced, saveData, videoOk]);

  const showVideo = videoOk && !reduced && !saveData;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] w-full flex-col justify-center overflow-hidden"
    >
      {/* ---------- background media ---------- */}
      <div className="absolute inset-0 -z-20 bg-asphalt">
        <SafeImage
          src="/assets/images/hero-poster.webp"
          alt=""
          eager
          className="absolute inset-0 h-full w-full"
        />
        {showVideo ? (
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={withBase('/assets/images/hero-poster.webp')}
            aria-hidden="true"
            tabIndex={-1}
            onError={() => setVideoOk(false)}
          >
            <source src={withBase('/assets/video/hero-race.mp4')} type="video/mp4" onError={() => setVideoOk(false)} />
          </video>
        ) : null}
      </div>
      {/* readability gradient */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/75 via-black/55 to-[#0B0C10]" />
      <div className="speedlines absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

      {/* ---------- HUD corners (laptop) ---------- */}
      <HudCorner className="left-10 top-28">
        <span className="block text-racing">REC &bull; LIVE FEED</span>
        <span className="block">{event.season}</span>
      </HudCorner>
      <HudCorner className="right-10 top-28 text-right">
        <span className="block">TRACK TEMP {event.trackTemp}C</span>
        <span className="block">SECTOR {event.sector}</span>
      </HudCorner>
      <HudCorner className="bottom-10 left-10">LAP 01 / 04</HudCorner>
      <HudCorner className="bottom-10 right-10 text-right">36 HR GRAND PRIX</HudCorner>

      {/* ---------- content ---------- */}
      <div className="container-race relative px-4 pb-24 pt-32 sm:px-6 lg:px-10 lg:pb-44">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <LiveBadge />

          <h1 id="hero-title" className="headline-fluid mt-6">
            <span className="block -skew-x-6 italic text-white">CodeHunt</span>
            <span className="hero-number block -skew-x-6 text-racing" style={{ fontSize: '1.15em' }}>
              2027
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-ink-soft sm:text-xl">
            {event.subtitle}{' '}
            <span className="font-semibold text-white">{event.tagline}</span>
          </p>

          {/* countdown: 2x2 tiles on phones, one row on laptops */}
          <div className="mt-8" role="timer" aria-label="Countdown to lights out">
            {countdown.done ? (
              <p className="font-display text-3xl font-black uppercase italic text-drs-bright sm:text-5xl">
                Lights out - the race is on!
              </p>
            ) : (
              <div className="grid max-w-md grid-cols-2 gap-3 sm:max-w-xl sm:grid-cols-4">
                {UNITS.map((u) => (
                  <div
                    key={u.key}
                    className="carbon relative flex flex-col items-center justify-center px-3 py-4 clip-corner"
                  >
                    <span className="hero-number text-4xl leading-none text-white sm:text-5xl" suppressHydrationWarning>
                      {countdown[u.key]}
                    </span>
                    <span className="mt-2 font-display text-[0.7rem] font-bold uppercase tracking-gantry text-ink-muted">
                      {u.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <UnstopRedirectButton size="lg" source="hero" className="w-full sm:w-auto" />
            <DRSButton href="/garage" variant="ghost" size="lg" className="w-full sm:w-auto">
              Enter the garage
            </DRSButton>
          </div>

          <dl className="telemetry-text mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs uppercase tracking-wider text-ink-soft sm:text-sm">
            <div className="flex gap-2">
              <dt className="text-ink-muted">Tracks</dt>
              <dd className="font-bold text-white">04</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-ink-muted">Format</dt>
              <dd className="font-bold text-white">36 hr</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-ink-muted">Entry</dt>
              <dd className="font-bold text-drs">Free</dd>
            </div>
            <div className="flex gap-2">
              <dt className="text-ink-muted">Venue</dt>
              <dd className="font-bold text-white">Hybrid</dd>
            </div>
          </dl>
        </motion.div>
      </div>

      <Link
        href="#overview"
        aria-label="Scroll to overview"
        className="tap-44 absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center text-white/60 transition-colors hover:text-white lg:flex"
      >
        <span className="font-display text-[0.65rem] font-bold uppercase tracking-gantry">Scroll</span>
        <ChevronDown className="h-5 w-5 animate-bounce" aria-hidden="true" />
      </Link>
    </section>
  );
}
