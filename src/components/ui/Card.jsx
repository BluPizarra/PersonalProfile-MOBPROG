import { cn } from '../../lib/utils';

export function Card({ className = '', ...props }) {
  return (
    <div
      className={cn(
        'rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)]',
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className = '', ...props }) {
  return <div className={cn('flex flex-col gap-1.5 p-5 pb-0', className)} {...props} />;
}

export function CardTitle({ className = '', ...props }) {
  return (
    <h3
      className={cn(
        'text-lg font-bold leading-snug text-[var(--heading)]',
        className
      )}
      {...props}
    />
  );
}

export function CardDescription({ className = '', ...props }) {
  return (
    <p
      className={cn('text-sm leading-relaxed text-[var(--text-muted)]', className)}
      {...props}
    />
  );
}

export function CardContent({ className = '', ...props }) {
  return <div className={cn('p-5', className)} {...props} />;
}

export function CardFooter({ className = '', ...props }) {
  return (
    <div className={cn('flex items-center gap-3 p-5 pt-0', className)} {...props} />
  );
}
