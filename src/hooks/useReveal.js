'use client';

import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

const FROM = {
  up: { y: 48, autoAlpha: 0 },
  down: { y: -48, autoAlpha: 0 },
  left: { x: -64, autoAlpha: 0 },
  right: { x: 64, autoAlpha: 0 },
  scale: { scale: 0.88, autoAlpha: 0 },
  fade: { autoAlpha: 0 },
  clip: { clipPath: 'inset(0 0 100% 0)', y: 24, autoAlpha: 0 },
};

/**
 * Scroll-triggered reveals for a section.
 *  - [data-reveal="up|left|right|scale|fade|clip"]  single element
 *  - [data-reveal-group] > [data-reveal-item]        staggered children
 * Optional data-delay on any element. Reduced motion users see content immediately.
 */
export default function useReveal(scopeRef, { start = 'top 82%', dependencies = [] } = {}) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const scope = scopeRef.current;

        gsap.utils.toArray('[data-reveal]', scope).forEach((el) => {
          const from = FROM[el.dataset.reveal] || FROM.up;
          gsap.from(el, {
            ...from,
            duration: 1,
            delay: Number(el.dataset.delay) || 0,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start, once: true },
          });
        });

        gsap.utils.toArray('[data-reveal-group]', scope).forEach((group) => {
          const items = group.querySelectorAll('[data-reveal-item]');
          if (!items.length) return;
          const from = FROM[group.dataset.revealGroup] || FROM.up;
          gsap.from(items, {
            ...from,
            duration: 0.9,
            stagger: Number(group.dataset.stagger) || 0.12,
            delay: Number(group.dataset.delay) || 0,
            ease: 'power3.out',
            scrollTrigger: { trigger: group, start, once: true },
          });
        });
      });
    },
    { scope: scopeRef, dependencies, revertOnUpdate: true }
  );
}
