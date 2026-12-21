import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ProgramNotes.module.css';
export interface ProgramNotesProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  accent?: string;
  /** Who to contact. */
  contact?: ReactNode;
  notesTitle?: string;
  notes: string[];
}
/** Figma "Container 01": program name, contact and "Please note" points. */
export const ProgramNotes = forwardRef<HTMLElement, ProgramNotesProps>(function ProgramNotes({ title, accent, contact, notesTitle = 'Please note', notes, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <div className={css.lead}>
          <h2 className={css.title}>{title}{accent && <span> {accent}</span>}</h2>
          {contact && <div className={css.contact}>{contact}</div>}
        </div>
        <div className={css.notes}>
          <h3>{notesTitle}</h3>
          <ul>{notes.map((n) => <li key={n}>{n}</li>)}</ul>
        </div>
      </div>
    </section>
  );
});
