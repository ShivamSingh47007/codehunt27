'use client';

import { useReducedMotion } from '@/hooks/useReducedMotion';
import { RPM_MAX, useScrollTelemetry } from '@/hooks/useScrollTelemetry';

const SEGMENTS = 22;
const START_ANGLE = 150; // degrees, measured clockwise from 3 o'clock
const SWEEP = 240;

// Green -> Yellow -> Red -> Purple (fastest-lap peak)
function zoneColor(fraction) {
  if (fraction < 0.42) return '#00D2BE';
  if (fraction < 0.66) return '#FFD700';
  if (fraction < 0.9) return '#E10600';
  return '#A855F7';
}

const polar = (cx, cy, r, deg) => {
  const rad = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
};

const formatRpm = (n) => n.toLocaleString('en-US');

/**
 * Live RPM HUD. Full LED-segment gauge on laptops (lg+), condensed pill on
 * phones. Revs 2,000 -> 15,000 with scroll depth and scroll velocity.
 */
export default function RpmTachometer() {
  const reduced = useReducedMotion();
  const { rpm } = useScrollTelemetry({ disabled: reduced });
  const fraction = Math.min(1, rpm / RPM_MAX);
  const litCount = Math.round(fraction * SEGMENTS);
  const peak = fraction >= 0.9;
  const currentColor = zoneColor(fraction);

  return (
    <>
      {/* ---------- Laptop: full gauge ---------- */}
      <div
        className="pointer-events-none fixed bottom-5 left-5 z-40 hidden lg:block"
        role="img"
        aria-label={`Engine telemetry: ${formatRpm(rpm)} RPM`}
      >
        <div className="carbon relative h-[132px] w-[150px] clip-corner">
          <svg viewBox="0 0 150 132" className="absolute inset-0 h-full w-full" aria-hidden="true">
            {Array.from({ length: SEGMENTS }, (_, i) => {
              const f = i / (SEGMENTS - 1);
              const angle = START_ANGLE + f * SWEEP;
              const [x1, y1] = polar(75, 70, 46, angle);
              const [x2, y2] = polar(75, 70, 58, angle);
              const on = i < litCount;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  stroke={on ? zoneColor(f) : 'rgba(255,255,255,0.1)'}
                  opacity={on ? 1 : 0.9}
                />
              );
            })}
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center pt-3">
            <span
              className={`telemetry-text text-[1.35rem] font-bold leading-none ${peak ? 'animate-flicker' : ''}`}
              style={{ color: currentColor }}
            >
              {formatRpm(rpm)}
            </span>
            <span className="mt-1 font-display text-[0.6rem] font-bold uppercase tracking-gantry text-ink-muted">
              RPM
            </span>
          </div>
          {peak ? (
            <span className="absolute right-2 top-2 bg-fastest px-1.5 font-display text-[0.55rem] font-black uppercase tracking-wider text-white">
              Fastest lap
            </span>
          ) : null}
        </div>
      </div>

      {/* ---------- Mobile: condensed pill ---------- */}
      <div
        className="pointer-events-none fixed right-3 top-[98px] z-40 lg:hidden"
        role="img"
        aria-label={`Engine telemetry: ${formatRpm(rpm)} RPM`}
      >
        <div className="flex items-center gap-2 border border-white/10 bg-black/70 px-2.5 py-1.5 backdrop-blur-md clip-slant-r">
          <div className="flex items-end gap-[2px]" aria-hidden="true">
            {Array.from({ length: 10 }, (_, i) => {
              const on = i < Math.round(fraction * 10);
              return (
                <span
                  key={i}
                  className="block w-[3px] rounded-[1px]"
                  style={{
                    height: `${6 + i * 1.3}px`,
                    backgroundColor: on ? zoneColor(i / 9) : 'rgba(255,255,255,0.15)',
                  }}
                />
              );
            })}
          </div>
          <span className="telemetry-text text-xs font-bold" style={{ color: currentColor }}>
            {formatRpm(rpm)}
          </span>
        </div>
      </div>
    </>
  );
}
