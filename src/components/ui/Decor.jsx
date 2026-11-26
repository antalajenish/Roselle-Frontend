import Image from 'next/image';
import { asset } from '@/lib/assets';
import { cn } from '@/lib/cn';

/**
 * Absolutely positioned decorative image, placed in design-frame coordinates so the
 * layout scales proportionally with the section. Wrapper layers keep transforms
 * from fighting each other: parallax (scroll) > mouse follow > float/spin (loop).
 *
 * frame: [width, height] of the design area the coordinates refer to.
 */
export default function Decor({
  name,
  x,
  y,
  w,
  frame = [1512, 900],
  float,
  rotate,
  spin,
  parallax,
  mouse,
  hover = false,
  className,
  imgClassName,
  priority = false,
}) {
  const a = asset(name);
  const width = w ?? a.width;
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute', className)}
      style={{
        left: `${(x / frame[0]) * 100}%`,
        top: `${(y / frame[1]) * 100}%`,
        width: `${(width / frame[0]) * 100}%`,
      }}
      data-parallax={parallax}
    >
      <div data-mouse={mouse}>
        <Image
          src={a.src}
          alt=""
          width={a.width}
          height={a.height}
          priority={priority}
          sizes={`${Math.round((width / frame[0]) * 100)}vw`}
          className={cn(
            'h-auto w-full select-none',
            hover && 'pointer-events-auto transition-transform duration-500 hover:scale-110',
            imgClassName
          )}
          data-float={float}
          data-rotate={rotate}
          data-spin={spin}
        />
      </div>
    </div>
  );
}
