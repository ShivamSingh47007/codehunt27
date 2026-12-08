import HeroGridLineup from '@/components/sections/HeroGridLineup';
import TelemetryTicker from '@/components/sections/TelemetryTicker';
import GrandPrixOverview from '@/components/sections/GrandPrixOverview';
import CircuitTracksPreview from '@/components/sections/CircuitTracksPreview';
import DriverArchetypes from '@/components/sections/DriverArchetypes';
import PodiumPrizes from '@/components/sections/PodiumPrizes';
import PitWallFaq from '@/components/sections/PitWallFaq';
import FinalUnstopBanner from '@/components/sections/FinalUnstopBanner';
import { getEvent, getTracks } from '@/lib/dataSource';
import { archetypes, prizes, faqs, eventInfo } from '@/data/fallbackData';

export const revalidate = 60;

export default async function HomePage() {
  const [{ data: event }, { data: tracks }] = await Promise.all([getEvent(), getTracks()]);

  return (
    <>
      <HeroGridLineup
        raceDate={event.raceDate}
        event={{
          season: event.season,
          subtitle: eventInfo.subtitle,
          tagline: event.tagline,
          trackTemp: event.trackTemp,
          sector: event.sector,
        }}
      />
      <TelemetryTicker
        initialClicks={event.totalUnstopRedirects}
        trackTemp={event.trackTemp}
        sector={event.sector}
        status={event.registrationStatus}
      />
      <GrandPrixOverview />
      <CircuitTracksPreview tracks={tracks} />
      <DriverArchetypes archetypes={archetypes} />
      <PodiumPrizes prizes={prizes} />
      <PitWallFaq faqs={faqs} />
      <FinalUnstopBanner />
    </>
  );
}
