import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './MenuLink.module.css';
export interface MenuLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Optional second line (Figma "Subtitle"). */
  subtitle?: string;
}
/** Large link used in the pop-out menu on a dark surface. Hover or focus shows the arrow and a white rule. */
export const MenuLink = forwardRef<HTMLAnchorElement, MenuLinkProps>(function MenuLink({ subtitle, children, className = '', ...rest }, ref) {
  return (
    <a ref={ref} className={`${css.root} ${className}`} {...rest}>
      <span className={css.text}><span className={css.title}>{children}</span>{subtitle && <span className={css.sub}>{subtitle}</span>}</span>
      <Icon name="arrowRight" size={24} className={css.arrow} />
    </a>
  );
});
