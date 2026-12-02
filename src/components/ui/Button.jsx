import { forwardRef } from 'react';
import { buttonVariants } from './buttonVariants';

const Button = forwardRef(
  (
    { className = '', variant = 'primary', size = 'default', type = 'button', ...props },
    ref
  ) => (
    <button
      ref={ref}
      type={type}
      className={buttonVariants({ variant, size, className })}
      {...props}
    />
  )
);

Button.displayName = 'Button';

export default Button;
