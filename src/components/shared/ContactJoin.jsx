'use client';

import { useRef } from 'react';
import EmailForm from '@/components/ui/EmailForm';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';

/** "We are waiting for you to contact us" + reusable email form (all pages). */
export default function ContactJoin() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 80%', once: true } })
          .from('[data-join-title] > span', { yPercent: 110, stagger: 0.06, duration: 0.9, ease: 'power4.out' })
          .from('[data-join-copy]', { y: 20, autoAlpha: 0, duration: 0.7 }, '-=0.5')
          .from('[data-join-form]', { y: 30, scale: 0.94, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.4)' }, '-=0.4');
      });
    },
    { scope: ref }
  );

  const title = 'We are waiting for you to contact us';

  return (
    <section ref={ref} id="join" aria-labelledby="join-title" className="pb-8 pt-16 text-center lg:pb-[50px] lg:pt-[133px]">
      <div className="container-site">
        <h2 id="join-title" data-join-title className="h-section mx-auto max-w-[300px] md:max-w-none">
          {title.split(' ').map((w, i) => (
            <span key={i} className="inline-block overflow-hidden pb-[0.1em] -mb-[0.1em] align-top">
              <span className="inline-block">{w}&nbsp;</span>
            </span>
          ))}
        </h2>
        <p data-join-copy className="mx-auto mt-4 max-w-[300px] text-[13px] leading-[20px] md:max-w-none md:text-[20px] md:leading-[28px] lg:mt-3">
          You can write to us at any time and get an instant response.
        </p>
        <div data-join-form className="mx-auto mt-6 flex justify-center lg:mt-[62px]">
          <EmailForm source="contact" />
        </div>
      </div>
    </section>
  );
}
