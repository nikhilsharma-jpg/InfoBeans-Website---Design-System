import { useId, type FormEvent, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import css from './NewsletterSignup.module.css';

export interface NewsletterSignupProps {
  /** Figma "Property 1": Default, Error state, After Subscribed. */
  status?: 'default' | 'error' | 'subscribed';
  heading?: string;
  /** Message under the form (shown for error and subscribed). */
  message?: ReactNode;
  value?: string;
  onValueChange?: (value: string) => void;
  onSubmit?: (email: string) => void;
  className?: string;
}
const defaults = { error: 'Email does not exist. Try with a different email.', subscribed: 'Thanks a lot for your interest. You are already a subscriber. You will receive your first newsletter soon.' };
export function NewsletterSignup({ status = 'default', heading = 'Get insights from InfoBeans', message, value, onValueChange, onSubmit, className = '' }: NewsletterSignupProps) {
  const id = useId();
  const text = status === 'default' ? undefined : message ?? defaults[status];
  const done = status === 'subscribed';
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); if (!done) onSubmit?.(String(new FormData(e.currentTarget).get('email') ?? '')); };
  return (
    <form className={`${css.root} ${className}`} onSubmit={submit} noValidate>
      <h2 className={css.heading}>{heading}</h2>
      <div className={css.row}>
        <input name="email" type="email" className={css.input} placeholder="Enter your Email" aria-label="Email address" autoComplete="email" aria-invalid={status === 'error' || undefined} aria-describedby={text ? `${id}-m` : undefined} value={value} onChange={onValueChange ? (e) => onValueChange(e.target.value) : undefined} />
        <Button type="submit" aria-disabled={done || undefined}>{done ? 'Subscribed' : 'Subscribe'}</Button>
      </div>
      {text && <p id={`${id}-m`} className={css.message} data-status={status} role={status === 'error' ? 'alert' : 'status'}>{text}</p>}
    </form>
  );
}
