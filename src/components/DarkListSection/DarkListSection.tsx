import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './DarkListSection.module.css';
export interface DarkListSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red words in <em>. */
  title: ReactNode;
  items: string[];
}
/** Figma "Dark Section with Cards": heading beside a two-column list in a dark panel. */
export const DarkListSection = forwardRef<HTMLElement, DarkListSectionProps>(function DarkListSection({ title, items, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <h2 className={css.title}>{title}</h2>
        <ul className={css.panel}>{items.map((t, i) => <li key={t + i} className={css.item}>{t}</li>)}</ul>
      </div>
    </section>
  );
});
