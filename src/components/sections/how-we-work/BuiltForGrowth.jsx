'use client';

import { useRef } from 'react';
import Image from 'next/image';
import useReveal from '@/hooks/useReveal';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

const BENEFITS = [
  { n: '01', title: 'Clear strategy', text: 'Audience insights, positioning and a creative direction aligned with your goals.', icon: 'bulb-sm' },
  { n: '02', title: 'Creative content', text: 'Visual assets, storytelling and multimedia tailored to your platforms.', icon: 'yt-2' },
  { n: '03', title: 'Continuous learning', text: 'Review results, gather feedback and refine the work together.', icon: 'heart-2' },
];

export default function BuiltForGrowth() {
  const ref = useRef(null);
  useReveal(ref);
  useDecorAnimations(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-benefit]', {
          y: 80,
          rotate: (i) => (i - 1) * 4,
          autoAlpha: 0,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '[data-benefits]', start: 'top 80%', once: true },
        });
        gsap.from('[data-benefit-num]', {
          textContent: 0,
          snap: { textContent: 1 },
          duration: 1.2,
          stagger: 0.15,
          scrollTrigger: { trigger: '[data-benefits]', start: 'top 80%', once: true },
          onUpdate() {
            this.targets().forEach((t) => (t.textContent = String(Math.round(Number(t.textContent))).padStart(2, '0')));
          },
        });
      });

      // Icon hover: pop + wiggle
      const cleanups = gsap.utils.toArray('[data-benefit]', ref.current).map((card) => {
        const icon = card.querySelector('[data-benefit-icon]');
        const enter = () => gsap.to(icon, { scale: 1.25, rotate: 15, duration: 0.5, ease: 'back.out(3)' });
        const leave = () => gsap.to(icon, { scale: 1, rotate: 0, duration: 0.5, ease: 'power3.out' });
        card.addEventListener('mouseenter', enter);
        card.addEventListener('mouseleave', leave);
        return () => {
          card.removeEventListener('mouseenter', enter);
          card.removeEventListener('mouseleave', leave);
        };
      });
      return () => cleanups.forEach((fn) => fn());
    },
    { scope: ref }
  );

  return (
    <section ref={ref} aria-labelledby="growth-title" className="relative pt-16 lg:pt-[154px]">
      <img
        src="/images/wave.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden w-[33.86%] lg:block"
        data-parallax="0.3"
      />
      <div className="container-site">
        <h2 id="growth-title" data-reveal="up" className="h-section text-center">
          Built for your growth.
        </h2>
        <div data-benefits className="mt-8 grid gap-4 md:grid-cols-3 md:gap-8 lg:mt-[42px]">
          {BENEFITS.map((b) => (
            <article
              key={b.n}
              data-benefit
              className="group relative self-start rounded-[24px] bg-white p-6 transition-shadow duration-300 hover:shadow-[0_24px_48px_-28px_rgba(31,57,44,0.45)] lg:p-8"
            >
              <div className="flex items-start justify-between">
                <span data-benefit-num className="text-[18px] font-medium tabular-nums md:text-[22px]">
                  {b.n}
                </span>
                <Image
                  data-benefit-icon
                  src={`/images/${b.icon}.png`}
                  alt=""
                  width={48}
                  height={48}
                  className="h-10 w-10 object-contain opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              </div>
              <h3 className="mt-5 text-[24px] font-semibold tracking-[-0.02em] md:text-[28px] lg:mt-[26px] lg:text-[32px] lg:leading-[38px]">
                {b.title}
              </h3>
              <p className="mt-4 text-[15px] leading-[24px] md:text-[19px] md:leading-[29px] lg:mt-[26px]">{b.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
