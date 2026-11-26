'use client';

import { useRef } from 'react';
import { useDispatch } from 'react-redux';
import Button from '@/components/ui/Button';
import Decor from '@/components/ui/Decor';
import { Check } from '@/components/ui/Icons';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import useScrollTo from '@/hooks/useScrollTo';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { addInterest } from '@/store/slices/collaborationSlice';
import { cn } from '@/lib/cn';

const COLUMNS = [
  {
    id: 'brands',
    eyebrow: 'For brands',
    title: 'Reach the audiences that matter.',
    points: ['Strategy grounded in audience research', 'Creators matched to your values', 'Campaigns measured against clear goals'],
    cta: 'Partner as a brand',
    interest: 'brand-partnership',
    tone: 'bg-pink',
  },
  {
    id: 'creators',
    eyebrow: 'For creators',
    title: 'Grow with work you are proud of.',
    points: ['Briefs that respect your voice', 'Fair, transparent fees', 'Support from strategists, editors and producers'],
    cta: 'Join as a creator',
    interest: 'creator-collaboration',
    tone: 'bg-white',
  },
];

const FRAME = [1512, 700];

/** Brands & Creators: columns reveal from opposite directions; CTAs preselect an interest. */
export default function BrandsCreators() {
  const ref = useRef(null);
  const dispatch = useDispatch();
  const scrollTo = useScrollTo();
  useDecorAnimations(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: 'top 70%', once: true } });
        tl.from('[data-bc="brands"]', { xPercent: -30, rotate: -3, autoAlpha: 0, duration: 1.1 })
          .from('[data-bc="creators"]', { xPercent: 30, rotate: 3, autoAlpha: 0, duration: 1.1 }, '<')
          .from('[data-bc-point]', { x: -20, autoAlpha: 0, stagger: 0.06, duration: 0.5 }, '-=0.5');
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="brands-creators" aria-labelledby="bc-title" className="relative overflow-hidden pt-16 lg:pt-[128px]">
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden aspect-[1512/700] lg:block">
        <Decor name="hand-left" x={0} y={40} frame={FRAME} parallax="0.25" className="opacity-90" />
        <Decor name="hand-right" x={1199} y={210} frame={FRAME} parallax="-0.25" className="opacity-90" />
      </div>
      <div className="container-site relative">
        <h2 id="bc-title" className="h-section text-center">
          Brands &amp; creators
        </h2>
        <p className="mx-auto mt-4 max-w-[640px] text-center text-[15px] leading-[24px] md:text-[19px] md:leading-[30px]">
          Two sides of every great collaboration. Whichever side you are on, we make the partnership feel effortless.
        </p>
        <div className="mx-auto mt-8 grid max-w-[1000px] gap-4 md:grid-cols-2 md:gap-8 lg:mt-[56px]">
          {COLUMNS.map((c) => (
            <article key={c.id} data-bc={c.id} className={cn('flex flex-col rounded-[24px] p-6 lg:p-10', c.tone)}>
              <p className="text-[13px] font-medium uppercase tracking-[0.06em] md:text-[15px]">{c.eyebrow}</p>
              <h3 className="mt-3 text-[26px] font-semibold leading-[32px] tracking-[-0.03em] md:text-[36px] md:leading-[42px]">{c.title}</h3>
              <ul className="mt-6 flex flex-col gap-3">
                {c.points.map((p) => (
                  <li key={p} data-bc-point className="flex items-start gap-3 text-[15px] leading-[24px] md:text-[18px]">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-ink text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
              <div className="mt-8 lg:mt-auto lg:pt-10">
                <Button
                  href="#collaborate"
                  variant={c.id === 'brands' ? 'white' : 'primary'}
                  onClick={(e) => {
                    dispatch(addInterest(c.interest));
                    if (scrollTo('collaborate')) e.preventDefault();
                  }}
                >
                  {c.cta}
                </Button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
