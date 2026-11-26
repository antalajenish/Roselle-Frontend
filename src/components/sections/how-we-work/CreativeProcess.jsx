'use client';

import { useRef, useState } from 'react';
import Eyebrow from '@/components/ui/Eyebrow';
import StepFigure from '@/components/shared/StepFigure';
import ProcessPreview from '@/components/sections/home/ProcessPreview';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import { DESKTOP, gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { PROCESS_STEPS } from '@/lib/process';
import { cn } from '@/lib/cn';

/**
 * Desktop: the section is pinned and each scroll segment swaps the text, photo and props
 * in sync, with a progress rail. Mobile / reduced motion: vertical scroll-reveal list.
 */
function PinnedProcess() {
  const ref = useRef(null);
  const [active, setActive] = useState(0);
  useDecorAnimations(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        const texts = gsap.utils.toArray('[data-p-text]');
        const figs = gsap.utils.toArray('[data-p-fig]');
        gsap.set([...texts.slice(1), ...figs.slice(1)], { autoAlpha: 0 });

        const tl = gsap.timeline({
          defaults: { ease: 'power2.inOut', duration: 1 },
          scrollTrigger: {
            trigger: ref.current,
            start: 'top top',
            end: () => `+=${window.innerHeight * (PROCESS_STEPS.length - 0.2)}`,
            pin: true,
            scrub: 0.6,
            snap: { snapTo: 'labels', duration: { min: 0.2, max: 0.6 }, ease: 'power1.inOut' },
            onUpdate: (self) => setActive(Math.min(PROCESS_STEPS.length - 1, Math.round(self.progress * (PROCESS_STEPS.length - 1)))),
          },
        });

        tl.addLabel('s0');
        tl.to('[data-p-progress]', { scaleY: 1, ease: 'none', duration: PROCESS_STEPS.length * 1.4 - 1.4 }, 0);
        for (let i = 1; i < PROCESS_STEPS.length; i += 1) {
          const at = (i - 1) * 1.4 + 0.2;
          tl.to(texts[i - 1], { yPercent: -30, autoAlpha: 0 }, at)
            .to(figs[i - 1], { xPercent: i % 2 ? -20 : 20, rotate: i % 2 ? -6 : 6, scale: 0.85, autoAlpha: 0 }, at)
            .fromTo(texts[i], { yPercent: 30, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1 }, at + 0.35)
            .fromTo(
              figs[i],
              { xPercent: i % 2 ? 20 : -20, rotate: i % 2 ? 6 : -6, scale: 0.85, autoAlpha: 0 },
              { xPercent: 0, rotate: 0, scale: 1, autoAlpha: 1 },
              at + 0.35
            )
            .fromTo(figs[i].querySelectorAll('[data-step-prop]'), { scale: 0 }, { scale: 1, ease: 'back.out(2)', stagger: 0.1 }, at + 0.8)
            .addLabel(`s${i}`, at + 1.2);
        }
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="relative flex h-screen min-h-[700px] items-center overflow-hidden">
      <div className="container-site grid grid-cols-[72px_1fr_1fr] items-center gap-8">
        {/* progress rail */}
        <div className="flex h-[360px] flex-col items-center gap-0" aria-hidden="true">
          <div className="relative w-[3px] flex-1 rounded-full bg-pink-soft">
            <div data-p-progress className="absolute inset-0 origin-top scale-y-0 rounded-full bg-pink" />
          </div>
        </div>

        <div className="relative h-[420px]">
          <Eyebrow className="absolute left-0 top-0 text-pink-strong">Our creative process</Eyebrow>
          {PROCESS_STEPS.map((s, i) => (
            <article key={s.id} data-p-text className="absolute inset-x-0 top-[70px]" aria-hidden={active !== i}>
              <p className="text-[120px] font-semibold leading-none tracking-[-0.05em] text-pink-soft">0{s.number}</p>
              <h3 className="mt-2 text-[40px] font-semibold leading-[48px] tracking-[-0.03em]">
                {s.number}# {s.title}
              </h3>
              <p className="mt-[22px] max-w-[440px] text-[19px] leading-[32px]">{s.text}</p>
            </article>
          ))}
        </div>

        <div className="relative h-[520px]">
          {PROCESS_STEPS.map((s) => (
            <div key={s.id} data-p-fig className="absolute inset-0 flex items-center justify-center">
              <StepFigure step={s} className="h-full max-h-[500px]" />
            </div>
          ))}
        </div>
      </div>

      <ol className="absolute bottom-10 left-1/2 flex -translate-x-1/2 gap-3" aria-label="Process steps">
        {PROCESS_STEPS.map((s, i) => (
          <li
            key={s.id}
            className={cn(
              'rounded-full px-4 py-1.5 text-[14px] font-medium transition-colors duration-300',
              active === i ? 'bg-ink text-white' : 'bg-white text-ink'
            )}
            aria-current={active === i ? 'step' : undefined}
          >
            {s.number}. {s.title.replace(':', '')}
          </li>
        ))}
      </ol>
    </div>
  );
}

export default function CreativeProcess() {
  return (
    <section id="process" aria-label="Our creative process" className="relative">
      {/* Pinned experience for desktop with motion allowed */}
      <div className="hidden lg:motion-safe:block">
        <PinnedProcess />
      </div>
      {/* Vertical scroll-reveal alternative (mobile, tablet, reduced motion) */}
      <div className="lg:motion-safe:hidden">
        <ProcessPreview showWave={false} />
      </div>
    </section>
  );
}
