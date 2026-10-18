'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export default function PageEntrance({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!root.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia(root.current);
    const context = gsap.context(() => {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.route-display .mask-line > span', { yPercent: 105, stagger: 0.12, duration: 1, ease: 'power3.out' });
        gsap.utils.toArray<HTMLElement>('[data-page-image]').forEach(image => {
          gsap.from(image, { clipPath: 'inset(0 0 100% 0)', y: 24, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: image, start: 'top 90%', once: true } });
        });
      });
    }, root);
    return () => { media.revert(); context.revert(); };
  }, []);
  return <div ref={root} className={`editorial-page ${className}`}>{children}</div>;
}
