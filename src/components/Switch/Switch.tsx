import { forwardRef, type InputHTMLAttributes } from 'react';
import css from './Switch.module.css';
export interface SwitchProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  size?: 'large' | 'small';
}
export const Switch = forwardRef<HTMLInputElement, SwitchProps>(function Switch({ size = 'large', className = '', ...rest }, ref) {
  return <input ref={ref} type="checkbox" role="switch" className={`${css.root} ${css[size]} ${className}`} {...rest} />;
});
