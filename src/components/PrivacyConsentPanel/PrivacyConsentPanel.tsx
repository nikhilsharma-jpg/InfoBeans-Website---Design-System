import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';
import css from './PrivacyConsentPanel.module.css';
export interface PrivacyConsentPanelProps extends HTMLAttributes<HTMLDivElement> {
  /** The consent wording. */
  children?: ReactNode;
  privacyHref: string;
  agreeLabel?: string;
  cancelLabel?: string;
  onAgree?: () => void;
  onCancel?: () => void;
}
/** Figma "Privacy Consent Panel". "Agree and continue" stays disabled until the box is ticked. */
export const PrivacyConsentPanel = forwardRef<HTMLDivElement, PrivacyConsentPanelProps>(function PrivacyConsentPanel({ children = 'InfoBeans uses the information you provide only to respond to your questions. We do not share your details with third parties for marketing purposes.', privacyHref, agreeLabel = 'Agree and continue', cancelLabel = 'Cancel', onAgree, onCancel, className = '', ...rest }, ref) {
  const [agreed, setAgreed] = useState(false);
  const id = useId();
  return (
    <div ref={ref} className={`${css.root} ${className}`} role="group" aria-label="Privacy consent" {...rest}>
      <div className={css.row}>
        <Checkbox id={id} checked={agreed} onChange={(e) => setAgreed(e.target.checked)} />
        <p className={css.text}><label htmlFor={id}>{children}</label> See our <a href={privacyHref}>Privacy Policy.</a></p>
      </div>
      <div className={css.actions}>
        <button type="button" className={css.agree} disabled={!agreed} onClick={onAgree}>{agreeLabel}</button>
        <button type="button" className={css.cancel} onClick={onCancel}>{cancelLabel}</button>
      </div>
    </div>
  );
});
