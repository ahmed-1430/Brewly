import type { Metadata } from 'next';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Navigation from '@/components/layout/navigation';
import Footer from '@/components/layout/footer';
import MotionCursor from '@/components/motion/cursor';
import BackToTop from '@/components/motion/back-to-top';
import './globals.css';
import './recovery.css';

export const metadata: Metadata = {
  title: { default: 'Brewly | A slower kind of coffee', template: '%s | Brewly' },
  description: 'Discover Brewly: a considered coffee experience shaped by quiet moments, thoughtful craft and warm hospitality.',
  icons: { icon: [{ url: '/brand/favicon.svg', type: 'image/svg+xml' }, { url: '/brand/favicon-32.png', sizes: '32x32', type: 'image/png' }], apple: '/brand/apple-touch-icon.png' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const officialLogo = existsSync(join(process.cwd(), 'public/brand/brewly-logo.jpg'));
  return <html lang="en" data-scroll-behavior="smooth"><body>
    <a className="skip-link" href="#main">Skip to content</a>
    <Navigation officialLogo={officialLogo} />
    <main id="main">{children}</main>
    <Footer officialLogo={officialLogo} />
    <MotionCursor />
    <BackToTop />
  </body></html>;
}


