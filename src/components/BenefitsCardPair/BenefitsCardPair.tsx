import { forwardRef, type HTMLAttributes } from 'react';
import { MetricRow } from '../MetricRow/MetricRow';
import css from './BenefitsCardPair.module.css';
export interface BenefitsCardPairProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  summary: string;
  title?: string;
  description?: string;
  metrics: { label: string; value: string }[];
}
/** Figma "Benefits Card Pair": the red summary card and the measured gains card. */
export const BenefitsCardPair = forwardRef<HTMLDivElement, BenefitsCardPairProps>(function BenefitsCardPair({ summary, title = 'Performance gains you can measure', description, metrics, className = '', ...rest }, ref) {
  return (
    <div ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.pair}>
        <p className={css.summary}>{summary}</p>
        <div className={css.gains}>
          <h3 className={css.title}>{title}</h3>
          {description && <p className={css.description}>{description}</p>}
          <ul className={css.metrics}>{metrics.map((m) => <MetricRow key={m.label} {...m} />)}</ul>
        </div>
      </div>
    </div>
  );
});
