import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import css from './ArticleRow.module.css';
export interface ArticleRowProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  /** e.g. "Blog", "Press", "Event". */
  category: string;
  title: string;
  image?: ReactNode;
  /** Events only. */
  where?: string;
  when?: string;
}
/** One row of Figma "blog list" and "all-articles". */
export const ArticleRow = forwardRef<HTMLAnchorElement, ArticleRowProps>(function ArticleRow({ category, title, image, where, when, href = '#', className = '', ...rest }, ref) {
  return (
    <a ref={ref} href={href} className={`${css.root} ${className}`} {...rest}>
      <span className={css.inner}>
        <span className={css.media}>{image}</span>
        <span className={css.text}>
          <span className={css.category}>{category}</span>
          <span className={css.title}>{title}</span>
          {(where || when) && <span className={css.event}>{where && <span>Where: <b>{where}</b></span>}{when && <span>When: <b>{when}</b></span>}</span>}
        </span>
      </span>
    </a>
  );
});
