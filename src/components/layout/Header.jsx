'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import Button from '@/components/ui/Button';
import Logo from '@/components/ui/Logo';
import { Close, Menu } from '@/components/ui/Icons';
import useActiveSection from '@/hooks/useActiveSection';
import useScrolled from '@/hooks/useScrolled';
import { gsap, useGSAP } from '@/lib/gsap';
import { NAV_LINKS } from '@/lib/nav';
import { cn } from '@/lib/cn';

const SECTION_IDS = ['reviews', 'charity'];

function useIsActive() {
  const pathname = usePathname();
  const activeSection = useActiveSection(SECTION_IDS, pathname === '/');
  return (link) => {
    if (link.section) return pathname === '/' && activeSection === link.section;
    return pathname === link.href || pathname.startsWith(`${link.href}/`);
  };
}

function MobileMenu({ open, onClose, isActive }) {
  const panelRef = useRef(null);
  const tl = useRef(null);

  useGSAP(
    () => {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: 'power3.out' } })
        .set(panelRef.current, { display: 'flex' })
        .fromTo(
          panelRef.current,
          { clipPath: 'circle(0% at calc(100% - 36px) 36px)' },
          { clipPath: 'circle(150% at calc(100% - 36px) 36px)', duration: reduce ? 0 : 0.7, ease: 'power2.inOut' }
        )
        .from('[data-menu-item]', { y: 40, autoAlpha: 0, stagger: 0.07, duration: reduce ? 0 : 0.5 }, '-=0.25')
        .from('[data-menu-decor]', { scale: 0, rotate: -40, autoAlpha: 0, stagger: 0.1, duration: reduce ? 0 : 0.6, ease: 'back.out(2)' }, '<');
    },
    { scope: panelRef }
  );

  useEffect(() => {
    if (!tl.current) return;
    if (open) tl.current.timeScale(1).play();
    else tl.current.timeScale(1.6).reverse();
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
      inert={!open ? true : undefined}
      className="fixed inset-0 z-[60] hidden flex-col bg-pink-soft px-5 pb-10 pt-5 lg:hidden"
    >
      <div className="flex items-center justify-between">
        <Logo onClick={onClose} />
        <button
          type="button"
          onClick={onClose}
          className="grid h-11 w-11 place-items-center rounded-full bg-white text-ink"
          aria-label="Close menu"
        >
          <Close />
        </button>
      </div>
      <nav className="mt-14 flex flex-1 flex-col gap-2" aria-label="Mobile">
        {NAV_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={onClose}
            data-menu-item
            aria-current={isActive(link) ? 'page' : undefined}
            className={cn(
              'border-b border-ink/10 py-4 text-[34px] font-semibold tracking-[-0.03em] text-ink transition-colors',
              isActive(link) && 'text-pink-strong'
            )}
          >
            {link.label}
          </Link>
        ))}
        <div data-menu-item className="mt-8">
          <Button href="/#join" onClick={onClose} className="w-full" size="lg">
            Join The Creator
          </Button>
        </div>
      </nav>
      <img data-menu-decor src="/images/heart-1.png" alt="" className="pointer-events-none absolute bottom-28 right-6 w-20" />
      <img data-menu-decor src="/images/bulb-lg.png" alt="" className="pointer-events-none absolute bottom-48 left-[55%] w-10" />
    </div>
  );
}

export default function Header() {
  const scrolled = useScrolled(24);
  const isActive = useIsActive();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const pathname = usePathname();

  useEffect(() => setOpen(false), [pathname]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-header-item]', { y: -24, autoAlpha: 0, stagger: 0.06, duration: 0.7, delay: 0.1 });
      });
    },
    { scope: headerRef }
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <header
        ref={headerRef}
        className={cn(
          'sticky top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300',
          scrolled ? 'bg-cream/85 shadow-[0_6px_30px_-18px_rgba(31,57,44,0.35)] backdrop-blur-md' : 'bg-transparent'
        )}
      >
        <div
          className={cn(
            'container-site relative flex items-center justify-between transition-[height] duration-300',
            scrolled ? 'h-[68px] lg:h-[84px]' : 'h-[68px] lg:h-[144px]'
          )}
        >
          <div data-header-item>
            <Logo />
          </div>

          <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 lg:block">
            <ul className="flex items-center gap-[28px]">
              {NAV_LINKS.map((link) => {
                const active = isActive(link);
                return (
                  <li key={link.href} data-header-item>
                    <Link
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'group relative py-2 text-[20px] font-normal tracking-[0.01em] text-ink transition-colors duration-300 hover:text-pink-strong',
                        active && 'text-pink-strong'
                      )}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className={cn(
                          'absolute -bottom-0.5 left-0 h-[2px] w-full origin-left rounded-full bg-pink transition-transform duration-300 ease-out',
                          active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100'
                        )}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div data-header-item className="hidden lg:block">
            <Button href="/#join" className="h-12 w-[214px] text-[18px]">
              Join The Creator
            </Button>
          </div>

          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full text-ink transition-colors hover:bg-pink-soft lg:hidden"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(true)}
            data-header-item
          >
            <Menu />
          </button>
        </div>
      </header>
      <MobileMenu open={open} onClose={() => setOpen(false)} isActive={isActive} />
    </>
  );
}
