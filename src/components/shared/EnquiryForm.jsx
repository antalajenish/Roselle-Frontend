'use client';

import { useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import Button from '@/components/ui/Button';
import Dropdown from '@/components/ui/Dropdown';
import { Check } from '@/components/ui/Icons';
import useReveal from '@/hooks/useReveal';
import { apiRequest, endpoints } from '@/lib/api';
import { gsap } from '@/lib/gsap';
import { BUDGET_OPTIONS, hasErrors, PARTNERSHIP_TYPES, validateEnquiry } from '@/lib/validation';
import { clearInterests, selectSelectedIds, setInterests } from '@/store/slices/collaborationSlice';

const EMPTY = { fullName: '', email: '', company: '', website: '', budget: '', message: '', consent: false };

function Field({ id, label, required, error, className, children }) {
  return (
    <div className={className}>
      <label htmlFor={id} id={`${id}-label`} className="field-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Partnership enquiry form.
 * The "Partnership type" field is the Redux selection itself, so it stays in sync with the
 * Collaborate With Us section in both directions, and is cleared after a successful submit.
 */
export default function EnquiryForm() {
  const ref = useRef(null);
  const formRef = useRef(null);
  const dispatch = useDispatch();
  const partnershipTypes = useSelector(selectSelectedIds);
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverMessage, setServerMessage] = useState('');
  useReveal(ref);

  const set = (name) => (e) => {
    const v = e?.target ? (e.target.type === 'checkbox' ? e.target.checked : e.target.value) : e;
    setValues((s) => ({ ...s, [name]: v }));
    if (errors[name]) setErrors(({ [name]: _removed, ...rest }) => rest);
  };

  const onTypesChange = (ids) => {
    dispatch(setInterests(ids));
    if (errors.partnershipTypes) setErrors(({ partnershipTypes: _r, ...rest }) => rest);
  };

  const focusFirstError = (errs) => {
    const first = Object.keys(errs)[0];
    const el = formRef.current?.querySelector(`#enq-${first}`);
    el?.focus();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.fromTo(
        formRef.current.querySelectorAll('[aria-invalid="true"]'),
        { x: 0 },
        { keyframes: { x: [-8, 8, -5, 5, 0] }, duration: 0.4, stagger: 0.04 }
      );
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...values, partnershipTypes };
    const errs = validateEnquiry(payload);
    setErrors(errs);
    if (hasErrors(errs)) {
      setStatus('idle');
      requestAnimationFrame(() => focusFirstError(errs));
      return;
    }
    setStatus('loading');
    setServerMessage('');
    try {
      await apiRequest(endpoints.enquiries, { method: 'POST', body: payload });
      setStatus('success');
      setValues(EMPTY);
      dispatch(clearInterests());
    } catch (err) {
      setStatus('error');
      setServerMessage(err.message);
      if (err.errors) {
        setErrors(err.errors);
        requestAnimationFrame(() => focusFirstError(err.errors));
      }
    }
  };

  const err = (name) => errors[name];
  const aria = (name) => ({ 'aria-invalid': Boolean(errors[name]), 'aria-describedby': errors[name] ? `enq-${name}-error` : undefined });

  return (
    <section ref={ref} id="enquiry" aria-labelledby="enquiry-title" className="pt-16 lg:pt-[128px]">
      <div className="container-site">
        <div className="grid gap-8 rounded-[24px] bg-pink-soft px-5 py-8 md:p-10 lg:grid-cols-[506px_1fr] lg:gap-0 lg:rounded-[32px] lg:px-12 lg:pb-12 lg:pt-[48px]">
          <div data-reveal="left">
            <h2 id="enquiry-title" className="h-section lg:pt-[6px] lg:text-[56px] lg:leading-[63px]">
              Let’s create something together.
            </h2>
            <p className="mt-4 max-w-[420px] text-[15px] leading-[24px] md:text-[22px] md:leading-[32px] lg:mt-[33px]">
              Share a little about yourself and what you want to achieve. We’ll explore how our creative strengths can
              complement yours.
            </p>
            <p className="mt-4 max-w-[420px] text-[14px] leading-[22px] md:text-[18px] md:leading-[26px] lg:mt-[23px]">
              Tell us your goals, preferred collaboration and project timeline.
            </p>
          </div>

          <div data-reveal="right" className="relative">
            {status === 'success' ? (
              <SuccessPanel onReset={() => setStatus('idle')} />
            ) : (
              <form ref={formRef} onSubmit={onSubmit} noValidate className="grid grid-cols-1 gap-x-4 gap-y-[22px] md:grid-cols-2" aria-busy={status === 'loading'}>
                <Field id="enq-fullName" label="Full name" required error={err('fullName')}>
                  <input id="enq-fullName" className="field-input" placeholder="Your name" autoComplete="name" value={values.fullName} onChange={set('fullName')} {...aria('fullName')} />
                </Field>
                <Field id="enq-email" label="Email" required error={err('email')}>
                  <input id="enq-email" type="email" className="field-input" placeholder="you@company.com" autoComplete="email" value={values.email} onChange={set('email')} {...aria('email')} />
                </Field>
                <Field id="enq-company" label="Company / Creator name" required error={err('company')}>
                  <input id="enq-company" className="field-input" placeholder="Your brand" autoComplete="organization" value={values.company} onChange={set('company')} {...aria('company')} />
                </Field>
                <Field id="enq-website" label="Website / Social profile" error={err('website')}>
                  <input id="enq-website" type="url" className="field-input" placeholder="https://" autoComplete="url" value={values.website} onChange={set('website')} {...aria('website')} />
                </Field>
                <Field id="enq-partnershipTypes" label="Partnership type" required error={err('partnershipTypes')}>
                  <Dropdown
                    id="enq-partnershipTypes"
                    labelledBy="enq-partnershipTypes-label"
                    multiple
                    options={PARTNERSHIP_TYPES}
                    value={partnershipTypes}
                    onChange={onTypesChange}
                    placeholder="Select type"
                    invalid={Boolean(err('partnershipTypes'))}
                    describedBy={err('partnershipTypes') ? 'enq-partnershipTypes-error' : undefined}
                  />
                </Field>
                <Field id="enq-budget" label="Estimated budget" error={err('budget')}>
                  <Dropdown
                    id="enq-budget"
                    labelledBy="enq-budget-label"
                    options={BUDGET_OPTIONS}
                    value={values.budget}
                    onChange={set('budget')}
                    placeholder="Select range"
                  />
                </Field>
                <Field id="enq-message" label="Tell us about your idea" required error={err('message')} className="md:col-span-2">
                  <textarea
                    id="enq-message"
                    rows={1}
                    className="field-input block min-h-[54px] resize-y py-[15px] leading-[24px]"
                    placeholder="Goals, audience, deliverables and timing…"
                    value={values.message}
                    onChange={set('message')}
                    onInput={(e) => {
                      e.target.style.height = 'auto';
                      e.target.style.height = `${Math.min(e.target.scrollHeight + 2, 240)}px`;
                    }}
                    {...aria('message')}
                  />
                </Field>

                <div className="md:col-span-2 -mt-1">
                  <label className="group inline-flex cursor-pointer items-center gap-3 text-[14px] text-ink">
                    <span className="relative grid h-[18px] w-[18px] shrink-0 place-items-center">
                      <input
                        id="enq-consent"
                        type="checkbox"
                        className="peer absolute inset-0 cursor-pointer appearance-none rounded-[4px] border border-ink bg-white transition-colors checked:border-pink-strong checked:bg-pink-strong"
                        checked={values.consent}
                        onChange={set('consent')}
                        {...aria('consent')}
                      />
                      <Check className="pointer-events-none relative h-3 w-3 scale-0 text-white transition-transform duration-200 peer-checked:scale-100" />
                    </span>
                    I agree to be contacted about this enquiry.
                  </label>
                  {err('consent') && (
                    <p id="enq-consent-error" className="field-error">
                      {err('consent')}
                    </p>
                  )}
                </div>

                {status === 'error' && serverMessage && (
                  <p role="alert" className="md:col-span-2 rounded-[10px] bg-white/70 px-4 py-3 text-[14px] text-danger">
                    {serverMessage}
                  </p>
                )}

                <div className="md:col-span-2">
                  <Button type="submit" disabled={status === 'loading'} className="h-12 min-w-[181px] px-8">
                    {status === 'loading' ? (
                      <>
                        <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                        Sending…
                      </>
                    ) : (
                      'Send enquiry'
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function SuccessPanel({ onReset }) {
  const ref = useRef(null);
  const reduce = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setRef = (el) => {
    if (!el || ref.current === el) return;
    ref.current = el;
    if (!reduce) {
      gsap.from(el.children, { y: 24, autoAlpha: 0, stagger: 0.1, duration: 0.7, ease: 'back.out(1.6)' });
    }
    el.focus();
  };

  return (
    <div ref={setRef} tabIndex={-1} role="status" className="flex h-full flex-col items-start justify-center gap-4 rounded-[20px] bg-white/70 p-8 outline-none">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-pink text-white">
        <Check className="h-7 w-7" />
      </span>
      <h3 className="text-[28px] font-semibold tracking-[-0.02em]">Thank you! Your enquiry is on its way.</h3>
      <p className="text-[16px] leading-[26px]">A partnership lead will reply within two working days. Your selections have been cleared.</p>
      <Button variant="outline" size="sm" onClick={onReset}>
        Send another enquiry
      </Button>
    </div>
  );
}
