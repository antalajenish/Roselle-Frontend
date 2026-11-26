'use client';

import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/**
 * Staggered entrance for API-driven lists once their data has loaded.
 * Runs when `ready` flips to true, scoped + cleaned up by useGSAP.
 */
export default function useListReveal(
  scopeRef,
  ready,
  { selector = '[data-reveal-item]', from = { y: 40, autoAlpha: 0 }, stagger = 0.1, start = 'top 85%' } = {}
) {
  useGSAP(
    () => {
      if (!ready) return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const items = gsap.utils.toArray(selector, scopeRef.current);
        if (!items.length) return;
        gsap.from(items, {
          ...from,
          duration: 0.8,
          stagger,
          ease: 'power3.out',
          scrollTrigger: { trigger: scopeRef.current, start, once: true },
        });
      });
    },
    { scope: scopeRef, dependencies: [ready] }
  );
}
