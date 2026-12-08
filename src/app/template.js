'use client';

import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import LightsOutTransition from '@/components/animations/LightsOutTransition';
import { useReducedMotion } from '@/hooks/useReducedMotion';

// A template remounts on every navigation. This module-level flag lets the very
// first page load skip the gantry (no overlay on initial paint, no hydration
// mismatch) while every later route switch plays the ~0.55s Lights Out.
let hasMountedOnce = false;

export default function Template({ children }) {
  const reduced = useReducedMotion();
  // True for every route switch, false for the initial page load.
  const [isNavigation] = useState(() => hasMountedOnce);
  const [show, setShow] = useState(() => isNavigation && !reduced);

  useEffect(() => {
    hasMountedOnce = true;
    // On route switches land at the top of the new page under the gantry.
    // (The initial load keeps the browser's own scroll restoration / #hash.)
    if (isNavigation) window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [isNavigation]);

  useEffect(() => {
    if (reduced) setShow(false);
  }, [reduced]);

  const done = useCallback(() => setShow(false), []);

  return (
    <>
      <LightsOutTransition active={show} variant="route" onComplete={done} />
      <motion.div
        initial={isNavigation && !reduced ? { opacity: 0, y: 8 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, delay: isNavigation ? 0.45 : 0, ease: 'easeOut' }}
      >
        {children}
      </motion.div>
    </>
  );
}
