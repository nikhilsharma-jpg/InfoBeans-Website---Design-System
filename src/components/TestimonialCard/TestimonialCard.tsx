import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './TestimonialCard.module.css';
export interface TestimonialCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  /** Short pull-quote headline. */
  heading?: string;
  /** Full quote. */
  children: ReactNode;
  author: string;
  role?: string;
}
export const TestimonialCard = forwardRef<HTMLElement, TestimonialCardProps>(function TestimonialCard({ eyebrow, heading, children, author, role, className = '', ...rest }, ref) {
  return (
    <figure ref={ref} className={`${css.root} ${className}`} {...rest}>
      {eyebrow && <p className={css.eyebrow}>{eyebrow}</p>}
      {heading && <h3 className={css.heading}>{heading}</h3>}
      <blockquote className={css.quote}>{children}</blockquote>
      <figcaption className={css.author}><span className={css.name}>{author}</span>{role && <span className={css.role}>{role}</span>}</figcaption>
    </figure>
  );
});
