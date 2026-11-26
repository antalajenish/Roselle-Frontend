'use client';

import { useRef } from 'react';
import Accordion from '@/components/ui/Accordion';
import Button from '@/components/ui/Button';
import { ErrorState, EmptyState, SkeletonList } from '@/components/ui/StatusBlock';
import useApi from '@/hooks/useApi';
import useListReveal from '@/hooks/useListReveal';
import useReveal from '@/hooks/useReveal';
import useScrollTo from '@/hooks/useScrollTo';
import { endpoints } from '@/lib/api';

/** Collaboration opportunities from the mock API, single-open GSAP accordion. */
export default function Opportunities() {
  const ref = useRef(null);
  const listRef = useRef(null);
  const scrollTo = useScrollTo();
  const { status, data, error, reload } = useApi(endpoints.opportunities);
  useReveal(ref);
  useListReveal(listRef, status === 'success', { from: { x: 60, autoAlpha: 0 } });

  return (
    <section ref={ref} id="opportunities" aria-labelledby="opp-title" className="pt-16 lg:pt-[128px]">
      <div className="container-site grid gap-8 lg:grid-cols-[440px_1fr] lg:gap-8">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <h2 id="opp-title" data-reveal="left" className="h-section">
            Collaboration opportunities
          </h2>
          <p data-reveal="up" data-delay="0.1" className="mt-4 text-[15px] leading-[24px] md:text-[19px] md:leading-[30px] lg:mt-6">
            Pick the format that fits your goals today. Many partners start with one and grow into several.
          </p>
        </div>
        <div ref={listRef}>
          {status === 'loading' && <SkeletonList count={5} className="flex flex-col gap-3" itemClassName="h-[76px]" />}
          {status === 'error' && <ErrorState message={error?.message} onRetry={reload} />}
          {status === 'empty' && <EmptyState message="New opportunities are on the way." />}
          {status === 'success' && (
            <Accordion
              items={data}
              single
              defaultOpen={0}
              variant="opportunity"
              renderBody={(item) => (
                <div>
                  <p className="text-[15px] font-medium md:text-[18px]">{item.summary}</p>
                  <p className="mt-2 text-[15px] leading-[24px] md:text-[17px] md:leading-[28px]">{item.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-2" aria-label="Includes">
                    {item.tags.map((t) => (
                      <li key={t} className="rounded-full bg-pink-pale px-3 py-1 text-[13px] font-medium">
                        {t}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href="#enquiry"
                    size="sm"
                    variant="outline"
                    className="mt-5"
                    onClick={(e) => {
                      if (scrollTo('enquiry', { focus: true })) e.preventDefault();
                    }}
                  >
                    Enquire about this
                  </Button>
                </div>
              )}
            />
          )}
        </div>
      </div>
    </section>
  );
}
