import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './QuestionsSection.module.css';
export interface QuestionsSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  /** <QuestionCard/> elements. */
  children: ReactNode;
}
/** Figma "Questions Section" and "Questions Section / Mobile". */
export const QuestionsSection = forwardRef<HTMLElement, QuestionsSectionProps>(function QuestionsSection({ title, children, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{title}</h2>
      <div className={css.list}>{children}</div>
    </section>
  );
});
