import { forwardRef, useState, type HTMLAttributes } from 'react';
import css from './MetricRows.module.css';
export interface Metric { title: string; description: string }
export interface MetricRowsProps extends HTMLAttributes<HTMLDListElement> {
  items: Metric[];
  defaultActive?: number;
}
/** Figma "Metrics Container" and "Metric Rows" (Default, Hover): the active row shows its description. */
export const MetricRows = forwardRef<HTMLDListElement, MetricRowsProps>(function MetricRows({ items, defaultActive = 0, className = '', ...rest }, ref) {
  const [active, setActive] = useState(defaultActive);
  return (
    <dl ref={ref} className={`${css.root} ${className}`} {...rest}>
      {items.map((item, i) => (
        <div key={item.title} className={css.row} data-active={i === active || undefined} onMouseEnter={() => setActive(i)}>
          <dt><button type="button" className={css.title} aria-expanded={i === active} onClick={() => setActive(i)} onFocus={() => setActive(i)}>{item.title}</button></dt>
          <dd className={css.description} hidden={i !== active}>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
});
