import Image from 'next/image';
import { asset } from '@/lib/assets';
import { cn } from '@/lib/cn';

/** Cut-out photo with its floating 3D props, positioned relative to the photo's own size. */
export default function StepFigure({ step, className, priority = false }) {
  const img = asset(step.image);
  return (
    <div className={cn('relative', className)} style={{ aspectRatio: `${img.width} / ${img.height}` }}>
      <Image
        src={img.src}
        alt=""
        width={img.width}
        height={img.height}
        priority={priority}
        data-step-photo
        className="absolute inset-0 h-full w-full"
        sizes="(min-width: 1024px) 480px, 80vw"
      />
      {step.extras.map((e) => {
        const a = asset(e.name);
        return (
          <div
            key={e.name}
            aria-hidden="true"
            className="absolute"
            style={{
              left: `${(e.x / img.width) * 100}%`,
              top: `${(e.y / img.height) * 100}%`,
              width: `${(a.width / img.width) * 100}%`,
            }}
          >
            <Image
              src={a.src}
              alt=""
              width={a.width}
              height={a.height}
              data-float={e.float}
              data-rotate={e.rotate}
              data-step-prop
              className="h-auto w-full"
            />
          </div>
        );
      })}
    </div>
  );
}
