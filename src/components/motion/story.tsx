'use client';

import { motion, useReducedMotion } from 'motion/react';

export function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  return <motion.div className={className} initial={false} whileInView={reduced ? {} : { y: [25, 0], opacity: [0.5, 1] }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>;
}
