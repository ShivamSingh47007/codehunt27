import SectionHeader from '@/components/ui/SectionHeader';
import TelemetryCard from '@/components/ui/TelemetryCard';
import DRSButton from '@/components/ui/DRSButton';
import { rounds } from '@/data/fallbackData';

function DifficultyPips({ level }) {
  return (
    <span className="flex items-center gap-1" aria-label={`Difficulty ${level} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`h-2.5 w-4 -skew-x-12 ${i < level ? 'bg-racing' : 'bg-white/15'}`}
        />
      ))}
    </span>
  );
}

export default function CircuitTracksPreview({ tracks }) {
  return (
    <section aria-labelledby="tracks-title" className="band-deep section-pad">
      <div className="container-race">
        <SectionHeader
          id="tracks-title"
          sector="SECTOR 2 / CIRCUITS"
          title="Pick your"
          highlight="circuit."
          lead="Four coding domains, four very different tracks. Choose where your skills lap fastest."
        />

        {/* competition rounds */}
        <ol className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Competition rounds">
          {rounds.map((round) => (
            <li key={round.code} className="relative border border-white/10 bg-asphalt px-5 py-4">
              <span className="telemetry-text text-xs font-bold tracking-gantry text-racing">{round.code}</span>
              <h3 className="mt-1 text-xl italic">{round.name}</h3>
              <p className="mt-1 text-sm text-ink-muted">{round.blurb}</p>
            </li>
          ))}
        </ol>

        {/* tracks */}
        <ul className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {tracks.map((track) => (
            <li key={track.slug} className="flex">
              <TelemetryCard accent={track.accent} className="flex w-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <span className="telemetry-text text-sm font-bold" style={{ color: track.accent }}>
                    {track.code}
                  </span>
                  <span className="telemetry-text text-xs uppercase text-ink-muted">{track.laps} laps</span>
                </div>
                <h3 className="mt-4 text-2xl italic">{track.name}</h3>
                <p className="mt-1 font-display text-sm font-bold uppercase tracking-wider text-ink-muted">
                  {track.circuit}
                </p>
                <p className="mt-4 flex-1 text-base text-ink-soft">{track.domain}</p>
                <dl className="telemetry-text mt-5 space-y-2 border-t border-white/10 pt-4 text-xs uppercase tracking-wider">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-ink-muted">Difficulty</dt>
                    <dd>
                      <DifficultyPips level={track.difficultyLevel} />
                    </dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Team</dt>
                    <dd className="font-bold text-white">{track.teamSize}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt className="text-ink-muted">Prize</dt>
                    <dd className="font-bold text-drs">{track.prizePool}</dd>
                  </div>
                </dl>
              </TelemetryCard>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <DRSButton href="/tracks" variant="ghost" size="md">
            Full circuit briefing
          </DRSButton>
        </div>
      </div>
    </section>
  );
}
