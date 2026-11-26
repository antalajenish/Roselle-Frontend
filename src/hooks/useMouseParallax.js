'use client';

import { useEffect } from 'react';
import { gsap } from '@/lib/gsap';

/**
 * Moves every `[data-mouse]` element inside `scopeRef` towards the pointer.
 * data-mouse="20" means a max offset of 20px. Desktop pointers only; disabled for reduced motion.
 */
export default function useMouseParallax(scopeRef) {
  useEffect(() => {
    const scope = scopeRef.current;
    if (!scope) return undefined;
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    const items = [...scope.querySelectorAll('[data-mouse]')].map((el) => ({
      strength: Number(el.dataset.mouse) || 15,
      x: gsap.quickTo(el, 'x', { duration: 1.2, ease: 'power3.out' }),
      y: gsap.quickTo(el, 'y', { duration: 1.2, ease: 'power3.out' }),
    }));

    const onMove = (e) => {
      const rect = scope.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      items.forEach((i) => {
        i.x(nx * i.strength * 2);
        i.y(ny * i.strength * 2);
      });
    };
    const onLeave = () => items.forEach((i) => (i.x(0), i.y(0)));

    scope.addEventListener('pointermove', onMove);
    scope.addEventListener('pointerleave', onLeave);
    return () => {
      scope.removeEventListener('pointermove', onMove);
      scope.removeEventListener('pointerleave', onLeave);
    };
  }, [scopeRef]);
}
