import { useId } from 'react';

/**
 * Original side-profile single-seater drawn as inline SVG (no real-team
 * liveries or marks). `livery` tints the bodywork, `accent` colours the
 * stripe and wing flaps. Safe to export to PNG (no external references).
 */
export default function F1CarSvg({
  livery = '#E10600',
  accent = '#FFFFFF',
  number = '07',
  showNumber = true,
  speedLines = false,
  className = '',
  title = 'Formula-style race car',
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bodyGrad = `body-${uid}`;
  const tyreGrad = `tyre-${uid}`;
  const glow = `glow-${uid}`;

  return (
    <svg
      viewBox="0 0 640 200"
      role="img"
      aria-label={title}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>{title}</title>
      <defs>
        <linearGradient id={bodyGrad} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={livery} />
          <stop offset="0.65" stopColor={livery} />
          <stop offset="1" stopColor="#000000" stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={tyreGrad} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0.55" stopColor="#0d0d10" />
          <stop offset="1" stopColor="#1b1b20" />
        </radialGradient>
        <radialGradient id={glow} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000" stopOpacity="0.55" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {speedLines ? (
        <g stroke="#fff" strokeLinecap="round" opacity="0.55">
          <line x1="0" y1="64" x2="90" y2="64" strokeWidth="3" />
          <line x1="14" y1="92" x2="110" y2="92" strokeWidth="2" />
          <line x1="0" y1="124" x2="80" y2="124" strokeWidth="4" />
          <line x1="22" y1="150" x2="96" y2="150" strokeWidth="2" />
        </g>
      ) : null}

      {/* ground shadow */}
      <ellipse cx="330" cy="176" rx="270" ry="10" fill={`url(#${glow})`} />

      {/* ---------- rear wing ---------- */}
      <g>
        <rect x="70" y="40" width="8" height="70" rx="2" fill="#16161a" />
        <rect x="52" y="46" width="96" height="9" rx="3" fill="#202026" />
        <rect x="52" y="62" width="96" height="9" rx="3" fill={accent} opacity="0.92" />
        <rect x="44" y="40" width="8" height="40" rx="2" fill={livery} />
        <path d="M112 74 L126 112 L112 112 Z" fill="#16161a" />
      </g>

      {/* ---------- main bodywork ---------- */}
      <path
        d="M100 112 C106 90 128 78 160 76 L232 66 C246 62 262 64 276 78 L330 94 C370 100 420 108 470 118 L560 128 L596 134 L596 144 L478 148 L150 150 C122 150 106 136 100 112 Z"
        fill={`url(#${bodyGrad})`}
      />
      {/* engine cover / airbox */}
      <path d="M168 78 L236 56 C252 52 266 58 270 70 L240 76 Z" fill={livery} />
      <path d="M200 62 L236 56 L240 66 L206 72 Z" fill="#0d0d10" opacity="0.8" />
      {/* livery stripe */}
      <path d="M118 108 L330 104 L470 124 L470 130 L330 112 L118 116 Z" fill={accent} opacity="0.95" />
      {/* sidepod */}
      <path d="M196 104 L336 108 L352 138 L204 144 C192 130 190 116 196 104 Z" fill="#000" opacity="0.28" />
      <path d="M214 112 L324 114 L334 128 L218 132 Z" fill="#0d0d10" opacity="0.75" />
      {/* floor */}
      <path d="M130 150 L520 148 L528 156 L136 158 Z" fill="#101014" />

      {/* ---------- cockpit, driver, halo ---------- */}
      <ellipse cx="282" cy="86" rx="30" ry="11" fill="#08080a" />
      <circle cx="278" cy="74" r="12.5" fill="#f4f4f6" />
      <path d="M272 70 C282 68 292 71 292 77 L270 78 Z" fill="#14141a" />
      <rect x="276" y="82" width="12" height="6" rx="2" fill="#2a2a33" />
      <path
        d="M258 88 C262 62 292 52 322 90"
        fill="none"
        stroke="#9ea0ab"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <path d="M296 62 L296 86" stroke="#9ea0ab" strokeWidth="4" strokeLinecap="round" />

      {/* ---------- rear wheel ---------- */}
      <g>
        <circle cx="150" cy="134" r="40" fill={`url(#${tyreGrad})`} />
        <circle cx="150" cy="134" r="40" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.8" strokeDasharray="64 14" />
        <circle cx="150" cy="134" r="25" fill="#2b2c33" />
        <circle cx="150" cy="134" r="25" fill="none" stroke="#6b6d78" strokeWidth="2" />
        <g stroke="#6b6d78" strokeWidth="3">
          <line x1="150" y1="112" x2="150" y2="156" />
          <line x1="128" y1="134" x2="172" y2="134" />
          <line x1="134" y1="118" x2="166" y2="150" />
          <line x1="166" y1="118" x2="134" y2="150" />
        </g>
        <circle cx="150" cy="134" r="6" fill="#0d0d10" />
      </g>

      {/* ---------- front wheel ---------- */}
      <g>
        <circle cx="498" cy="140" r="33" fill={`url(#${tyreGrad})`} />
        <circle cx="498" cy="140" r="33" fill="none" stroke={accent} strokeWidth="2.5" opacity="0.8" strokeDasharray="52 12" />
        <circle cx="498" cy="140" r="20" fill="#2b2c33" />
        <circle cx="498" cy="140" r="20" fill="none" stroke="#6b6d78" strokeWidth="2" />
        <g stroke="#6b6d78" strokeWidth="3">
          <line x1="498" y1="122" x2="498" y2="158" />
          <line x1="480" y1="140" x2="516" y2="140" />
        </g>
        <circle cx="498" cy="140" r="5" fill="#0d0d10" />
      </g>

      {/* ---------- nose + front wing ---------- */}
      <path d="M470 118 L592 130 L598 136 L476 134 Z" fill={livery} opacity="0.9" />
      <path d="M520 144 L628 150 L632 158 L520 158 Z" fill="#16161a" />
      <path d="M528 136 L626 143 L628 148 L526 142 Z" fill={accent} opacity="0.92" />
      <rect x="620" y="126" width="9" height="34" rx="2" fill={livery} />
      <rect x="600" y="132" width="3" height="10" fill="#0d0d10" />
      {/* front suspension */}
      <path d="M470 126 L498 142 M470 138 L498 146" stroke="#4a4c56" strokeWidth="3" strokeLinecap="round" />

      {showNumber ? (
        <text
          x="404"
          y="122"
          textAnchor="middle"
          fontFamily="'Orbitron', 'Titillium Web', sans-serif"
          fontWeight="900"
          fontSize="22"
          fill="#0b0c10"
          transform="rotate(5 404 122)"
        >
          {number}
        </text>
      ) : null}
    </svg>
  );
}
