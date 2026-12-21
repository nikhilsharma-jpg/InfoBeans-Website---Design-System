import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './StoryBackdrop.module.css';
export interface StoryBackdropProps extends HTMLAttributes<HTMLDivElement> {
  /** The texture image from Figma "Background blur". */
  texture?: ReactNode;
  children?: ReactNode;
}
/** Figma "Background blur" (Desktop, Mobile): the dark page behind a story. */
export const StoryBackdrop = forwardRef<HTMLDivElement, StoryBackdropProps>(function StoryBackdrop({ texture, children, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      {texture && <div className={css.texture} aria-hidden="true">{texture}</div>}
      <div className={css.content}>{children}</div>
    </div>
  );
});
