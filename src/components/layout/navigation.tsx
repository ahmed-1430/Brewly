'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { navigation } from '@/data/content';
import Brand from './brand';

export default function Navigation({ officialLogo = false }: { officialLogo?: boolean }) {
  const pathname = usePathname();
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 768px)');
    const closeOnDesktop = () => { if (wide.matches) dialog.current?.close(); };
    wide.addEventListener('change', closeOnDesktop);
    return () => {
      wide.removeEventListener('change', closeOnDesktop);
      document.body.classList.remove('navigation-open');
    };
  }, []);

  function openMenu() {
    dialog.current?.showModal();
    trigger.current?.setAttribute('aria-expanded', 'true');
    document.body.classList.add('navigation-open');
  }

  function closeMenu() { dialog.current?.close(); }

  function restoreFocus() {
    document.body.classList.remove('navigation-open');
    trigger.current?.setAttribute('aria-expanded', 'false');
    trigger.current?.focus();
  }

  return <header className={"site-header cinematic-header" + (pathname === '/' ? ' landing-header' : '')}>
    <Link href="/" className="brand" aria-label="Brewly home"><Brand officialLogo={officialLogo} /></Link>
    <nav aria-label="Main navigation" className="desktop-nav">
      {navigation.map(item => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>{item.label}</Link>)}
    </nav>
    <Link className="header-cta" href="/contact">Find your moment <ArrowUpRight size={16} aria-hidden="true" /></Link>
    <button ref={trigger} className="mobile-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-navigation" onClick={openMenu}><span>Menu</span><Menu size={20} aria-hidden="true" /></button>
    <dialog id="mobile-navigation" className="mobile-dialog" ref={dialog} aria-label="Navigation" onClose={restoreFocus} onClick={event => { if (event.target === event.currentTarget) closeMenu(); }}>
      <div className="mobile-dialog-heading"><span className="brand"><Brand officialLogo={officialLogo} /></span><button className="mobile-close" onClick={closeMenu} aria-label="Close navigation"><X aria-hidden="true" /></button></div>
      <nav aria-label="Mobile navigation">{navigation.map((item, index) => <Link key={item.href} href={item.href} aria-current={pathname === item.href ? 'page' : undefined} onClick={closeMenu}><small>0{index + 1}</small>{item.label}</Link>)}</nav>
      
    </dialog>
    <noscript><nav className="no-script-nav" aria-label="Mobile navigation">{navigation.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav></noscript>
  </header>;
}






