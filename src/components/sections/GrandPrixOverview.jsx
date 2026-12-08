'use client';

import { useEffect, useRef } from 'react';
import SectionHeader from '@/components/ui/SectionHeader';
import SafeImage from '@/components/ui/SafeImage';
import CountUp from '@/components/ui/CountUp';
import { getGsap } from '@/lib/gsapClient';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const STATS = [
  { value: 36, suffix: ' hrs', label: 'Non-stop racing' },
  { value: 4, suffix: '', label: 'Coding circuits' },
  { value: 4, suffix: '', label: 'Race sessions' },
  { value: 100000, prefix: 'INR ', suffix: '', label: 'Grand Prix winner prize' },
];

const SHOWCASE = [
  {
    src: '/assets/gifs/pit-stop.gif',
    alt: 'Pit crew performing a rapid tyre change',
    tag: 'PIT LANE',
    caption: 'Two-second stops, zero wasted motion. Your team will work the same way.',
    className: 'md:col-span-2 md:row-span-2 min-h-[260px]',
  },
  {
    src: '/assets/gifs/speed-blur.gif',
    alt: 'High-speed track motion blur',
    tag: 'TOP SPEED',
    caption: 'Ship fast, then ship better.',
    className: 'min-h-[200px]',
  },
  {
    src: '/assets/images/circuit-night.jpg',
    alt: 'Floodlit night race circuit',
    tag: 'NIGHT SESSION',
    caption: 'The Grand Prix finale runs under the floodlights.',
    className: 'min-h-[200px]',
  },
];

export default function GrandPrixOverview() {
  const rootRef = useRef(null);
  const reduced = useReducedMotion();

  // Parallax telemetry: images drift slower than the page via ScrollTrigger.
  useEffect(() => {
    if (reduced || !rootRef.current) return undefined;
    const { gsap, ScrollTrigger } = getGsap();
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-parallax]').forEach((el) => {
        gsap.fromTo(
          el,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        );
      });
      gsap.utils.toArray('[data-reveal]').forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        });
      });
    }, rootRef);
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section id="overview" ref={rootRef} aria-labelledby="overview-title" className="section-pad scroll-mt-24">
      <div className="container-race">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <SectionHeader
            id="overview-title"
            sector="SECTOR 1 / OVERVIEW"
            title="Not a hackathon."
            highlight="A Grand Prix."
            lead="CodeHunt 2027 borrows the pace, pressure and teamwork of a race weekend. You qualify, you sprint, you race. Every decision from architecture to pit strategy counts."
          />
          <div data-reveal className="space-y-4 text-ink-soft">
            <p>
              Real motorsport is built by people: strategists reading the data, engineers keeping the machine alive,
              drivers pushing the limit. CodeHunt is built for the same people, whether you ship pixels, models or
              pipelines.
            </p>
            <p>
              Four circuits, four sessions and one podium. Join solo or build a crew of up to four, and race for
              prizes, mentorship and a place on the grid at the next season.
            </p>
          </div>
        </div>

        {/* stat telemetry */}
        <div className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4" data-reveal>
          {STATS.map((s) => (
            <div key={s.label} className="carbon clip-corner px-4 py-5 sm:px-6">
              <div className="hero-number text-3xl text-white sm:text-4xl">
                <CountUp value={s.value} prefix={s.prefix} suffix={s.suffix} />
              </div>
              <div className="mt-2 font-display text-xs font-bold uppercase tracking-gantry text-ink-muted">
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* GIF / image showcase */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4 md:grid-rows-2">
          {SHOWCASE.map((item) => (
            <figure
              key={item.src}
              data-reveal
              className={`group relative overflow-hidden border border-white/10 bg-carbon ${item.className}`}
            >
              <div className="absolute inset-0" data-parallax style={{ height: '116%', top: '-8%' }}>
                <SafeImage
                  src={item.src}
                  alt={item.alt}
                  fallbackLabel={item.tag}
                  className="h-full w-full"
                  imgClassName="transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" aria-hidden="true" />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <span className="clip-slant mb-2 inline-block bg-racing px-2.5 py-0.5 font-display text-[0.65rem] font-bold uppercase tracking-gantry text-white">
                  {item.tag}
                </span>
                <p className="text-sm text-white sm:text-base">{item.caption}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
