'use client';

import { useCallback } from 'react';

/** Smoothly scrolls to an element id, respecting the sticky header and reduced motion. */
export default function useScrollTo(offset = 96) {
  return useCallback(
    (id, { focus = false } = {}) => {
      const el = document.getElementById(id);
      if (!el) return false;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
      if (focus) {
        const target = el.querySelector('input, select, textarea, button');
        window.setTimeout(() => target?.focus({ preventScroll: true }), reduce ? 0 : 700);
      }
      history.replaceState(null, '', `#${id}`);
      return true;
    },
    [offset]
  );
}
