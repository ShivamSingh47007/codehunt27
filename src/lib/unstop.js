// Client-safe helpers for the zero-auth Unstop redirect flow.
// NEXT_PUBLIC_* variables are inlined at build time.

import { IS_STATIC, withBase } from '@/lib/paths';

const DEFAULT_URL = 'https://unstop.com';
export const LAUNCH_DELAY_MS = 850;

/** Resolves the destination, falling back to unstop.com for local testing. */
export function getUnstopUrl() {
  const url = process.env.NEXT_PUBLIC_UNSTOP_URL;
  return url && /^https?:\/\//i.test(url) ? url : DEFAULT_URL;
}

/** Non-blocking anonymous click beacon. Never throws, never delays navigation. */
export function logUnstopClick(source = 'cta') {
  // A static host has no API to count clicks.
  if (typeof window === 'undefined' || IS_STATIC) return;
  const body = JSON.stringify({ source });
  try {
    if (navigator.sendBeacon) {
      const blob = new Blob([body], { type: 'text/plain;charset=UTF-8' });
      if (navigator.sendBeacon(withBase('/api/telemetry/click'), blob)) return;
    }
    fetch(withBase('/api/telemetry/click'), {
      method: 'POST',
      body,
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* telemetry must never break registration */
  }
}

/**
 * Same-tab redirect (popup blockers cannot block it). The launch overlay also
 * renders a real <a target="_blank"> as a manual backup link.
 */
export function safeRedirect(url = getUnstopUrl()) {
  if (typeof window === 'undefined') return;
  try {
    window.location.assign(url);
  } catch {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}
