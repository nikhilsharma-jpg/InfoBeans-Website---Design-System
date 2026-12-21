import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import css from './ConfidenceAccordion.module.css';
export interface ConfidenceItem { title: string; description: string; /** Certification or partner badge. */ media?: ReactNode }
export interface ConfidenceAccordionProps extends HTMLAttributes<HTMLDivElement> {
  items: ConfidenceItem[];
  defaultExpanded?: number;
}
/** Figma "Delivery Confidence / Accordion": one row open at a time. */
export const ConfidenceAccordion = forwardRef<HTMLDivElement, ConfidenceAccordionProps>(function ConfidenceAccordion({ items, defaultExpanded = 0, className = '', ...rest }, ref) {
  const [open, setOpen] = useState(defaultExpanded);
  const id = useId();
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      {items.map((item, i) => (
        <div key={item.title} className={css.row}>
          <div className={css.inner}>
            <div className={css.media}>{item.media}</div>
            <div className={css.text}>
              <h3 className={css.heading}><button type="button" className={css.title} aria-expanded={i === open} aria-controls={`${id}-${i}`} onClick={() => setOpen(i)}>{item.title}</button></h3>
              <p id={`${id}-${i}`} className={css.description} hidden={i !== open}>{item.description}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
});
