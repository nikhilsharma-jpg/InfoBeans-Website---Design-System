import { forwardRef, type HTMLAttributes } from 'react';
import css from './StagesTimeline.module.css';
export interface Stage { title: string; description: string; tags?: string[] }
export interface StagesTimelineProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: string;
  lead?: string;
  accent?: string;
  stages: Stage[];
}
/** Figma "Stages Timeline Section": stages alternate either side of a centre line. */
export const StagesTimeline = forwardRef<HTMLElement, StagesTimelineProps>(function StagesTimeline({ title = 'Readiness is not a document', lead = 'It', accent = 'shows up in delivery', stages, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <h2 className={css.title}>{title}<br />{lead} <span>{accent}</span></h2>
        <ol className={css.list}>
          {stages.map((s, i) => (
            <li key={i} className={css.stage}>
              <h3 className={css.heading}>{s.title}</h3>
              <p className={css.description}>{s.description}</p>
              {s.tags && <div className={css.tags}>{s.tags.map((t) => <span key={t}>{t}</span>)}</div>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
});
