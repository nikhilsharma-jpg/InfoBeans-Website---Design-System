import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { ShareLinks, type ShareLinksProps } from '../ShareLinks/ShareLinks';
import css from './AuthorByline.module.css';
export interface AuthorBylineProps extends HTMLAttributes<HTMLDivElement> {
  author: string;
  date: string;
  readTime?: string;
  photo?: ReactNode;
  share?: ShareLinksProps;
}
/** Figma "Publisher Name": author, date and the share row. */
export const AuthorByline = forwardRef<HTMLDivElement, AuthorBylineProps>(function AuthorByline({ author, date, readTime, photo, share, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.who}>
        {photo && <span className={css.photo}>{photo}</span>}
        <div>
          <p className={css.by}>Article by <span>{author}</span></p>
          <p className={css.date}>{date}{readTime && ` | ${readTime}`}</p>
        </div>
      </div>
      {share && <ShareLinks label="Share this article" {...share} className={css.share} />}
    </div>
  );
});
