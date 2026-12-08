import Link from 'next/link';

/** Original CodeHunt 2027 wordmark - no third-party marks. */
export default function Logo({ className = '', compact = false }) {
  return (
    <Link
      href="/"
      aria-label="CodeHunt 2027 home"
      className={`group tap-44 inline-flex items-center gap-3 ${className}`}
    >
      <span
        aria-hidden="true"
        className="relative flex h-9 w-11 items-center justify-center bg-racing clip-slant transition-colors group-hover:bg-racing-glow"
      >
        <span className="font-orbitron text-[0.95rem] font-black tracking-tight text-white">CH</span>
        <span className="checkered absolute bottom-0 right-0 h-2 w-4 opacity-90" />
      </span>
      {compact ? null : (
        <span className="flex flex-col leading-none">
          <span className="font-display text-lg font-black uppercase italic tracking-broadcast text-white">
            Code<span className="text-racing">Hunt</span>
          </span>
          <span className="telemetry-text mt-1 text-[0.65rem] uppercase tracking-gantry text-ink-muted">
            Grand Prix &apos;27
          </span>
        </span>
      )}
    </Link>
  );
}
