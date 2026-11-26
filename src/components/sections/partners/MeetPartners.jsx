'use client';

import { useRef } from 'react';
import PartnerCard from '@/components/shared/PartnerCard';
import { ErrorState, EmptyState, SkeletonList } from '@/components/ui/StatusBlock';
import useApi from '@/hooks/useApi';
import useListReveal from '@/hooks/useListReveal';
import useReveal from '@/hooks/useReveal';
import { endpoints } from '@/lib/api';

export default function MeetPartners() {
  const ref = useRef(null);
  const gridRef = useRef(null);
  const { status, data, error, reload } = useApi(endpoints.partners);
  useReveal(ref);
  useListReveal(gridRef, status === 'success', { from: { y: 60, scale: 0.94, autoAlpha: 0 }, stagger: 0.1 });

  return (
    <section ref={ref} id="meet-partners" aria-labelledby="meet-title" className="pt-16 lg:pt-[127px]">
      <div className="container-site">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="meet-title" data-reveal="up" className="h-section max-w-[620px]">
            Meet our partners
          </h2>
          <p data-reveal="up" data-delay="0.1" className="max-w-[460px] text-[15px] leading-[24px] md:text-[19px] md:leading-[30px]">
            From global platforms to independent studios, these are the teams we build, launch and grow with every day.
          </p>
        </div>
        <div ref={gridRef} className="mt-8 lg:mt-[56px]">
          {status === 'loading' && (
            <SkeletonList count={6} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8" itemClassName="h-[230px]" />
          )}
          {status === 'error' && <ErrorState message={error?.message} onRetry={reload} />}
          {status === 'empty' && <EmptyState message="Our partner list is being updated. Check back soon." />}
          {status === 'success' && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
              {data.map((p) => (
                <PartnerCard key={p.id} partner={p} showName className="h-full" />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
