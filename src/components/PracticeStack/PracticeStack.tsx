import { forwardRef, type CSSProperties, type HTMLAttributes } from 'react';
import { useScrollStage } from '../../hooks/useScrollStage';
import css from './PracticeStack.module.css';
export interface Practice { title: string; description: string }
export interface PracticeStackProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title?: string;
  /** Part of the second line shown in pink. */
  accent?: string;
  rest?: string;
  practices: Practice[];
  /** Index of the card in front. Without it, the last card (Figma Stage=Overview). */
  defaultStage?: number;
  /** On wide screens, pin the section and add one card per scroll step (default). false holds `defaultStage`. */
  scrollStages?: boolean;
}
/** Figma "Practices / Card Stack" (Stage=Overview and one per practice). Choose a title to bring that card forward. */
export const PracticeStack = forwardRef<HTMLElement, PracticeStackProps>(function PracticeStack({ title = 'Different practices.', accent = 'One delivery', rest: tail = 'rhythm.', practices, defaultStage, scrollStages = true, className = '', style, ...rest }, ref) {
  const { stage, setStage, runway } = useScrollStage(practices.length, defaultStage ?? practices.length - 1, scrollStages);
  return (
    <section ref={ref} className={`${css.root} ${className}`} data-scroll={scrollStages || undefined} style={{ '--n': practices.length, ...style } as CSSProperties} {...rest}>
      <div className={css.inner}>
        <h2 className={css.title}>{title}<br /><span>{accent}</span> {tail}</h2>
        <ol className={css.stack} style={{ '--n': practices.length } as CSSProperties}>
          {practices.map((p, i) => (
            <li key={p.title} className={css.card} style={{ '--i': i } as CSSProperties} data-front={i === stage || undefined} data-after={i > stage || undefined} data-depth={i < stage ? Math.min(3, stage - i) : undefined}>
              <h3><button type="button" className={css.name} aria-expanded={i === stage} onClick={() => setStage(i)} onFocus={(e) => { if (i > stage && getComputedStyle(e.currentTarget).pointerEvents === 'none') setStage(i); }}>{p.title}</button></h3>
              <div className={css.description} hidden={i !== stage}>{p.description.split('\n').filter(Boolean).map((line) => <p key={line}>{line}</p>)}</div>
            </li>
          ))}
        </ol>
      </div>
      <div ref={runway} className={css.runway} aria-hidden="true" />
    </section>
  );
});
