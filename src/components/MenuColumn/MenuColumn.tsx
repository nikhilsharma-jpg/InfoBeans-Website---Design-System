import { forwardRef, type HTMLAttributes } from 'react';
import { MenuLink } from '../MenuLink/MenuLink';
import css from './MenuColumn.module.css';
export interface MenuColumnLink { label: string; href: string; subtitle?: string }
export interface MenuColumnProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title: string;
  links: MenuColumnLink[];
}
/** Figma "Menu / Link Column", and on narrow screens "Menu / Link Group" with "Menu / Link Item". For a dark surface. */
export const MenuColumn = forwardRef<HTMLDivElement, MenuColumnProps>(function MenuColumn({ title, links, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <p className={css.title}>{title}</p>
      <ul className={css.list} aria-label={title}>{links.map((l) => <li key={l.href + l.label}><MenuLink href={l.href} subtitle={l.subtitle} className={css.link}>{l.label}</MenuLink></li>)}</ul>
    </div>
  );
});
