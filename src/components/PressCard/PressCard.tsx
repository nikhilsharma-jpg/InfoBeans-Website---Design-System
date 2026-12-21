import { forwardRef, type HTMLAttributes } from 'react';
import { Button } from '../Button/Button';
import css from './PressCard.module.css';
export interface PressCardProps extends HTMLAttributes<HTMLElement> {
  /** e.g. "June 2026" */
  date: string;
  source: string;
  title: string;
  /** Called by the Visit button, which appears on hover and keyboard focus (Figma "Hover" state). */
  onVisit?: () => void;
  visitLabel?: string;
}
export const PressCard = forwardRef<HTMLElement, PressCardProps>(function PressCard({ date, source, title, onVisit, visitLabel = 'Visit', className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${className}`} {...rest}>
      <time className={css.date}>{date}</time>
      <div className={css.card}>
        <div className={css.text}><p className={css.source}>{source}</p><h3 className={css.title}>{title}</h3></div>
        {onVisit && <Button withIcon className={css.visit} onClick={onVisit}>{visitLabel}</Button>}
      </div>
    </article>
  );
});
