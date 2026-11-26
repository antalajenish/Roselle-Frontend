'use client';

import { useRef } from 'react';
import Decor from '@/components/ui/Decor';
import EmailForm from '@/components/ui/EmailForm';
import { ScribbleEllipse } from '@/components/ui/Scribble';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import useMouseParallax from '@/hooks/useMouseParallax';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

const FRAME = [1512, 960];

export default function Hero() {
  const ref = useRef(null);
  useDecorAnimations(ref);
  useMouseParallax(ref);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.25 });
        tl.from('[data-hero-word]', { yPercent: 110, rotate: 4, duration: 1.1, stagger: 0.07 })
          .fromTo(
            '[data-hero-ellipse] [data-draw]',
            { strokeDasharray: 2000, strokeDashoffset: 2000 },
            { strokeDashoffset: 0, duration: 1.4, ease: 'power2.inOut' },
            '-=0.5'
          )
          .from('[data-hero-copy]', { y: 30, autoAlpha: 0, duration: 0.9 }, '-=1.1')
          .from('[data-hero-cta]', { y: 30, autoAlpha: 0, scale: 0.96, duration: 0.9 }, '-=0.7')
          .from(
            '[data-hero-decor]',
            { scale: 0.6, autoAlpha: 0, rotate: -15, duration: 1.1, stagger: 0.06, ease: 'back.out(1.6)' },
            0.3
          )
          .from('[data-hero-hand="left"]', { xPercent: -40, autoAlpha: 0, duration: 1.4 }, 0.2)
          .from('[data-hero-hand="right"]', { xPercent: 40, autoAlpha: 0, duration: 1.4 }, 0.2);
      });
    },
    { scope: ref }
  );

  const words = (text) =>
    text.split(' ').map((w, i) => (
      <span key={`${w}-${i}`} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
        <span data-hero-word className="inline-block">
          {w}
        </span>
        {' '}
      </span>
    ));

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pb-6 pt-[34px] lg:-mt-[144px] lg:min-h-[960px] lg:pb-0 lg:pt-[244px]"
    >
      {/* Decorative layer (positions from the 1512px design frame) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 hidden aspect-[1512/960] lg:block">
        <div data-hero-hand="left" className="absolute inset-0">
          <Decor name="hero-left" x={0} y={112} frame={FRAME} parallax="0.15" priority />
        </div>
        <div data-hero-hand="right" className="absolute inset-0">
          <Decor name="hero-right" x={1249} y={318} frame={FRAME} parallax="-0.12" priority />
        </div>
        <div data-hero-decor className="absolute inset-0">
          <Decor name="bulb-sm" x={208} y={370} frame={FRAME} float="14" rotate="8" mouse="22" />
        </div>
        <div data-hero-decor className="absolute inset-0">
          <Decor name="bulb-lg" x={1256} y={349} frame={FRAME} float="18" rotate="-6" mouse="28" />
        </div>
        <div data-hero-decor className="absolute inset-0">
          <Decor name="ig-1" x={32} y={444} frame={FRAME} float="10" rotate="12" mouse="14" />
        </div>
        <div data-hero-decor className="absolute inset-0">
          <Decor name="fb-1" x={130} y={808} frame={FRAME} float="16" rotate="10" mouse="30" />
        </div>
        <div data-hero-decor className="absolute inset-0">
          <Decor name="fb-2" x={1456} y={249} frame={FRAME} float="12" rotate="-12" mouse="18" />
        </div>
        <div data-hero-decor className="absolute inset-0">
          <Decor name="yt-1" x={1306} y={753} frame={FRAME} float="12" rotate="14" mouse="24" />
        </div>
      </div>

      {/* Mobile decorations */}
      <div className="pointer-events-none absolute inset-0 lg:hidden" aria-hidden="true">
        <img src="/images/bulb-sm.png" alt="" data-float="8" className="absolute left-2 top-[150px] w-7 opacity-90" />
        <img src="/images/fb-2.png" alt="" data-float="8" className="absolute right-2 top-[60px] w-7" />
      </div>

      <div className="container-site relative text-center">
        <h1
          id="hero-title"
          className="h-display mx-auto max-w-[350px] text-[40px] leading-[46px] md:max-w-none md:text-[72px] md:leading-[80px] lg:text-[110px] lg:leading-[110px] lg:tracking-[-0.03em]"
        >
          <span className="block">{words("Spark your brand's")}</span>
          <span className="block">
            <span className="relative inline-block">
              <span data-hero-ellipse>
                <ScribbleEllipse className="-left-[0.17em] -top-[0.1em] h-[calc(100%+0.12em)] w-[calc(100%+0.2em)]" />
              </span>
              <span className="relative">{words('imaginative')}</span>
            </span>
            {words('flair')}
          </span>
          <span className="block">{words('with us')}</span>
        </h1>

        <p
          data-hero-copy
          className="mx-auto mt-6 max-w-[318px] text-[14px] leading-[20px] text-ink md:max-w-[780px] md:text-[19px] md:leading-[32px] lg:mt-[46px]"
        >
          Our team combines strategy, design, and technology to breathe life into your brand.{' '}
          <br className="hidden md:block" />
          Collaborate with us to leave a lasting impression on your audience.
        </p>

        <div data-hero-cta className="mx-auto mt-5 flex justify-center lg:mt-8">
          <EmailForm source="hero" />
        </div>
      </div>
    </section>
  );
}
