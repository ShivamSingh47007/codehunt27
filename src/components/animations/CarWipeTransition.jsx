'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import F1CarSvg from '@/components/ui/F1CarSvg';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * High-speed car wipe. Every time `triggerKey` changes (and is truthy) a
 * motion-blurred car streaks left-to-right across the viewport with a
 * crimson/white slipstream. Used when switching interactive views such as the
 * /garage livery presets and track filter tabs.
 *
 * The overlay is fixed + overflow-hidden + pointer-events-none, so it can
 * never widen the mobile viewport or block taps.
 */
export default function CarWipeTransition({ triggerKey, livery = '#E10600', accent = '#FFFFFF' }) {
  const reduced = useReducedMotion();
  const [runs, setRuns] = useState(0);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduced) return;
    setRuns((n) => n + 1);
  }, [triggerKey, reduced]);

  if (runs === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[90] overflow-hidden"
    >
      <motion.div
        key={runs}
        initial={{ x: '-110vw' }}
        animate={{ x: '120vw' }}
        transition={{ duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
        className="absolute left-0 top-1/2 flex w-[min(78vw,520px)] -translate-y-1/2 items-center will-change-transform"
        style={{ filter: 'drop-shadow(0 0 14px rgba(225,6,0,0.55))' }}
      >
        {/* slipstream trail */}
        <div className="absolute right-full top-1/2 h-[46%] w-[120%] -translate-y-1/2" style={{ filter: 'blur(1.5px)' }}>
          <div className="absolute inset-x-0 top-[12%] h-[3px] bg-gradient-to-l from-racing/90 to-transparent" />
          <div className="absolute inset-x-0 top-[34%] h-[5px] bg-gradient-to-l from-white/90 to-transparent" />
          <div className="absolute inset-x-0 top-[58%] h-[3px] bg-gradient-to-l from-racing/80 to-transparent" />
          <div className="absolute inset-x-0 top-[80%] h-[2px] bg-gradient-to-l from-white/70 to-transparent" />
        </div>
        <F1CarSvg livery={livery} accent={accent} showNumber={false} className="relative w-full" title="" />
      </motion.div>
    </div>
  );
}
