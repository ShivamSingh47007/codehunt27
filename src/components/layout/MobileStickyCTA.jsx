'use client';

import UnstopRedirectButton from '@/components/ui/UnstopRedirectButton';

/** Mobile-only fixed launch bar. Hidden at lg+, where the navbar carries the CTA. */
export default function MobileStickyCTA() {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-asphalt-deep/95 px-3 pt-2.5 backdrop-blur-md lg:hidden"
      style={{ paddingBottom: 'calc(0.625rem + env(safe-area-inset-bottom))' }}
    >
      <UnstopRedirectButton size="md" source="mobile-sticky" className="w-full" />
    </div>
  );
}
