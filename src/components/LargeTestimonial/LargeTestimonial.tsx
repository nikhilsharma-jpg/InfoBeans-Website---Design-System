import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './LargeTestimonial.module.css';
export interface LargeTestimonialProps extends HTMLAttributes<HTMLElement> {
  /** The quote, including its quotation marks. */
  children: ReactNode;
  author: string;
  company?: string;
  /** Client logo, shown in the white tag above the quote. */
  logo?: ReactNode;
}
/** Figma "Large Testimonial" (Wide and Narrow). */
export const LargeTestimonial = forwardRef<HTMLElement, LargeTestimonialProps>(function LargeTestimonial({ children, author, company, logo, className = '', ...rest }, ref) {
  return (
    <figure ref={ref} className={`${css.root} ${className}`} {...rest}>
      {logo && <div className={css.logo}>{logo}</div>}
      <blockquote className={css.quote}>{children}</blockquote>
      <span className={css.rule} aria-hidden="true" />
      <figcaption><span className={css.author}>{author}</span>{company && <span className={css.company}>{company}</span>}</figcaption>
    </figure>
  );
});
