'use client';

import { motion, useMotionValue, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';

export default function MotionCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 420, damping: 35, mass: 0.5 });
  const smoothY = useSpring(y, { stiffness: 420, damping: 35, mass: 0.5 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const sync = () => { setEnabled(media.matches); setVisible(false); };
    sync();
    media.addEventListener('change', sync);

    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType === 'touch') return;
      const target = event.target instanceof Element ? event.target : null;
      const nativeArea = target?.closest('input, textarea, select, [contenteditable="true"], dialog[open]');
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(!nativeArea);
      setInteractive(Boolean(target?.closest('a[href], button:not(:disabled), summary, [role="button"]')));
    };
    const hide = () => { setVisible(false); setPressed(false); };
    const leave = (event: PointerEvent) => { if (!event.relatedTarget) hide(); };
    const down = () => setPressed(true);
    const up = () => setPressed(false);
    const visibility = () => { if (document.hidden) hide(); };
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerout', leave);
    window.addEventListener('pointerdown', down);
    window.addEventListener('pointerup', up);
    window.addEventListener('blur', hide);
    window.addEventListener('scroll', hide, { passive: true });
    document.addEventListener('visibilitychange', visibility);
    return () => {
      media.removeEventListener('change', sync);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerout', leave);
      window.removeEventListener('pointerdown', down);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('blur', hide);
      window.removeEventListener('scroll', hide);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, [x, y]);

  if (!enabled) return null;
  return <motion.div className="motion-cursor" aria-hidden="true" style={{ x: smoothX, y: smoothY }}>
    <motion.span className="motion-cursor-ring" animate={{ opacity: visible ? 1 : 0, scale: pressed ? 0.72 : interactive ? 1.25 : 1 }} transition={{ duration: 0.2 }} />
  </motion.div>;
}

