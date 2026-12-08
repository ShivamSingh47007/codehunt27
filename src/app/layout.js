import { Titillium_Web, Orbitron, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import MobileStickyCTA from '@/components/layout/MobileStickyCTA';
import ScrollTrackBar from '@/components/animations/ScrollTrackBar';
import RpmTachometer from '@/components/animations/RpmTachometer';

const titillium = Titillium_Web({
  subsets: ['latin'],
  weight: ['400', '600', '700', '900'],
  style: ['normal'],
  variable: '--font-titillium',
  display: 'swap',
});

const orbitron = Orbitron({
  subsets: ['latin'],
  weight: ['700', '800', '900'],
  variable: '--font-orbitron',
  display: 'swap',
});

const jetbrains = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['500', '700'],
  variable: '--font-mono',
  display: 'swap',
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'CodeHunt 2027 | The Formula 1 Style Coding Grand Prix',
    template: '%s | CodeHunt 2027',
  },
  description:
    'CodeHunt 2027 is a Formula 1 themed 36-hour coding competition. Pick your track, qualify, sprint and race for the podium. Register on Unstop.',
  openGraph: {
    title: 'CodeHunt 2027 - Lights out. Code on.',
    description: 'A motorsport-themed coding Grand Prix. Register on Unstop.',
    type: 'website',
    siteName: 'CodeHunt 2027',
  },
  robots: { index: true, follow: true },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0B0C10',
  colorScheme: 'dark',
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${titillium.variable} ${orbitron.variable} ${jetbrains.variable}`}
    >
      <body className="overflow-x-hidden">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:bg-racing focus:px-4 focus:py-2 focus:font-bold focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <ScrollTrackBar />
        <main id="main" className="relative overflow-x-hidden">
          {children}
        </main>
        <Footer />
        <MobileStickyCTA />
        <RpmTachometer />
      </body>
    </html>
  );
}
