'use client';

import { useRef } from 'react';
import Button from '@/components/ui/Button';
import useScrollTo from '@/hooks/useScrollTo';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/** "Ready to make your mark?" call-to-action card. */
export default function CtaBanner({ title = 'Ready to make your mark?', copy = 'Bring your next idea to life with Rosélle.', cta = 'Start a project', target = 'enquiry' }) {
  const ref = useRef(null);
  const scrollTo = useScrollTo();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
          .from('[data-cta-card]', { scale: 0.92, autoAlpha: 0, duration: 1, ease: 'power3.out' })
          .from('[data-cta-word]', { yPercent: 110, stagger: 0.05, duration: 0.8, ease: 'power4.out' }, '-=0.6')
          .from('[data-cta-copy]', { y: 20, autoAlpha: 0, duration: 0.6 }, '-=0.4')
          .from('[data-cta-btn]', { y: 20, scale: 0.8, autoAlpha: 0, duration: 0.7, ease: 'back.out(2)' }, '-=0.35');
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} aria-labelledby="cta-title" className="pt-16 lg:pt-[136px]">
      <div className="container-site">
        <div
          data-cta-card
          className="relative overflow-hidden rounded-[24px] bg-pink-soft px-5 py-12 text-center lg:h-[329px] lg:rounded-[32px] lg:py-0 lg:pt-[66px]"
        >
          <h2 id="cta-title" className="h-display relative text-[32px] leading-[38px] md:text-[56px] md:leading-[64px] lg:text-[64px] lg:leading-[70px]">
            {title.split(' ').map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
                <span data-cta-word className="inline-block">
                  {w}&nbsp;
                </span>
              </span>
            ))}
          </h2>
          <p data-cta-copy className="relative mt-4 text-[15px] md:text-[22px] lg:mt-[22px]">
            {copy}
          </p>
          <div data-cta-btn className="relative mt-6 lg:mt-[22px]">
            <Button
              href={`#${target}`}
              onClick={(e) => {
                if (scrollTo(target, { focus: true })) e.preventDefault();
              }}
              className="h-12 px-8 hover:scale-105"
            >
              {cta}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
