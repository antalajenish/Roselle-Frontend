import { cn } from '@/lib/cn';

/** Loading skeletons, error (with retry) and empty states for API-driven sections. */
export function Skeleton({ className }) {
  return <div className={cn('animate-pulse rounded-[16px] bg-ink/[0.07]', className)} />;
}

export function SkeletonList({ count = 3, className, itemClassName }) {
  return (
    <div className={className} role="status" aria-live="polite">
      <span className="sr-only">Loading…</span>
      {Array.from({ length: count }, (_, i) => (
        <Skeleton key={i} className={itemClassName} />
      ))}
    </div>
  );
}

export function ErrorState({ message, onRetry, className }) {
  return (
    <div role="alert" className={cn('rounded-[20px] border border-danger/20 bg-white p-6 text-center', className)}>
      <p className="text-[16px] text-ink">{message || 'Something went wrong.'}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 rounded-full bg-ink px-5 py-2 text-[15px] font-medium text-white transition hover:bg-pink"
        >
          Try again
        </button>
      )}
    </div>
  );
}

export function EmptyState({ message, className }) {
  return (
    <div className={cn('rounded-[20px] border border-dashed border-ink/20 p-6 text-center text-ink/70', className)}>
      {message}
    </div>
  );
}
