import Link from 'next/link';
import Logo from '@/components/ui/Logo';
import UnstopRedirectButton from '@/components/ui/UnstopRedirectButton';
import { NAV_LINKS } from '@/data/navLinks';
import { contactInfo, eventInfo } from '@/data/fallbackData';

export default function Footer() {
  return (
    <footer className="relative mt-8 bg-asphalt-deep pb-24 lg:pb-0">
      {/* chequered pit-lane border */}
      <div aria-hidden="true" className="checkered h-3 w-full opacity-80" />
      <div className="container-race px-4 py-14 sm:px-6 lg:px-10">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-sm text-base text-ink-soft">{eventInfo.subtitle}</p>
            <p className="telemetry-text mt-4 text-xs uppercase tracking-wider text-ink-muted">
              {eventInfo.venue}
            </p>
          </div>

          <nav aria-label="Footer">
            <h3 className="mb-4 font-display text-sm tracking-gantry text-white">Quick links</h3>
            <ul className="space-y-1">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="tap-44 inline-flex items-center text-ink-soft transition-colors hover:text-racing"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="mb-4 font-display text-sm tracking-gantry text-white">Pit wall</h3>
            <p className="text-ink-soft">{contactInfo.responseTime}</p>
            <Link
              href="/contact"
              className="tap-44 mt-2 inline-flex items-center text-drs underline-offset-4 hover:underline"
            >
              Open a transmission
            </Link>
            <p className="telemetry-text mt-3 break-all text-xs text-ink-muted">{contactInfo.email}</p>
          </div>

          <div>
            <h3 className="mb-4 font-display text-sm tracking-gantry text-white">Grab your seat</h3>
            <p className="mb-5 text-ink-soft">Registration lives on Unstop. No accounts needed here.</p>
            <UnstopRedirectButton source="footer" />
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-none">&copy; 2027 CodeHunt. All rights reserved.</p>
          <p className="max-w-none">
            An independent student competition. Not affiliated with any motorsport governing body, series or team.
          </p>
        </div>
      </div>
    </footer>
  );
}
