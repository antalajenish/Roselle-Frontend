import { cn } from '@/lib/cn';

export default function Eyebrow({ children, className, ...props }) {
  return (
    <p className={cn('text-[13px] font-medium uppercase tracking-[0.06em] text-ink md:text-[19px]', className)} {...props}>
      {children}
    </p>
  );
}
