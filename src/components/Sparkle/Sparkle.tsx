import { forwardRef, type SVGAttributes } from 'react';
import css from './Sparkle.module.css';
export interface SparkleProps extends SVGAttributes<SVGSVGElement> { size?: number; twinkle?: boolean }
/** Figma "Sparkle". Path exported from Figma. Decorative. */
export const Sparkle = forwardRef<SVGSVGElement, SparkleProps>(function Sparkle({ size = 14, twinkle, className = '', ...rest }, ref) {
  return (
    <svg ref={ref} className={`${css.root} ${className}`} data-twinkle={twinkle || undefined} viewBox="0 0 12.84 12.84" width={size} height={size} aria-hidden="true" focusable="false" {...rest}>
      <path d="M6.418 0l.726 5.692 5.691.726-5.691.726-.726 5.691-.726-5.691L0 6.418l5.692-.726z" fill="currentColor" />
    </svg>
  );
});
