import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { Logo } from '../Logo/Logo';
import { ExponaTab } from '../ExponaTab/ExponaTab';
import css from './MobileHeader.module.css';

export interface MobileHeaderProps extends HTMLAttributes<HTMLElement> {
  /** Figma "Property 1": Default (light) or Dark. */
  theme?: 'light' | 'dark';
  logo?: ReactNode;
  logoHref?: string;
  onMenuClick?: () => void;
  onAskExpona?: () => void;
}
export const MobileHeader = forwardRef<HTMLElement, MobileHeaderProps>(function MobileHeader({ theme = 'light', logo, logoHref = '/', onMenuClick, onAskExpona, className = '', ...rest }, ref) {
  return (
    <header ref={ref} className={`${css.root} ${css[theme]} ${className}`} {...rest}>
      <div className={css.strip}><div className={css.rail} aria-hidden="true" /><ExponaTab compact theme={theme === 'dark' ? 'darker' : 'light'} className={css.tab} onClick={onAskExpona} /></div>
      <div className={css.bar}>
        <a href={logoHref} className={css.logo} aria-label="InfoBeans home">{logo ?? <Logo width={102} />}</a>
        <button type="button" className={css.menu} aria-label="Open menu" onClick={onMenuClick}><Icon name="menu" size={22} /></button>
      </div>
    </header>
  );
});
