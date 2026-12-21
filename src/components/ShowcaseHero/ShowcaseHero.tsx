import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ShowcaseHero.module.css';
export interface ShowcaseHeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the gradient words in <em>. */
  title: ReactNode;
  /** Five project shots, or <CityPreview/> elements. */
  tiles: ReactNode[];
  /** 0-based tile drawn larger (Figma Featured Tile). */
  featured?: number;
}
/** Figma "UX Page / Project Showcase Hero" (Tile 1–5 and GCC). */
export const ShowcaseHero = forwardRef<HTMLElement, ShowcaseHeroProps>(function ShowcaseHero({ title, tiles, featured = 0, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h1 className={css.title}>{title}</h1>
      <ul className={css.tiles}>{tiles.map((t, i) => <li key={i} className={`${css.tile} ${i === featured ? css.featured : ''}`}>{t}</li>)}</ul>
    </section>
  );
});
