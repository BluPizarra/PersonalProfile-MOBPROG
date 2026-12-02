import { cn } from '../../lib/utils';

const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus-ring)] disabled:opacity-50 disabled:pointer-events-none select-none';

const VARIANT_CLASSES = {
  primary:
    'bg-[#f5c400] text-[#001840] border border-[#001840]/25 hover:bg-[#e5b700] active:bg-[#d4a900]',
  secondary:
    'bg-[#102a71] text-[#fffdf0] border border-[#102a71] dark:border-[#ffdc5f] hover:bg-[#001840] active:bg-[#00112e]',
  outline:
    'bg-[var(--surface)] text-[var(--text)] border border-[var(--control-border)] hover:bg-[var(--surface-alt)] active:bg-[var(--border)]',
  ghost:
    'bg-transparent text-[var(--text)] border border-transparent hover:bg-[var(--surface-alt)] hover:border-[var(--border)] active:bg-[var(--border)]',
};

const SIZE_CLASSES = {
  default: 'min-h-11 px-4 py-2.5',
  sm: 'min-h-11 px-3.5 py-2 text-xs',
  icon: 'min-h-11 min-w-11 p-2.5',
};

export function buttonVariants({
  variant = 'primary',
  size = 'default',
  className = '',
} = {}) {
  return cn(
    BASE_CLASSES,
    VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] || SIZE_CLASSES.default,
    className
  );
}
