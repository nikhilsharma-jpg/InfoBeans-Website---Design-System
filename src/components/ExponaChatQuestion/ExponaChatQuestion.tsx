import { forwardRef, type HTMLAttributes } from 'react';
import { Blinker } from '../Blinker/Blinker';
import css from './ExponaChatQuestion.module.css';
export interface ExponaChatQuestionProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  text: string;
  /** e.g. "10:45 AM". */
  time?: string;
  state?: 'sent' | 'typing';
  onSend?: () => void;
}
/** Figma "Mobile / Chat Question" (Sent, Typing). For a dark surface. */
export const ExponaChatQuestion = forwardRef<HTMLDivElement, ExponaChatQuestionProps>(function ExponaChatQuestion({ text, time, state = 'sent', onSend, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <span className={css.marker} aria-hidden="true" />
      <div>
        <p className={css.meta}>You{time && ` · ${time}`}</p>
        <p className={css.text}>{text}{state === 'typing' && <Blinker />}</p>
        {state === 'typing' && onSend && <div className={css.hint}><button type="button" className={css.send} aria-label="Send" onClick={onSend}>↵</button><span>to send</span></div>}
      </div>
    </div>
  );
});
