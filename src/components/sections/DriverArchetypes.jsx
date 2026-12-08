import SectionHeader from '@/components/ui/SectionHeader';
import SafeImage from '@/components/ui/SafeImage';
import DRSButton from '@/components/ui/DRSButton';

const STAT_LABELS = [
  ['pace', 'Pace'],
  ['strategy', 'Strategy'],
  ['reliability', 'Reliability'],
  ['engineering', 'Engineering'],
];

export default function DriverArchetypes({ archetypes }) {
  return (
    <section aria-labelledby="classes-title" className="section-pad">
      <div className="container-race">
        <SectionHeader
          id="classes-title"
          sector="SECTOR 3 / THE GRID"
          title="Find your"
          highlight="racing class."
          lead="Every great team needs different drivers. Which one are you? Build your pass in the garage."
        />

        <ul className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {archetypes.map((a) => (
            <li key={a.id}>
              <article className="group carbon relative flex h-full flex-col overflow-hidden clip-corner">
                <div className="relative h-52 w-full overflow-hidden">
                  <SafeImage
                    src={a.image}
                    alt={`${a.name}: ${a.role}`}
                    fallbackLabel={a.role}
                    className="h-full w-full"
                    imgClassName="grayscale-[35%] contrast-125 transition-transform duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-carbon via-black/20 to-black/30" aria-hidden="true" />
                  <span
                    className="hero-number absolute right-3 top-2 text-6xl leading-none text-white/90"
                    style={{ WebkitTextStroke: `1px ${a.color}`, color: 'transparent' }}
                    aria-hidden="true"
                  >
                    {a.number}
                  </span>
                  <span
                    className="clip-slant absolute bottom-3 left-4 px-3 py-0.5 font-display text-xs font-bold uppercase tracking-gantry text-asphalt"
                    style={{ backgroundColor: a.color }}
                  >
                    {a.role}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl italic">{a.name}</h3>
                  <p className="mt-2 flex-1 text-base text-ink-soft">{a.blurb}</p>

                  <dl className="mt-5 space-y-2.5">
                    {STAT_LABELS.map(([key, label]) => (
                      <div key={key}>
                        <div className="telemetry-text flex justify-between text-[0.7rem] uppercase tracking-wider">
                          <dt className="text-ink-muted">{label}</dt>
                          <dd className="font-bold text-white">{a.stats[key]}</dd>
                        </div>
                        <div className="mt-1 h-1.5 w-full bg-white/10">
                          <div className="h-full" style={{ width: `${a.stats[key]}%`, backgroundColor: a.color }} />
                        </div>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <DRSButton href="/garage" variant="drs">
            Build your paddock pass
          </DRSButton>
        </div>
      </div>
    </section>
  );
}
