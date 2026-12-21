import { forwardRef, type HTMLAttributes } from 'react';
import css from './ServicesSection.module.css';
export interface ServicesSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  title: string;
}
/** Figma "Services Section" and "Services Section / Mobile". Children are <ServiceAccordion/> elements. */
export const ServicesSection = forwardRef<HTMLElement, ServicesSectionProps>(function ServicesSection({ eyebrow = 'Beyond the Pitch', title, children, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <header className={css.header}>
          <p className={css.eyebrow}>{eyebrow}</p>
          <h2 className={css.title}>{title}</h2>
        </header>
        <div className={css.list}>{children}</div>
      </div>
    </section>
  );
});
