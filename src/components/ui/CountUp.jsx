'use client';

import { useEffect, useRef, useState } from 'react';
import { getGsap } from '@/lib/gsapClient';
import { useReducedMotion } from '@/hooks/useReducedMotion';

/**
 * Smooth counter that tweens from 0 to `value` when scrolled into view
 * (gsap + ScrollTrigger). Renders the final value immediately when the user
 * prefers reduced motion.
 */
export default function CountUp({ value, prefix = '', suffix = '', duration = 1.6, className = '' }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const [display, setDisplay] = useState(Number(value) || 0);

  useEffect(() => {
    const target = Number(value) || 0;
    if (reduced) {
      setDisplay(target);
      return undefined;
    }
    const { gsap, ScrollTrigger } = getGsap();
    const state = { n: 0 };
    setDisplay(0);
    const tween = gsap.to(state, {
      n: target,
      duration,
      ease: 'power2.out',
      paused: true,
      onUpdate: () => setDisplay(Math.round(state.n)),
    });
    const trigger = ScrollTrigger.create({
      trigger: ref.current,
      start: 'top 90%',
      once: true,
      onEnter: () => tween.play(),
    });
    return () => {
      trigger.kill();
      tween.kill();
    };
  }, [value, duration, reduced]);

  return (
    <span ref={ref} className={`tabular ${className}`}>
      {prefix}
      {display.toLocaleString('en-IN')}
      {suffix}
    </span>
  );
}
