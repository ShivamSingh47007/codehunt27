/** @type {import('tailwindcss').Config} */
const config = {
  content: ['./src/**/*.{js,jsx,mdx}'],
  theme: {
    screens: {
      xs: '375px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px',
    },
    extend: {
      colors: {
        asphalt: {
          DEFAULT: '#0B0C10',
          deep: '#121216',
        },
        carbon: '#1A1B22',
        racing: {
          DEFAULT: '#E10600',
          dark: '#A30400',
          glow: '#FF2A1F',
        },
        drs: {
          DEFAULT: '#00D2BE',
          bright: '#00FF87',
        },
        caution: '#FFD700',
        fastest: '#A855F7',
        ink: {
          DEFAULT: '#FFFFFF',
          soft: '#D1D5DB',
          muted: '#9CA3AF',
        },
      },
      fontFamily: {
        display: ['var(--font-titillium)', 'system-ui', 'sans-serif'],
        orbitron: ['var(--font-orbitron)', 'var(--font-titillium)', 'sans-serif'],
        sans: ['var(--font-titillium)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      letterSpacing: {
        broadcast: '-0.02em',
        gantry: '0.22em',
      },
      boxShadow: {
        'red-glow': '0 0 24px rgba(225, 6, 0, 0.55)',
        'drs-glow': '0 0 24px rgba(0, 210, 190, 0.5)',
        'yellow-glow': '0 0 20px rgba(255, 215, 0, 0.45)',
        carbon: 'inset 0 1px 0 rgba(255,255,255,0.06), 0 12px 32px rgba(0,0,0,0.45)',
      },
      backgroundImage: {
        'carbon-weave':
          'linear-gradient(135deg, rgba(255,255,255,0.035) 25%, transparent 25%), linear-gradient(225deg, rgba(255,255,255,0.035) 25%, transparent 25%), linear-gradient(45deg, rgba(255,255,255,0.035) 25%, transparent 25%), linear-gradient(315deg, rgba(255,255,255,0.035) 25%, #1A1B22 25%)',
        'speed-lines':
          'repeating-linear-gradient(100deg, rgba(255,255,255,0.05) 0 2px, transparent 2px 22px)',
        'checkered':
          'conic-gradient(#fff 25%, #0B0C10 0 50%, #fff 0 75%, #0B0C10 0)',
        'kerb':
          'repeating-linear-gradient(135deg, #E10600 0 14px, #ffffff 14px 28px)',
        'hero-fade':
          'linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.55), #0B0C10)',
      },
      backgroundSize: {
        weave: '8px 8px',
        checker: '24px 24px',
      },
      keyframes: {
        flicker: {
          '0%, 100%': { opacity: '1' },
          '45%': { opacity: '0.55' },
          '50%': { opacity: '1' },
          '70%': { opacity: '0.75' },
        },
        ticker: {
          '0%': { transform: 'translate3d(0,0,0)' },
          '100%': { transform: 'translate3d(-50%,0,0)' },
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.8)', opacity: '0.8' },
          '100%': { transform: 'scale(2.2)', opacity: '0' },
        },
        'slip-stream': {
          '0%': { transform: 'translate3d(-30%,0,0)', opacity: '0' },
          '50%': { opacity: '1' },
          '100%': { transform: 'translate3d(30%,0,0)', opacity: '0' },
        },
        'checker-drift': {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '48px 0' },
        },
      },
      animation: {
        flicker: 'flicker 2.4s ease-in-out infinite',
        ticker: 'ticker 38s linear infinite',
        'pulse-ring': 'pulse-ring 1.8s ease-out infinite',
        'slip-stream': 'slip-stream 2.2s ease-in-out infinite',
        'checker-drift': 'checker-drift 2.4s linear infinite',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.skew-broadcast': { transform: 'skewX(-12deg)' },
        '.unskew-broadcast': { transform: 'skewX(12deg)' },
        '.tabular': { fontVariantNumeric: 'tabular-nums' },
        '.safe-pb': { paddingBottom: 'env(safe-area-inset-bottom)' },
        '.clip-slant': {
          clipPath: 'polygon(14px 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
        },
        '.clip-slant-r': {
          clipPath: 'polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)',
        },
        '.clip-corner': {
          clipPath:
            'polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 18px 100%, 0 calc(100% - 18px))',
        },
      });
    },
  ],
};

export default config;
