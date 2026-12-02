import { cn } from '../../lib/utils';

export function Label({ className = '', ...props }) {
  return (
    <label
      className={cn(
        'block text-sm font-semibold text-[var(--text)] mb-1.5',
        className
      )}
      {...props}
    />
  );
}
