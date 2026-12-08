'use client';

import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';

const FLAGS = {
  green: { color: '#00D2BE', label: 'Green flag' },
  yellow: { color: '#FFD700', label: 'Yellow flag' },
  blue: { color: '#3B82F6', label: 'Blue flag' },
  red: { color: '#E10600', label: 'Red flag' },
};

function Flag({ type }) {
  const f = FLAGS[type] || FLAGS.green;
  return (
    <span className="flex h-6 w-6 shrink-0 items-center justify-center" title={f.label}>
      <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
        <path d="M5 3v18" stroke="#9CA3AF" strokeWidth="2" strokeLinecap="round" />
        <path d="M6 4h13l-3 4.5 3 4.5H6z" fill={f.color} />
      </svg>
      <span className="sr-only">{f.label}</span>
    </span>
  );
}

/** Accessible accordion: each header is a real button with aria-expanded/controls. */
export default function PitWallFaq({ faqs, withHeader = true }) {
  const baseId = useId();
  const [openId, setOpenId] = useState(faqs[0]?.id ?? null);

  return (
    <section aria-labelledby="faq-title" className="section-pad">
      <div className="container-race grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        {withHeader ? (
          <SectionHeader
            id="faq-title"
            sector="SECTOR 5 / PIT WALL"
            title="Race control"
            highlight="answers."
            lead="Everything you need before lights out. Still unsure? Radio the pit wall."
          />
        ) : null}

        <div className="space-y-3">
          {faqs.map((item) => {
            const open = openId === item.id;
            const panelId = `${baseId}-panel-${item.id}`;
            const buttonId = `${baseId}-btn-${item.id}`;
            return (
              <div key={item.id} className="carbon relative">
                <h3 className="!text-base !normal-case !tracking-normal">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenId(open ? null : item.id)}
                    className="tap-44 flex w-full items-center gap-3 px-4 py-4 text-left sm:px-5"
                  >
                    <Flag type={item.flag} />
                    <span className="flex-1 font-display text-base font-bold text-white sm:text-lg">
                      {item.question}
                    </span>
                    <Plus
                      className={`h-5 w-5 shrink-0 text-racing transition-transform duration-300 ${open ? 'rotate-45' : ''}`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-5 pl-[3.25rem] text-base text-ink-soft sm:px-5 sm:pl-[3.5rem]">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
