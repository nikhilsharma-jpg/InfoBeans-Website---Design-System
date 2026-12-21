import { forwardRef, useId, type InputHTMLAttributes } from 'react';
import css from './TextField.module.css';
export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label: string;
  size?: 'small' | 'medium' | 'large';
  /** Shows the Figma Error state with this message. */
  error?: string;
}
export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField({ label, size = 'medium', error, id, className = '', ...rest }, ref) {
  const auto = useId(); const inputId = id ?? auto;
  return (
    <div className={`${css.root} ${css[size]} ${className}`}>
      <label className={css.label} htmlFor={inputId}>{label}{rest.required ? ' *' : ''}</label>
      <input ref={ref} id={inputId} className={css.input} aria-invalid={error ? true : undefined} aria-describedby={error ? `${inputId}-e` : undefined} {...rest} />
      {error && <div id={`${inputId}-e`} className={css.error}>{error}</div>}
    </div>
  );
});
