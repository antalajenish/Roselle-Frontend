import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/cn';

export default function Logo({ className, onClick }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label="Rosélle home"
      className={cn('group inline-flex items-center gap-[2px] text-ink', className)}
    >
      <Image
        src="/images/logo-mark.png"
        alt=""
        width={42}
        height={37}
        priority
        className="h-[30px] w-auto transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110 md:h-[37px]"
      />
      <span className="text-[20px] font-semibold tracking-[-0.02em] md:text-[23px]">Rosélle</span>
    </Link>
  );
}
