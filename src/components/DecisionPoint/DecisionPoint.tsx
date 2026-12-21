import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './DecisionPoint.module.css';
export interface DecisionPointProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: string;
  subtitle?: string;
  description: string;
  action?: ReactNode;
  person: { name: string; role: string; linkedinHref?: string };
  /** Cut-out portrait (Figma Portrait=Yes). */
  portrait?: ReactNode;
  hint?: string;
}
/** Figma "Case Study / Decision Point" (Portrait No, Yes). */
export const DecisionPoint = forwardRef<HTMLElement, DecisionPointProps>(function DecisionPoint({ title = 'Feels similar?', subtitle = 'There’s more we can explore together.', description, action, person, portrait, hint = 'scroll for full story', className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <div className={css.card}>
          <h2 className={css.title}>{title}<span>{subtitle}</span></h2>
          <p className={css.description}>{description}</p>
          {action}
          <div className={css.person}>
            <p className={css.name}>{person.name}</p>
            <p className={css.role}>{person.role}</p>
            {person.linkedinHref && <a href={person.linkedinHref} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </div>
        <div className={css.stage}><div className={css.shape} aria-hidden="true" />{portrait && <div className={css.portrait}>{portrait}</div>}</div>
        <p className={css.hint}>{hint}<Icon name="arrowRight" size={16} /></p>
      </div>
    </section>
  );
});
