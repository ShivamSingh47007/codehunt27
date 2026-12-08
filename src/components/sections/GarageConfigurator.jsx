'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { Download, Minus, Plus } from 'lucide-react';
import F1CarSvg from '@/components/ui/F1CarSvg';
import SafeImage from '@/components/ui/SafeImage';
import DRSButton from '@/components/ui/DRSButton';
import UnstopRedirectButton from '@/components/ui/UnstopRedirectButton';
import CarWipeTransition from '@/components/animations/CarWipeTransition';

const LIVERIES = [
  { id: 'crimson', name: 'Crimson Apex', color: '#E10600', accent: '#FFFFFF' },
  { id: 'teal', name: 'Teal Slipstream', color: '#00B3A2', accent: '#FFD700' },
  { id: 'gold', name: 'Solar Gold', color: '#F5B700', accent: '#0B0C10' },
  { id: 'violet', name: 'Violet Fastest Lap', color: '#8B3FE0', accent: '#00FF87' },
  { id: 'orange', name: 'Papaya Sprint', color: '#FF7A00', accent: '#0B0C10' },
  { id: 'cobalt', name: 'Cobalt Night', color: '#2F6BFF', accent: '#FFFFFF' },
  { id: 'silver', name: 'Silver Arrow', color: '#C7CAD1', accent: '#E10600' },
];

const clampNumber = (n) => Math.min(99, Math.max(1, Number.isFinite(n) ? Math.round(n) : 1));

function hashString(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function barcodeBars(seed) {
  let s = seed || 1;
  const rand = () => {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  return Array.from({ length: 38 }, () => 1 + Math.floor(rand() * 4));
}

export default function GarageConfigurator({ archetypes }) {
  const passRef = useRef(null);
  const [alias, setAlias] = useState('NIGHT OWL');
  const [number, setNumber] = useState(7);
  const [classId, setClassId] = useState(archetypes[0].id);
  const [liveryId, setLiveryId] = useState('crimson');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const archetype = archetypes.find((a) => a.id === classId) || archetypes[0];
  const livery = LIVERIES.find((l) => l.id === liveryId) || LIVERIES[0];
  const displayAlias = alias.trim() || 'UNNAMED RACER';
  const numberLabel = String(number).padStart(2, '0');

  const passId = useMemo(() => {
    const h = hashString(`${displayAlias}|${number}|${classId}`).toString(36).toUpperCase().padStart(4, '0');
    return `CH27-${numberLabel}-${h.slice(0, 4)}`;
  }, [displayAlias, number, classId, numberLabel]);

  const bars = useMemo(() => barcodeBars(hashString(passId)), [passId]);

  const onAlias = (e) => {
    const cleaned = e.target.value.toUpperCase().replace(/[^A-Z0-9 _-]/g, '').slice(0, 16);
    setAlias(cleaned);
  };

  const onNumber = (e) => {
    const raw = e.target.value;
    if (raw === '') {
      setNumber(1);
      return;
    }
    setNumber(clampNumber(parseInt(raw, 10)));
  };

  const download = useCallback(async () => {
    if (!passRef.current || busy) return;
    setBusy(true);
    setError('');
    try {
      const { toPng } = await import('html-to-image');
      const dataUrl = await toPng(passRef.current, {
        pixelRatio: 3,
        cacheBust: true,
        backgroundColor: '#0B0C10',
      });
      const link = document.createElement('a');
      const safe = displayAlias.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'racer';
      link.download = `codehunt-2027-paddock-pass-${safe}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setError('Could not render your pass. Please try again.');
    } finally {
      setBusy(false);
    }
  }, [busy, displayAlias]);

  return (
    <section aria-label="Paddock garage configurator" className="section-pad pt-8">
      <CarWipeTransition triggerKey={`${liveryId}-${classId}`} livery={livery.color} accent={livery.accent} />

      <div className="container-race grid gap-8 lg:grid-cols-2 lg:gap-12">
        {/* ---------- car stage ---------- */}
        <div className="order-1 lg:col-start-2 lg:row-start-1">
          <div className="carbon relative overflow-hidden clip-corner">
            <div className="speedlines absolute inset-0 opacity-50" aria-hidden="true" />
            <div
              className="absolute inset-x-0 bottom-0 h-1/2"
              style={{ background: `radial-gradient(60% 100% at 50% 100%, ${livery.color}33, transparent)` }}
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center px-4 pb-6 pt-8 sm:px-8">
              <p className="telemetry-text self-start text-xs uppercase tracking-gantry text-ink-muted">
                Live preview &bull; {livery.name}
              </p>
              <F1CarSvg
                livery={livery.color}
                accent={livery.accent}
                number={numberLabel}
                className="mt-4 w-full max-w-xl drop-shadow-[0_12px_24px_rgba(0,0,0,0.6)]"
                title={`${livery.name} race car, number ${number}`}
              />
            </div>
          </div>
        </div>

        {/* ---------- controls ---------- */}
        <div className="order-2 space-y-8 lg:col-start-1 lg:row-span-2 lg:row-start-1">
          <div>
            <label htmlFor="alias" className="mb-2 block font-display text-sm font-bold uppercase tracking-gantry text-white">
              1. Driver name / alias
            </label>
            <input
              id="alias"
              type="text"
              inputMode="text"
              autoComplete="off"
              maxLength={16}
              value={alias}
              onChange={onAlias}
              placeholder="YOUR ALIAS"
              className="telemetry-text min-h-[48px] w-full border border-white/15 bg-black/50 px-4 text-lg uppercase tracking-wider text-white placeholder:text-ink-muted focus:border-drs focus:outline-none"
            />
            <p className="mt-1.5 text-sm text-ink-muted">Letters, numbers, space, dash. Max 16 characters. Stays in your browser.</p>
          </div>

          <div>
            <label htmlFor="driver-number" className="mb-2 block font-display text-sm font-bold uppercase tracking-gantry text-white">
              2. Driver number (1 - 99)
            </label>
            <div className="flex items-stretch gap-2">
              <button
                type="button"
                onClick={() => setNumber((n) => clampNumber(n - 1))}
                aria-label="Decrease driver number"
                className="tap-44 flex w-12 items-center justify-center border border-white/15 bg-black/50 text-white hover:border-racing"
              >
                <Minus className="h-5 w-5" aria-hidden="true" />
              </button>
              <input
                id="driver-number"
                type="number"
                inputMode="numeric"
                min={1}
                max={99}
                value={number}
                onChange={onNumber}
                className="hero-number min-h-[48px] w-24 border border-white/15 bg-black/50 text-center text-2xl text-white focus:border-drs focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setNumber((n) => clampNumber(n + 1))}
                aria-label="Increase driver number"
                className="tap-44 flex w-12 items-center justify-center border border-white/15 bg-black/50 text-white hover:border-racing"
              >
                <Plus className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <fieldset>
            <legend className="mb-3 font-display text-sm font-bold uppercase tracking-gantry text-white">
              3. Racing class
            </legend>
            <div role="radiogroup" aria-label="Racing class" className="grid gap-2 sm:grid-cols-2">
              {archetypes.map((a) => {
                const selected = a.id === classId;
                return (
                  <button
                    key={a.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setClassId(a.id)}
                    className={`tap-44 relative border px-4 py-3 text-left transition-colors ${
                      selected ? 'bg-white/[0.08] text-white' : 'border-white/10 bg-black/40 text-ink-soft hover:border-white/30'
                    }`}
                    style={selected ? { borderColor: a.color, boxShadow: `inset 3px 0 0 ${a.color}` } : undefined}
                  >
                    <span className="block font-display text-base font-bold uppercase italic">{a.name}</span>
                    <span className="telemetry-text block text-[0.7rem] uppercase tracking-wider text-ink-muted">{a.role}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset>
            <legend className="mb-3 font-display text-sm font-bold uppercase tracking-gantry text-white">
              4. Constructor livery
            </legend>
            <div role="radiogroup" aria-label="Livery colour" className="flex flex-wrap gap-2">
              {LIVERIES.map((l) => {
                const selected = l.id === liveryId;
                return (
                  <button
                    key={l.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={l.name}
                    title={l.name}
                    onClick={() => setLiveryId(l.id)}
                    className={`tap-44 relative h-11 w-11 border-2 transition-transform ${
                      selected ? 'scale-110 border-white' : 'border-transparent hover:scale-105'
                    }`}
                    style={{ backgroundColor: l.color }}
                  >
                    <span className="absolute bottom-0 right-0 h-3 w-3" style={{ backgroundColor: l.accent }} aria-hidden="true" />
                  </button>
                );
              })}
            </div>
            <p className="telemetry-text mt-2 text-xs uppercase tracking-wider text-ink-muted">{livery.name}</p>
          </fieldset>

          <div className="flex flex-col gap-3 sm:flex-row">
            <DRSButton variant="drs" size="lg" onClick={download} disabled={busy} className="w-full sm:w-auto">
              <Download className="h-5 w-5" aria-hidden="true" />
              {busy ? 'Rendering...' : 'DOWNLOAD PADDOCK PASS (PNG)'}
            </DRSButton>
            <UnstopRedirectButton label="LOCK IN YOUR SEAT ON UNSTOP" size="lg" source="garage" className="w-full sm:w-auto" />
          </div>
          <p role="status" className="min-h-[1.5rem] text-sm text-caution">
            {error}
          </p>
        </div>

        {/* ---------- paddock pass ---------- */}
        <div className="order-3 flex justify-center lg:col-start-2 lg:row-start-2 lg:justify-start">
          <div
            ref={passRef}
            className="relative w-full max-w-[340px] overflow-hidden border border-white/15 bg-[#0B0C10]"
            aria-label={`Paddock pass for ${displayAlias}, number ${number}`}
          >
            {/* header */}
            <div className="flex items-center justify-between px-4 py-2" style={{ backgroundColor: livery.color }}>
              <span className="font-display text-sm font-black uppercase italic tracking-broadcast" style={{ color: livery.accent === '#FFFFFF' ? '#fff' : livery.accent }}>
                CodeHunt &apos;27
              </span>
              <span className="font-display text-[0.65rem] font-bold uppercase tracking-gantry text-black/80">Paddock pass</span>
            </div>
            <div className="kerb h-1.5" aria-hidden="true" />

            <div className="carbon-dark relative px-4 pb-4 pt-4">
              <div className="flex gap-3">
                <SafeImage
                  src={archetype.image}
                  alt=""
                  eager
                  fallbackLabel={archetype.role}
                  className="h-28 w-24 shrink-0 border border-white/15"
                  imgClassName="contrast-125 grayscale-[30%]"
                />
                <div className="min-w-0 flex-1">
                  <p className="telemetry-text text-[0.65rem] uppercase tracking-gantry text-ink-muted">Driver</p>
                  <p className="font-display text-2xl font-black uppercase italic leading-none tracking-broadcast text-white break-words">
                    {displayAlias}
                  </p>
                  <p className="mt-2 font-display text-xs font-bold uppercase tracking-wider" style={{ color: archetype.color }}>
                    {archetype.name}
                  </p>
                  <p className="telemetry-text text-[0.65rem] uppercase tracking-wider text-ink-muted">{archetype.role}</p>
                </div>
                <div className="hero-number text-right text-5xl leading-none" style={{ color: livery.color }}>
                  {numberLabel}
                </div>
              </div>

              <F1CarSvg
                livery={livery.color}
                accent={livery.accent}
                number={numberLabel}
                showNumber={false}
                className="mx-auto mt-3 w-full"
                title=""
              />

              <dl className="telemetry-text mt-2 grid grid-cols-3 gap-2 border-t border-white/10 pt-3 text-[0.65rem] uppercase tracking-wider">
                <div>
                  <dt className="text-ink-muted">Access</dt>
                  <dd className="font-bold text-white">All sectors</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Grid</dt>
                  <dd className="font-bold text-white">2027</dd>
                </div>
                <div>
                  <dt className="text-ink-muted">Status</dt>
                  <dd className="font-bold text-drs">Seat open</dd>
                </div>
              </dl>

              {/* barcode */}
              <div className="mt-3 flex h-10 items-stretch gap-[2px] bg-white px-2 py-1.5" aria-hidden="true">
                {bars.map((w, i) => (
                  <span key={i} className="block bg-black" style={{ width: `${w}px` }} />
                ))}
              </div>
              <p className="telemetry-text mt-1.5 text-center text-[0.65rem] tracking-[0.3em] text-ink-muted">{passId}</p>
            </div>
            <div className="checkered h-2.5" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
