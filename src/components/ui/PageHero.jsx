'use client';

import { useRef } from 'react';
import Button from '@/components/ui/Button';
import Eyebrow from '@/components/ui/Eyebrow';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import useMouseParallax from '@/hooks/useMouseParallax';
import useScrollTo from '@/hooks/useScrollTo';
import { cn } from '@/lib/cn';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/**
 * Inner-page hero (How We Work, Partners): eyebrow, two-line display title, copy and a CTA
 * that smoothly scrolls to a target section. `decor` renders floating decorative elements.
 */
export default function PageHero({ eyebrow, lines, copy, cta, ctaTarget = 'enquiry', decor, id, className }) {
  const ref = useRef(null);
  const scrollTo = useScrollTo();
  useDecorAnimations(ref);
  useMouseParallax(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ delay: 0.2, defaults: { ease: 'power4.out' } })
          .from('[data-ph-eyebrow]', { y: 20, autoAlpha: 0, duration: 0.7 })
          .from('[data-ph-word]', { yPercent: 115, rotate: 3, stagger: 0.08, duration: 1.1 }, '-=0.4')
          .from('[data-ph-copy]', { y: 24, autoAlpha: 0, duration: 0.8 }, '-=0.7')
          .from('[data-ph-cta]', { y: 24, scale: 0.9, autoAlpha: 0, duration: 0.8, ease: 'back.out(1.7)' }, '-=0.55')
          .from('[data-ph-decor]', { scale: 0, rotate: -30, autoAlpha: 0, stagger: 0.08, duration: 1, ease: 'back.out(1.6)' }, 0.3);
      });
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn('relative overflow-hidden pb-4 pt-10 text-center lg:pb-0 lg:pt-[66px]', className)}
    >
      {decor && <div className="pointer-events-none absolute inset-0" aria-hidden="true">{decor}</div>}
      <div className="container-site relative">
        <Eyebrow data-ph-eyebrow>{eyebrow}</Eyebrow>
        <h1
          id={`${id}-title`}
          className="h-display mt-4 text-[44px] leading-[48px] md:text-[80px] md:leading-[86px] lg:mt-[20px] lg:text-[100px] lg:leading-[98px] lg:tracking-[-0.03em]"
        >
          {lines.map((line) => (
            <span key={line} className="block">
              {line.split(' ').map((w, i) => (
                <span key={i} className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-top">
                  <span data-ph-word className="inline-block">
                    {w}
                    {' '}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>
        <p
          data-ph-copy
          className="mx-auto mt-5 max-w-[340px] text-[15px] leading-[22px] md:max-w-[790px] md:text-[20px] md:leading-[32px] lg:mt-[26px]"
        >
          {copy}
        </p>
        <div data-ph-cta className="mt-6 lg:mt-[26px]">
          <Button
            href={`#${ctaTarget}`}
            onClick={(e) => {
              if (scrollTo(ctaTarget, { focus: true })) e.preventDefault();
            }}
            className="h-12 px-8"
          >
            {cta}
          </Button>
        </div>
      </div>
    </section>
  );
}
