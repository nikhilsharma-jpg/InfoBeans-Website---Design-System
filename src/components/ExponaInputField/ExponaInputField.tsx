import { forwardRef, useId, useState, type FormEvent, type HTMLAttributes } from 'react';
import { ExponaLogo } from '../ExponaLogo/ExponaLogo';
import css from './ExponaInputField.module.css';
export interface ExponaInputFieldProps extends Omit<HTMLAttributes<HTMLFormElement>, 'onSubmit'> {
  placeholder?: string;
  defaultValue?: string;
  onSend?: (value: string) => void;
}
/** Figma "Expona Input Field": large question line with a gradient rule. */
export const ExponaInputField = forwardRef<HTMLFormElement, ExponaInputFieldProps>(function ExponaInputField({ placeholder = 'What challenges are you trying to solve today?', defaultValue = '', onSend, className = '', ...rest }, ref) {
  const [value, setValue] = useState(defaultValue);
  const id = useId();
  const send = (e: FormEvent) => { e.preventDefault(); if (value.trim()) { onSend?.(value.trim()); setValue(''); } };
  return (
    <form ref={ref} className={`${css.root} ${className}`} onSubmit={send} {...rest}>
      <div className={css.row}>
        <input className={css.input} value={value} placeholder={placeholder} aria-label="Your question" onChange={(e) => setValue(e.target.value)} />
        <button type="submit" className={css.send} aria-label="Send">
          <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true">
            <defs><linearGradient id={id} x1="23.57" y1="16.83" x2="-.52" y2="4.62" gradientUnits="userSpaceOnUse"><stop stopColor="#EA1B3D" /><stop offset="1" stopColor="#294CB9" /></linearGradient></defs>
            <path d="M27.24 18.01c1.69-.8 1.69-3.23 0-4.02L6.63 4.22c-1.69-.8-3.53.76-3.05 2.59l2.03 7.71h8.63c.38.01.75.17 1.02.44.27.28.42.65.42 1.04s-.15.76-.42 1.04c-.27.28-.64.44-1.02.44H5.61L3.58 25.2c-.48 1.82 1.36 3.39 3.05 2.59z" fill={`url(#${id})`} />
          </svg>
        </button>
      </div>
      <ExponaLogo poweredBy />
    </form>
  );
});
