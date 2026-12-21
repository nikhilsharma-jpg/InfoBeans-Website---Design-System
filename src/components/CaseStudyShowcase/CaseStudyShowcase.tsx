import { forwardRef, useState, type HTMLAttributes } from 'react';
import { CaseStudyCard, type CaseStudyCardProps } from '../CaseStudyCard/CaseStudyCard';
import { Icon } from '../Icon/Icon';
import css from './CaseStudyShowcase.module.css';
export interface CaseCategory { label: string; study: CaseStudyCardProps }
export interface CaseStudyShowcaseProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: string;
  categories: CaseCategory[];
  viewAllHref?: string;
  /** Figma "Browse All Stories" / "View All": the ••• tab opens this panel of topics. */
  browse?: { description: string; links: { label: string; href: string }[]; allHref: string };
}
/** Figma "Homepage / Case Studies": one large case study with a category switcher underneath. */
export const CaseStudyShowcase = forwardRef<HTMLElement, CaseStudyShowcaseProps>(function CaseStudyShowcase({ title = 'What we ship', categories, viewAllHref, browse, className = '', ...rest }, ref) {
  const [index, setIndex] = useState(0);
  const active = categories[index] ?? categories[0];
  const [start, setStart] = useState<number | null>(null);
  const count = categories.length + (browse ? 1 : 0);
  const browsing = browse !== undefined && index === categories.length;
  const swipe = (end: number) => {
    if (start !== null && Math.abs(end - start) > 50) setIndex((i) => Math.min(Math.max(i + (end < start ? 1 : -1), 0), count - 1));
    setStart(null);
  };
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{title}</h2>
      <div className={css.deck} onTouchStart={(e) => setStart(e.touches[0]?.clientX ?? null)} onTouchEnd={(e) => swipe(e.changedTouches[0]?.clientX ?? 0)}>
        {browsing ? (
          <div className={css.browse}>
            <p>{browse.description}</p>
            <ul>{browse.links.map((l) => <li key={l.label}><a href={l.href}>{l.label}<Icon name="arrowUpRight" size={14} /></a></li>)}</ul>
            <a className={css.all} href={browse.allHref}>View all stories<Icon name="arrowRight" size={20} /></a>
          </div>
        ) : active && <CaseStudyCard key={active.label} {...active.study} size="large" />}
      </div>
      <div className={css.nav} role="group" aria-label="Case study category">
        {categories.map((c, i) => <button key={c.label} type="button" className={css.category} aria-pressed={i === index} onClick={() => setIndex(i)}>{c.label}</button>)}
        {browse ? <button type="button" className={css.category} aria-pressed={browsing} aria-label="Browse all stories" onClick={() => setIndex(categories.length)}>•••</button>
          : viewAllHref && <a className={css.category} href={viewAllHref} aria-label="View all case studies">•••</a>}
      </div>
    </section>
  );
});
