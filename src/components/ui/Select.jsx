import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Select = forwardRef(({ className = '', children, ...props }, ref) => (
  <select
    ref={ref}
    className={cn(
      'w-full min-h-11 rounded-md border border-[var(--control-border)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--text)] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--focus-ring)]',
      className
    )}
    {...props}
  >
    {children}
  </select>
));

Select.displayName = 'Select';

export default Select;
