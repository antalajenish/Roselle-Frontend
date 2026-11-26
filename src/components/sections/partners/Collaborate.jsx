'use client';

import { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@/components/ui/Button';
import { Check, Close, InterestIcon, PaperPlane } from '@/components/ui/Icons';
import useScrollTo from '@/hooks/useScrollTo';
import interests from '@/data/interests.json';
import { gsap, MOTION_OK, useGSAP } from '@/lib/gsap';
import {
  clearInterests,
  removeInterest,
  selectIsHydrated,
  selectIsSelected,
  selectSelectedInterests,
  selectSelectionCount,
  toggleInterest,
} from '@/store/slices/collaborationSlice';
import { cn } from '@/lib/cn';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Reusable selectable interest card. Reads and toggles its own selection from Redux. */
function InterestCard({ interest }) {
  const dispatch = useDispatch();
  const selected = useSelector(selectIsSelected(interest.id));
  const ref = useRef(null);
  const first = useRef(true);

  // Selection effect: quick squash + pop when the state changes (not on first render).
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (reduceMotion()) return;
    gsap.fromTo(ref.current, { scale: 0.94 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.45)' });
    if (selected) {
      gsap.fromTo(ref.current.querySelector('[data-check]'), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.5, ease: 'back.out(2.5)' });
    }
  }, [selected]);

  const hover = (on) => {
    if (reduceMotion()) return;
    gsap.to(ref.current, { y: on ? -6 : 0, duration: 0.35, ease: 'power2.out' });
    gsap.to(ref.current.querySelector('[data-icon]'), { rotate: on ? -10 : 0, scale: on ? 1.12 : 1, duration: 0.4, ease: 'back.out(2)' });
  };

  return (
    <button
      ref={ref}
      type="button"
      data-interest-card
      aria-pressed={selected}
      onClick={() => dispatch(toggleInterest(interest.id))}
      onMouseEnter={() => hover(true)}
      onMouseLeave={() => hover(false)}
      className={cn(
        'relative flex h-full flex-col rounded-[20px] border-2 p-5 text-left transition-[background-color,border-color,box-shadow] duration-300 lg:p-6',
        selected
          ? 'border-pink bg-pink-soft shadow-[0_20px_40px_-24px_rgba(255,68,224,0.8)]'
          : 'border-transparent bg-white hover:border-pink-soft'
      )}
    >
      <span className="flex items-start justify-between gap-3">
        <span
          data-icon
          className={cn(
            'grid h-12 w-12 place-items-center rounded-[14px] transition-colors duration-300',
            selected ? 'bg-white text-pink-strong' : 'bg-pink-pale text-ink'
          )}
        >
          <InterestIcon name={interest.icon} className="h-6 w-6" />
        </span>
        <span
          className={cn(
            'grid h-7 w-7 place-items-center rounded-full border-2 transition-colors duration-300',
            selected ? 'border-ink bg-ink text-white' : 'border-ink/25 text-transparent'
          )}
          aria-hidden="true"
        >
          <Check data-check className="h-4 w-4" />
        </span>
      </span>
      <span className="mt-5 text-[19px] font-semibold tracking-[-0.02em] md:text-[22px]">{interest.title}</span>
      <span className="mt-2 text-[14px] leading-[22px] md:text-[15px] md:leading-[24px]">{interest.description}</span>
      <span className="sr-only">{selected ? '(selected)' : '(not selected)'}</span>
    </button>
  );
}

/** "Your Selection" panel: chips, count, remove one, clear all, empty state, continue CTA. */
function SelectionPanel() {
  const dispatch = useDispatch();
  const items = useSelector(selectSelectedInterests);
  const count = useSelector(selectSelectionCount);
  const hydrated = useSelector(selectIsHydrated);
  const scrollTo = useScrollTo();
  const listRef = useRef(null);
  const countRef = useRef(null);
  const prevIds = useRef([]);

  // Animate new chips in and bump the counter whenever the summary changes.
  useEffect(() => {
    const ids = items.map((i) => i.id);
    const added = ids.filter((id) => !prevIds.current.includes(id));
    prevIds.current = ids;
    if (!hydrated || reduceMotion()) return;
    added.forEach((id) => {
      const chip = listRef.current?.querySelector(`[data-chip="${id}"]`);
      if (chip) gsap.from(chip, { scale: 0.4, autoAlpha: 0, y: 10, duration: 0.5, ease: 'back.out(2)' });
    });
    gsap.fromTo(countRef.current, { scale: 1.5 }, { scale: 1, duration: 0.5, ease: 'elastic.out(1, 0.4)' });
  }, [items, hydrated]);

  const remove = (id) => {
    const chip = listRef.current?.querySelector(`[data-chip="${id}"]`);
    if (!chip || reduceMotion()) {
      dispatch(removeInterest(id));
      return;
    }
    gsap.to(chip, { scale: 0.4, autoAlpha: 0, duration: 0.25, ease: 'power2.in', onComplete: () => dispatch(removeInterest(id)) });
  };

  const clearAll = () => {
    const chips = listRef.current?.querySelectorAll('[data-chip]');
    if (!chips?.length || reduceMotion()) {
      dispatch(clearInterests());
      return;
    }
    gsap.to(chips, { y: -12, autoAlpha: 0, stagger: 0.04, duration: 0.25, onComplete: () => dispatch(clearInterests()) });
  };

  return (
    <aside
      aria-labelledby="selection-title"
      data-selection-panel
      className="rounded-[24px] bg-ink p-6 text-white lg:sticky lg:top-28 lg:p-8"
    >
      <div className="flex items-center justify-between gap-4">
        <h3 id="selection-title" className="text-[22px] font-semibold tracking-[-0.02em] md:text-[26px]">
          Your Selection
        </h3>
        <span
          ref={countRef}
          className="grid h-9 min-w-9 place-items-center rounded-full bg-pink px-2 text-[16px] font-semibold text-white"
          aria-live="polite"
          aria-label={`${count} selected`}
        >
          {count}
        </span>
      </div>

      <div className="mt-5 min-h-[120px]">
        {count === 0 ? (
          <div className="flex flex-col items-start gap-2 rounded-[16px] border border-dashed border-white/25 p-5 text-white/80">
            <p className="text-[15px] font-medium text-white">Nothing selected yet</p>
            <p className="text-[14px] leading-[22px]">Choose one or more ways you would like to work with us. Your picks are saved on this device.</p>
          </div>
        ) : (
          <ul ref={listRef} className="flex flex-wrap gap-2" aria-label="Selected interests">
            {items.map((i) => (
              <li
                key={i.id}
                data-chip={i.id}
                className="inline-flex items-center gap-2 rounded-full bg-white py-1.5 pl-3 pr-1.5 text-[14px] font-medium text-ink"
              >
                <InterestIcon name={i.icon} className="h-4 w-4 text-pink-strong" />
                {i.title}
                <button
                  type="button"
                  onClick={() => remove(i.id)}
                  aria-label={`Remove ${i.title}`}
                  className="grid h-6 w-6 place-items-center rounded-full bg-pink-pale text-ink transition hover:bg-pink hover:text-white"
                >
                  <Close className="h-3.5 w-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <p className="mt-4 text-[14px] text-white/70">
        {count === 0 ? 'Total: 0 interests' : `Total: ${count} interest${count > 1 ? 's' : ''} selected`}
      </p>

      <div className="mt-6 flex flex-col gap-3">
        <Button
          href="#enquiry"
          className="flex-1"
          onClick={(e) => {
            if (scrollTo('enquiry', { focus: true })) e.preventDefault();
          }}
        >
          Continue to Enquiry Form
        </Button>
        <button
          type="button"
          onClick={clearAll}
          disabled={count === 0}
          className="h-12 rounded-full border border-white/30 px-6 text-[16px] font-medium text-white transition hover:border-white hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-40"
        >
          Clear all
        </button>
      </div>
    </aside>
  );
}

/** Collaborate With Us — Redux Toolkit driven interest picker synced with the enquiry form. */
export default function Collaborate() {
  const ref = useRef(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        gsap
          .timeline({ scrollTrigger: { trigger: ref.current, start: 'top 75%', once: true } })
          .from('[data-collab-head] > :not([data-plane])', { y: 40, autoAlpha: 0, stagger: 0.1, duration: 0.8 })
          .from('[data-interest-card]', { y: 60, scale: 0.9, autoAlpha: 0, stagger: { each: 0.08, grid: 'auto', from: 'start' }, duration: 0.8, ease: 'back.out(1.4)' }, '-=0.4')
          .from('[data-selection-panel]', { x: 60, autoAlpha: 0, duration: 0.9 }, '-=0.8')
          .from('[data-plane]', { x: -200, y: 120, rotate: -40, autoAlpha: 0, duration: 1.4, ease: 'power3.out' }, 0.2);

        // Continuous paper-airplane flight loop
        gsap.to('[data-plane-inner]', {
          keyframes: { x: [0, 16, -6, 0], y: [0, -14, -4, 0], rotate: [0, 6, -4, 0] },
          duration: 5,
          ease: 'sine.inOut',
          repeat: -1,
        });
        gsap.to('[data-plane-trail]', { strokeDashoffset: -60, duration: 2.5, ease: 'none', repeat: -1 });
      });
    },
    { scope: ref }
  );

  return (
    <section ref={ref} id="collaborate" aria-labelledby="collab-title" className="relative pt-16 lg:pt-[128px]">
      <div className="container-site">
        <div className="relative" data-collab-head>
          <p className="text-[13px] font-medium uppercase tracking-[0.06em] text-pink-strong md:text-[15px]">Collaborate with us</p>
          <h2 id="collab-title" className="h-section mt-3 max-w-[720px]">
            What would you like to create together?
          </h2>
          <p className="mt-4 max-w-[620px] text-[15px] leading-[24px] md:text-[19px] md:leading-[30px]">
            Select every option that interests you. We will add them to your enquiry so we can prepare the right people for
            our first conversation.
          </p>

          <div data-plane aria-hidden="true" className="pointer-events-none absolute -top-6 right-0 hidden w-[190px] md:block lg:right-[60px]">
            <svg viewBox="0 0 190 120" className="absolute -left-24 top-14 h-[80px] w-[190px] overflow-visible" fill="none">
              <path
                data-plane-trail
                d="M0 100 C 40 60, 80 120, 120 70"
                stroke="var(--color-pink)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="8 12"
              />
            </svg>
            <div data-plane-inner>
              <PaperPlane className="h-auto w-[120px]" />
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:mt-12 lg:grid-cols-[1fr_380px] lg:gap-8">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Collaboration options">
            {interests.map((i) => (
              <li key={i.id}>
                <InterestCard interest={i} />
              </li>
            ))}
          </ul>
          <SelectionPanel />
        </div>
      </div>
    </section>
  );
}
