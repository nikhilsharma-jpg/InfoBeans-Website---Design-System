import { forwardRef, useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { TypewriterHeadline } from '../TypewriterHeadline/TypewriterHeadline';
import css from './ExperienceShowcase.module.css';
export interface Experience { title: string; description: string; metric?: string; image?: ReactNode }
export interface ExperienceShowcaseProps extends HTMLAttributes<HTMLDivElement> {
  /** Typed out on its own panel first (Figma Stage=Title Reveal). */
  intro?: string;
  items: Experience[];
  /** Holds one Figma stage: 1 Title Reveal, 2 the first title on its own, 3 and up one experience each. Without it, panels stack with the page scroll. */
  stage?: number;
}
/** Types the line once the panel is on screen, so the reveal is not over before anyone sees it. */
function Intro({ text }: { text: string }) {
  const node = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (typeof IntersectionObserver !== 'function' || !node.current) { setSeen(true); return; }
    const observer = new IntersectionObserver(([entry]) => { if (entry?.isIntersecting) { setSeen(true); observer.disconnect(); } }, { threshold: .4 });
    observer.observe(node.current);
    return () => observer.disconnect();
  }, []);
  return <div ref={node}><TypewriterHeadline text={text} characters={seen ? undefined : 0} /></div>;
}
/** Figma "Case Study / Experience Showcase": navy panels that stack as the page scrolls. */
export const ExperienceShowcase = forwardRef<HTMLDivElement, ExperienceShowcaseProps>(function ExperienceShowcase({ intro, items, stage, className = '', ...rest }, ref) {
  const panel = (item: Experience, i: number, titleOnly = false) => (
    <article key={item.title} className={`${css.panel} ${titleOnly ? css.titleOnly : ''}`} style={{ '--i': i } as CSSProperties}>
      <h3 className={css.title}>{item.title}</h3>
      {!titleOnly && item.image && <div className={css.image}>{item.image}</div>}
      {!titleOnly && <div className={css.foot}><p>{item.description}</p>{item.metric && <span className={css.metric}>{item.metric}</span>}</div>}
    </article>
  );
  const introPanel = (text: string) => <div className={`${css.panel} ${css.intro}`} style={{ '--i': 0 } as CSSProperties}><Intro text={text} /></div>;
  const index = Math.min(Math.max((stage ?? 3) - 3, 0), items.length - 1);
  const held = items[index];
  const layers = Math.min(index, 2);
  return (
    <div ref={ref} className={`${css.root} ${className}`} data-stage={stage} {...rest}>
      {stage === undefined && intro && introPanel(intro)}
      {stage === undefined && items.map((item, i) => panel(item, i + (intro ? 1 : 0)))}
      {stage === 1 && introPanel(intro ?? items[0]?.title ?? '')}
      {stage === 2 && items[0] && panel(items[0], 0, true)}
      {stage !== undefined && stage >= 3 && held && (
        <div className={css.deck} data-layers={layers}>
          {layers > 1 && <span className={css.far} aria-hidden="true" />}
          {layers > 0 && <span className={css.near} aria-hidden="true" />}
          {panel(held, 0)}
        </div>
      )}
    </div>
  );
});
