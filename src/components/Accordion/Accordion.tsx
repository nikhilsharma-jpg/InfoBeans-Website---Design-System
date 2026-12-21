import { useId, useState, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './Accordion.module.css';
export interface AccordionProps {
  title: string;
  /** Figma "content" slot */
  children: ReactNode;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
}
export function Accordion({ title, children, expanded, defaultExpanded = false, onExpandedChange }: AccordionProps) {
  const [own, setOwn] = useState(defaultExpanded); const open = expanded ?? own; const id = useId();
  return (
    <div className={css.root}>
      <h3 className={css.heading}>
        <button type="button" id={`${id}-h`} className={css.header} aria-expanded={open} aria-controls={`${id}-p`} onClick={() => { setOwn(!open); onExpandedChange?.(!open); }}>
          {title}<Icon name={open ? 'minus' : 'plus'} size={20} />
        </button>
      </h3>
      <div id={`${id}-p`} role="region" aria-labelledby={`${id}-h`} className={css.panel} hidden={!open}>{children}</div>
    </div>
  );
}
