import { forwardRef, useEffect, useRef, useState, type CSSProperties, type HTMLAttributes } from 'react';
import { useScrollStage } from '../../hooks/useScrollStage';
import css from './ChallengeNarrative.module.css';
export interface NarrativePart { title: string; text: string }
export interface ChallengeNarrativeProps extends HTMLAttributes<HTMLOListElement> {
  parts: NarrativePart[];
  defaultFocus?: number;
  /** Follow the page scroll (default). false holds the Figma stage given by `defaultFocus`. */
  scrollStages?: boolean;
}
/** Figma "Case Study / Challenge Narrative" (Focus = Challenge, Why It Mattered, Outcome, Impact): on wide screens the parts appear one at a time and a diamond is added for each. */
export const ChallengeNarrative = forwardRef<HTMLOListElement, ChallengeNarrativeProps>(function ChallengeNarrative({ parts, defaultFocus = 0, scrollStages = true, className = '', ...rest }, ref) {
  const { stage: focus, setStage: setFocus, runway } = useScrollStage(parts.length, defaultFocus, scrollStages);
  // Short screens cannot be pinned, so there every part stays visible.
  const [tall, setTall] = useState(true);
  useEffect(() => {
    if (typeof matchMedia !== 'function') return;
    const query = matchMedia('(min-height:700px)');
    const update = () => setTall(query.matches);
    update();
    query.addEventListener?.('change', update);
    return () => query.removeEventListener?.('change', update);
  }, []);
  const nodes = useRef<(HTMLLIElement | null)[]>([]);
  // Unpinned: until the reader scrolls, defaultFocus stays. Then the part nearest the middle of the screen takes the diamond.
  useEffect(() => {
    if (!scrollStages) return;
    const onScroll = () => {
      const list = nodes.current[0]?.parentElement;
      if (!list || getComputedStyle(list).position === 'sticky') return;
      const middle = window.innerHeight / 2;
      let nearest = 0;
      let distance = Infinity;
      nodes.current.forEach((n, i) => {
        if (!n) return;
        const box = n.getBoundingClientRect();
        const d = Math.abs((box.top + box.bottom) / 2 - middle);
        if (d < distance) { distance = d; nearest = i; }
      });
      setFocus(nearest);
    };
    // Capture, so scrolling inside a container counts too.
    document.addEventListener('scroll', onScroll, { capture: true, passive: true });
    return () => document.removeEventListener('scroll', onScroll, { capture: true });
  }, [parts.length, scrollStages, setFocus]);
  return (
    <div className={css.track} data-scroll={scrollStages || undefined} data-reveal={!scrollStages || tall || undefined} style={{ '--n': parts.length } as CSSProperties}>
      <ol ref={ref} className={`${css.root} ${className}`} {...rest}>
        {parts.map((p, i) => (
          <li key={p.title} ref={(n) => { nodes.current[i] = n; }} className={css.part} style={{ '--i': i } as CSSProperties} data-state={i < focus ? 'past' : i === focus ? 'current' : 'next'} aria-current={i === focus ? 'true' : undefined}>
            <span className={css.diamond} aria-hidden="true" />
            <div><h3 className={css.title}>{p.title}</h3><p className={css.text}>{p.text}</p></div>
          </li>
        ))}
      </ol>
      <div ref={runway} className={css.runway} aria-hidden="true" />
    </div>
  );
});
