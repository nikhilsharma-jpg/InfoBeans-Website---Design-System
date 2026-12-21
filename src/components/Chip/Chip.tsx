import { forwardRef, type HTMLAttributes } from 'react';
import css from './Chip.module.css';
export interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  /** "default" is translucent white and needs a dark surface. */
  variant?: 'default' | 'cream';
  size?: 'sm' | 'md' | 'lg';
}
export const Chip = forwardRef<HTMLSpanElement, ChipProps>(function Chip({ variant = 'default', size = 'md', className = '', ...rest }, ref) {
  return <span ref={ref} className={`${css.root} ${css[variant]} ${css[size]} ${className}`} {...rest} />;
});
