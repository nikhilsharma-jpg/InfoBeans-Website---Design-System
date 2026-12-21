import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './MenuAccordionRow.module.css';
export interface MenuAccordionRowProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: string;
  children: ReactNode;
  defaultOpen?: boolean;
}
/** Figma "Menu / Accordion Row (Mobile)". For a dark surface. */
export const MenuAccordionRow = forwardRef<HTMLDivElement, MenuAccordionRowProps>(function MenuAccordionRow({ title, children, defaultOpen = false, className = '', ...rest }, ref) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div ref={ref} className={`${css.root} ${className}`} data-open={open || undefined} {...rest}>
      <button type="button" className={css.header} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        <span>{title}</span><Icon name="chevronDown" size={14} className={css.chevron} />
      </button>
      <div id={id} className={css.panel} hidden={!open}>{children}</div>
    </div>
  );
});
