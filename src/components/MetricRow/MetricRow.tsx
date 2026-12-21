import { forwardRef, type LiHTMLAttributes } from 'react';
import css from './MetricRow.module.css';
export interface Metric2 { label: string; value: string }
export type MetricRowProps = Metric2 & LiHTMLAttributes<HTMLLIElement>;
/** Figma "Metric Row Mobile" and the rows of the benefits card. Use inside a list. */
export const MetricRow = forwardRef<HTMLLIElement, MetricRowProps>(function MetricRow({ label, value, className = '', ...rest }, ref) {
  return <li ref={ref} className={`${css.root} ${className}`} {...rest}><span>{label}</span><span className={css.value}>{value}</span></li>;
});
