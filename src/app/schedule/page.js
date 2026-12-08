import { CalendarDays, Clock, MapPin } from 'lucide-react';
import PageHeader from '@/components/ui/PageHeader';
import TelemetryCard from '@/components/ui/TelemetryCard';
import FinalUnstopBanner from '@/components/sections/FinalUnstopBanner';
import { getSchedule } from '@/lib/dataSource';

export const metadata = {
  title: 'Race Weekend Schedule',
  description:
    'The CodeHunt 2027 race weekend timetable: Free Practice, Qualifying, Sprint Shootout and the Grand Prix Finals.',
};

export const revalidate = 60;

const TZ = 'Asia/Kolkata';
const dateFmt = new Intl.DateTimeFormat('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: TZ });
const timeFmt = new Intl.DateTimeFormat('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true, timeZone: TZ });

const KIND_STYLE = {
  practice: { accent: '#00D2BE', tag: 'PRACTICE' },
  qualifying: { accent: '#FFD700', tag: 'QUALIFYING' },
  sprint: { accent: '#A855F7', tag: 'SPRINT' },
  race: { accent: '#E10600', tag: 'RACE' },
};

export default async function SchedulePage() {
  const { data: sessions } = await getSchedule();

  return (
    <>
      <PageHeader
        sector="RACE WEEKEND"
        title="The"
        highlight="timetable."
        lead="Four sessions across one weekend. All times are in India Standard Time (IST). Free Practice is unscored, so use it to find your pace."
        image="/assets/images/pit-wall.jpg"
      />

      <section className="section-pad" aria-label="Session timetable">
        <div className="container-race">
          <ol className="relative space-y-6 md:pl-10">
            {/* timeline spine (laptop) */}
            <span aria-hidden="true" className="absolute bottom-2 left-3 top-2 hidden w-[3px] kerb opacity-60 md:block" />

            {sessions.map((s, index) => {
              const style = KIND_STYLE[s.kind] || KIND_STYLE.practice;
              const start = new Date(s.startsAt);
              const end = new Date(s.endsAt);
              return (
                <li key={s.code} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[2.15rem] top-6 hidden h-4 w-4 rotate-45 border-2 border-asphalt md:block"
                    style={{ backgroundColor: style.accent }}
                  />
                  <TelemetryCard accent={style.accent}>
                    <div className="grid gap-5 md:grid-cols-[auto_1fr_auto] md:items-center">
                      <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-1">
                        <span className="hero-number text-5xl leading-none" style={{ color: style.accent }}>
                          {s.code}
                        </span>
                        <span className="telemetry-text text-xs uppercase tracking-gantry text-ink-muted">
                          Session {String(index + 1).padStart(2, '0')} &bull; {style.tag}
                        </span>
                      </div>

                      <div>
                        <h2 className="text-2xl italic sm:text-3xl">{s.session}</h2>
                        <p className="mt-2 text-base text-ink-soft">{s.format}</p>
                        <p className="telemetry-text mt-3 flex items-center gap-2 text-xs uppercase tracking-wider text-ink-muted">
                          <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                          {s.location}
                        </p>
                      </div>

                      <dl className="telemetry-text space-y-2 text-sm uppercase tracking-wider md:text-right">
                        <div className="flex items-center gap-2 md:justify-end">
                          <CalendarDays className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                          <dt className="sr-only">Date</dt>
                          <dd className="text-white">{dateFmt.format(start)}</dd>
                        </div>
                        <div className="flex items-center gap-2 md:justify-end">
                          <Clock className="h-4 w-4 shrink-0 text-ink-muted" aria-hidden="true" />
                          <dt className="sr-only">Time</dt>
                          <dd className="font-bold" style={{ color: style.accent }}>
                            {timeFmt.format(start)} - {timeFmt.format(end)} IST
                          </dd>
                        </div>
                        <div className="text-xs text-ink-muted md:text-right">
                          <dt className="sr-only">Duration</dt>
                          <dd>{s.durationLabel}</dd>
                        </div>
                      </dl>
                    </div>
                  </TelemetryCard>
                </li>
              );
            })}
          </ol>

          <div className="mt-8 border border-caution/40 bg-caution/[0.06] px-5 py-4" role="note">
            <p className="flex items-start gap-3 text-base text-ink-soft">
              <span aria-hidden="true" className="mt-1 inline-block h-4 w-4 shrink-0 bg-caution clip-slant" />
              <span>
                <strong className="text-caution">Yellow flag:</strong> timings may shift slightly. Final session links and
                rules are published on Unstop, which is the source of truth for the event.
              </span>
            </p>
          </div>
        </div>
      </section>

      <FinalUnstopBanner title="Be on the grid." />
    </>
  );
}
