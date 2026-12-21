import { forwardRef, type HTMLAttributes } from 'react';
import css from './JobDescription.module.css';
export interface JobSection { heading: string; text?: string; items?: string[] }
export interface JobDescriptionProps extends HTMLAttributes<HTMLDivElement> {
  sections: JobSection[];
}
/** Role text of Figma "Job Container" / "Job Detail Sidebar": headings with a paragraph or a bullet list. */
export const JobDescription = forwardRef<HTMLDivElement, JobDescriptionProps>(function JobDescription({ sections, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      {sections.map((s) => (
        <section key={s.heading} className={css.section}>
          <h2 className={css.heading}>{s.heading}</h2>
          {s.text && <p className={css.text}>{s.text}</p>}
          {s.items && <ul className={css.list}>{s.items.map((i) => <li key={i} className={css.item}>{i}</li>)}</ul>}
        </section>
      ))}
    </div>
  );
});
