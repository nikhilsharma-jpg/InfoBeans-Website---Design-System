import { forwardRef, useState, type FormEvent, type HTMLAttributes, type ReactNode } from 'react';
import { ExponaIcon } from '../ExponaTab/ExponaTab';
import { Icon } from '../Icon/Icon';
import css from './ContactHero.module.css';

export interface ContactPath { title: string; description: string; href?: string; onClick?: () => void; icon?: ReactNode }
export interface ContactHeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the gradient words in <em>. */
  title: ReactNode;
  description?: string;
  paths: ContactPath[];
  jumpLabel?: string;
  jumpHref?: string;
  promptLabel?: string;
  onAsk?: (question: string) => void;
}
/** Figma "Main" (desktop) and "Hero" (390px): contact page opener with path cards and an Expona prompt. */
export const ContactHero = forwardRef<HTMLElement, ContactHeroProps>(function ContactHero({ title, description, paths, jumpLabel = 'Where to find us', jumpHref, promptLabel = 'What challenges are you trying to solve today?', onAsk, className = '', ...rest }, ref) {
  const [question, setQuestion] = useState('');
  const submit = (e: FormEvent) => { e.preventDefault(); if (question.trim()) onAsk?.(question.trim()); };
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <div className={css.intro}>
          <h1 className={css.title}>{title}</h1>
          {description && <p className={css.description}>{description}</p>}
          {jumpHref && <a className={css.jump} href={jumpHref}>{jumpLabel}<Icon name="arrowRight" size={20} className={css.jumpArrow} /></a>}
        </div>
        <div className={css.side}>
          {paths.map((p) => {
            const content = <><span className={css.cardTitle}>{p.icon && <span className={css.cardIcon} aria-hidden="true">{p.icon}</span>}{p.title}</span><span className={css.cardText}>{p.description}</span></>;
            return p.href
              ? <a key={p.title} className={css.card} href={p.href} onClick={p.onClick}>{content}</a>
              : <button key={p.title} type="button" className={css.card} onClick={p.onClick}>{content}</button>;
          })}
          <form className={css.prompt} onSubmit={submit}>
            <textarea className={css.input} rows={1} aria-label={promptLabel} placeholder={promptLabel} value={question} onChange={(e) => setQuestion(e.target.value)} onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) submit(e); }} />
            <button type="submit" className={css.send} aria-label="Ask Expona"><ExponaIcon size={20} /></button>
          </form>
        </div>
      </div>
    </section>
  );
});
