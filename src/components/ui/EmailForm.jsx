'use client';

import { useId, useRef, useState } from 'react';
import { apiRequest, endpoints } from '@/lib/api';
import { gsap } from '@/lib/gsap';
import { validateEmail } from '@/lib/validation';
import { cn } from '@/lib/cn';

/**
 * Reusable email signup (hero + contact sections).
 * Validates on the client, then POSTs to the mock /api/subscribe endpoint which validates again.
 */
export default function EmailForm({ className, buttonLabel = 'Join', source = 'website' }) {
  const id = useId();
  const formRef = useRef(null);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [message, setMessage] = useState('');

  const shake = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.fromTo(formRef.current, { x: 0 }, { x: 0, keyframes: { x: [-10, 10, -6, 6, 0] }, duration: 0.45, ease: 'power1.inOut' });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const error = validateEmail(email);
    if (error) {
      setStatus('error');
      setMessage(error);
      shake();
      return;
    }
    setStatus('loading');
    setMessage('');
    try {
      await apiRequest(endpoints.subscribe, { method: 'POST', body: { email, source } });
      setStatus('success');
      setMessage('Thanks for joining! Check your inbox for a welcome note.');
      setEmail('');
      gsap.fromTo(formRef.current, { scale: 0.97 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, 0.5)' });
    } catch (err) {
      setStatus('error');
      setMessage(err.errors?.email || err.message);
      shake();
    }
  };

  const invalid = status === 'error';

  return (
    <div className={cn('w-full max-w-[568px]', className)}>
      <form
        ref={formRef}
        onSubmit={onSubmit}
        noValidate
        className={cn(
          'flex h-[48px] items-center rounded-full bg-white p-1 pl-[14px] shadow-[0_0_0_2px_rgba(255,255,255,0.6)] transition-shadow duration-300 md:h-[64px] md:p-2 md:pl-10',
          'focus-within:shadow-[0_0_0_3px_rgba(255,92,230,0.35)]',
          invalid && 'shadow-[0_0_0_2px_rgba(212,24,61,0.45)]'
        )}
      >
        <label htmlFor={`${id}-email`} className="sr-only">
          Email address
        </label>
        <input
          id={`${id}-email`}
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Enter your Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== 'loading') setStatus('idle');
          }}
          aria-invalid={invalid}
          aria-describedby={message ? `${id}-msg` : undefined}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] text-ink outline-none placeholder:text-[#c4c4c4] md:text-[18px]"
        />
        <button
          type="submit"
          disabled={status === 'loading'}
          className="relative inline-flex h-10 min-w-[70px] shrink-0 items-center justify-center rounded-full bg-pink px-5 text-[14px] font-medium text-white transition-[background-color,transform,box-shadow] duration-300 hover:bg-pink-strong hover:shadow-[0_8px_24px_-8px_rgba(255,68,224,0.8)] active:scale-95 disabled:opacity-70 md:h-12 md:min-w-[102px] md:px-8 md:text-[18px]"
        >
          {status === 'loading' ? (
            <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-label="Submitting" />
          ) : (
            buttonLabel
          )}
        </button>
      </form>
      <p
        id={`${id}-msg`}
        role={invalid ? 'alert' : 'status'}
        aria-live="polite"
        className={cn(
          'mt-3 min-h-[20px] px-4 text-center text-[14px]',
          invalid ? 'text-danger' : 'text-success'
        )}
      >
        {message}
      </p>
    </div>
  );
}
