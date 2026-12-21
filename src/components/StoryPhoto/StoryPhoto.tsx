import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './StoryPhoto.module.css';
export interface StoryPhotoProps extends HTMLAttributes<HTMLDivElement> {
  /** The portrait, usually a cut-out image with its own alt text. */
  children?: ReactNode;
  size?: 'hero' | 'mobile';
}
/** Figma "Story photo (hero)" and "Story portrait (mobile)": the portrait fades into the dark page. */
export const StoryPhoto = forwardRef<HTMLDivElement, StoryPhotoProps>(function StoryPhoto({ children, size = 'hero', className = '', ...rest }, ref) {
  return <div ref={ref} className={`${css.root} ${css[size]} ${className}`} {...rest}>{children}</div>;
});
