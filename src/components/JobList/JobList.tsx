import { forwardRef, useEffect, useState, type HTMLAttributes } from 'react';
import { JobListingCard } from '../JobListingCard/JobListingCard';
import css from './JobList.module.css';

export interface Job { title: string; location: string; tags?: string[]; href: string }
export interface JobGroup { department: string; jobs: Job[] }
export interface JobListProps extends HTMLAttributes<HTMLDivElement> {
  groups: JobGroup[];
}
function useNarrow() {
  const [narrow, setNarrow] = useState(false);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const query = window.matchMedia('(max-width: 640px)');
    const update = () => setNarrow(query.matches);
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  return narrow;
}
/** Figma "Career Listings — Row List" and "job-list-mobile". */
export const JobList = forwardRef<HTMLDivElement, JobListProps>(function JobList({ groups, className = '', ...rest }, ref) {
  const narrow = useNarrow();
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      {groups.map((g) => (
        <section key={g.department} className={css.group} aria-label={g.department}>
          <h3 className={css.department}>{g.department}</h3>
          <ul className={css.rows}>
            {g.jobs.map((j) => <li key={j.href + j.title}><JobListingCard className={css.card} variant={narrow ? 'compact' : 'default'} title={j.title} location={j.location} tags={j.tags} href={j.href} /></li>)}
          </ul>
        </section>
      ))}
    </div>
  );
});
