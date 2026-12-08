'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const MotionLink = motion.create(Link);

const VARIANTS = {
  red: {
    base: 'bg-racing text-white hover:shadow-red-glow focus-visible:shadow-red-glow',
    wipe: 'bg-white',
    text: 'group-hover:text-asphalt group-focus-visible:text-asphalt',
  },
  drs: {
    base: 'bg-drs text-asphalt hover:shadow-drs-glow focus-visible:shadow-drs-glow',
    wipe: 'bg-racing',
    text: 'group-hover:text-white group-focus-visible:text-white',
  },
  ghost: {
    base: 'border border-white/25 bg-white/[0.04] text-white hover:border-drs hover:shadow-drs-glow focus-visible:shadow-drs-glow',
    wipe: 'bg-drs',
    text: 'group-hover:text-asphalt group-focus-visible:text-asphalt',
  },
};

const SIZES = {
  sm: 'min-h-[44px] px-5 text-sm',
  md: 'min-h-[48px] px-7 text-sm sm:text-base',
  lg: 'min-h-[56px] px-8 text-base sm:px-10 sm:text-lg',
};

/**
 * Slanted CTA. A diagonal fill wipes across on hover/focus with an edge glow
 * and a spring tap. Renders a Next <Link> when `href` is given, otherwise a
 * <button>. Only transform/opacity are animated for the wipe.
 */
export default function DRSButton({
  children,
  href,
  onClick,
  type = 'button',
  variant = 'red',
  size = 'md',
  className = '',
  disabled = false,
  external = false,
  ...rest
}) {
  const v = VARIANTS[variant] || VARIANTS.red;
  const classes = [
    'group relative inline-flex select-none items-center justify-center overflow-hidden',
    'clip-slant font-display font-bold uppercase tracking-wider',
    'transition-shadow duration-300 disabled:cursor-not-allowed disabled:opacity-60',
    v.base,
    SIZES[size] || SIZES.md,
    className,
  ].join(' ');

  const inner = (
    <>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 -left-8 w-[135%] -translate-x-full skew-x-[-20deg] transition-transform duration-300 ease-out group-hover:translate-x-0 group-focus-visible:translate-x-0 ${v.wipe}`}
      />
      <span className={`relative z-10 flex items-center gap-2 transition-colors duration-200 ${v.text}`}>
        {children}
      </span>
    </>
  );

  const tap = { scale: 0.97 };
  const spring = { type: 'spring', stiffness: 520, damping: 26 };

  if (href && external) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileTap={tap}
        transition={spring}
        className={classes}
        {...rest}
      >
        {inner}
      </motion.a>
    );
  }

  if (href) {
    return (
      <MotionLink href={href} whileTap={tap} transition={spring} className={classes} {...rest}>
        {inner}
      </MotionLink>
    );
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : tap}
      transition={spring}
      className={classes}
      {...rest}
    >
      {inner}
    </motion.button>
  );
}
