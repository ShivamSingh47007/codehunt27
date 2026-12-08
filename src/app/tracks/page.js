import PageHeader from '@/components/ui/PageHeader';
import TracksExplorer from '@/components/sections/TracksExplorer';
import FinalUnstopBanner from '@/components/sections/FinalUnstopBanner';
import { getTracks } from '@/lib/dataSource';

export const metadata = {
  title: 'Tracks',
  description:
    'Four coding circuits at CodeHunt 2027: Aerodynamics & Frontend, Telemetry & AI, Powertrain & Backend and the Full Constructor Stack.',
};

export const revalidate = 60;

export default async function TracksPage() {
  const { data: tracks } = await getTracks();

  return (
    <>
      <PageHeader
        sector="CIRCUIT BRIEFING"
        title="Four tracks."
        highlight="One podium."
        lead="Each circuit tests a different engineering discipline. Study the layout, pick your line and bring a crew that matches the corners."
        image="/assets/images/circuit-night.jpg"
      />
      <section className="section-pad">
        <div className="container-race">
          <TracksExplorer tracks={tracks} />
        </div>
      </section>
      <FinalUnstopBanner title="Chosen your circuit?" />
    </>
  );
}
