import { cn } from '../../lib/utils';

const BADGE_VARIANTS = {
  default:
    'bg-[var(--surface-alt)] text-[var(--text)] border border-[var(--border)] rounded-sm',
  course:
    'bg-transparent text-[var(--text-muted)] border border-[var(--control-border)] rounded-sm font-mono uppercase tracking-wider',
  statusDone:
    'bg-[#102a71] text-[#fffdf0] border border-[#102a71] dark:border-[#ffdc5f] rounded-md',
  statusActive:
    'bg-[#f5c400] text-[#001840] border border-[#001840]/25 rounded-md',
};

export function Badge({ className = '', variant = 'default', ...props }) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-1 text-xs font-semibold leading-none whitespace-nowrap',
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.default,
        className
      )}
      {...props}
    />
  );
}
