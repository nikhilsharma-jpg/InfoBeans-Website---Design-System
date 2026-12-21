import { forwardRef, useId, type ButtonHTMLAttributes } from 'react';
import css from './ExponaTab.module.css';

export function ExponaIcon({ size = 20 }: { size?: number }) {
  const id = useId();
  const grad = (n: number) => (
    <linearGradient id={`${id}${n}`} x1="19.8871" y1="0.00241535" x2="1.95119" y2="7.00146" gradientUnits="userSpaceOnUse"><stop stopColor="#EA1B3D" /><stop offset="0.6" stopColor="#AB142D" /><stop offset="1" stopColor="#3774D4" /></linearGradient>
  );
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
      <path d="M10.5119 14.7641L5.36673 19.9092L5.29705 14.6095L0 14.4989L5.08343 9.41543L10.5015 9.40504L10.5119 14.7641Z" fill={`url(#${id}0)`} />
      <path d="M19.8884 0.0181147L19.8451 10.906L14.6793 16.0718L14.6806 5.22597L3.27682 5.33078L8.6076 0L19.8884 0.0181147Z" fill={`url(#${id}1)`} />
      <defs>{grad(0)}{grad(1)}</defs>
    </svg>
  );
}

/** Outline geometry exported from Figma "Expona web Drawer" (218x59) and "Expona mobile drawer" (99x49). */
const SHAPES = {
  web: {
    view: '0 0 218 59', redAt: 157,
    fill: { d: 'M0 1L31.15 48.3C35.2 54.1 41.8 57.5 48.8 57.5H167C173.8 57.5 180 54.2 184.5 48.2L213 8.5L215.3 1Z', x: 0, y: 0 },
    outline: { d: 'M0 0L2 9L29.91 49.13C34.21 55.31 41.26 58.99 48.79 59H166.82C174.37 58.99 181.44 55.29 185.73 49.08L213.46 9L215.46 0L207.74 12L183.26 47.37C179.65 52.6 173.76 55.79 167.43 55.99L166.82 56H48.79C42.24 55.99 36.11 52.79 32.37 47.41L7.74 12Z', x: 0.1, y: 0.3 },
  },
  compact: {
    view: '0 0 99 49', redAt: 72,
    fill: { d: 'M91 7.88L77.89 44.53L72.38 47.88L21.15 47.04L18.29 43.28L6.5 9.95L0 0.62L97 0Z', x: 2, y: 1 },
    outline: { d: 'M0 0.41L7.5 11.95L17.7 40.53C19.46 45.65 21.5 48.09 25.4 48.09H73.5C77.5 48.09 79.51 45.63 81.26 40.49L91.65 11.95L99 0H97L89.5 11.95L79 40.21C77.52 44.55 76.33 45.84 73.75 46L73.5 46.01L25.4 46.22C22.73 46.22 21.52 44.25 20 39.79L10 11.95L2.5 0.41Z', x: 0.3, y: 0.9 },
  },
};

export interface ExponaTabProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Theme follows the NavBar theme. */
  theme?: 'light' | 'dark' | 'darker';
  /** Icon only, as in the mobile header. */
  compact?: boolean;
}
/** The "Ask Expona" trapezoid tab that hangs from the top rail, with a gradient outline and rounded lower corners. */
export const ExponaTab = forwardRef<HTMLButtonElement, ExponaTabProps>(function ExponaTab({ theme = 'light', compact, className = '', children = 'Ask Expona', type = 'button', ...rest }, ref) {
  const id = useId();
  const shape = compact ? SHAPES.compact : SHAPES.web;
  return (
    <button ref={ref} type={type} className={`${css.root} ${css[theme]} ${compact ? css.compact : ''} ${className}`} aria-label={compact ? 'Ask Expona' : undefined} {...rest}>
      <svg className={css.shape} viewBox={shape.view} preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" x2={shape.redAt} y1="0" y2="0"><stop stopColor="#284cba" /><stop offset="1" stopColor="#ea1b3d" /></linearGradient></defs>
        <path d={shape.fill.d} transform={`translate(${shape.fill.x} ${shape.fill.y})`} className={css.fill} />
        <path d={shape.outline.d} transform={`translate(${shape.outline.x} ${shape.outline.y})`} fill={`url(#${id})`} />
      </svg>
      <ExponaIcon size={compact ? 22 : 20} />
      {!compact && <span className={css.label}>{children}</span>}
    </button>
  );
});
