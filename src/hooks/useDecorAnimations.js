'use client';

import { gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

/**
 * Applies continuous decorative motion to elements inside `scopeRef`:
 *  - [data-float]          gentle looping float + rotation (timing varies per element)
 *  - [data-parallax="0.2"] scroll-linked vertical parallax
 *  - [data-spin]           slow continuous rotation
 * Everything is scoped to a gsap.context via useGSAP, so it is reverted on unmount,
 * and nothing runs when the user prefers reduced motion.
 */
export default function useDecorAnimations(scopeRef) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('[data-float]', scopeRef.current).forEach((el, i) => {
          const amp = Number(el.dataset.float) || 12;
          const dir = i % 2 === 0 ? 1 : -1;
          gsap.to(el, {
            y: `+=${amp * dir}`,
            rotation: (el.dataset.rotate ? Number(el.dataset.rotate) : 6) * dir,
            duration: 2.4 + ((i * 0.37) % 1.6),
            delay: (i * 0.21) % 1,
            ease: 'sine.inOut',
            yoyo: true,
            repeat: -1,
          });
        });

        gsap.utils.toArray('[data-spin]', scopeRef.current).forEach((el, i) => {
          gsap.to(el, {
            rotation: i % 2 ? -360 : 360,
            duration: Number(el.dataset.spin) || 30,
            ease: 'none',
            repeat: -1,
          });
        });

        gsap.utils.toArray('[data-parallax]', scopeRef.current).forEach((el) => {
          const speed = Number(el.dataset.parallax) || 0.15;
          gsap.fromTo(
            el,
            { yPercent: -speed * 50 },
            {
              yPercent: speed * 50,
              ease: 'none',
              scrollTrigger: {
                trigger: el.closest('section') || el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
        ScrollTrigger.refresh();
      });
    },
    { scope: scopeRef }
  );
}
