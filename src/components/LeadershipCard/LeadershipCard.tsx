import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import css from './LeadershipCard.module.css';
export interface LeadershipCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red words in <em>. */
  title: ReactNode;
  children: ReactNode;
  name: string;
  role: string;
  /** Cut-out portrait with a transparent background. */
  portrait?: ReactNode;
  linkHref?: string;
  linkLabel?: string;
  ctaLabel?: string;
  onCta?: () => void;
}
/** Figma "Leadership Card" and "Leadership Card / Mobile". */
export const LeadershipCard = forwardRef<HTMLElement, LeadershipCardProps>(function LeadershipCard({ title, children, name, role, portrait, linkHref, linkLabel = 'LinkedIn', ctaLabel = 'Let’s talk', onCta, className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.layout}>
        <div className={css.card}>
          <h2 className={css.title}>{title}</h2>
          <p className={css.text}>{children}</p>
          <div className={css.cta}><Button withIcon className={css.button} onClick={onCta}>{ctaLabel}</Button></div>
          <div className={css.details}>
            <p className={css.name}>{name}</p>
            <p className={css.role}>{role}</p>
            {linkHref && <a className={css.link} href={linkHref} target="_blank" rel="noreferrer">{linkLabel}</a>}
          </div>
        </div>
        <span className={css.accent} aria-hidden="true" />
        {portrait && <div className={css.portrait}>{portrait}</div>}
      </div>
    </article>
  );
});
