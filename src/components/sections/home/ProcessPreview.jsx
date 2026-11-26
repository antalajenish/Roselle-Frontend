'use client';

import { useRef } from 'react';
import StepFigure from '@/components/shared/StepFigure';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { PROCESS_STEPS } from '@/lib/process';
import { cn } from '@/lib/cn';

// Desktop offsets taken from the design (relative to the 1192px container).
const LAYOUT = [
  { text: 'lg:col-start-1 lg:pl-[108px] lg:pr-[60px]', fig: 'lg:col-start-2 lg:row-start-1 lg:ml-[31px] lg:mt-[92px] lg:w-[371px]' },
  { text: 'lg:col-start-2 lg:pl-[39px] lg:pr-[90px]', fig: 'lg:col-start-1 lg:row-start-1 lg:ml-[84px] lg:mt-[92px] lg:w-[483px]' },
  { text: 'lg:col-start-1 lg:pl-[88px] lg:pr-[150px]', fig: 'lg:col-start-2 lg:row-start-1 lg:ml-[16px] lg:mt-[20px] lg:w-[424px]' },
];

export default function ProcessPreview({ showWave = true }) {
  const ref = useRef(null);
  useDecorAnimations(ref);

  // Each step: heading, copy and photo animate in sync, alternating direction.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.utils.toArray('[data-step]', ref.current).forEach((step, i) => {
          const dir = i % 2 === 0 ? 1 : -1;
          const tl = gsap.timeline({ scrollTrigger: { trigger: step, start: 'top 75%', once: true } });
          tl.from(step.querySelector('[data-step-num]'), { scale: 0, rotate: -30, autoAlpha: 0, duration: 0.6, ease: 'back.out(2)' })
            .from(step.querySelector('[data-step-title]'), { x: -60 * dir, autoAlpha: 0, duration: 0.8 }, '<0.1')
            .from(step.querySelector('[data-step-text]'), { y: 30, autoAlpha: 0, duration: 0.8 }, '<0.15')
            .from(
              step.querySelector('[data-step-fig]'),
              { x: 80 * dir, autoAlpha: 0, clipPath: 'inset(100% 0 0 0)', duration: 1.1, ease: 'power3.out' },
              0
            )
            .from(step.querySelectorAll('[data-step-prop]'), { scale: 0, autoAlpha: 0, stagger: 0.1, duration: 0.7, ease: 'back.out(2)' }, '-=0.5');
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="how-we-work-preview" aria-label="How we work" className="relative pt-14 lg:pt-[116px]">
      {showWave && (
      <img
        src="/images/wave.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden w-[33.86%] lg:block"
        data-parallax="0.3"
      />
      )}
      <div className="container-site flex flex-col gap-14 lg:gap-[66px]">
        {PROCESS_STEPS.map((step, i) => (
          <article key={step.id} data-step className="grid grid-cols-1 lg:grid-cols-2">
            <div className={cn('lg:row-start-1', LAYOUT[i].text)}>
              <h3 data-step-title className="text-[24px] font-semibold leading-[30px] tracking-[-0.03em] md:text-[40px] md:leading-[48px] lg:whitespace-nowrap">
                <span data-step-num className="inline-block">
                  {step.number}#
                </span>{' '}
                {step.title}
              </h3>
              <p data-step-text className="mt-4 max-w-[400px] text-[14px] leading-[21px] md:text-[19px] md:leading-[32px] lg:mt-[22px]">
                {step.text}
              </p>
            </div>
            <div data-step-fig className={cn('mx-auto mt-12 w-[72%] max-w-[300px] lg:mx-0 lg:max-w-none', LAYOUT[i].fig)}>
              <StepFigure step={step} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
