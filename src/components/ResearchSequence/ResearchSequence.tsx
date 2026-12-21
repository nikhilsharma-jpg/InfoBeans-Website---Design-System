import { forwardRef, type HTMLAttributes } from 'react';
import { FindingCard, type Finding } from '../FindingCard/FindingCard';
import css from './ResearchSequence.module.css';
export interface ResearchSequenceProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Heading; `accent` is the part shown in red. */
  title: string;
  accent?: string;
  /** Text before the accent. */
  lead?: string;
  findings: Finding[];
}
const two = (n: number) => String(n).padStart(2, '0');
/** Figma "Case Study / Research Sequence" (Step 01 to 04) and "BT capabilities" (Step 1, 2): the heading stays while findings scroll by. */
export const ResearchSequence = forwardRef<HTMLElement, ResearchSequenceProps>(function ResearchSequence({ lead, accent, title, findings, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{lead && `${lead} `}{accent && <span>{accent} </span>}{title}</h2>
      <ol className={css.list}>
        {findings.map((f, i) => (
          <li key={i} className={css.step}>
            <span className={css.count}>[ {two(i + 1)} / {two(findings.length)} ]</span>
            <FindingCard {...f} />
          </li>
        ))}
      </ol>
    </section>
  );
});
