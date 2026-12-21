import { forwardRef, useState, type FormEvent, type HTMLAttributes, type ReactNode } from 'react';
import { ExponaIcon } from '../ExponaTab/ExponaTab';
import { Footer, type FooterProps } from '../Footer/Footer';
import { FooterBanner, type FooterBannerProps } from '../FooterBanner/FooterBanner';
import css from './FullFooter.module.css';
export interface FullFooterProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: string;
  promptPlaceholder?: string;
  /** Called with the question typed into the Ask Expona field. */
  onAsk?: (question: string) => void;
  /** Background video or art behind the call to action. */
  media?: ReactNode;
  footer: FooterProps;
  banner?: FooterBannerProps;
}
/** Figma "Full Footer" and the 390px "Footer": call to action, footer and announcement banner. */
export const FullFooter = forwardRef<HTMLDivElement, FullFooterProps>(function FullFooter({ title = 'Let’s create wow together', promptPlaceholder = 'Ask Expona about our services, case studies, or updates', onAsk, media, footer, banner, className = '', ...rest }, ref) {
  const [question, setQuestion] = useState('');
  const submit = (e: FormEvent) => { e.preventDefault(); if (question.trim()) { onAsk?.(question.trim()); setQuestion(''); } };
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.hero}>
        {media && <div className={css.media} aria-hidden="true">{media}</div>}
        <h2 className={css.title}>{title}</h2>
        <form className={css.ask} onSubmit={submit}>
          <input className={css.input} value={question} onChange={(e) => setQuestion(e.target.value)} placeholder={promptPlaceholder} aria-label="Ask Expona" />
          <button type="submit" className={css.send} aria-label="Send question"><ExponaIcon size={18} /></button>
        </form>
      </div>
      <Footer {...footer} />
      {banner && <FooterBanner {...banner} />}
    </div>
  );
});
