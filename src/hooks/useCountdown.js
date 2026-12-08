'use client';

import { useEffect, useState } from 'react';

const pad = (n) => String(Math.max(0, n)).padStart(2, '0');

function compute(targetMs) {
  const diff = targetMs - Date.now();
  if (diff <= 0) {
    return { days: '00', hours: '00', minutes: '00', seconds: '00', done: true, ready: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: pad(Math.floor(totalSeconds / 86400)),
    hours: pad(Math.floor((totalSeconds % 86400) / 3600)),
    minutes: pad(Math.floor((totalSeconds % 3600) / 60)),
    seconds: pad(totalSeconds % 60),
    done: false,
    ready: true,
  };
}

const PLACEHOLDER = { days: '--', hours: '--', minutes: '--', seconds: '--', done: false, ready: false };

/**
 * Real-time DD:HH:MM:SS countdown. Returns placeholders until mounted so the
 * server and first client render match (no hydration mismatch).
 */
export function useCountdown(targetISO) {
  const [state, setState] = useState(PLACEHOLDER);

  useEffect(() => {
    const targetMs = new Date(targetISO).getTime();
    if (Number.isNaN(targetMs)) {
      setState({ ...PLACEHOLDER, ready: true });
      return undefined;
    }
    setState(compute(targetMs));
    const id = setInterval(() => {
      const next = compute(targetMs);
      setState(next);
      if (next.done) clearInterval(id);
    }, 1000);
    return () => clearInterval(id);
  }, [targetISO]);

  return state;
}

export default useCountdown;
