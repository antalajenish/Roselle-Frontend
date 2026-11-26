'use client';

import Image from 'next/image';
import { useRef } from 'react';
import useReveal from '@/hooks/useReveal';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

export default function Charity() {
  const ref = useRef(null);
  useReveal(ref);

  // Gentle continuous drift of the icon pattern.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.to('[data-charity-icons]', { y: -10, x: 6, duration: 3.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="charity" aria-labelledby="charity-title" className="pt-16 lg:pt-[125px]">
      <div className="container-site grid gap-4 lg:grid-cols-2 lg:gap-8">
        <div data-reveal="left" className="relative order-2 overflow-hidden rounded-[16px] bg-[#ff60e6] lg:order-1 lg:h-[521px]">
          <div className="relative aspect-[586/325] overflow-hidden">
            <Image
              data-charity-icons
              src="/images/charity-icons.png"
              alt=""
              width={586}
              height={325}
              className="absolute inset-0 h-full w-full scale-[1.03] object-cover"
              sizes="(min-width: 1024px) 586px, 100vw"
            />
          </div>
          <p className="px-5 pb-6 pt-2 text-[13px] leading-[20px] md:text-[19px] md:leading-[32px] lg:px-14 lg:pb-0 lg:pt-0">
            We&apos;ve participated in events for children&apos;s education, health initiatives, and disaster relief.
            We&apos;re dedicated to ongoing involvement and exploring new opportunities.
          </p>
        </div>
        <div data-reveal="right" className="order-1 rounded-[16px] bg-white px-5 py-6 lg:order-2 lg:h-[521px] lg:px-14 lg:pt-[52px]">
          <h2 id="charity-title" className="text-[26px] font-semibold tracking-[-0.03em] md:text-[56px] md:leading-[68px]">
            Charity
          </h2>
          <p className="mt-4 max-w-[384px] text-[13px] leading-[20px] md:text-[19px] md:leading-[32px] lg:mt-[22px]">
            Our creative agency supports charities globally, using our skills in branding, marketing, and social media
            to make a positive impact on local communities and raise awareness about important causes.
          </p>
        </div>
      </div>
    </section>
  );
}
