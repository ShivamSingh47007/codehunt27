import SafeImage from '@/components/ui/SafeImage';
import UnstopRedirectButton from '@/components/ui/UnstopRedirectButton';

/** Chequered-flag finish line with the closing Unstop call to action. */
export default function FinalUnstopBanner({ title = 'Take the chequered flag.', lead }) {
  return (
    <section aria-labelledby="finish-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="checkered h-6 w-full animate-checker-drift opacity-90" />
      <div className="relative band-deep px-4 py-20 sm:px-6 md:py-28 lg:px-10">
        <SafeImage
          src="/assets/gifs/checkered-flag.gif"
          alt=""
          className="absolute inset-0 -z-10 h-full w-full opacity-[0.18]"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-asphalt via-asphalt/80 to-asphalt/40" aria-hidden="true" />
        <div className="speedlines absolute inset-0 -z-10 opacity-40" aria-hidden="true" />

        <div className="container-race flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="telemetry-text mb-3 text-xs uppercase tracking-gantry text-drs">Final lap &bull; Registration live</p>
            <h2 id="finish-title" className="headline-fluid italic text-balance">
              {title}
            </h2>
            <p className="mt-5 text-lg text-ink-soft">
              {lead ||
                'The grid is filling up. Lock in your seat on Unstop, assemble your crew and meet us on the start line.'}
            </p>
          </div>
          <div className="w-full lg:w-auto">
            <UnstopRedirectButton size="lg" source="final-banner" className="w-full lg:w-auto" />
            <p className="telemetry-text mt-3 text-xs uppercase tracking-wider text-ink-muted">
              No account on this site. Registration happens on Unstop.
            </p>
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="checkered h-6 w-full animate-checker-drift opacity-90" />
    </section>
  );
}
