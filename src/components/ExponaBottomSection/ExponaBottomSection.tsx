import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { ExponaLogo } from '../ExponaLogo/ExponaLogo';
import css from './ExponaBottomSection.module.css';
export interface ExponaBottomSectionProps extends HTMLAttributes<HTMLDivElement> {
  /** Show the introduction (Figma state Hover). It also shows on hover and focus. */
  intro?: boolean;
  hint?: string;
  onStart?: () => void;
  children?: ReactNode;
}
/** Figma "Expona Chat - Bottom Section" and "Mobile / Chat Bottom Section". */
export const ExponaBottomSection = forwardRef<HTMLDivElement, ExponaBottomSectionProps>(function ExponaBottomSection({ intro, hint = 'Just start typing', onStart, children, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} data-intro={intro || undefined} {...rest}>
      <div className={css.introduction}>{children ?? <p>Hello, I’m <strong>Expona, an AI Agent</strong> by InfoBeans. Ask me anything about InfoBeans</p>}</div>
      <button type="button" className={css.hint} onClick={onStart}>{hint}</button>
      <ExponaLogo mode="dark" poweredBy />
    </div>
  );
});
