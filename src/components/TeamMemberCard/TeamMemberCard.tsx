import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './TeamMemberCard.module.css';
export interface TeamMemberCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  name: string;
  title: string;
  /** Photo, 420x434 in Figma. Pass an <img> so the app controls loading and alt text. */
  photo?: ReactNode;
  wowMoment?: string;
  aimsTo?: string;
  philosophy?: string;
  social?: { linkedin?: string; x?: string };
}
export const TeamMemberCard = forwardRef<HTMLElement, TeamMemberCardProps>(function TeamMemberCard({ name, title, photo, wowMoment, aimsTo, philosophy, social, className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${className}`} {...rest}>
      {photo && <div className={css.photo}>{photo}</div>}
      <div className={css.content}>
        <div className={css.nameBlock}><h3 className={css.name}>{name}</h3><p className={css.role}>{title}</p></div>
        {wowMoment && <section className={css.section}><h4 className={css.label}><span className={css.wow}>WOW</span> Moment</h4><p className={css.body}>{wowMoment}</p></section>}
        {aimsTo && <section className={css.section}><h4 className={css.label}>Aims to</h4><p className={css.body}>{aimsTo}</p></section>}
        {philosophy && <section className={css.section}><h4 className={css.label}>Philosophy</h4><p className={css.body}>{philosophy}</p></section>}
        {social && (social.linkedin || social.x) && (
          <ul className={css.social}>
            {social.linkedin && <li><a href={social.linkedin} aria-label={`${name} on LinkedIn`}><Icon name="linkedin" size={24} /></a></li>}
            {social.x && <li><a href={social.x} aria-label={`${name} on X`}><Icon name="x" size={24} /></a></li>}
          </ul>
        )}
      </div>
    </article>
  );
});
