'use client';

import { useRef } from 'react';
import Decor from '@/components/ui/Decor';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import useMouseParallax from '@/hooks/useMouseParallax';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

const FEATURES = [
  { n: '01', title: 'Shared goals', text: 'We agree on outcomes before a single asset is made, so everyone pulls in the same direction.' },
  { n: '02', title: 'One creative team', text: 'Strategists, writers, editors and producers work as an extension of your team.' },
  { n: '03', title: 'Honest reporting', text: 'Clear dashboards and monthly reviews show what worked and what we will try next.' },
  { n: '04', title: 'Long-term growth', text: 'Most partners stay for years because every campaign builds on the last.' },
];

const ILLU = [480, 520];

/** Better Together / More Than Collaboration: numbered feature cards + floating illustration. */
export default function BetterTogether() {
  const ref = useRef(null);
  const illuRef = useRef(null);
  useDecorAnimations(ref);
  useMouseParallax(illuRef);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-bt-head] > *', {
          y: 40,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 0.9,
          scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true },
        });
        gsap.utils.toArray('[data-bt-card]', ref.current).forEach((card, i) => {
          gsap
            .timeline({ scrollTrigger: { trigger: card, start: 'top 85%', once: true } })
            .from(card, { y: 60, autoAlpha: 0, duration: 0.9, delay: (i % 2) * 0.12 })
            .from(card.querySelector('[data-bt-num]'), { scale: 0.3, rotate: -25, autoAlpha: 0, duration: 0.7, ease: 'back.out(2.2)' }, '-=0.6');
        });
        gsap.from('[data-bt-illu]', {
          scale: 0.8,
          autoAlpha: 0,
          rotate: -6,
          duration: 1.2,
          scrollTrigger: { trigger: illuRef.current, start: 'top 80%', once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="better-together" aria-labelledby="bt-title" className="pt-16 lg:pt-[128px]">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_480px] lg:gap-16">
        <div>
          <div data-bt-head>
            <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-pink-strong md:text-[15px]">More than collaboration</p>
            <h2 id="bt-title" className="h-section mt-3">
              Better together.
            </h2>
            <p className="mt-4 max-w-[560px] text-[15px] leading-[24px] md:text-[19px] md:leading-[30px]">
              A partnership with Rosélle is more than a contract. It is a creative relationship built on trust, respect and
              a shared vision for success.
            </p>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:mt-12 lg:gap-6">
            {FEATURES.map((f) => (
              <article
                key={f.n}
                data-bt-card
                className="group rounded-[20px] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(31,57,44,0.45)]"
              >
                <span
                  data-bt-num
                  className="inline-grid h-12 w-12 place-items-center rounded-full bg-pink-soft text-[16px] font-semibold transition-colors duration-300 group-hover:bg-pink group-hover:text-white"
                >
                  {f.n}
                </span>
                <h3 className="mt-4 text-[20px] font-semibold tracking-[-0.02em] md:text-[24px]">{f.title}</h3>
                <p className="mt-2 text-[14px] leading-[22px] md:text-[16px] md:leading-[26px]">{f.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div ref={illuRef} className="relative mx-auto aspect-[480/520] w-full max-w-[380px] lg:max-w-none">
          <div data-bt-illu className="absolute inset-0">
            <Decor name="research" x={50} y={60} w={380} frame={ILLU} parallax="0.08" />
          </div>
          <Decor name="puzzle" x={0} y={300} w={130} frame={ILLU} float="16" rotate="12" mouse="24" />
          <Decor name="heart-1" x={360} y={40} w={110} frame={ILLU} float="14" rotate="-10" mouse="20" />
          <Decor name="figma" x={380} y={300} w={70} frame={ILLU} float="12" rotate="-14" mouse="16" />
          <Decor name="bulb-2" x={40} y={30} w={60} frame={ILLU} float="10" rotate="14" mouse="12" />
        </div>
      </div>
    </section>
  );
}
