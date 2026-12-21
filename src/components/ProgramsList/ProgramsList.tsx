import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ProgramsList.module.css';
export interface ProgramsListProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: string;
  accent?: string;
  items: string[];
  image?: ReactNode;
}
/** Figma "DisciplinesSection" (Our Programs). */
export const ProgramsList = forwardRef<HTMLElement, ProgramsListProps>(function ProgramsList({ title = 'Our', accent = 'Programs', items, image, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <div className={css.copy}>
          <h2 className={css.title}>{title} <span>{accent}</span></h2>
          <ul className={css.list}>{items.map((i) => <li key={i}>{i}</li>)}</ul>
        </div>
        {image && <div className={css.image}>{image}</div>}
      </div>
    </section>
  );
});
