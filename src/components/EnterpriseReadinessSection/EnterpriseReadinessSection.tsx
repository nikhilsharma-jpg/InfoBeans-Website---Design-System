import { forwardRef, type HTMLAttributes } from 'react';
import { ReadinessCard } from '../ReadinessCard/ReadinessCard';
import css from './EnterpriseReadinessSection.module.css';
export interface ReadinessItem { number: string; title: string; body: string }
export interface EnterpriseReadinessSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  title: string;
  items: ReadinessItem[];
}
/** Figma "Enterprise Readiness Section" and its 390px version. The first card is notched top left, the last bottom right. */
export const EnterpriseReadinessSection = forwardRef<HTMLElement, EnterpriseReadinessSectionProps>(function EnterpriseReadinessSection({ eyebrow = 'Engineered for the Enterprise', title, items, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <header className={css.header}>
        <p className={css.eyebrow}>{eyebrow}</p>
        <h2 className={css.title}>{title}</h2>
      </header>
      <div className={css.grid}>
        {items.map((item, i) => <ReadinessCard key={item.number + item.title} {...item} className={css.card} variant={i === 0 ? 'topLeft' : i === items.length - 1 ? 'bottomRight' : 'middle'} />)}
      </div>
    </section>
  );
});
