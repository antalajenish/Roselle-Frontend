import { cn } from '@/lib/cn';

/** Hand-drawn ellipse that circles a word (hero "imaginative", "grow on any Platform"). */
export function ScribbleEllipse({ className, color = 'var(--color-pink)', strokeWidth = 5 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 640 140"
      preserveAspectRatio="none"
      fill="none"
      className={cn('pointer-events-none absolute', className)}
    >
      <path
        data-draw
        d="M318 128C190 132 46 118 14 84 -14 52 86 22 236 14 404 4 590 18 622 52c22 24-6 48-92 60-96 13-206 12-300 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** Brush-stroke underline ("opportunities!", "can"). */
export function Underline({ className, color = 'var(--color-pink)', strokeWidth = 6 }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 420 24"
      preserveAspectRatio="none"
      fill="none"
      className={cn('pointer-events-none absolute', className)}
    >
      <path
        data-draw
        d="M4 20C120 12 260 6 414 6"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
