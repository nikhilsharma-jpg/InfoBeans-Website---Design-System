import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './CaseStudyCard.module.css';

export interface CaseImpact { heading: string; body: ReactNode }
export interface CaseStudyCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  client: string;
  title: string;
  tags?: string[];
  image?: ReactNode;
  /** Client logo shown in place of the client name. */
  logo?: ReactNode;
  /** Figma "Background" (Frame 140–143): direction of the impacts gradient. */
  tone?: 1 | 2 | 3 | 4;
  storyHref?: string;
  storyLabel?: string;
  /** What / Why / How blocks shown by "Key impacts". */
  impacts?: CaseImpact[];
  defaultExpanded?: boolean;
  /** `large` is the Figma "Homepage / Case Studies" card: client tag, side tab, and a summary strip beside the open panel. */
  size?: 'default' | 'large';
  /** Side tab text on the large card. */
  moreLabel?: string;
  /** Figma "Case Study Cards" Count: 2 or 3 show faded cards behind this one. */
  count?: 1 | 2 | 3;
}
/** Figma "Case Study Cards", "Case Study Card / Mobile" and the card of "Homepage / Case Studies". */
export const CaseStudyCard = forwardRef<HTMLElement, CaseStudyCardProps>(function CaseStudyCard({ client, title, tags, image, logo, tone = 1, storyHref, storyLabel = 'View True Story', impacts, defaultExpanded = false, size = 'default', moreLabel = 'There’s more!', count = 1, className = '', ...rest }, ref) {
  const [open, setOpen] = useState(defaultExpanded);
  const id = useId();
  const story = storyHref && <a className={css.story} href={storyHref}><span>{storyLabel}</span><Icon name="arrowRight" size={20} /></a>;
  const card = (
    <article ref={ref} className={`${css.root} ${size === 'large' ? css.large : ''} ${className}`} data-open={open || undefined} {...rest}>
      {image && <div className={css.image}>{image}</div>}
      <div className={css.front} hidden={open && size !== 'large'}>
        {logo ? <div className={css.logo}>{logo}</div> : <p className={css.client}>{client}</p>}
        <div className={css.info}>
          {tags && <ul className={css.tags}>{tags.map((t) => <li key={t} className={css.tag}>{t}</li>)}</ul>}
          <h3 className={css.title}>{title}</h3>
          {(size !== 'large' || !impacts) && story}
        </div>
      </div>
      {impacts && (
        <div id={id} className={css.impacts} data-tone={tone} hidden={!open}>
          {impacts.map((i) => <div key={i.heading}><h4 className={css.heading}>{i.heading}</h4><div className={css.body}>{i.body}</div></div>)}
          {story}
        </div>
      )}
      {impacts && <button type="button" className={css.toggle} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>{open ? <><Icon name="close" size={16} /><span className={css.srOnly}>Close key impacts</span></> : size === 'large' ? <><span className={css.narrow}>Key impacts</span><span className={css.wide}>{moreLabel}</span></> : 'Key impacts'}</button>}
    </article>
  );
  if (count === 1) return card;
  return (
    <div className={css.deck} data-count={count}>
      {count === 3 && <div className={`${css.layer} ${css.far}`} aria-hidden="true">{image}</div>}
      <div className={css.layer} aria-hidden="true">{image}</div>
      {card}
    </div>
  );
});
