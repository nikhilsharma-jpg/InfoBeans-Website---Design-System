import { forwardRef, type HTMLAttributes } from 'react';
import css from './StatPanel.module.css';
export interface Stat { value: string; unit?: string; label: string }
export interface StatPanelProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> { statement: string; stats: Stat[] }
/** Figma "Section" on the Foundation page: a statement over a row of figures. */
export const StatPanel = forwardRef<HTMLElement, StatPanelProps>(function StatPanel({ statement, stats, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <p className={css.statement}>{statement}</p>
      <ul className={css.stats}>
        {stats.map((s) => <li key={s.label} className={css.stat}><span className={css.value}>{s.value}{s.unit && <small>{s.unit}</small>}</span><span className={css.label}>{s.label}</span></li>)}
      </ul>
    </section>
  );
});
