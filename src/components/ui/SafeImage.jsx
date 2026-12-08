'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { withBase } from '@/lib/paths';

/**
 * <img> with graceful failure: if the file is missing or the host is offline,
 * it swaps to a carbon / speed-line backdrop with an inline checkered-flag mark
 * so layouts never show a broken-image icon or an empty box.
 */
export default function SafeImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  fallbackLabel,
  eager = false,
  style,
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef(null);
  // Respect an explicit position class from the caller (e.g. `absolute inset-0`);
  // a forced `relative` would otherwise win in Tailwind's CSS order and pull the image into flow.
  const pos = /(^|\s)(absolute|fixed|sticky|relative)(\s|$)/.test(className) ? '' : 'relative';

  const handleError = useCallback(() => setFailed(true), []);

  // Catch images that already failed before React attached the handler.
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, [src]);

  useEffect(() => setFailed(false), [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${pos} flex items-center justify-center overflow-hidden carbon-dark ${className}`}
        style={style}
      >
        <div className="speedlines absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute inset-x-0 bottom-0 h-3 kerb opacity-80"
          aria-hidden="true"
        />
        <svg
          viewBox="0 0 64 64"
          className="relative h-12 w-12 text-white/30"
          aria-hidden="true"
          fill="currentColor"
        >
          <path d="M10 6v52h4V6h-4Zm6 2h36v26H16V8Zm0 0h9v6.5h-9V8Zm18 0h9v6.5h-9V8Zm-9 6.5h9V21h-9v-6.5Zm18 0h9V21h-9v-6.5ZM16 21h9v6.5h-9V21Zm18 0h9v6.5h-9V21Zm-9 6.5h9V34h-9v-6.5Zm18 0h9V34h-9v-6.5Z" />
        </svg>
        {fallbackLabel ? (
          <span className="telemetry-text absolute bottom-5 left-4 text-xs uppercase tracking-widest text-white/50">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <div className={`${pos} overflow-hidden ${className}`} style={style}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={ref}
        src={withBase(src)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={handleError}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
