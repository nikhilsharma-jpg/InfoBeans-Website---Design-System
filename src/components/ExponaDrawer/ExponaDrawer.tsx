import { forwardRef, type HTMLAttributes } from 'react';
import { ExponaTab } from '../ExponaTab/ExponaTab';
import css from './ExponaDrawer.module.css';
export interface ExponaDrawerProps extends HTMLAttributes<HTMLDivElement> {
  /** lightAccent is kept for the Figma variant "Light (Red Accent)", which now looks the same as Light. */
  theme?: 'light' | 'lightAccent' | 'dark' | 'darker';
  /** Figma "Expona mobile drawer": shorter rail with an icon-only tab. */
  compact?: boolean;
  onAskExpona?: () => void;
}
/** Figma "Expona web Drawer" and "Expona mobile drawer": top rail with the Ask Expona tab. */
export const ExponaDrawer = forwardRef<HTMLDivElement, ExponaDrawerProps>(function ExponaDrawer({ theme = 'light', compact, onAskExpona, className = '', ...rest }, ref) {
  const tab = theme === 'lightAccent' ? 'light' : theme;
  return (
    <div ref={ref} className={`${css.root} ${css[theme] ?? ''} ${compact ? css.compact : ''} ${className}`} {...rest}>
      <span className={css.left} aria-hidden="true" />
      <ExponaTab theme={tab} compact={compact} onClick={onAskExpona} className={css.tab} />
      <span className={css.right} aria-hidden="true" />
    </div>
  );
});
