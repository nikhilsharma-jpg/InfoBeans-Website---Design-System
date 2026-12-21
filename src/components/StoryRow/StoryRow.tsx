import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './StoryRow.module.css';
export interface StoryRowProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  category: string;
  /** Wrap the result to highlight in <strong>. */
  title: ReactNode;
  tags?: string[];
  /** Figma State=Inactive: dimmed while another row has attention. */
  inactive?: boolean;
}
/** Figma "Background" / "Background+HorizontalBorder" rows (Default, Hover, Inactive). */
export const StoryRow = forwardRef<HTMLAnchorElement, StoryRowProps>(function StoryRow({ category, title, tags = [], inactive, href = '#', className = '', ...rest }, ref) {
  return (
    <a ref={ref} href={href} className={`${css.root} ${className}`} data-inactive={inactive || undefined} {...rest}>
      <span className={css.text}>
        <span className={css.category}>{category}</span>
        <span className={css.title}>{title}</span>
        {tags.length > 0 && <span className={css.tags}>{tags.map((t) => <span key={t} className={css.tag}>{t}</span>)}</span>}
      </span>
      <Icon name="arrowRight" size={20} className={css.arrow} />
    </a>
  );
});
