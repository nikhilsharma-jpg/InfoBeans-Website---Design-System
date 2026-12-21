import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './CaseStudyTeaserCard.module.css';
/** Quote mark exported from Figma (44x32, mirrored as in the file). */
const QUOTE_MARK = 'M19.46 3.36V21.89C19.45 24.57 18.38 27.14 16.48 29.03C14.58 30.93 11.99 31.99 9.3 32C8.85 32 8.42 31.82 8.11 31.5C7.79 31.19 7.61 30.76 7.61 30.31C7.61 29.86 7.79 29.44 8.11 29.12C8.42 28.8 8.85 28.63 9.3 28.63C11.1 28.63 12.82 27.92 14.09 26.65C15.36 25.39 16.07 23.68 16.07 21.89V20.21H3.38C2.48 20.21 1.62 19.85 0.99 19.22C0.35 18.59 0 17.73 0 16.84V3.36C0 2.47 0.35 1.61 0.99 0.98C1.62 0.35 2.48 0 3.38 0H16.07C16.97 0 17.83 0.35 18.47 0.98C19.1 1.61 19.46 2.47 19.46 3.36ZM40.61 0H27.92C27.02 0 26.16 0.35 25.52 0.98C24.89 1.61 24.53 2.47 24.53 3.36V16.84C24.53 17.73 24.89 18.59 25.52 19.22C26.16 19.85 27.02 20.21 27.92 20.21H40.61V21.89C40.61 23.68 39.9 25.39 38.63 26.65C37.36 27.92 35.64 28.63 33.84 28.63C33.39 28.63 32.96 28.8 32.64 29.12C32.33 29.44 32.15 29.86 32.15 30.31C32.15 30.76 32.33 31.19 32.64 31.5C32.96 31.82 33.39 32 33.84 32C36.53 31.99 39.11 30.93 41.02 29.03C42.92 27.14 43.99 24.57 44 21.89V3.36C44 2.47 43.64 1.61 43 0.98C42.37 0.35 41.51 0 40.61 0Z';

export interface CaseStudyTeaserCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  storyHref: string;
  storyLabel?: string;
  /** Replaces the default background (a still of the video used in Figma). An image or a video both work. */
  image?: ReactNode;
  quote?: string;
  author?: string;
  ribbon?: string;
  /** Figma "Variant2": the card faded back, e.g. while another card takes over. */
  faded?: boolean;
}
/** Figma "Case Study Teaser Card". The quote is white, so place the card on a dark surface. */
export const CaseStudyTeaserCard = forwardRef<HTMLElement, CaseStudyTeaserCardProps>(function CaseStudyTeaserCard({ title, storyHref, storyLabel = 'View true story', image, quote, author, ribbon = 'True Story', faded, className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${className}`} data-faded={faded || undefined} {...rest}>
      <div className={css.top}>
        {image && <div className={css.image}>{image}</div>}
        {ribbon && (
          <svg className={css.ribbon} viewBox="-8 -8 112 112" width="112" height="112">
            <polygon className={css.fold} points="96,0 104,-8 104,0" />
            <polygon className={css.fold} points="-8,104 0,96 0,104" />
            <polygon className={css.band} points="-8,65 65,-8 104,-8 -8,104" />
            <text x="37.75" y="37.75" transform="rotate(-45 37.75 37.75)" textAnchor="middle" dominantBaseline="central">{ribbon}</text>
          </svg>
        )}
        <h3 className={css.title}>{title}</h3>
        <a className={css.story} href={storyHref}><span>{storyLabel}</span><Icon name="arrowRight" size={20} /></a>
      </div>
      {quote && (
        <figure className={css.quote}>
          <svg className={css.mark} viewBox="0 0 44 32" width="44" height="32" aria-hidden="true"><path d={QUOTE_MARK} transform="matrix(-1 0 0 1 44 0)" /></svg>
          <blockquote>{quote}</blockquote>
          {author && <figcaption>{author}</figcaption>}
        </figure>
      )}
    </article>
  );
});
