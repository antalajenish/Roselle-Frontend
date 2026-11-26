'use client';

import { useRef } from 'react';
import PartnerCard from '@/components/shared/PartnerCard';
import { Underline } from '@/components/ui/Scribble';
import { ErrorState, EmptyState, SkeletonList } from '@/components/ui/StatusBlock';
import useApi from '@/hooks/useApi';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import useReveal from '@/hooks/useReveal';
import { endpoints } from '@/lib/api';
import { DESKTOP, gsap, MOTION_OK, ScrollTrigger, useGSAP } from '@/lib/gsap';

export default function PartnersPreview() {
  const ref = useRef(null);
  const trackRef = useRef(null);
  const { status, data, error, reload } = useApi(endpoints.partners);
  useReveal(ref);
  useDecorAnimations(ref);

  // Desktop: pin the section and scroll the partner track horizontally.
  useGSAP(
    () => {
      if (status !== 'success') return;
      const mm = gsap.matchMedia();
      const cards = gsap.utils.toArray('[data-reveal-item]', trackRef.current);

      mm.add(`${DESKTOP} and ${MOTION_OK}`, () => {
        const track = trackRef.current;
        const distance = () => {
          const left = track.getBoundingClientRect().left - gsap.getProperty(track, 'x');
          return Math.max(0, track.scrollWidth - (window.innerWidth - left) + 80);
        };

        gsap.from(cards, {
          x: 120,
          autoAlpha: 0,
          rotate: 3,
          stagger: 0.12,
          duration: 0.9,
          scrollTrigger: { trigger: ref.current, start: 'top 65%', once: true },
        });

        gsap.to(track, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: '[data-partners-card]',
            start: 'center center',
            end: () => `+=${distance()}`,
            scrub: 0.8,
            pin: ref.current.querySelector('[data-partners-pin]'),
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });
      });

      mm.add(`(max-width: 1023px) and ${MOTION_OK}`, () => {
        gsap.from(cards, {
          y: 40,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 0.8,
          scrollTrigger: { trigger: trackRef.current, start: 'top 85%', once: true },
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: ref, dependencies: [status] }
  );

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          '[data-partners-underline] [data-draw]',
          { strokeDasharray: 600, strokeDashoffset: 600 },
          {
            strokeDashoffset: 0,
            duration: 1.2,
            ease: 'power2.inOut',
            scrollTrigger: { trigger: '[data-partners-underline]', start: 'top 85%', once: true },
          }
        );
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="partners-preview" aria-labelledby="partners-preview-title" className="relative pt-14 lg:pt-0">
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden aspect-[1512/630] lg:block" aria-hidden="true">
        <img src="/images/contact-curve.png" alt="" className="h-auto w-full" data-parallax="0.08" />
      </div>

      <div data-partners-pin className="relative">
        <div className="container-site relative pt-0 lg:pt-[14px]">
          <h2 id="partners-preview-title" data-reveal="up" className="h-section mx-auto max-w-[330px] text-center md:max-w-[760px]">
            Contact us today to explore partnership{' '}
            <span className="relative inline-block">
              opportunities!
              <span data-partners-underline>
                <Underline className="-bottom-[0.18em] -left-[0.2em] h-[0.4em] w-[calc(100%+0.45em)]" strokeWidth={7} />
              </span>
            </span>
          </h2>

          <div
            data-partners-card
            className="relative mt-4 rounded-[16px] bg-white p-[14px] md:p-8 lg:mt-[51px] lg:flex lg:h-[340px] lg:items-center lg:rounded-[32px] lg:p-0"
          >
            <div className="lg:w-[668px] lg:shrink-0 lg:pl-[104px] lg:pr-[36px]" data-reveal="left">
              <h3 className="text-[22px] font-semibold tracking-[-0.03em] md:text-[36px] lg:text-[48px] lg:leading-[58px]">
                Partners:
              </h3>
              <p className="mt-3 text-[13px] leading-[20px] md:text-[19px] md:leading-[32px] lg:mt-5">
                Our creative agency forms strong partnerships with diverse businesses, from startups to global brands,
                based on trust, respect, and a shared vision for success.
              </p>
            </div>

            <div className="mt-4 lg:mt-0 lg:min-w-0 lg:flex-1 lg:self-stretch lg:[clip-path:inset(-60px_-100vw_-60px_0)]">
              {status === 'loading' && (
                <SkeletonList
                  count={2}
                  className="flex flex-col gap-3 lg:h-full lg:flex-row lg:items-center lg:gap-8"
                  itemClassName="h-[180px] w-full lg:h-[196px] lg:w-[404px] lg:shrink-0"
                />
              )}
              {status === 'error' && <ErrorState message={error?.message} onRetry={reload} className="lg:my-16 lg:mr-10" />}
              {status === 'empty' && <EmptyState message="No partners to show yet." className="lg:my-16 lg:mr-10" />}
              {status === 'success' && (
                <div
                  ref={trackRef}
                  className="flex flex-col gap-3 will-change-transform lg:h-full lg:flex-row lg:items-center lg:gap-8"
                >
                  {data.map((p, i) => (
                    <PartnerCard
                      key={p.id}
                      partner={p}
                      className={`lg:h-[196px] lg:w-[404px] lg:shrink-0 ${i > 1 ? 'max-lg:hidden' : ''}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
