import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import css from './CultureHero.module.css';

/** [x, y, Figma rotation] of each 320x400 card on the 1728x995 frame, ordered left to right. */
const layouts: Record<1 | 2 | 3, [number, number, number][]> = {
  1: [[-280, 789, 36], [215, 512, 12], [704, 441, 0], [1200, 450, -12], [1638, 548, -18.1]],
  2: [[664, 402, -0.3], [1227, 472, -24.3], [1663, 704, -36.3], [2058, 1006, -48.3], [2353, 1344, -54.4]],
  3: [[158, 536, 19.6], [711, 410, -4.4], [1200, 481, -16.4], [1674, 630, -28.4], [2066, 848, -34.5]],
};
export interface CultureHeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red word in <em>. */
  title: ReactNode;
  /** Up to five card contents (photos, award logos or <FlipCard/>). */
  items: ReactNode[];
  /** Figma Hero "Collage" variant. */
  collage?: 1 | 2 | 3;
}
/** Figma "Hero" (Collage 1–3) and the 390px "Values_Section" culture frame. */
export const CultureHero = forwardRef<HTMLElement, CultureHeroProps>(function CultureHero({ title, items, collage = 1, className = '', ...rest }, ref) {
  const shown = items.slice(0, 5);
  // On phones only the middle card and the one after it are drawn
  const middle = Math.floor((shown.length - 1) / 2);
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.frame}>
        <h2 className={css.title}>{title}</h2>
        {shown.map((item, i) => {
          const [x, y, r] = layouts[collage][i];
          return <div key={i} className={css.card} data-phone={i === middle ? 'middle' : i === middle + 1 ? 'next' : undefined} style={{ '--x': x, '--y': y, '--r': `${-r}deg` } as CSSProperties}>{item}</div>;
        })}
      </div>
    </section>
  );
});
