import { forwardRef, type HTMLAttributes } from 'react';
import css from './StoryRail.module.css';
export interface StoryRailProps extends Omit<HTMLAttributes<HTMLElement>, 'onSelect'> {
  /** One per story, used as accessible names. Figma shows four stories on seven rail lines. */
  stories: string[];
  /** 1-based. */
  active: number;
  /** Total lines drawn. Extra lines are decoration. */
  lines?: number;
  onSelect?: (index: number) => void;
}
/** Figma "Story rail" (Active = 1 to 4). */
export const StoryRail = forwardRef<HTMLElement, StoryRailProps>(function StoryRail({ stories, active, lines = 7, onSelect, className = '', ...rest }, ref) {
  return (
    <nav ref={ref} className={`${css.root} ${className}`} aria-label="Stories" {...rest}>
      {Array.from({ length: Math.max(lines, stories.length) }, (_, i) => (i < stories.length
        ? <button key={i} type="button" className={css.line} aria-label={stories[i]} aria-current={i + 1 === active ? 'step' : undefined} onClick={() => onSelect?.(i + 1)} />
        : <span key={i} className={css.line} aria-hidden="true" />))}
    </nav>
  );
});
