import Link from 'next/link';
import { cn } from '@/lib/cn';

const VARIANTS = {
  primary:
    'bg-pink text-white hover:bg-pink-strong hover:shadow-[0_10px_30px_-8px_rgba(255,68,224,0.65)] active:scale-[0.97]',
  soft: 'bg-pink-soft text-ink hover:bg-pink hover:text-white active:scale-[0.97]',
  outline: 'border border-ink/80 text-ink hover:bg-ink hover:text-white active:scale-[0.97]',
  white: 'bg-white text-ink hover:bg-ink hover:text-white active:scale-[0.97]',
};

const SIZES = {
  sm: 'h-10 px-5 text-[15px]',
  md: 'h-12 px-8 text-[17px] md:text-[18px]',
  lg: 'h-14 px-9 text-[18px]',
};

/** Pill button. Renders a Next.js Link when `href` is provided. */
export default function Button({ href, variant = 'primary', size = 'md', className, children, ...props }) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-[0.01em] whitespace-nowrap',
    'transition-[background-color,color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5',
    'disabled:pointer-events-none disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
