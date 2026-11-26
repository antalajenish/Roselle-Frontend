'use client';

import { useRef } from 'react';
import { BrandBadge } from '@/components/ui/Icons';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/cn';

/** Reusable partner card (home horizontal track + partners grid). GSAP hover lift + badge spin. */
export default function PartnerCard({ partner, className, showName = false }) {
  const ref = useRef(null);

  const hover = (on) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.to(ref.current, { y: on ? -8 : 0, rotate: on ? -1 : 0, duration: 0.45, ease: 'power3.out' });
    gsap.to(ref.current.querySelector('[data-badge]'), {
      rotate: on ? 360 : 0,
      scale: on ? 1.12 : 1,
      duration: 0.7,
      ease: 'back.out(1.7)',
    });
  };

  return (
    <article
      ref={ref}
      data-reveal-item
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
      onFocus={() => hover(true)}
      onBlur={() => hover(false)}
      tabIndex={0}
      className={cn(
        'flex flex-col rounded-[16px] p-4 text-ink shadow-[0_0_0_0_rgba(0,0,0,0)] transition-shadow duration-300 hover:shadow-[0_24px_40px_-24px_rgba(31,57,44,0.45)] md:p-6',
        partner.tone === 'soft' ? 'bg-pink-soft' : 'bg-pink',
        className
      )}
    >
      <header className="flex items-center justify-between gap-4">
        <span data-badge className="inline-block">
          <BrandBadge brand={partner.logo} size={40} />
        </span>
        <span className="text-[13px] font-medium md:text-[20px] md:uppercase">
          {partner.since} — {partner.until}
        </span>
      </header>
      {showName && (
        <h3 className="mt-5 text-[22px] font-semibold tracking-[-0.02em] md:text-[26px]">
          {partner.name}
          <span className="ml-2 align-middle text-[13px] font-medium opacity-70 md:text-[14px]">{partner.category}</span>
        </h3>
      )}
      <p className={cn('text-[13px] leading-[20px] md:text-[16px] md:leading-[24px]', showName ? 'mt-3' : 'mt-5 md:mt-6')}>
        {partner.description}
      </p>
    </article>
  );
}
