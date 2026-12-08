import { Trophy } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

// Visual order on laptops is P2 | P1 | P3 (classic podium). On phones P1 leads.
const ORDER = [2, 1, 3];

const STYLE = {
  1: { accent: '#FFD700', height: 'lg:min-h-[400px]', medal: 'bg-caution text-asphalt', order: 'order-1 lg:order-2' },
  2: { accent: '#D1D5DB', height: 'lg:min-h-[340px]', medal: 'bg-[#D1D5DB] text-asphalt', order: 'order-2 lg:order-1' },
  3: { accent: '#E10600', height: 'lg:min-h-[300px]', medal: 'bg-[#B8742F] text-white', order: 'order-3 lg:order-3' },
};

export default function PodiumPrizes({ prizes }) {
  const byPos = Object.fromEntries(prizes.map((p) => [p.position, p]));
  return (
    <section aria-labelledby="podium-title" className="band-deep section-pad">
      <div className="container-race">
        <SectionHeader
          id="podium-title"
          sector="SECTOR 4 / PODIUM"
          title="Champagne"
          highlight="is on ice."
          lead="Cash, mentorship and bragging rights for the fastest crews on the grid. Every finalist earns a certificate."
          align="center"
        />

        <ol className="mt-14 grid grid-cols-1 items-end gap-4 lg:grid-cols-3">
          {ORDER.map((pos) => {
            const p = byPos[pos];
            if (!p) return null;
            const s = STYLE[pos];
            return (
              <li key={pos} className={`${s.order}`}>
                <div
                  className={`carbon relative flex flex-col items-center px-6 pb-8 pt-10 text-center clip-corner ${s.height}`}
                  style={{ borderTop: `4px solid ${s.accent}` }}
                >
                  <span
                    className={`absolute -top-0 left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center font-orbitron text-2xl font-black clip-slant ${s.medal}`}
                    aria-hidden="true"
                  >
                    P{pos}
                  </span>
                  <Trophy className="mt-4 h-10 w-10" style={{ color: s.accent }} aria-hidden="true" />
                  <h3 className="mt-4 text-xl italic">{p.label}</h3>
                  <p className="hero-number mt-3 text-3xl sm:text-4xl" style={{ color: s.accent }}>
                    {p.amount}
                  </p>
                  <ul className="mt-5 w-full space-y-2 text-left">
                    {p.perks.map((perk) => (
                      <li key={perk} className="telemetry-text flex items-start gap-2 text-[0.8rem] uppercase tracking-wide text-ink-soft">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rotate-45" style={{ backgroundColor: s.accent }} />
                        {perk}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
