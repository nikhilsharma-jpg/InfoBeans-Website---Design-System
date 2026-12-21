import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './StoryContent.module.css';
export interface StoryContentProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  quote?: ReactNode;
  /** Paragraphs. */
  children: ReactNode;
}
/** Figma "Story content", "Story title (mobile)" and "Story body (mobile)". For a dark surface. */
export const StoryContent = forwardRef<HTMLElement, StoryContentProps>(function StoryContent({ title, quote, children, className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <h2 className={css.title}>{title}</h2>
        {quote && <blockquote className={css.quote}>{quote}</blockquote>}
        <div className={css.body}>{children}</div>
      </div>
    </article>
  );
});
