'use client';

import { useEffect } from 'react';
import { useAnimate, useReducedMotion } from 'motion/react';

// App Router remounts templates on navigation. Opacity-only entry avoids
// transformed ancestors interfering with fixed ScrollTrigger pinning.
export default function Template({ children }: { children: React.ReactNode }) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const reduced = useReducedMotion();
  useEffect(() => {
    if (reduced || !scope.current) return;
    const entry = animate(scope.current, { opacity: [0.78, 1] }, { duration: 0.45 });
    return () => entry.stop();
  }, [animate, reduced, scope]);
  return <div ref={scope}>{children}</div>;
}
