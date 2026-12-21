import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './ServiceAccordion.module.css';
export interface ServiceAccordionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: string;
  /** Description shown when open. */
  children: ReactNode;
  /** Scope tags under the description. */
  tags?: string[];
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}
/** Figma "Service Accordion" (Expanded / Collapsed) and the 390px "Service Accordion Item". */
export const ServiceAccordion = forwardRef<HTMLDivElement, ServiceAccordionProps>(function ServiceAccordion({ title, children, tags, expanded, defaultExpanded = false, onExpandedChange, className = '', ...rest }, ref) {
  const [own, setOwn] = useState(defaultExpanded);
  const open = expanded ?? own;
  const id = useId();
  const toggle = () => { setOwn(!open); onExpandedChange?.(!open); };
  return (
    <div ref={ref} className={`${css.root} ${className}`} data-open={open || undefined} {...rest}>
      <h3 className={css.heading}>
        <button type="button" id={`${id}b`} className={css.header} aria-expanded={open} aria-controls={id} onClick={toggle}>
          <span className={css.title}>{title}</span>
          <Icon name={open ? 'minusActive' : 'plusInactive'} size={18} className={css.icon} />
        </button>
      </h3>
      <div id={id} role="region" aria-labelledby={`${id}b`} className={css.panel} hidden={!open}>
        <div className={css.text}>{children}</div>
        {tags && tags.length > 0 && <ul className={css.tags}>{tags.map((t, i) => <li key={t + i} className={css.tag}>{t}</li>)}</ul>}
      </div>
    </div>
  );
});
