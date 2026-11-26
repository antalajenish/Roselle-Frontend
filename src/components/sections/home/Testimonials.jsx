'use client';

import Image from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight } from '@/components/ui/Icons';
import { ScribbleEllipse, Underline } from '@/components/ui/Scribble';
import { ErrorState, EmptyState, SkeletonList } from '@/components/ui/StatusBlock';
import useApi from '@/hooks/useApi';
import useReveal from '@/hooks/useReveal';
import useSwipe from '@/hooks/useSwipe';
import { endpoints } from '@/lib/api';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import { cn } from '@/lib/cn';

function Avatar({ src, className }) {
  return (
    <Image
      src={src}
      alt=""
      width={66}
      height={65}
      className={cn(
        'h-[0.76em] w-[0.76em] rounded-[0.14em] object-cover align-[-0.08em]',
        className
      )}
      data-inline-avatar
    />
  );
}

function TestimonialCard({ item, index }) {
  return (
    <article
      data-slide
      className={cn(
        'flex w-full shrink-0 flex-col rounded-[16px] px-5 pb-6 pt-4 md:w-[calc(50%-16px)] lg:h-[352px] lg:w-[508px] lg:px-14 lg:pb-10 lg:pt-[26px]',
        index % 3 === 1 ? 'bg-pink' : 'bg-pink-soft'
      )}
    >
      <Image src={item.avatar} alt="" width={82} height={81} className="h-[66px] w-[66px] rounded-full object-cover lg:h-20 lg:w-20" />
      <h3 className="mt-5 text-[18px] font-normal leading-[22px] tracking-[-0.02em] md:text-[32px] md:leading-[38px] lg:mt-[22px]">
        {item.name}
      </h3>
      <blockquote className="mt-4 text-[13px] leading-[20px] md:text-[18px] md:leading-[30px] lg:mt-[18px]">
        <p>{item.quote}</p>
      </blockquote>
      <p className="sr-only">{item.role}</p>
    </article>
  );
}

function Carousel({ items }) {
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [perView, setPerView] = useState(1);
  const maxIndex = Math.max(0, items.length - perView);

  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      setPerView(w >= 1024 ? 2 : w >= 768 ? 2 : 1);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  useEffect(() => setIndex((i) => Math.min(i, maxIndex)), [maxIndex]);

  // GSAP slide transition + subtle scale on the active slides.
  useGSAP(
    () => {
      const slides = gsap.utils.toArray('[data-slide]', trackRef.current);
      if (!slides.length) return;
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const gap = parseFloat(getComputedStyle(trackRef.current).columnGap) || 0;
      const offset = slides[index] ? slides[index].offsetLeft - slides[0].offsetLeft : index * (slides[0].offsetWidth + gap);
      gsap.to(trackRef.current, { x: -offset, duration: reduce ? 0 : 0.9, ease: 'power3.inOut', overwrite: true });
      slides.forEach((s, i) => {
        const visible = i >= index;
        gsap.to(s, { opacity: visible ? 1 : 0.55, scale: visible ? 1 : 0.96, duration: reduce ? 0 : 0.6, overwrite: 'auto' });
      });
    },
    { scope: viewportRef, dependencies: [index, perView, items.length] }
  );

  const prev = useCallback(() => setIndex((i) => Math.max(0, i - 1)), []);
  const next = useCallback(() => setIndex((i) => Math.min(maxIndex, i + 1)), [maxIndex]);
  useSwipe(viewportRef, { onSwipeLeft: next, onSwipeRight: prev });

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') prev();
    if (e.key === 'ArrowRight') next();
  };

  return (
    <div>
      <div className="container-site flex items-end justify-between gap-6">
        <h3 data-reveal="up" className="text-[20px] font-semibold leading-[26px] tracking-[-0.02em] md:text-[32px] md:leading-[38px]">
          See what our famous clients <br className="hidden md:block" />
          write about us:
        </h3>
        <div className="flex shrink-0 gap-4 lg:mr-[-80px]" data-reveal="right">
          <button
            type="button"
            onClick={prev}
            disabled={index === 0}
            aria-label="Previous testimonial"
            className="grid h-10 w-10 place-items-center rounded-full border border-pink text-ink transition-[background-color,transform,opacity] duration-300 hover:scale-110 hover:bg-pink hover:text-white disabled:opacity-40 disabled:hover:scale-100 disabled:hover:bg-transparent disabled:hover:text-ink"
          >
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={next}
            disabled={index >= maxIndex}
            aria-label="Next testimonial"
            className="grid h-10 w-10 place-items-center rounded-full bg-pink text-ink transition-[background-color,transform,opacity] duration-300 hover:scale-110 hover:bg-pink-strong disabled:opacity-40 disabled:hover:scale-100"
          >
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        role="region"
        aria-roledescription="carousel"
        aria-label="Customer reviews"
        tabIndex={0}
        onKeyDown={onKeyDown}
        className="mt-8 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing lg:mt-[63px]"
      >
        <div className="container-site">
          <div ref={trackRef} className="flex gap-4 md:gap-8" aria-live="polite">
            {items.map((item, i) => (
              <TestimonialCard key={item.id} item={item} index={i} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-center gap-2" aria-hidden="true">
        {Array.from({ length: maxIndex + 1 }, (_, i) => (
          <span
            key={i}
            className={cn('h-2 rounded-full transition-all duration-300', i === index ? 'w-6 bg-pink' : 'w-2 bg-pink-soft')}
          />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const ref = useRef(null);
  const { status, data, error, reload } = useApi(endpoints.testimonials);
  useReveal(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: '[data-taught]', start: 'top 80%', once: true } });
        tl.from('[data-taught-line]', { yPercent: 100, autoAlpha: 0, stagger: 0.12, duration: 0.9 })
          .from('[data-inline-avatar]', { scale: 0, rotate: -20, stagger: 0.1, duration: 0.6, ease: 'back.out(2)' }, '-=0.5')
          .fromTo(
            '[data-taught] [data-draw]',
            { strokeDasharray: 2000, strokeDashoffset: 2000 },
            { strokeDashoffset: 0, duration: 1.3, ease: 'power2.inOut', stagger: 0.3 },
            '-=0.4'
          );
      });
    },
    { scope: ref }
  );

  useGSAP(
    () => {
      if (status !== 'success') return;
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-slide]', {
          y: 60,
          autoAlpha: 0,
          stagger: 0.12,
          duration: 0.9,
          scrollTrigger: { trigger: '[data-slide]', start: 'top 88%', once: true },
        });
      });
    },
    { scope: ref, dependencies: [status] }
  );

  return (
    <section ref={ref} id="reviews" aria-labelledby="reviews-title" className="relative pt-16 lg:pt-[133px]">
      <p data-reveal="fade" className="container-site text-center text-[12px] leading-[18px] md:text-[19px] md:leading-[28px]">
        Hear from our customers from Top YouTube Channel
      </p>

      <div className="container-site mt-6 lg:mt-[64px]" data-taught>
        <h2 id="reviews-title" className="h-section">
          <span data-taught-line className="inline md:block">
            We’ve taught <Avatar src="/images/avatar-1.png" className="hidden md:inline-block" /> over 3,000 creators
          </span>
          <span data-taught-line className="inline md:block">
            how to <Avatar src="/images/avatar-3.png" className="hidden md:inline-block" />{' '}
            <span className="relative inline-block">
              <ScribbleEllipse
                color="var(--color-pink-soft)"
                strokeWidth={6}
                className="-left-[0.25em] -top-[0.05em] hidden h-[calc(100%+0.12em)] w-[calc(100%+0.5em)] md:block"
              />
              <span className="relative">grow on any Platform</span>
            </span>{' '}
            <Avatar src="/images/avatar-2.png" className="hidden md:inline-block" />
          </span>
        </h2>
        <p className="h-section mt-6 lg:mt-[62px]" data-taught-line>
          Now we{' '}
          <span className="relative inline-block">
            can
            <Underline color="var(--color-pink-soft)" strokeWidth={5} className="-bottom-[0.12em] -left-[0.5em] h-[0.3em] w-[calc(100%+0.8em)]" />
          </span>{' '}
          do it for you
        </p>
      </div>

      <div className="mt-10 lg:mt-[62px]">
        {status === 'loading' && (
          <div className="container-site">
            <SkeletonList count={2} className="flex gap-8" itemClassName="h-[352px] w-full md:w-[508px]" />
          </div>
        )}
        {status === 'error' && (
          <div className="container-site">
            <ErrorState message={error?.message} onRetry={reload} />
          </div>
        )}
        {status === 'empty' && (
          <div className="container-site">
            <EmptyState message="No reviews yet." />
          </div>
        )}
        {status === 'success' && <Carousel items={data} />}
      </div>
    </section>
  );
}
