import { forwardRef, type HTMLAttributes } from 'react';
import css from './Ticker.module.css';
export interface TickerProps extends HTMLAttributes<HTMLUListElement> { items: string[] }
/** Figma "ticker". */
export const Ticker = forwardRef<HTMLUListElement, TickerProps>(function Ticker({ items, className = '', ...rest }, ref) {
  return <ul ref={ref} className={`${css.root} ${className}`} {...rest}>{items.map((i) => <li key={i}>{i}</li>)}</ul>;
});
