import DRSButton from '@/components/ui/DRSButton';

export const metadata = { title: 'Off track' };

export default function NotFound() {
  return (
    <section className="section-pad flex min-h-[80svh] items-center pt-36">
      <div className="container-race">
        <p className="telemetry-text text-sm uppercase tracking-gantry text-caution">Red flag &bull; 404</p>
        <h1 className="headline-fluid mt-4 -skew-x-6 italic">
          You are <span className="text-racing">off track.</span>
        </h1>
        <p className="mt-5 max-w-xl text-lg text-ink-soft">
          That page is not on the circuit. Rejoin the racing line and head back to the pit lane.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <DRSButton href="/" size="lg">
            Back to the grid
          </DRSButton>
          <DRSButton href="/tracks" variant="ghost" size="lg">
            See the tracks
          </DRSButton>
        </div>
      </div>
    </section>
  );
}
