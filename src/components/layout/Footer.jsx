import Link from 'next/link';
import { Copyright, Facebook, Instagram, LinkedIn } from '@/components/ui/Icons';
import { NAV_LINKS, SOCIAL_LINKS } from '@/lib/nav';

const ICONS = { Instagram, Facebook, LinkedIn };

export default function Footer() {
  return (
    <footer className="pb-8 pt-2 lg:pb-[52px]">
      <div className="container-site relative flex flex-col items-center gap-6 lg:flex-row lg:justify-between lg:gap-0">
        <p className="order-3 flex items-center gap-1 text-[12px] text-ink lg:order-1 lg:gap-2 lg:text-[20px]">
          <Copyright className="h-3 w-3 lg:h-[26px] lg:w-[26px]" />
          Rosélle. All Rights Reserved.
        </p>
        <nav aria-label="Footer" className="order-1 lg:absolute lg:left-1/2 lg:order-2 lg:-translate-x-1/2">
          <ul className="flex flex-col items-center gap-3 lg:flex-row lg:gap-[28px]">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[13px] font-medium text-ink transition-colors hover:text-pink-strong lg:font-normal lg:text-[20px]"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <ul className="order-2 flex items-center gap-3 lg:order-3 lg:gap-4">
          {SOCIAL_LINKS.map(({ label, href, icon }) => {
            const Icon = ICONS[icon];
            return (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={label}
                  className="block text-ink transition-[color,transform] duration-300 hover:-translate-y-1 hover:scale-110 hover:text-pink-strong"
                >
                  <Icon className="h-6 w-6 lg:h-8 lg:w-8" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}
