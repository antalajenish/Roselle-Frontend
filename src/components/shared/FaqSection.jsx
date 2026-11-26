'use client';

import { useRef } from 'react';
import Accordion from '@/components/ui/Accordion';
import { ErrorState, EmptyState, SkeletonList } from '@/components/ui/StatusBlock';
import useApi from '@/hooks/useApi';
import useListReveal from '@/hooks/useListReveal';
import useReveal from '@/hooks/useReveal';
import { endpoints } from '@/lib/api';

/** FAQs fetched from the mock API, shown in a single-open GSAP accordion. */
export default function FaqSection() {
  const ref = useRef(null);
  const listRef = useRef(null);
  const { status, data, error, reload } = useApi(endpoints.faqs);
  useReveal(ref);
  useListReveal(listRef, status === 'success');

  return (
    <section ref={ref} id="faqs" aria-labelledby="faqs-title" className="pt-16 lg:pt-[91px]">
      <div className="container-site grid gap-8 lg:grid-cols-[472px_1fr] lg:gap-0">
        <div>
          <h2 id="faqs-title" data-reveal="left" className="h-section lg:pt-[4px] lg:text-[56px] lg:leading-[63px]">
            A few things you might be wondering.
          </h2>
          <p data-reveal="up" data-delay="0.1" className="mt-4 max-w-[400px] text-[15px] leading-[24px] md:text-[19px] md:leading-[29px] lg:mt-[38px]">
            Still have a question? Tell us what you are looking for in the enquiry form.
          </p>
        </div>
        <div ref={listRef}>
          {status === 'loading' && <SkeletonList count={5} className="flex flex-col gap-3" itemClassName="h-[75px]" />}
          {status === 'error' && <ErrorState message={error?.message} onRetry={reload} />}
          {status === 'empty' && <EmptyState message="No questions yet. Ask us anything in the form below." />}
          {status === 'success' && <Accordion items={data} single defaultOpen={0} />}
        </div>
      </div>
    </section>
  );
}
