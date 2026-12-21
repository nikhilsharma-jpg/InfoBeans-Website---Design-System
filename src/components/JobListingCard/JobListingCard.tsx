import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './JobListingCard.module.css';
export interface JobListingCardProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  title: string;
  location: string;
  /** Tags such as "5+ Years", "Full Time". Used in the default variant; the compact variant folds them into the meta line. */
  tags?: string[];
  /** Figma State "Default" or "Compact". "Hover" is the :hover and :focus-visible state. */
  variant?: 'default' | 'compact';
  applyLabel?: string;
}
/** The whole card is one link; "Apply" is a visual affordance, not a second control. */
export const JobListingCard = forwardRef<HTMLAnchorElement, JobListingCardProps>(function JobListingCard({ title, location, tags = [], variant = 'default', applyLabel = 'Apply', className = '', ...rest }, ref) {
  const compact = variant === 'compact';
  return (
    <a ref={ref} className={`${css.root} ${compact ? css.compact : ''} ${className}`} {...rest}>
      <span className={css.info}>
        <span className={css.title}>{title}</span>
        <span className={css.meta}>{compact ? [...tags.filter((t) => /time/i.test(t)), location].join(', ') : location}</span>
        {!compact && tags.length > 0 && <span className={css.tags}>{tags.map((t) => <span key={t} className={css.tag}>{t}</span>)}</span>}
      </span>
      <span className={css.apply} aria-hidden={false}>{applyLabel}{!compact && <Icon name="buttonArrow" size={20} />}</span>
    </a>
  );
});
