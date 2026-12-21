import { forwardRef, useId, useRef, useState, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { JobInfoList, type JobInfoItem } from '../JobInfoList/JobInfoList';
import css from './JobDetail.module.css';

export type JobTab = 'overview' | 'application';
export interface JobDetailProps extends HTMLAttributes<HTMLDivElement> {
  info: JobInfoItem[];
  /** Usually <JobDescription/> followed by the apply button and <ShareLinks/>. */
  overview: ReactNode;
  /** Usually <JobApplicationForm layout="columns"/>. */
  application: ReactNode;
  tab?: JobTab;
  onTabChange?: (tab: JobTab) => void;
}
const tabs: [JobTab, string][] = [['overview', 'Overview'], ['application', 'Application']];
/** Figma "Job Container" / "Job Body" (desktop) and "Job Detail Sidebar" (390px). */
export const JobDetail = forwardRef<HTMLDivElement, JobDetailProps>(function JobDetail({ info, overview, application, tab, onTabChange, className = '', ...rest }, ref) {
  const [own, setOwn] = useState<JobTab>('overview');
  const active = tab ?? own;
  const id = useId();
  const list = useRef<HTMLDivElement>(null);
  const select = (t: JobTab) => { setOwn(t); onTabChange?.(t); };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    const next: JobTab = active === 'overview' ? 'application' : 'overview';
    select(next); list.current?.querySelector<HTMLButtonElement>(`[data-tab="${next}"]`)?.focus();
  };
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <div className={css.side}><JobInfoList className={css.info} items={info} /></div>
        <div className={css.main}>
          <div ref={list} role="tablist" aria-label="Job sections" className={css.tabs} onKeyDown={onKey}>
            {tabs.map(([value, label]) => <button key={value} type="button" role="tab" id={`${id}${value}`} data-tab={value} aria-selected={active === value} aria-controls={`${id}${value}-panel`} tabIndex={active === value ? 0 : -1} className={css.tab} onClick={() => select(value)}>{label}</button>)}
          </div>
          {tabs.map(([value]) => <div key={value} role="tabpanel" id={`${id}${value}-panel`} aria-labelledby={`${id}${value}`} hidden={active !== value} className={css.panel}>{value === 'overview' ? overview : application}</div>)}
        </div>
      </div>
    </div>
  );
});
