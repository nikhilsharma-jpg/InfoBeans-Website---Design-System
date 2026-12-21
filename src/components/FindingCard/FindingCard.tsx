import { forwardRef, type HTMLAttributes } from 'react';
import css from './FindingCard.module.css';
export interface Finding {
  title: string;
  points: string[];
  outcome: string;
  /** Figma "What we did"; BeanTrail leaves it out. */
  pointsTitle?: string;
  /** Figma "Outcome", "The Outcome" or "In Practice". */
  outcomeTitle?: string;
}
export type FindingCardProps = Finding & Omit<HTMLAttributes<HTMLDivElement>, 'title'>;
/** Figma "Research / Finding Card". */
export const FindingCard = forwardRef<HTMLDivElement, FindingCardProps>(function FindingCard({ title, points, outcome, pointsTitle = 'What we did', outcomeTitle = 'Outcome', className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h3 className={css.title}>{title}</h3>
      {pointsTitle && <h4 className={css.label}>{pointsTitle}</h4>}
      <ul className={css.points}>{points.map((p) => <li key={p}>{p}</li>)}</ul>
      <div className={css.outcome}><h4 className={css.label}>{outcomeTitle}</h4><p>{outcome}</p></div>
    </div>
  );
});
