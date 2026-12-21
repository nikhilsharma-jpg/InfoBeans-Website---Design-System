import { forwardRef, type ButtonHTMLAttributes } from 'react';
import css from './SuggestedPrompt.module.css';
export type SuggestedPromptProps = ButtonHTMLAttributes<HTMLButtonElement>;
/** Figma "Expona / Suggested Prompt Button" and "Mobile / Suggested Prompt Chip". */
export const SuggestedPrompt = forwardRef<HTMLButtonElement, SuggestedPromptProps>(function SuggestedPrompt({ className = '', type = 'button', ...rest }, ref) {
  return <button ref={ref} type={type} className={`${css.root} ${className}`} {...rest} />;
});
