import { forwardRef, type HTMLAttributes } from 'react';
import css from './ChallengeOutcome.module.css';
export interface ChallengeItem { title: string; body: string }
export interface ChallengeOutcomeProps extends HTMLAttributes<HTMLElement> {
  items: ChallengeItem[];
  /** 1-based open item, e.g. driven by scroll. Items before it keep only their title, later ones are not shown. Without it all are open. */
  step?: number;
}
/** Figma "Challenge & Outcome / Section" (Challenge, Why It Mattered, Outcome, Impact). One red marker is added per step. */
export const ChallengeOutcome = forwardRef<HTMLElement, ChallengeOutcomeProps>(function ChallengeOutcome({ items, step, className = '', ...rest }, ref) {
  const current = step === undefined ? items.length : Math.min(Math.max(step, 1), items.length);
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
      <div className={css.markers} aria-hidden="true">{items.slice(0, Math.min(current, 4)).map((i) => <span key={i.title} className={css.marker} />)}</div>
      <div className={css.list}>
        {items.slice(0, current).map((item, i) => (
          <div key={item.title} className={css.row}>
            <h3 className={css.title}>{item.title}</h3>
            {(step === undefined || i === current - 1) && <p className={css.body}>{item.body}</p>}
          </div>
        ))}
      </div>
      </div>
    </section>
  );
});
