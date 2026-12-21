import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from 'react';
import { WowBox } from '../WowBox/WowBox';
import css from './WowStoryCube.module.css';
export interface WowStoryCubeProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  label?: string;
  /** Replace the box art. */
  art?: ReactNode;
}
/** Figma "Menu / Wow Story Cube". */
export const WowStoryCube = forwardRef<HTMLAnchorElement, WowStoryCubeProps>(function WowStoryCube({ label = 'WoW Stories', art, className = '', ...rest }, ref) {
  return (
    <a ref={ref} className={`${css.root} ${className}`} {...rest}>
      <span className={css.art}>{art ?? <WowBox width={44} />}</span>
      <span className={css.label}>{label}</span>
    </a>
  );
});
