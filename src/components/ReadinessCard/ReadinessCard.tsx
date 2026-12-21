import { forwardRef, type HTMLAttributes } from 'react';
import css from './ReadinessCard.module.css';
export interface ReadinessCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** e.g. "01" */
  number: string;
  title: string;
  body: string;
  /** Figma variants: notched top left, plain middle, notched bottom right. */
  variant?: 'topLeft' | 'middle' | 'bottomRight';
}
/** Figma "Readiness Card / Top Left, Middle, Bottom Right" and their 390px versions. */
export const ReadinessCard = forwardRef<HTMLElement, ReadinessCardProps>(function ReadinessCard({ number, title, body, variant = 'topLeft', className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${css[variant]} ${className}`} {...rest}>
      <div className={css.card}>
        {variant !== 'middle' && <span className={css.corner} aria-hidden="true" />}
        <span className={css.number}>{number}</span>
        <div className={css.text}><h3 className={css.title}>{title}</h3><p className={css.body}>{body}</p></div>
      </div>
    </article>
  );
});
