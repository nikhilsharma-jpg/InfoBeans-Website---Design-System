import { forwardRef, useId, type HTMLAttributes } from 'react';
import { Button } from '../Button/Button';
import css from './RoleCard.module.css';
export interface RoleCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  department: string;
  title: string;
  /** e.g. "Full Time, Indore, Madhya Pradesh" */
  meta: string;
  /** e.g. "Experience: 5+ years" */
  experience: string;
  applyLabel?: string;
  onApply?: () => void;
}
/** Role card from the "A few roles we're excited about" block: notched top-left and bottom-right corners. */
export const RoleCard = forwardRef<HTMLElement, RoleCardProps>(function RoleCard({ department, title, meta, experience, applyLabel = 'Apply', onApply, className = '', ...rest }, ref) {
  const titleId = useId();
  return (
    <article ref={ref} className={`${css.root} ${className}`} aria-labelledby={titleId} {...rest}>
      <p className={css.department}>{department}</p>
      <div className={css.text}>
        <h3 id={titleId} className={css.title}>{title}</h3>
        <p className={css.line}>{meta}</p>
        <p className={css.line}>{experience}</p>
      </div>
      <Button withIcon className={css.apply} onClick={onApply} aria-describedby={titleId}>{applyLabel}</Button>
    </article>
  );
});
