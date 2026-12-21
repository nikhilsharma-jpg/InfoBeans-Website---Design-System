import { forwardRef, type HTMLAttributes } from 'react';
import css from './Blinker.module.css';
export interface BlinkerProps extends HTMLAttributes<HTMLSpanElement> { /** Figma state Active blinks; Default is hidden. */ active?: boolean }
/** Figma "Blinker": the text caret. */
export const Blinker = forwardRef<HTMLSpanElement, BlinkerProps>(function Blinker({ active = true, className = '', ...rest }, ref) {
  return <span ref={ref} className={`${css.root} ${className}`} data-active={active || undefined} aria-hidden="true" {...rest} />;
});
