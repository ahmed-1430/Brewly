import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { navigation } from '@/data/content';
import Brand from './brand';

export default function Footer({ officialLogo = false }: { officialLogo?: boolean }) {
  return <footer className="site-footer footer-editorial">
    <div className="footer-invitation">
      <h2>Stay a little<br /><em>longer.</em></h2><div className="footer-cup" aria-hidden="true"><Image src="/images/coffee-cup.png" alt="" width={1667} height={2000} sizes="(max-width:767px) 25vw, 240px" /></div>

    </div>
    <nav className="footer-index" aria-label="Footer navigation">
      {navigation.map((item, index) => <Link href={item.href} key={item.href}><span className="footer-link-number" aria-hidden="true">0{index + 1}</span><span>{item.label}</span><ArrowUpRight size={16} strokeWidth={1.3} aria-hidden="true" /></Link>)}
    </nav>
    <Link className="brand footer-signature" href="/" aria-label="Brewly home"><Brand officialLogo={officialLogo} sizes="86vw" /></Link>
    <div className="footer-colophon"><span>&copy; {new Date().getFullYear()} Brewly</span><span>Coffee. A ritual.</span><Link href="/contact">Let&apos;s talk <ArrowUpRight size={12} aria-hidden="true" /></Link></div>
  </footer>;
}



