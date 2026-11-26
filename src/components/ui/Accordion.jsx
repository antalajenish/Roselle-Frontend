'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/cn';

function AccordionItem({ item, open, onToggle, renderBody, variant }) {
  const id = useId();
  const panelRef = useRef(null);
  const iconRef = useRef(null);
  const first = useRef(true);

  useEffect(() => {
    const panel = panelRef.current;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const instant = first.current || reduce;
    first.current = false;
    const to = { height: open ? 'auto' : 0, autoAlpha: open ? 1 : 0 };
    if (instant) {
      gsap.set(panel, to);
      gsap.set(iconRef.current, { rotate: open ? 180 : 0 });
      return undefined;
    }
    const tween = gsap.to(panel, { ...to, duration: 0.5, ease: open ? 'power3.out' : 'power3.inOut' });
    const iconTween = gsap.to(iconRef.current, { rotate: open ? 180 : 0, duration: 0.5 });
    return () => {
      tween.progress(1).kill();
      iconTween.progress(1).kill();
    };
  }, [open]);

  return (
    <div
      data-reveal-item
      className={cn(
        'rounded-[16px] bg-white transition-shadow duration-300 hover:shadow-[0_12px_32px_-18px_rgba(31,57,44,0.35)]',
        variant === 'opportunity' && open && 'ring-2 ring-pink'
      )}
    >
      <h3 className="m-0">
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-6 rounded-[16px] px-5 py-5 text-left md:px-7 md:py-[22px]"
        >
          <span className="text-[17px] font-medium leading-[24px] tracking-[-0.01em] text-ink md:text-[22px] md:leading-[30px]">
            {item.question ?? item.title}
          </span>
          <span ref={iconRef} className="relative grid h-6 w-6 shrink-0 place-items-center text-ink" aria-hidden="true">
            <span className="absolute h-[2px] w-[14px] rounded bg-current" />
            <span
              className={cn(
                'absolute h-[14px] w-[2px] rounded bg-current transition-transform duration-300',
                open ? 'scale-y-0' : 'scale-y-100'
              )}
            />
          </span>
        </button>
      </h3>
      <div
        ref={panelRef}
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className="h-0 overflow-hidden opacity-0 invisible"
      >
        <div className="px-5 pb-6 md:px-7">{renderBody(item)}</div>
      </div>
    </div>
  );
}

/**
 * GSAP-animated accordion.
 * single: only one item open at a time (collaboration opportunities, FAQs).
 */
export default function Accordion({ items, single = true, defaultOpen = 0, renderBody, variant, className }) {
  const [openIds, setOpenIds] = useState(() =>
    defaultOpen !== null && items[defaultOpen] ? [items[defaultOpen].id] : []
  );

  const toggle = (id) =>
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (single) return isOpen ? [] : [id];
      return isOpen ? prev.filter((x) => x !== id) : [...prev, id];
    });

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      {items.map((item) => (
        <AccordionItem
          key={item.id}
          item={item}
          variant={variant}
          open={openIds.includes(item.id)}
          onToggle={() => toggle(item.id)}
          renderBody={
            renderBody ??
            ((it) => <p className="text-[15px] leading-[24px] text-ink md:text-[18px] md:leading-[28px]">{it.answer}</p>)
          }
        />
      ))}
    </div>
  );
}
