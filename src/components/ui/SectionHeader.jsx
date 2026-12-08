/**
 * Broadcast-style section header: sector tag, uppercase italic title with a
 * restrained slanted accent bar, optional lead paragraph.
 */
export default function SectionHeader({
  sector = 'SECTOR 1',
  title,
  highlight,
  lead,
  align = 'left',
  as: Tag = 'h2',
  id,
  className = '',
}) {
  const centered = align === 'center';
  return (
    <header className={`${centered ? 'mx-auto text-center' : ''} max-w-3xl ${className}`}>
      <div className={`mb-4 flex items-center gap-3 ${centered ? 'justify-center' : ''}`}>
        <span className="clip-slant bg-racing px-3 py-1 font-display text-xs font-bold uppercase tracking-gantry text-white">
          {sector}
        </span>
        <span aria-hidden="true" className="h-px w-16 bg-gradient-to-r from-racing to-transparent" />
      </div>
      <Tag id={id} className="section-title-fluid italic text-balance">
        {title}
        {highlight ? (
          <>
            {' '}
            <span className="text-racing">{highlight}</span>
          </>
        ) : null}
      </Tag>
      {lead ? (
        <p className={`mt-4 text-base text-ink-soft sm:text-lg ${centered ? 'mx-auto' : ''}`}>{lead}</p>
      ) : null}
    </header>
  );
}
