'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import SafeImage from '@/components/ui/SafeImage';

const PODS = [0, 1, 2, 3, 4];

const TIMING = {
  // ms between each light, hold after the 5th, and total duration
  launch: { interval: 150, hold: 100, total: 850 },
  route: { interval: 80, hold: 40, total: 550 },
};

/**
 * Five-pod F1 starting gantry. Five red lights illuminate one after another,
 * hold briefly, then all extinguish together ("LIGHTS OUT!").
 *
 *  - variant "launch": ~0.85s, used before the Unstop redirect. Shows the
 *    "ENGINES READY" message, a waving chequered flag and a manual backup link.
 *  - variant "route":  ~0.55s, used by template.js between pages.
 *
 * `onComplete` fires once at the end of the total duration.
 */
export default function LightsOutTransition({
  active,
  variant = 'route',
  href,
  onComplete,
}) {
  const t = TIMING[variant] || TIMING.route;
  const isLaunch = variant === 'launch';
  const [lit, setLit] = useState(0);
  const [out, setOut] = useState(false);
  const completeRef = useRef(onComplete);
  completeRef.current = onComplete;

  useEffect(() => {
    if (!active) {
      setLit(0);
      setOut(false);
      return undefined;
    }
    const timers = [];
    PODS.forEach((i) => {
      timers.push(setTimeout(() => setLit(i + 1), (i + 1) * t.interval));
    });
    const outAt = PODS.length * t.interval + t.hold;
    timers.push(setTimeout(() => setOut(true), outAt));
    timers.push(setTimeout(() => completeRef.current?.(), t.total));
    return () => timers.forEach(clearTimeout);
  }, [active, t.interval, t.hold, t.total]);

  return (
    <AnimatePresence>
      {active ? (
        <motion.div
          key="lights-out"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.18 } }}
          transition={{ duration: 0.08 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-asphalt/[0.97] px-4"
          role={isLaunch ? 'status' : undefined}
          aria-live={isLaunch ? 'assertive' : undefined}
          aria-hidden={isLaunch ? undefined : true}
        >
          <div className="speedlines pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

          {/* gantry */}
          <div className="relative flex items-start gap-2 border border-white/10 bg-carbon px-3 pb-4 pt-3 shadow-carbon sm:gap-3 sm:px-5">
            <div aria-hidden="true" className="absolute -top-10 left-1/2 h-10 w-2 -translate-x-1/2 bg-[#2a2b33]" />
            {PODS.map((i) => {
              const on = i < lit && !out;
              return (
                <div
                  key={i}
                  className="flex flex-col gap-2 rounded-md bg-black px-1.5 py-2 sm:px-2.5"
                  aria-hidden="true"
                >
                  {[0, 1].map((row) => (
                    <span
                      key={row}
                      className="block h-9 w-9 rounded-full border border-white/10 transition-[background-color,box-shadow] duration-75 sm:h-14 sm:w-14"
                      style={{
                        backgroundColor: on ? '#E10600' : '#1a0a0a',
                        boxShadow: on ? '0 0 22px 4px rgba(225,6,0,0.75), inset 0 0 12px rgba(255,120,100,0.6)' : 'none',
                      }}
                    />
                  ))}
                </div>
              );
            })}
          </div>

          <div className="relative mt-8 min-h-[3.5rem] text-center">
            {out ? (
              <p className="font-display text-3xl font-black uppercase italic tracking-broadcast text-drs-bright sm:text-5xl">
                Lights out!
              </p>
            ) : (
              <p className="telemetry-text text-sm uppercase tracking-gantry text-ink-muted sm:text-base">
                {isLaunch ? 'Start sequence' : 'Grid forming'}
              </p>
            )}
          </div>

          {isLaunch ? (
            <div className="relative mt-4 flex flex-col items-center gap-4 text-center">
              <SafeImage
                src="/assets/gifs/checkered-flag.gif"
                alt="Waving chequered flag"
                className="h-20 w-32 border border-white/10 sm:h-24 sm:w-40"
                eager
              />
              <p className="font-display text-sm font-bold uppercase tracking-wider text-white sm:text-lg">
                Engines ready: redirecting to Unstop...
              </p>
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tap-44 inline-flex items-center border-b border-drs px-2 text-sm text-drs underline-offset-4 hover:text-drs-bright"
                >
                  Not redirected? Open Unstop manually
                </a>
              ) : null}
            </div>
          ) : null}
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
