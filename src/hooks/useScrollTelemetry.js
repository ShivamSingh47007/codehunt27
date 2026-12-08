'use client';

import { useEffect, useState } from 'react';

export const RPM_IDLE = 2000;
export const RPM_MAX = 15000;

const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

/**
 * Tracks scroll progress (0-100) and a simulated engine RPM (2,000-15,000).
 * RPM climbs with scroll depth and scroll velocity, then settles back down
 * when the page is idle. Updates are batched through requestAnimationFrame.
 */
export function useScrollTelemetry({ disabled = false } = {}) {
  const [telemetry, setTelemetry] = useState({ progress: 0, rpm: RPM_IDLE, velocity: 0 });

  useEffect(() => {
    if (typeof window === 'undefined') return undefined;

    let rafId = 0;
    let running = false;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let rpm = RPM_IDLE;
    let velocity = 0;
    let progress = 0;

    const readProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      return max > 0 ? clamp((window.scrollY / max) * 100, 0, 100) : 0;
    };

    const tick = (now) => {
      const y = window.scrollY;
      const dt = Math.max(16, now - lastT);
      const instant = (Math.abs(y - lastY) / dt) * 1000; // px per second
      velocity = velocity * 0.8 + instant * 0.2;
      lastY = y;
      lastT = now;
      progress = readProgress();

      const depthRpm = RPM_IDLE + (progress / 100) * 8000;
      const boost = clamp(velocity / 3500, 0, 1) * 5000;
      const target = disabled ? depthRpm : clamp(depthRpm + boost, RPM_IDLE, RPM_MAX);
      rpm += (target - rpm) * 0.12;

      setTelemetry({ progress, rpm: Math.round(rpm), velocity: Math.round(velocity) });

      const settled = Math.abs(target - rpm) < 25 && velocity < 8;
      if (settled) {
        running = false;
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (running) return;
      running = true;
      lastT = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    progress = readProgress();
    setTelemetry({ progress, rpm: Math.round(RPM_IDLE + (progress / 100) * 8000), velocity: 0 });
    rpm = RPM_IDLE + (progress / 100) * 8000;

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick, { passive: true });
    return () => {
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [disabled]);

  return telemetry;
}

export default useScrollTelemetry;
