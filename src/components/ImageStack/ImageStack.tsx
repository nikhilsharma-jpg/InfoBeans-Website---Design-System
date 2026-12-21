import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ImageStack.module.css';
export interface ImageStackProps extends HTMLAttributes<HTMLDivElement> { children?: ReactNode }
/** Figma "Image stack": one picture, repeated on two cut-corner layers behind it. */
export const ImageStack = forwardRef<HTMLDivElement, ImageStackProps>(function ImageStack({ children, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.back} aria-hidden="true">{children}</div>
      <div className={css.middle} aria-hidden="true">{children}</div>
      <div className={css.front}>{children}</div>
    </div>
  );
});
