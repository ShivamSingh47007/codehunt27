'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { getGsap } from '@/lib/gsapClient';

/**
 * Thin broadcast bar under the navbar. A tiny inline car travels along a
 * START -> FINISH rail, driven by gsap ScrollTrigger so it stays in lock-step
 * with page scroll (progress is functional UI, so it also runs under
 * reduced-motion, just without smoothing).
 */
export default function ScrollTrackBar() {
  const railRef = useRef(null);
  const carRef = useRef(null);
  const fillRef = useRef(null);
  const pctRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => {
    const rail = railRef.current;
    const car = carRef.current;
    const fill = fillRef.current;
    const pct = pctRef.current;
    if (!rail || !car || !fill) return undefined;

    const { gsap, ScrollTrigger } = getGsap();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = gsap.context(() => {
      gsap.set(fill, { scaleX: 0, transformOrigin: 'left center' });
      const setCarX = gsap.quickSetter(car, 'x', 'px');
      const setFill = gsap.quickSetter(fill, 'scaleX');

      let travel = Math.max(0, rail.clientWidth - car.offsetWidth);
      const onResize = () => {
        travel = Math.max(0, rail.clientWidth - car.offsetWidth);
      };
      window.addEventListener('resize', onResize);

      const trigger = ScrollTrigger.create({
        trigger: document.documentElement,
        start: 0,
        end: 'max',
        scrub: reduced ? true : 0.4,
        onUpdate: (self) => {
          setCarX(self.progress * travel);
          setFill(self.progress);
          if (pct) pct.textContent = `${String(Math.round(self.progress * 100)).padStart(3, '0')}%`;
        },
        onRefresh: (self) => {
          onResize();
          setCarX(self.progress * travel);
          setFill(self.progress);
        },
      });

      return () => {
        window.removeEventListener('resize', onResize);
        trigger.kill();
      };
    });

    // Re-measure after route changes: new page height, scroll resets to top.
    const refresh = setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      clearTimeout(refresh);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <div
      className="fixed inset-x-0 top-16 z-40 h-7 border-b border-white/5 bg-asphalt-deep/90 backdrop-blur-md"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-10">
        <span className="font-display text-[0.65rem] font-bold uppercase tracking-gantry text-drs">Start</span>
        <div ref={railRef} className="relative h-full flex-1">
          {/* rail */}
          <div className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-white/10" />
          <div
            ref={fillRef}
            className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-gradient-to-r from-drs via-caution to-racing"
            style={{ transformOrigin: 'left center' }}
          />
          {/* car */}
          <div
            ref={carRef}
            className="absolute left-0 top-1/2 -mt-[9px] h-[18px] w-[34px] will-change-transform"
            aria-hidden="true"
          >
            <svg viewBox="0 0 34 18" className="h-full w-full" fill="none">
              <rect x="0" y="4" width="6" height="2.4" fill="#E10600" />
              <path d="M3 9 L9 7 L18 5.2 L25 8 L33 10 L33 12 L3 12 Z" fill="#E10600" />
              <path d="M28 12 L34 12.4 L34 14 L28 14 Z" fill="#fff" />
              <circle cx="9" cy="13" r="3.6" fill="#0B0C10" stroke="#fff" strokeWidth="1" />
              <circle cx="26" cy="13.4" r="3" fill="#0B0C10" stroke="#fff" strokeWidth="1" />
              <circle cx="15" cy="6" r="1.8" fill="#fff" />
            </svg>
          </div>
        </div>
        <span className="font-display text-[0.65rem] font-bold uppercase tracking-gantry text-racing">Finish</span>
        <span ref={pctRef} className="telemetry-text hidden w-10 text-right text-[0.7rem] text-ink-muted sm:block">
          000%
        </span>
      </div>
    </div>
  );
}
