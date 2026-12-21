import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './ArticleHero.module.css';
export interface ArticleHeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  image?: ReactNode;
  backHref?: string;
  backLabel?: string;
}
/** Figma "Container" on the Blog page: the article banner. */
export const ArticleHero = forwardRef<HTMLElement, ArticleHeroProps>(function ArticleHero({ title, image, backHref = '#', backLabel = 'Back to Blog List', className = '', ...rest }, ref) {
  return (
    <header ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.text}>
        <a className={css.back} href={backHref}><Icon name="arrowLeft" size={16} />{backLabel}</a>
        <h1 className={css.title}>{title}</h1>
      </div>
      <div className={css.media}>{image}</div>
    </header>
  );
});
