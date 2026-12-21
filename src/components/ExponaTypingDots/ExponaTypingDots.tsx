import { forwardRef, type HTMLAttributes } from 'react';
import css from './ExponaTypingDots.module.css';
export interface ExponaTypingDotsProps extends HTMLAttributes<HTMLSpanElement> { label?: string }
/** Figma "Expona Chat Dots Interaction": the five states run as one loop. */
export const ExponaTypingDots = forwardRef<HTMLSpanElement, ExponaTypingDotsProps>(function ExponaTypingDots({ label = 'Expona is typing', className = '', ...rest }, ref) {
  return <span ref={ref} role="status" aria-label={label} className={`${css.root} ${className}`} {...rest}><i /><i /><i /></span>;
});
