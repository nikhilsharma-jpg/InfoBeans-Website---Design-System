import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './OfferingSteps.module.css';

export interface OfferingBlock { label?: string; text?: string; items?: string[] }
export interface OfferingStep {
  heading: string;
  lead?: string;
  blocks?: OfferingBlock[];
  outcome?: { label?: string; text: string };
  link?: { href: string; label?: string };
}
export interface OfferingStepsProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red words in <em>. */
  title: ReactNode;
  steps: OfferingStep[];
  /** 1-based step to show, e.g. driven by scroll. Without it every step is listed. */
  step?: number;
}
const two = (n: number) => String(n).padStart(2, '0');
/** Figma "Offerings / Section" (Default, GCC, High-Tech, Detail Blocks and Single). */
export const OfferingSteps = forwardRef<HTMLElement, OfferingStepsProps>(function OfferingSteps({ title, steps, step, className = '', ...rest }, ref) {
  const current = step === undefined ? undefined : Math.min(Math.max(step, 1), steps.length);
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{title}</h2>
      {steps.map((s, i) => {
        if (current !== undefined && i !== current - 1) return null;
        return (
          <div key={s.heading + i} className={css.step}>
            <div className={css.track} aria-hidden="true"><span className={css.fill} style={{ '--p': (i + 1) / steps.length } as CSSProperties} /></div>
            <div className={css.body}>
              <p className={css.count} aria-label={`Step ${i + 1} of ${steps.length}`}>[ {two(i + 1)} / {two(steps.length)} ]</p>
              <div className={css.details}>
                <h3 className={css.heading}>{s.heading}</h3>
                {s.lead && <p className={css.lead}>{s.lead}</p>}
                {s.blocks?.map((b, k) => (
                  <div key={k} className={css.block}>
                    {b.label && <h4 className={css.label}>{b.label}</h4>}
                    {b.text && <p className={css.text}>{b.text}</p>}
                    {b.items && <ul className={css.items}>{b.items.map((t) => <li key={t}>{t}</li>)}</ul>}
                  </div>
                ))}
                {s.outcome && <div className={css.outcome}><h4 className={css.label}>{s.outcome.label ?? 'Outcome'}</h4><p className={css.text}>{s.outcome.text}</p></div>}
                {s.link && <a className={css.link} href={s.link.href}><span>{s.link.label ?? 'Learn more'}</span><Icon name="arrowRight" size={20} /></a>}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
});
