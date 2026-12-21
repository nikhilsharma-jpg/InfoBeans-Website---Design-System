import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { ExponaIcon } from '../ExponaTab/ExponaTab';
import css from './ExponaLogo.module.css';
export interface ExponaLogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Figma Mode. */
  mode?: 'light' | 'dark';
  /** "powered by" line in front. */
  poweredBy?: boolean;
  /** The official wordmark artwork. Without it the name is set in type. */
  wordmark?: ReactNode;
}
/** Figma "Expona logo". */
export const ExponaLogo = forwardRef<HTMLSpanElement, ExponaLogoProps>(function ExponaLogo({ mode = 'light', poweredBy, wordmark, className = '', ...rest }, ref) {
  return (
    <span ref={ref} className={`${css.root} ${css[mode]} ${className}`} {...rest}>
      {poweredBy && <span className={css.by}>powered by</span>}
      {wordmark ?? <span className={css.mark}><ExponaIcon size={14} />expona</span>}
    </span>
  );
});
