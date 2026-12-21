import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import css from './CapabilitiesAccordion.module.css';
export interface Capability { title: string; description: string; badge?: ReactNode }
export interface CapabilitiesAccordionProps extends HTMLAttributes<HTMLDivElement> {
  items: Capability[];
  defaultOpen?: number;
}
/** Figma "Enterprise Capabilities Accordion": one item open at a time, badge art to the left. */
export const CapabilitiesAccordion = forwardRef<HTMLDivElement, CapabilitiesAccordionProps>(function CapabilitiesAccordion({ items, defaultOpen = 0, className = '', ...rest }, ref) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.title} className={css.item} data-open={isOpen || undefined}>
            <div className={css.badge} aria-hidden="true">{item.badge}</div>
            <div className={css.content}>
              <h3 className={css.heading}><button type="button" className={css.header} id={`${id}b${i}`} aria-expanded={isOpen} aria-controls={`${id}${i}`} onClick={() => setOpen(i)}>{item.title}</button></h3>
              <div role="region" id={`${id}${i}`} aria-labelledby={`${id}b${i}`} hidden={!isOpen}><p className={css.text}>{item.description}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
});
