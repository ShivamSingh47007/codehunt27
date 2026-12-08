'use client';

import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Users, Trophy, Flag } from 'lucide-react';
import TelemetryCard from '@/components/ui/TelemetryCard';
import CarWipeTransition from '@/components/animations/CarWipeTransition';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const FILTERS = [
  { id: 'all', label: 'All circuits' },
  { id: 'Medium', label: 'Medium' },
  { id: 'Hard', label: 'Hard' },
  { id: 'Extreme', label: 'Extreme' },
];

function Pips({ level }) {
  return (
    <span className="flex gap-1" aria-label={`Difficulty ${level} of 5`}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} aria-hidden="true" className={`h-2.5 w-5 -skew-x-12 ${i < level ? 'bg-racing' : 'bg-white/15'}`} />
      ))}
    </span>
  );
}

export default function TracksExplorer({ tracks }) {
  const reduced = useReducedMotion();
  const [filter, setFilter] = useState('all');

  const visible = useMemo(
    () => (filter === 'all' ? tracks : tracks.filter((t) => t.difficulty === filter)),
    [tracks, filter]
  );

  return (
    <div>
      <CarWipeTransition triggerKey={filter} />

      <div role="tablist" aria-label="Filter circuits by difficulty" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const selected = filter === f.id;
          const count = f.id === 'all' ? tracks.length : tracks.filter((t) => t.difficulty === f.id).length;
          return (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setFilter(f.id)}
              className={`tap-44 clip-slant px-5 font-display text-sm font-bold uppercase tracking-wider transition-colors ${
                selected ? 'bg-racing text-white' : 'bg-white/[0.06] text-ink-soft hover:bg-white/10 hover:text-white'
              }`}
            >
              {f.label} <span className="telemetry-text ml-1 text-xs opacity-70">{count}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2" aria-live="polite">
        <AnimatePresence mode="popLayout">
          {visible.map((track) => (
            <motion.li
              key={track.slug}
              layout={!reduced}
              initial={reduced ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.3, delay: reduced ? 0 : 0.35 }}
              className="flex"
            >
              <TelemetryCard accent={track.accent} className="flex w-full flex-col">
                <div className="flex items-center justify-between gap-3">
                  <span className="telemetry-text text-sm font-bold" style={{ color: track.accent }}>
                    {track.code} &bull; {track.circuit}
                  </span>
                  <span className="clip-slant bg-white/10 px-3 py-0.5 font-display text-xs font-bold uppercase tracking-wider text-white">
                    {track.difficulty}
                  </span>
                </div>

                <h2 className="mt-4 text-3xl italic">{track.name}</h2>
                <p className="mt-1 font-display text-sm font-bold uppercase tracking-wider text-ink-muted">
                  {track.domain}
                </p>
                <p className="mt-4 text-base text-ink-soft">{track.description}</p>

                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Skills tested">
                  {track.stack.map((s) => (
                    <li key={s} className="telemetry-text border border-white/15 bg-black/40 px-2.5 py-1 text-xs uppercase tracking-wider text-ink-soft">
                      {s}
                    </li>
                  ))}
                </ul>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-white/10 pt-5 sm:grid-cols-4">
                  <div>
                    <dt className="flex items-center gap-1.5 font-display text-[0.65rem] font-bold uppercase tracking-gantry text-ink-muted">
                      <Flag className="h-3.5 w-3.5" aria-hidden="true" /> Laps
                    </dt>
                    <dd className="telemetry-text mt-1 text-lg font-bold text-white">{track.laps}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-display text-[0.65rem] font-bold uppercase tracking-gantry text-ink-muted">
                      <Users className="h-3.5 w-3.5" aria-hidden="true" /> Team
                    </dt>
                    <dd className="telemetry-text mt-1 text-lg font-bold text-white">{track.teamSize}</dd>
                  </div>
                  <div>
                    <dt className="flex items-center gap-1.5 font-display text-[0.65rem] font-bold uppercase tracking-gantry text-ink-muted">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" /> Prize
                    </dt>
                    <dd className="telemetry-text mt-1 text-lg font-bold text-drs">{track.prizePool}</dd>
                  </div>
                  <div>
                    <dt className="font-display text-[0.65rem] font-bold uppercase tracking-gantry text-ink-muted">Level</dt>
                    <dd className="mt-2">
                      <Pips level={track.difficultyLevel} />
                    </dd>
                  </div>
                </dl>
              </TelemetryCard>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}
