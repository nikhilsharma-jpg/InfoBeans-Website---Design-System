import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './TalentHubs.module.css';
export interface HubColumn { title: string; subtitle?: string }
export interface Hub { city: string; values: string[]; status?: 'active' | 'underway' | 'planned' }
export interface TalentHubsProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red words in <em>. */
  title: ReactNode;
  description?: string;
  columns: HubColumn[];
  hubs: Hub[];
}
/** Figma "App" and "app-mobile": engagement models by city. A table on wide screens, one card per city on narrow ones. */
export const TalentHubs = forwardRef<HTMLElement, TalentHubsProps>(function TalentHubs({ title, description, columns, hubs, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <header className={css.header}>
          <h2 className={css.title}>{title}</h2>
          {description && <p className={css.description}>{description}</p>}
        </header>
        <table className={css.table} role="table">
          <thead className={css.head} role="rowgroup">
            <tr role="row">
              <th role="columnheader" scope="col" className={css.corner}>City</th>
              {columns.map((c) => <th key={c.title} role="columnheader" scope="col"><span className={css.column}>{c.title}</span>{c.subtitle && <span className={css.subtitle}>{c.subtitle}</span>}</th>)}
            </tr>
          </thead>
          <tbody role="rowgroup">
            {hubs.map((h) => (
              <tr key={h.city} role="row" className={css.row} data-status={h.status ?? 'active'}>
                <th role="rowheader" scope="row" className={css.city}>{h.city}<span className={css.badge} aria-hidden="true">{h.values[0]}</span></th>
                {columns.map((c, i) => (
                  <td key={c.title} role="cell" className={css.cell}>
                    <span className={css.cellLabel} aria-hidden="true"><span>{c.title}</span>{c.subtitle && <span className={css.subtitle}>{c.subtitle}</span>}</span>
                    <span className={css.value}>{h.values[i]}</span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
});
