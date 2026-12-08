'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const DEFAULT_MESSAGES = [
  'UNSTOP REGISTRATION LIVE',
  'TRACK TEMP: 32C',
  "SECTOR: CODEHUNT '27",
];

/**
 * Broadcast-style status pill: pulsing dot plus rotating metadata.
 * Pass `messages` to override; `static` pins the first message.
 */
export default function LiveBadge({
  messages = DEFAULT_MESSAGES,
  label = 'LIVE PADDOCK',
  isStatic = false,
  className = '',
}) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (isStatic || reduced || messages.length < 2) return undefined;
    const id = setInterval(() => setIndex((i) => (i + 1) % messages.length), 3200);
    return () => clearInterval(id);
  }, [isStatic, reduced, messages.length]);

  return (
    <div
      className={`inline-flex min-h-[32px] items-center gap-2.5 border border-white/10 bg-black/50 px-3 py-1 backdrop-blur-sm clip-slant-r ${className}`}
      role="status"
      aria-live="off"
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
        <span className="absolute inset-0 rounded-full bg-racing animate-pulse-ring" />
        <span className="relative h-2.5 w-2.5 rounded-full bg-racing animate-flicker" />
      </span>
      <span className="font-display text-[0.7rem] font-bold uppercase tracking-gantry text-racing">
        {label}
      </span>
      <span className="telemetry-text hidden text-[0.72rem] uppercase tracking-wider text-ink-soft xs:inline">
        {messages[index]}
      </span>
    </div>
  );
}
