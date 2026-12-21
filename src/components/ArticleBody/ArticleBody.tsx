import { forwardRef, type HTMLAttributes } from 'react';
import css from './ArticleBody.module.css';
export type ArticleBodyProps = HTMLAttributes<HTMLDivElement>;
/** Figma "Blog text": type styles for article content (h2, h3, p, lists, links, images). */
export const ArticleBody = forwardRef<HTMLDivElement, ArticleBodyProps>(function ArticleBody({ className = '', ...rest }, ref) {
  return <div ref={ref} className={`${css.root} ${className}`} {...rest} />;
});
