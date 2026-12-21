import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ValuesSection.module.css';
export interface ValueItem { title: string; description: string; index?: string }
export interface ValuesSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red word in <em>. */
  title: ReactNode;
  items: ValueItem[];
}
/** Figma "Values_Section" (core values). Only a 390px frame exists. */
export const ValuesSection = forwardRef<HTMLElement, ValuesSectionProps>(function ValuesSection({ title, items, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{title}</h2>
      <ol className={css.list}>
        {items.map((v, i) => (
          <li key={v.title} className={css.item}>
            <div className={css.head}>
              <span className={css.index} aria-hidden="true">[{v.index ?? String(i + 1).padStart(2, '0')}]</span>
              <h3 className={css.name}>{v.title}</h3>
            </div>
            <p className={css.text}>{v.description}</p>
          </li>
        ))}
      </ol>
    </section>
  );
});
