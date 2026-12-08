import SafeImage from '@/components/ui/SafeImage';

/** Shared hero for inner pages (sits under the fixed navbar + scroll bar). */
export default function PageHeader({ sector, title, highlight, lead, image, imageAlt = '' }) {
  return (
    <header className="relative isolate overflow-hidden border-b border-white/10 pt-32 pb-12 sm:pb-16">
      {image ? (
        <>
          <SafeImage src={image} alt={imageAlt} eager className="absolute inset-0 -z-20 h-full w-full" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/80 via-black/65 to-[#0B0C10]" aria-hidden="true" />
        </>
      ) : (
        <div className="absolute inset-0 -z-10 carbon-dark" aria-hidden="true" />
      )}
      <div className="speedlines absolute inset-0 -z-10 opacity-30" aria-hidden="true" />
      <div className="container-race px-4 sm:px-6 lg:px-10">
        <div className="mb-4 flex items-center gap-3">
          <span className="clip-slant bg-racing px-3 py-1 font-display text-xs font-bold uppercase tracking-gantry text-white">
            {sector}
          </span>
          <span aria-hidden="true" className="h-px w-20 bg-gradient-to-r from-racing to-transparent" />
        </div>
        <h1 className="headline-fluid max-w-4xl -skew-x-6 italic text-balance">
          {title}
          {highlight ? (
            <>
              {' '}
              <span className="text-racing">{highlight}</span>
            </>
          ) : null}
        </h1>
        {lead ? <p className="mt-5 max-w-2xl text-lg text-ink-soft sm:text-xl">{lead}</p> : null}
      </div>
    </header>
  );
}
