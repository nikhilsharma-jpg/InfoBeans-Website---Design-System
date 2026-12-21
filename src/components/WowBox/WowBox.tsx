import { forwardRef, type HTMLAttributes } from 'react';
import css from './WowBox.module.css';

export interface WowBoxProps extends HTMLAttributes<HTMLSpanElement> {
  /** Width in px. Height follows the 300×234 Figma frame, or the box alone. */
  width?: number;
  /** Stars and icons rising out of the open box. */
  animated?: boolean;
  /** Small caption, "Coming soon" in Figma. */
  caption?: string;
  /** Accessible name. Without it the art is decorative. */
  label?: string;
}
/** Figma "Wow box animated". Geometry exported from the Figma layers. */
export const WowBox = forwardRef<HTMLSpanElement, WowBoxProps>(function WowBox({ width = 300, animated = false, caption, label, className = '', ...rest }, ref) {
  return (
    <span ref={ref} className={`${css.root} ${className}`} style={{ width }} data-animated={animated || undefined} {...rest}>
      <svg viewBox={animated ? '0 0 300 234' : '130 102 123 120'} width="100%" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true} focusable="false">
        {animated && (
          <>
            <path transform="translate(135.78 111.99)" d="M19.6721 0H111.475L91.8033 16.3934H0L19.6721 0Z" fill="#2F2F39" />
            <g fill="#FFEFD1">
              <path className={css.float} transform="translate(187.55 139.53)" d="M4.84 0L5.38 4.29L9.67 4.84L5.38 5.38L4.84 9.67L4.29 5.38L0 4.84L4.29 4.29Z" />
              <path className={css.float} transform="translate(143 154) scale(1.34)" opacity=".9" d="M4.84 0L5.38 4.29L9.67 4.84L5.38 5.38L4.84 9.67L4.29 5.38L0 4.84L4.29 4.29Z" />
              <path className={css.float} transform="translate(217 150) scale(1.03)" opacity=".5" d="M4.84 0L5.38 4.29L9.67 4.84L5.38 5.38L4.84 9.67L4.29 5.38L0 4.84L4.29 4.29Z" />
              <path className={css.float} transform="translate(212 146) scale(1.65)" opacity=".9" d="M4.84 0L5.38 4.29L9.67 4.84L5.38 5.38L4.84 9.67L4.29 5.38L0 4.84L4.29 4.29Z" />
              <path className={css.float} transform="translate(177.29 152.94)" d="M19.72 22.33L12.4 15.02C11.98 15.22 11.55 15.38 11.11 15.5C10.67 15.62 10.21 15.67 9.71 15.67C8.11 15.67 6.75 15.11 5.62 13.99C4.5 12.86 3.93 11.5 3.93 9.89C3.93 9.49 3.97 9.09 4.05 8.71C4.13 8.33 4.24 7.96 4.4 7.6L8.19 11.34L11.18 8.37L7.49 4.63C7.85 4.48 8.21 4.35 8.57 4.25C8.93 4.15 9.31 4.1 9.72 4.1C11.32 4.1 12.69 4.66 13.82 5.79C14.95 6.92 15.51 8.28 15.51 9.89C15.51 10.42 15.46 10.91 15.35 11.35C15.24 11.79 15.07 12.2 14.85 12.58L22.17 19.89C22.31 20.03 22.37 20.21 22.37 20.43C22.37 20.64 22.3 20.82 22.16 20.96L20.73 22.39C20.59 22.53 20.42 22.58 20.22 22.57C20.03 22.55 19.86 22.47 19.72 22.33Z" />
              <path className={css.float} transform="translate(198.28 157.89)" d="M9.54 18.74L9.22 16.22C8.89 16.13 8.53 15.97 8.13 15.76C7.73 15.54 7.41 15.31 7.15 15.07L4.85 16.05L3.45 13.59L5.45 12.09C5.41 11.91 5.38 11.72 5.37 11.53C5.35 11.34 5.34 11.15 5.34 10.95C5.34 10.79 5.35 10.61 5.37 10.42L5.45 9.74L3.45 8.24L4.85 5.84L7.15 6.81C7.44 6.56 7.77 6.33 8.13 6.12C8.48 5.91 8.84 5.75 9.2 5.63L9.54 3.11H12.33L12.64 5.65C13.04 5.78 13.39 5.94 13.69 6.12C13.99 6.3 14.3 6.53 14.61 6.81L17.02 5.84L18.42 8.24L16.29 9.83C16.34 10.05 16.37 10.24 16.38 10.4C16.4 10.57 16.4 10.74 16.4 10.93C16.4 11.09 16.39 11.25 16.38 11.43C16.36 11.6 16.33 11.81 16.29 12.06L18.36 13.59L16.96 16.05L14.61 15.04C14.3 15.31 13.99 15.54 13.68 15.73C13.37 15.92 13.02 16.08 12.64 16.2L12.33 18.74H9.54ZM10.86 12.87C11.4 12.87 11.87 12.69 12.24 12.31C12.62 11.93 12.8 11.47 12.8 10.93C12.8 10.38 12.62 9.92 12.24 9.54C11.87 9.17 11.4 8.98 10.86 8.98C10.31 8.98 9.85 9.17 9.47 9.54C9.1 9.92 8.91 10.38 8.91 10.93C8.91 11.47 9.1 11.93 9.47 12.31C9.85 12.69 10.31 12.87 10.86 12.87Z" />
            </g>
          </>
        )}
        <g transform="translate(135.78 111.99)">
          <rect y="16.39" width="91.8" height="91.8" fill="#373742" />
          <rect y="16.39" width="91.8" height="91.8" fill="#fff" fillOpacity=".2" />
          <path d="M18.35 58.16C18.97 57.82 22.31 55.79 25.53 54.07C25.93 53.88 26.38 53.78 26.84 53.78C27.29 53.78 27.74 53.87 28.15 54.06C28.56 54.25 28.92 54.52 29.21 54.86C29.49 55.19 29.69 55.59 29.79 56.01C33.99 67.95 47.78 68.93 55.16 62.3L51.51 60.2C49.14 58.87 49.17 56.76 51.6 55.52L69.36 46.35C71.77 45.11 73.77 46.22 73.77 48.84V67.92C73.77 70.54 71.85 71.58 69.47 70.26L65.65 68.09C57.46 81.36 30.36 84.73 17.29 63.58C17.36 63.6 14.64 60.14 18.35 58.16Z" fill="#EB4C5E" />
          <path d="M91.8 16.39L111.48 0V91.8L91.8 108.2Z" fill="#373742" />
          <path d="M91.8 16.39L111.48 0V91.8L91.8 108.2Z" fillOpacity=".2" />
        </g>
        <g className={css.lid} transform="translate(132.5 108.71)">
          <path d="M20.83 0H118.03L97.2 16.39H0Z" fill="#373742" /><path d="M20.83 0H118.03L97.2 16.39H0Z" fill="#fff" fillOpacity=".4" />
          <path d="M0 16.39H97.2L97.11 26.23H0Z" fill="#373742" /><path d="M0 16.39H97.2L97.11 26.23H0Z" fill="#fff" fillOpacity=".3" />
          <path d="M97.18 16.39L118.03 0V9.56L97.18 26.23Z" fill="#373742" /><path d="M97.18 16.39L118.03 0V9.56L97.18 26.23Z" fill="#fff" fillOpacity=".1" />
        </g>
      </svg>
      {caption && <span className={css.caption}>{caption}</span>}
    </span>
  );
});
