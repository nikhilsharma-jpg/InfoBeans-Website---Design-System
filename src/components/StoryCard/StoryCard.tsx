import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import css from './StoryCard.module.css';
export interface StoryCardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  title: string;
  name: string;
  /** Cut-out portrait ("Story card photo"). */
  photo?: ReactNode;
  /** "large" and "small" are the square card; "wide" is the banner card, which shows the name on hover and focus. */
  size?: 'large' | 'small' | 'wide';
}
/** Figma "Story card (square)", "Story card photo" and "Story card · A few seconds, worth a lifetime". */
export const StoryCard = forwardRef<HTMLAnchorElement, StoryCardProps>(function StoryCard({ title, name, photo, size = 'large', className = '', href = '#', ...rest }, ref) {
  return (
    <a ref={ref} href={href} className={`${css.root} ${css[size]} ${className}`} {...rest}>
      <span className={css.title}>{title}</span>
      <span className={css.name}>{name}</span>
      <span className={css.photo} aria-hidden="true">{photo}</span>
    </a>
  );
});
