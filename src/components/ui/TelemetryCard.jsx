/**
 * Carbon-fibre panel with broadcast corner brackets, a kerb accent strip and a
 * hover glow tinted by `accent`.
 */
export default function TelemetryCard({
  children,
  accent = '#E10600',
  as: Tag = 'div',
  className = '',
  kerb = true,
  padded = true,
  ...rest
}) {
  return (
    <Tag
      className={`group/card carbon relative overflow-hidden transition-[box-shadow,border-color] duration-300 hover:border-white/20 ${className}`}
      style={{ '--card-accent': accent }}
      {...rest}
    >
      {/* hover glow */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{ boxShadow: `inset 0 0 0 1px ${accent}55, inset 0 0 38px ${accent}22` }}
      />
      {/* corner brackets */}
      <span aria-hidden="true" className="pointer-events-none absolute left-2 top-2 h-3 w-3 border-l-2 border-t-2" style={{ borderColor: accent }} />
      <span aria-hidden="true" className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r-2 border-t-2" style={{ borderColor: accent }} />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b-2 border-l-2 border-white/30" />
      <span aria-hidden="true" className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-white/30" />
      {kerb ? (
        <span aria-hidden="true" className="kerb absolute inset-y-0 left-0 w-1 opacity-90" style={{ filter: accent === '#E10600' ? 'none' : 'saturate(0.6)' }} />
      ) : null}
      <div className={`relative ${padded ? 'p-5 sm:p-6' : ''}`}>{children}</div>
    </Tag>
  );
}
