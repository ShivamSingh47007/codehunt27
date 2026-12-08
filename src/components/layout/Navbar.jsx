'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import Logo from '@/components/ui/Logo';
import LiveBadge from '@/components/ui/LiveBadge';
import UnstopRedirectButton from '@/components/ui/UnstopRedirectButton';
import { NAV_LINKS } from '@/data/navLinks';

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Close the drawer whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock page scroll + close on Escape while the drawer is open.
  useEffect(() => {
    if (!open) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const isActive = (href) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    // NOTE: no backdrop-filter on <header> itself - it would become the
    // containing block for the fixed mobile drawer. The blurred backdrop lives
    // in a sibling layer instead.
    <header className="fixed inset-x-0 top-0 z-50 h-16">
      <div
        aria-hidden="true"
        className={`absolute inset-0 border-b transition-colors duration-300 ${
          scrolled || open
            ? 'border-white/10 bg-asphalt-deep/95 backdrop-blur-md'
            : 'border-transparent bg-gradient-to-b from-black/70 to-transparent'
        }`}
      />
      <div className="relative mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-10">
        <Logo />

        {/* ---------- Laptop HUD nav ---------- */}
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`relative inline-flex min-h-[44px] items-center px-4 font-display text-sm font-bold uppercase tracking-wider transition-colors ${
                  active ? 'text-white' : 'text-ink-soft hover:text-white'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3 -bottom-0.5 h-[3px] origin-left bg-racing transition-transform duration-300 ${
                    active ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <LiveBadge label="LIVE" messages={['UNSTOP REGISTRATION LIVE']} isStatic />
          <UnstopRedirectButton size="sm" source="navbar" />
        </div>

        {/* ---------- Mobile hamburger ---------- */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-drawer"
          className="tap-44 relative flex h-11 w-11 items-center justify-center lg:hidden"
        >
          <span className="sr-only">Menu</span>
          <span aria-hidden="true" className="relative block h-4 w-6">
            <span
              className={`absolute left-0 top-0 h-[3px] w-6 bg-white transition-transform duration-300 ${
                open ? 'translate-y-[6.5px] rotate-45' : ''
              }`}
            />
            <span
              className={`absolute left-0 top-[6.5px] h-[3px] bg-racing transition-all duration-300 ${
                open ? 'w-0 opacity-0' : 'w-4 opacity-100'
              }`}
            />
            <span
              className={`absolute left-0 top-[13px] h-[3px] w-6 bg-white transition-transform duration-300 ${
                open ? '-translate-y-[6.5px] -rotate-45' : ''
              }`}
            />
          </span>
        </button>
      </div>

      {/* ---------- Mobile carbon drawer ---------- */}
      <AnimatePresence>
        {open ? (
          <>
            <motion.button
              type="button"
              aria-label="Close menu"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-16 z-40 bg-black/70 lg:hidden"
            />
            <motion.aside
              id="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Site menu"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
              className="carbon-dark fixed bottom-0 right-0 top-16 z-50 flex w-[min(86vw,360px)] flex-col overflow-y-auto border-l border-white/10 px-5 pb-[calc(1.5rem+env(safe-area-inset-bottom))] pt-6 lg:hidden"
            >
              <p className="telemetry-text mb-3 text-xs uppercase tracking-gantry text-ink-muted">Pit lane</p>
              <nav aria-label="Mobile" className="flex flex-col">
                {NAV_LINKS.map((link, i) => {
                  const active = isActive(link.href);
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 + i * 0.04 }}
                    >
                      <Link
                        href={link.href}
                        aria-current={active ? 'page' : undefined}
                        className={`tap-44 flex items-center justify-between border-b border-white/10 py-4 font-display text-2xl font-black uppercase italic tracking-broadcast ${
                          active ? 'text-racing' : 'text-white'
                        }`}
                      >
                        <span>{link.label}</span>
                        <span className="telemetry-text text-xs not-italic text-ink-muted">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>
              <div className="mt-auto flex flex-col gap-4 pt-8">
                <LiveBadge label="LIVE" messages={['UNSTOP REGISTRATION LIVE']} isStatic />
                <UnstopRedirectButton size="lg" source="drawer" className="w-full" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="tap-44 inline-flex items-center justify-center gap-2 text-sm text-ink-muted hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" /> Close menu
                </button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
