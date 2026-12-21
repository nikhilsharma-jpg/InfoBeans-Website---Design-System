import { forwardRef, type HTMLAttributes } from 'react';
import css from './CardBase.module.css';
export interface CardBaseProps extends HTMLAttributes<HTMLDivElement> { shape?: 'square' | 'rectangle' }
export const CardBase = forwardRef<HTMLDivElement, CardBaseProps>(function CardBase({ shape = 'square', className = '', ...rest }, ref) {
  return <div ref={ref} className={`${css.root} ${css[shape]} ${className}`} {...rest} />;
});
