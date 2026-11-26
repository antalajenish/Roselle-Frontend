'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from '@/components/ui/Icons';
import { gsap } from '@/lib/gsap';
import { cn } from '@/lib/cn';

/**
 * Accessible custom dropdown (listbox). Supports single and multiple selection.
 * value: string (single) | string[] (multiple)
 */
export default function Dropdown({
  id: idProp,
  options,
  value,
  onChange,
  multiple = false,
  placeholder = 'Select',
  invalid = false,
  describedBy,
  labelledBy,
}) {
  const autoId = useId();
  const id = idProp || autoId;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const rootRef = useRef(null);
  const listRef = useRef(null);

  const selected = multiple ? value : value ? [value] : [];
  const labelFor = (v) => options.find((o) => o.value === v)?.label ?? v;
  const display = selected.length
    ? multiple && selected.length > 2
      ? `${labelFor(selected[0])} +${selected.length - 1} more`
      : selected.map(labelFor).join(', ')
    : '';

  useEffect(() => {
    if (!open) return undefined;
    const onDoc = (e) => !rootRef.current?.contains(e.target) && setOpen(false);
    document.addEventListener('pointerdown', onDoc);
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    gsap.fromTo(
      listRef.current,
      { autoAlpha: 0, y: -8, scaleY: 0.96 },
      { autoAlpha: 1, y: 0, scaleY: 1, duration: reduce ? 0 : 0.25, ease: 'power2.out', transformOrigin: 'top' }
    );
    return () => document.removeEventListener('pointerdown', onDoc);
  }, [open]);

  const choose = (v) => {
    if (multiple) {
      onChange(selected.includes(v) ? selected.filter((x) => x !== v) : [...selected, v]);
    } else {
      onChange(v);
      setOpen(false);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (!open) setOpen(true);
      setActive((a) => Math.min(options.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      if (!open) setOpen(true);
      else choose(options[active].value);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        type="button"
        id={id}
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={labelledBy ? `${labelledBy} ${id}` : undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        aria-activedescendant={open ? `${id}-opt-${active}` : undefined}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={onKeyDown}
        className="field-input flex items-center justify-between gap-2 text-left"
      >
        <span className={cn('truncate', !display && 'text-[#8a8f8a]')}>{display || placeholder}</span>
        <ChevronDown className={cn('h-4 w-4 shrink-0 transition-transform duration-300', open && 'rotate-180')} />
      </button>
      {open && (
        <ul
          ref={listRef}
          id={`${id}-list`}
          role="listbox"
          aria-multiselectable={multiple || undefined}
          tabIndex={-1}
          className="absolute left-0 right-0 top-[calc(100%+6px)] z-30 max-h-[280px] overflow-auto rounded-[12px] bg-white p-1.5 shadow-[0_20px_40px_-16px_rgba(31,57,44,0.35)]"
        >
          {options.map((o, i) => {
            const isSel = selected.includes(o.value);
            return (
              <li
                key={o.value}
                id={`${id}-opt-${i}`}
                role="option"
                aria-selected={isSel}
                onPointerDown={(e) => e.preventDefault()}
                onClick={() => choose(o.value)}
                onMouseEnter={() => setActive(i)}
                className={cn(
                  'flex cursor-pointer items-center justify-between gap-3 rounded-[8px] px-3 py-2.5 text-[15px] text-ink',
                  i === active && 'bg-pink-pale',
                  isSel && 'font-medium'
                )}
              >
                {o.label}
                {isSel && <Check className="h-4 w-4 text-pink-strong" />}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
