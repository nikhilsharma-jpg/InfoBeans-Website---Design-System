import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './RoleSection.module.css';
export interface RoleSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red word in <em>. */
  title: ReactNode;
  /** <RoleCard/> elements. */
  children: ReactNode;
}
/** Figma "FILTER SELECTION" and "filter-selection-mobile". The frame has no filter controls, only the heading and role cards. */
export const RoleSection = forwardRef<HTMLElement, RoleSectionProps>(function RoleSection({ title, children, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{title}</h2>
      <div className={css.cards}>{children}</div>
    </section>
  );
});
