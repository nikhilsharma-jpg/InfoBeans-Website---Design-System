import { forwardRef, type HTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './ShareLinks.module.css';
export interface ShareLinksProps extends HTMLAttributes<HTMLDivElement> {
  label?: string;
  onCopyLink?: () => void;
  linkedinHref?: string;
  facebookHref?: string;
  xHref?: string;
}
/** Figma "share this listing" row. Only the icons you give a target for are shown. */
export const ShareLinks = forwardRef<HTMLDivElement, ShareLinksProps>(function ShareLinks({ label = 'Share this listing', onCopyLink, linkedinHref, facebookHref, xHref, className = '', ...rest }, ref) {
  const links = [['linkedin', linkedinHref, 'Share on LinkedIn'], ['facebook', facebookHref, 'Share on Facebook'], ['x', xHref, 'Share on X']] as const;
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <span className={css.label}>{label}</span>
      <div className={css.icons}>
        {onCopyLink && <button type="button" className={css.icon} aria-label="Copy link" onClick={onCopyLink}><Icon name="link" /></button>}
        {links.map(([name, href, text]) => href && <a key={name} className={css.icon} href={href} aria-label={text} target="_blank" rel="noreferrer"><Icon name={name} /></a>)}
      </div>
    </div>
  );
});
