import { forwardRef, type HTMLAttributes } from 'react';
import css from './IndustrySolutionsSection.module.css';
export interface IndustrySolutionsSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  title: string;
}
/** Figma "Industry Solutions Section" and its 390px version. Children are <IndustrySolutionCard/> elements. */
export const IndustrySolutionsSection = forwardRef<HTMLElement, IndustrySolutionsSectionProps>(function IndustrySolutionsSection({ eyebrow = 'Industry Solutions', title, children, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <header className={css.header}>
        <p className={css.eyebrow}>{eyebrow}</p>
        <h2 className={css.title}>{title}</h2>
      </header>
      <div className={css.list}>{children}</div>
    </section>
  );
});
