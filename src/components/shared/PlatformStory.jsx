'use client';

import { useRef } from 'react';
import Decor from '@/components/ui/Decor';
import useDecorAnimations from '@/hooks/useDecorAnimations';
import useMouseParallax from '@/hooks/useMouseParallax';
import useReveal from '@/hooks/useReveal';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

// Illustration frame: x 300–1212, y 1850–2360 of the 1512px design.
const ILLU = [912, 510];
const ICONS = [
  { name: 'yt-lg', x: 635, y: 31, float: '16', rotate: '8', mouse: '26' },
  { name: 'fb-3', x: 687, y: 218, float: '10', rotate: '-10', mouse: '18' },
  { name: 'ig-2', x: 134, y: 249, float: '12', rotate: '10', mouse: '22' },
  { name: 'yt-sm', x: 794, y: 331, float: '8', rotate: '14', mouse: '14' },
  { name: 'ig-3', x: 669, y: 357, float: '14', rotate: '-8', mouse: '30' },
  { name: 'yt-2', x: 204, y: 397, float: '12', rotate: '12', mouse: '20' },
  { name: 'fb-tiny', x: 548, y: 3, float: '6', rotate: '20', mouse: '10' },
  { name: 'ig-tiny', x: 33, y: 128, float: '6', rotate: '18', mouse: '10' },
  { name: 'ig-tiny2', x: 839, y: 132, float: '6', rotate: '-18', mouse: '10' },
  { name: 'yt-tiny', x: 60, y: 363, float: '6', rotate: '16', mouse: '12' },
];

// "We do it for you" frame: y 2400–3070.
const HANDS = [1512, 670];

/** "Making it big…" + "We do it for you…" — shared by Home and How We Work. */
export default function PlatformStory() {
  const ref = useRef(null);
  const illuRef = useRef(null);
  useReveal(ref);
  useDecorAnimations(ref);
  useMouseParallax(illuRef);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap.from('[data-burst]', {
          scale: 0,
          autoAlpha: 0,
          rotate: () => gsap.utils.random(-90, 90),
          x: () => gsap.utils.random(-60, 60),
          y: () => gsap.utils.random(-30, 60),
          stagger: { each: 0.05, from: 'center' },
          duration: 1,
          ease: 'back.out(1.8)',
          scrollTrigger: { trigger: illuRef.current, start: 'top 75%', once: true },
        });
        gsap.from('[data-hand="left"]', {
          xPercent: -60,
          rotate: -10,
          autoAlpha: 0,
          duration: 1.4,
          scrollTrigger: { trigger: '[data-hands]', start: 'top 75%', once: true },
        });
        gsap.from('[data-hand="right"]', {
          xPercent: 60,
          rotate: 10,
          autoAlpha: 0,
          duration: 1.4,
          scrollTrigger: { trigger: '[data-hands]', start: 'top 75%', once: true },
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref}>
      <section aria-labelledby="platform-title" className="relative pt-16 lg:pt-[127px]">
        <div className="container-site">
          <h2 id="platform-title" data-reveal="up" className="h-section mx-auto max-w-[320px] text-center md:max-w-[800px]">
            Making it big on any Platform is tougher than you think
          </h2>
        </div>
        <div ref={illuRef} className="relative mx-auto mt-6 aspect-[912/510] w-full max-w-[912px] lg:mt-[74px]">
          <div data-reveal="scale" className="absolute inset-0">
            <Decor name="frustrated" x={176} y={2} frame={ILLU} parallax="0.06" />
          </div>
          {ICONS.map((i) => (
            <div key={i.name} data-burst className="absolute inset-0">
              <Decor name={i.name} x={i.x} y={i.y} frame={ILLU} float={i.float} rotate={i.rotate} mouse={i.mouse} />
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="we-do-title" data-hands className="relative overflow-hidden pt-12 lg:pt-0">
        <div className="pointer-events-none absolute inset-x-0 top-0 hidden aspect-[1512/670] lg:block">
          <div data-hand="left" className="absolute inset-0">
            <Decor name="hand-left" x={0} y={14} frame={HANDS} parallax="0.1" />
          </div>
          <div data-hand="right" className="absolute inset-0">
            <Decor name="hand-right" x={1199} y={170} frame={HANDS} parallax="-0.1" />
          </div>
          <Decor name="heart-1" x={212} y={302} frame={HANDS} float="14" rotate="-8" />
          <Decor name="heart-2" x={1153} y={237} frame={HANDS} float="16" rotate="8" />
        </div>

        <div className="container-site relative text-center lg:pt-[82px]">
          <h2 id="we-do-title" data-reveal="up" className="h-section mx-auto max-w-[330px] md:max-w-[660px]">
            We do it for you. No more struggling to grow on any Platform
          </h2>
          <p
            data-reveal="up"
            data-delay="0.1"
            className="mx-auto mt-8 max-w-[330px] text-[18px] font-semibold leading-[28px] tracking-[-0.02em] md:max-w-[720px] md:text-[32px] md:leading-[38px] lg:mt-[58px]"
          >
            Work with our expert strategists <br className="hidden md:block" />
            writers, editors, and producers to create content that transforms your content
          </p>
          <p
            data-reveal="up"
            data-delay="0.2"
            className="mx-auto mt-8 max-w-[330px] text-[14px] leading-[20px] md:max-w-[680px] md:text-[19px] md:leading-[32px] lg:mt-[62px]"
          >
            No managing a team of freelancers or spending countless hours trying to master all the skillsets Platform
            requires - all you need is <strong className="font-medium">The Creator</strong>
          </p>
        </div>
      </section>
    </div>
  );
}
