import { forwardRef, useState, type FormEvent, type HTMLAttributes, type KeyboardEvent } from 'react';
import css from './ExponaChatInput.module.css';
export interface ExponaChatInputProps extends Omit<HTMLAttributes<HTMLFormElement>, 'onSubmit' | 'onChange'> {
  theme?: 'light' | 'dark';
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  /** Enter sends; Shift+Enter adds a line. */
  onSend?: (value: string) => void;
  placeholder?: string;
}
/** Figma "Chat Input Field" and "(Dark)": Default, Filled, and Filled with a long question. */
export const ExponaChatInput = forwardRef<HTMLFormElement, ExponaChatInputProps>(function ExponaChatInput({ theme = 'light', value, defaultValue = '', onChange, onSend, placeholder = 'What challenges are you trying to solve today?', className = '', ...rest }, ref) {
  const [own, setOwn] = useState(defaultValue);
  const text = value ?? own;
  const send = (e?: FormEvent) => { e?.preventDefault(); if (text.trim()) { onSend?.(text.trim()); setOwn(''); } };
  const key = (e: KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) send(e); };
  return (
    <form ref={ref} className={`${css.root} ${css[theme]} ${className}`} data-filled={text ? true : undefined} onSubmit={send} {...rest}>
      <textarea className={css.input} rows={1} value={text} placeholder={placeholder} aria-label="Your question" onChange={(e) => { setOwn(e.target.value); onChange?.(e.target.value); }} onKeyDown={key} />
      <button type="submit" className={css.send} aria-label="Send" disabled={!text.trim()}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
      </button>
    </form>
  );
});
