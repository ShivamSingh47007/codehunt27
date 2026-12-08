'use client';

import { useEffect, useState } from 'react';
import { IS_STATIC, withBase } from '@/lib/paths';

/**
 * Scrolling broadcast strip. The item list is rendered twice and translated by
 * -50% so the loop is seamless. The duplicate is aria-hidden.
 */
export default function TelemetryTicker({ initialClicks, trackTemp, sector, status }) {
  const [clicks, setClicks] = useState(initialClicks);

  useEffect(() => {
    // No API on a static host: keep the build-time value.
    if (IS_STATIC) return undefined;
    let cancelled = false;
    const refresh = async () => {
      try {
        const res = await fetch(withBase('/api/telemetry/click'), { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        if (!cancelled && typeof data.clicks === 'number') setClicks(data.clicks);
      } catch {
        /* keep the last known value */
      }
    };
    const id = setInterval(refresh, 30000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, []);

  const items = [
    { label: 'Unstop', value: status === 'open' ? 'REGISTRATION OPEN' : 'REGISTRATION CLOSED', tone: status === 'open' ? 'text-drs-bright' : 'text-caution' },
    { label: 'Track temp', value: `${trackTemp}C`, tone: 'text-caution' },
    { label: 'Sector', value: sector, tone: 'text-fastest' },
    { label: 'Weather', value: 'DRY / FAST', tone: 'text-white' },
    { label: 'Flag', value: 'GREEN', tone: 'text-drs-bright' },
  ];

  // The launch counter needs the API; omit it on a static host rather than show a stale number.
  if (!IS_STATIC) {
    items.splice(2, 0, {
      label: 'Paddock launches',
      value: Number(clicks).toLocaleString('en-IN'),
      tone: 'text-white',
    });
  }

  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item) => (
        <li key={item.label} className="telemetry-text flex items-center gap-3 whitespace-nowrap px-6 text-xs uppercase tracking-wider sm:text-sm">
          <span aria-hidden="true" className="h-2 w-2 rotate-45 bg-racing" />
          <span className="text-ink-muted">{item.label}</span>
          <span className={`font-bold ${item.tone}`}>{item.value}</span>
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Live paddock telemetry" className="relative border-y border-white/10 bg-asphalt-deep">
      <div className="kerb absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
      <div className="overflow-hidden py-3">
        <div className="flex w-max animate-ticker will-change-transform">
          {row(false)}
          {row(true)}
        </div>
      </div>
    </section>
  );
}
