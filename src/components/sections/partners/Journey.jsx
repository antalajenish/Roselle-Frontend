'use client';

import { useRef } from 'react';
import useReveal from '@/hooks/useReveal';
import { DESKTOP, gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

const STEPS = [
  { title: 'Apply', text: 'Send a short enquiry with your goals and the kind of partnership you have in mind.' },
  { title: 'Discovery call', text: 'We meet, ask lots of questions and make sure the fit is right for both sides.' },
  { title: 'Co-create', text: 'Together we shape the plan, the creative and the measures of success.' },
  { title: 'Launch & grow', text: 'We go live, report honestly and keep improving with every round.' },
];

/** Partnership journey: four steps revealed in sequence along an animated connecting line. */
export default function Journey() {
  const ref = useRef(null);
  useReveal(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add({ isDesktop: DESKTOP, motion: MOTION_OK }, (ctx) => {
        const { isDesktop, motion } = ctx.conditions;
        if (!motion) return;
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: '[data-journey]',
            start: 'top 75%',
            end: isDesktop ? 'bottom 55%' : 'bottom 70%',
            scrub: 0.6,
          },
        });
        tl.fromTo('[data-journey-line]', isDesktop ? { scaleX: 0 } : { scaleY: 0 }, { scaleX: 1, scaleY: 1, ease: 'none', duration: STEPS.length });
        gsap.utils.toArray('[data-journey-step]', ref.current).forEach((step, i) => {
          tl.from(step.querySelector('[data-journey-dot]'), { scale: 0, duration: 0.3, ease: 'back.out(3)' }, i)
            .from(step.querySelector('[data-journey-body]'), { y: 30, autoAlpha: 0, duration: 0.6 }, i + 0.1);
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="journey" aria-labelledby="journey-title" className="pt-16 lg:pt-[128px]">
      <div className="container-site">
        <h2 id="journey-title" data-reveal="up" className="h-section text-center">
          Your partnership journey
        </h2>
        <p data-reveal="up" data-delay="0.1" className="mx-auto mt-4 max-w-[620px] text-center text-[15px] leading-[24px] md:text-[19px] md:leading-[30px]">
          Four simple steps from first hello to a partnership that keeps growing.
        </p>

        <ol data-journey className="relative mt-10 grid gap-10 pl-12 lg:mt-[72px] lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-14">
          {/* connecting line: vertical on mobile, horizontal on desktop */}
          <span aria-hidden="true" className="absolute bottom-2 left-[19px] top-2 w-[3px] rounded-full bg-pink-soft lg:bottom-auto lg:left-[20px] lg:right-[20px] lg:top-[19px] lg:h-[3px] lg:w-auto" />
          <span
            data-journey-line
            aria-hidden="true"
            className="absolute bottom-2 left-[19px] top-2 w-[3px] origin-top rounded-full bg-pink lg:bottom-auto lg:left-[20px] lg:right-[20px] lg:top-[19px] lg:h-[3px] lg:w-auto lg:origin-left"
          />
          {STEPS.map((s, i) => (
            <li key={s.title} data-journey-step className="relative">
              <span
                data-journey-dot
                className="absolute -left-12 top-0 grid h-10 w-10 place-items-center rounded-full bg-ink text-[15px] font-semibold text-white ring-[6px] ring-cream lg:-top-14 lg:left-0"
              >
                {i + 1}
              </span>
              <div data-journey-body className="rounded-[20px] bg-white p-6 lg:mt-6 lg:min-h-[210px]">
                <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-pink-strong">Step 0{i + 1}</p>
                <h3 className="mt-2 text-[22px] font-semibold tracking-[-0.02em] md:text-[26px]">{s.title}</h3>
                <p className="mt-3 text-[14px] leading-[22px] md:text-[16px] md:leading-[26px]">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
