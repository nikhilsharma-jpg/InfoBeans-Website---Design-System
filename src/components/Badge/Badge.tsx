import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './Badge.module.css';
export interface BadgeProps extends HTMLAttributes<HTMLElement> {
  /** Small gold line above the media, e.g. "WOW MOMENT" or "SEPT 15–17 · SF". */
  eyebrow?: string;
  /** Logo, award or partner image. Supplied by the caller (the Figma art is raster). */
  media?: ReactNode;
  /** Main red message. */
  message: string;
  /** Red call-to-action pill (Figma "Event Invite" variants). */
  cta?: string;
  /** Small grey line under the CTA, e.g. date and place. */
  meta?: string;
  /** Figma "Award (Inactive)": only the 37px ribbon head is shown. */
  collapsed?: boolean;
}
/** Hanging ribbon badge, 285px wide. Figma "Badge" with six Content variants; the variants are composed from these props. */
export const Badge = forwardRef<HTMLElement, BadgeProps>(function Badge({ eyebrow, media, message, cta, meta, collapsed = false, className = '', ...rest }, ref) {
  return (
    <aside ref={ref} className={`${css.root} ${collapsed ? css.collapsed : ''} ${className}`} {...rest}>
      {!collapsed && (
        <div className={css.body}>
          {eyebrow && <span className={css.eyebrow}>{eyebrow}</span>}
          {media && <div className={css.media}>{media}</div>}
          <p className={css.message}>{message}</p>
          {cta && <span className={css.cta}>{cta}</span>}
          {meta && <span className={css.meta}>{meta}</span>}
        </div>
      )}
    </aside>
  );
});
