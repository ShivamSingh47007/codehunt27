'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight } from 'lucide-react';
import DRSButton from '@/components/ui/DRSButton';
import LightsOutTransition from '@/components/animations/LightsOutTransition';
import { LAUNCH_DELAY_MS, getUnstopUrl, logUnstopClick, safeRedirect } from '@/lib/unstop';

/**
 * Every "REGISTER ON UNSTOP" CTA on the site is this component. There are no
 * accounts: a click logs an anonymous counter hit, plays the Lights Out launch
 * overlay and sends the visitor to the official Unstop page after 850ms.
 */
export default function UnstopRedirectButton({
  label = 'REGISTER ON UNSTOP',
  variant = 'red',
  size = 'md',
  source = 'cta',
  className = '',
  icon = true,
}) {
  const [launching, setLaunching] = useState(false);
  const [mounted, setMounted] = useState(false);
  const url = getUnstopUrl();
  const launched = useRef(false);

  useEffect(() => {
    setMounted(true);
    // Back/forward cache: returning from Unstop restores the page mid-launch.
    const reset = (e) => {
      if (e.persisted) {
        launched.current = false;
        setLaunching(false);
      }
    };
    window.addEventListener('pageshow', reset);
    return () => window.removeEventListener('pageshow', reset);
  }, []);

  const start = useCallback(() => {
    if (launched.current) return;
    launched.current = true;
    logUnstopClick(source);
    setLaunching(true);
  }, [source]);

  const finish = useCallback(() => safeRedirect(url), [url]);

  return (
    <>
      <DRSButton
        variant={variant}
        size={size}
        onClick={start}
        className={className}
        aria-label={`${label} (opens the official Unstop page)`}
        data-unstop-cta
      >
        <span>{label}</span>
        {icon ? <ArrowRight className="h-5 w-5" aria-hidden="true" /> : null}
      </DRSButton>
      {mounted
        ? createPortal(
            <LightsOutTransition active={launching} variant="launch" href={url} onComplete={finish} />,
            document.body
          )
        : null}
    </>
  );
}

export { LAUNCH_DELAY_MS };
