import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './JobInfoList.module.css';
export interface JobInfoItem { label: string; value: ReactNode }
export interface JobInfoListProps extends HTMLAttributes<HTMLDListElement> {
  items: JobInfoItem[];
}
/** Info block of the Figma "Job Detail Sidebar". */
export const JobInfoList = forwardRef<HTMLDListElement, JobInfoListProps>(function JobInfoList({ items, className = '', ...rest }, ref) {
  return (
    <dl ref={ref} className={`${css.root} ${className}`} {...rest}>
      {items.map((item) => (
        <div key={item.label} className={css.item}>
          <dt className={css.label}>{item.label}</dt>
          <dd className={css.value}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
});
