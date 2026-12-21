import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './QuestionCard.module.css';
export interface QuestionCardProps extends HTMLAttributes<HTMLElement> {
  /** Short category on the left, e.g. "Legacy Modernization". */
  label: string;
  children: ReactNode;
}
export const QuestionCard = forwardRef<HTMLElement, QuestionCardProps>(function QuestionCard({ label, children, className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${className}`} {...rest}>
      <span className={css.cornerTl} aria-hidden="true" /><span className={css.cornerBr} aria-hidden="true" />
      <p className={css.label}>{label}</p>
      <p className={css.question}>{children}</p>
    </article>
  );
});
