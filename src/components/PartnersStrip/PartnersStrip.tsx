import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './PartnersStrip.module.css';
export interface PartnersStripProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Wrap the pink words in <em>. */
  title?: ReactNode;
  /** Partner badge images, each with alt text. */
  partners: ReactNode[];
}
/** Figma "Menu / Partners Strip (Desktop)" and "Menu / Partners Block (Mobile)". For a dark surface. */
export const PartnersStrip = forwardRef<HTMLDivElement, PartnersStripProps>(function PartnersStrip({ title = <>Partnerships drive <em>your success and ours</em></>, partners, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <p className={css.title}>{title}</p>
      <ul className={css.list}>{partners.map((p, i) => <li key={i} className={css.item}>{p}</li>)}</ul>
    </div>
  );
});
