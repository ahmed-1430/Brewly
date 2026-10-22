'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();

  useEffect(() => {
    const update = () => setVisible(window.scrollY > Math.min(window.innerHeight * 0.75, 600));
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [pathname]);

  function returnToTop() {
    window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' });
    // Give keyboard users a useful reading position when the floating button disappears.
    const heading = document.querySelector<HTMLElement>('main h1');
    if (heading) {
      heading.setAttribute('tabindex', '-1');
      heading.focus({ preventScroll: true });
      heading.addEventListener('blur', () => heading.removeAttribute('tabindex'), { once: true });
    }
  }

  return <AnimatePresence>{visible && <motion.button type="button" className="back-to-top" aria-label="Back to top" title="Back to top" onClick={returnToTop} initial={{ opacity: 0, y: reduced ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: reduced ? 0 : 12 }} transition={{ duration: reduced ? 0 : 0.25 }}><ArrowUp size={20} strokeWidth={1.4} aria-hidden="true" /></motion.button>}</AnimatePresence>;
}
