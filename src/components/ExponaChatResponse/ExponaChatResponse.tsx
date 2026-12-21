import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { ExponaTypingDots } from '../ExponaTypingDots/ExponaTypingDots';
import css from './ExponaChatResponse.module.css';
export interface ExponaChatResponseProps extends HTMLAttributes<HTMLDivElement> {
  theme?: 'light' | 'dark';
  /** The answer. Without it the typing dots show (Figma state Default). */
  children?: ReactNode;
  onCopy?: () => void;
  onShare?: () => void;
}
/** Figma "Expona Chat Response Interaction" (and Dark) and "Mobile / Chat Response". */
export const ExponaChatResponse = forwardRef<HTMLDivElement, ExponaChatResponseProps>(function ExponaChatResponse({ theme = 'light', children, onCopy, onShare, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${css[theme]} ${className}`} {...rest}>
      <span className={css.marker} aria-hidden="true" />
      {children === undefined ? <ExponaTypingDots /> : (
        <div className={css.content}>
          <p className={css.name}>Expona</p>
          <div className={css.text}>{children}</div>
          {(onCopy || onShare) && (
            <div className={css.actions}>
              {onCopy && <button type="button" className={css.action} aria-label="Copy answer" onClick={onCopy}><svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true"><path d="M7 7V3h10v10h-4M3 7h10v10H3z" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg></button>}
              {onShare && <button type="button" className={css.action} aria-label="Share answer" onClick={onShare}><Icon name="arrowUpRight" size={18} /></button>}
            </div>
          )}
        </div>
      )}
    </div>
  );
});
