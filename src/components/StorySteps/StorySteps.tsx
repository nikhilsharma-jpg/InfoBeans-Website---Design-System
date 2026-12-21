import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import css from './StorySteps.module.css';
export interface StoryStep { title: string; description: string; image?: ReactNode }
export interface StoryStepsProps extends HTMLAttributes<HTMLElement> {
  /** The opening statement (Figma Step=1). */
  statement: string;
  action?: ReactNode;
  steps: StoryStep[];
  /** Holds one Figma stage: 1 the statement, 2 the first card, 3 the last card over two faded layers. Without it, cards stack with the page scroll. */
  step?: 1 | 2 | 3;
}
/** Figma "Content Sequence": a statement, then cards that stack as the page scrolls (Step=2, Step=3). */
export const StorySteps = forwardRef<HTMLElement, StoryStepsProps>(function StorySteps({ statement, action, steps, step, className = '', ...rest }, ref) {
  const card = (s: StoryStep, i: number) => (
    <li key={s.title} className={css.card} style={{ '--i': i } as CSSProperties}>
      <h3 className={css.title}>{s.title}</h3>
      {s.image && <div className={css.image}>{s.image}</div>}
      <p className={css.description}>{s.description}</p>
    </li>
  );
  const held = step === 3 ? steps.length - 1 : 0;
  return (
    <section ref={ref} className={`${css.root} ${className}`} data-step={step} {...rest}>
      {(step === undefined || step === 1) && <div className={css.intro}><p className={css.statement}>{statement}</p>{action}</div>}
      {step === undefined && <ol className={css.steps}>{steps.map(card)}</ol>}
      {(step === 2 || step === 3) && steps[held] && (
        <div className={css.deck}>
          {step === 3 && <><span className={css.far} aria-hidden="true" /><span className={css.near} aria-hidden="true" /></>}
          <ol className={css.steps}>{card(steps[held], 0)}</ol>
        </div>
      )}
    </section>
  );
});
