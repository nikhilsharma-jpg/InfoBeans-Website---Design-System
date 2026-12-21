import { forwardRef, type ButtonHTMLAttributes } from 'react';
import css from './ExponaFloatingButton.module.css';
export interface ExponaFloatingButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Show the label (Figma state Expanded). It also shows on hover and focus. */
  expanded?: boolean;
  label?: string;
}
/** Figma "Floating button". Geometry exported from Figma. Position it in the app. */
export const ExponaFloatingButton = forwardRef<HTMLButtonElement, ExponaFloatingButtonProps>(function ExponaFloatingButton({ expanded, label = 'Ask Expona', className = '', type = 'button', ...rest }, ref) {
  return (
    <button ref={ref} type={type} className={`${css.root} ${className}`} data-expanded={expanded || undefined} aria-label={label} {...rest}>
      <span className={css.label} aria-hidden="true">{label}</span>
      <svg className={css.mark} viewBox="2 2 40 40" width="40" height="40" aria-hidden="true">
        <path d="M42 42H2V2h40z" fill="#EA1B3D" />
        <path d="M29.848 28.55L26.852 3.895 14.849 24.777l5.017-1.852c-.42 3.466-1.05 6.923-2.489 10.02-.433.8-.937 1.641-1.528 2.325-2.317 2.656-5.739 3.614-9.259 4.084 4.944.728 9.887.026 13.469-3.903 2.837-3.095 4.627-6.827 6.168-10.635z" fill="#fff" />
      </svg>
    </button>
  );
});
