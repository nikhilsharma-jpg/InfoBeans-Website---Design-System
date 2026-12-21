import { forwardRef, type HTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import { Logo } from '../Logo/Logo';
import css from './ExponaHeader.module.css';
export interface ExponaHeaderProps extends HTMLAttributes<HTMLElement> {
  type?: 'expona' | 'website';
  onMinimize?: () => void;
  onMenuClick?: () => void;
}
/** Figma "Header" (Expona, Website) on the Expona page, and "Mobile / Header". */
export const ExponaHeader = forwardRef<HTMLElement, ExponaHeaderProps>(function ExponaHeader({ type = 'expona', onMinimize, onMenuClick, className = '', ...rest }, ref) {
  return (
    <header ref={ref} className={`${css.root} ${css[type]} ${className}`} {...rest}>
      <Logo width={118} />
      {type === 'expona'
        ? <button type="button" className={css.minimize} onClick={onMinimize}><span aria-hidden="true">−</span> Minimize</button>
        : <button type="button" className={css.menu} aria-label="Open menu" onClick={onMenuClick}><Icon name="menu" size={22} /></button>}
    </header>
  );
});
