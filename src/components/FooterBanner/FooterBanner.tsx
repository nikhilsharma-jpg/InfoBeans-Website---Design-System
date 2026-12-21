import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import button from '../Button/Button.module.css';
import css from './FooterBanner.module.css';
export interface FooterBannerProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  action?: { label: string; href: string; variant?: 'solid' | 'outline' };
  /** "New members" banner: avatar images, a summary line and short tags. */
  members?: { avatars: ReactNode[]; summary: string; tags?: string[] };
  /** Podcast banner: sound-wave strip along the bottom. */
  wave?: boolean;
}
/** Figma "updates/footer" and "subs": the announcement band under the footer. */
export const FooterBanner = forwardRef<HTMLElement, FooterBannerProps>(function FooterBanner({ title, action, members, wave, className = '', ...rest }, ref) {
  return (
    <aside ref={ref} className={`${css.root} ${wave ? css.wave : ''} ${className}`} aria-label={title} {...rest}>
      <div className={css.inner}>
        <p className={css.title}>{title}</p>
        {members && (
          <div className={css.members}>
            <ul className={css.avatars}>{members.avatars.map((a, i) => <li key={i}>{a}</li>)}</ul>
            <div>
              <p className={css.summary}>{members.summary}</p>
              {members.tags && <ul className={css.tags}>{members.tags.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
          </div>
        )}
        {action && <a className={`${button.root} ${action.variant === 'outline' ? `${button.secondary} ${css.outline}` : button.primary} ${button.withIcon} ${css.action}`} href={action.href}><span className={button.label}>{action.label}</span><Icon name="buttonArrow" size={20} /></a>}
      </div>
    </aside>
  );
});
