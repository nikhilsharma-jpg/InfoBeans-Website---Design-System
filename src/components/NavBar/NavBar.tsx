import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { Logo } from '../Logo/Logo';
import { ExponaTab } from '../ExponaTab/ExponaTab';
import css from './NavBar.module.css';

export interface NavItem { label: string; href?: string; onClick?: () => void }
export interface NavBarProps extends HTMLAttributes<HTMLElement> {
  items: NavItem[];
  /** Label of the item shown as active (open section). */
  activeItem?: string;
  /** Figma "Active Item": Default, Dark and Darker are the three themes. */
  theme?: 'light' | 'dark' | 'darker';
  logo?: ReactNode;
  logoHref?: string;
  onAskExpona?: () => void;
}
export const NavBar = forwardRef<HTMLElement, NavBarProps>(function NavBar({ items, activeItem, theme = 'light', logo, logoHref = '/', onAskExpona, className = '', ...rest }, ref) {
  return (
    <header ref={ref} className={`${css.root} ${css[theme]} ${activeItem ? css.open : ''} ${className}`} {...rest}>
      <div className={css.rail} aria-hidden="true" />
      <ExponaTab className={css.tab} theme={theme} onClick={onAskExpona} />
      <div className={css.bar}>
        <a href={logoHref} className={css.logo} aria-label="InfoBeans home">{logo ?? <Logo width={117} />}</a>
        <nav aria-label="Main"><ul className={css.links}>
          {items.map((i) => {
            const on = i.label === activeItem;
            const content = <>{i.label}<Icon name="chevronDown" size={14} /></>;
            return <li key={i.label}>{i.href ? <a className={css.link} href={i.href} aria-current={on ? 'true' : undefined}>{content}</a> : <button type="button" className={css.link} aria-expanded={on} onClick={i.onClick}>{content}</button>}</li>;
          })}
        </ul></nav>
      </div>
    </header>
  );
});
