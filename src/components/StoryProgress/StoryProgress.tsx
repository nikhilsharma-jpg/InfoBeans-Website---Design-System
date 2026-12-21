import { forwardRef, type HTMLAttributes } from 'react';
import css from './StoryProgress.module.css';
export interface StoryProgressProps extends HTMLAttributes<HTMLDivElement> { step: number; steps?: number }
/** Figma "Story progress" (Step = 1 to 4): only the current segment is lit. */
export const StoryProgress = forwardRef<HTMLDivElement, StoryProgressProps>(function StoryProgress({ step, steps = 4, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} role="img" aria-label={`Story ${step} of ${steps}`} {...rest}>
      {Array.from({ length: steps }, (_, i) => <span key={i} data-active={i + 1 === step || undefined} />)}
    </div>
  );
});
