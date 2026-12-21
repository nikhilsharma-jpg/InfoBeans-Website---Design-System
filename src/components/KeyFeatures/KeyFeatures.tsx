import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './KeyFeatures.module.css';
export interface KeyFeaturesProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  title: string;
  features: string[];
  action?: ReactNode;
}
/** Figma "Key Features Section". */
export const KeyFeatures = forwardRef<HTMLElement, KeyFeaturesProps>(function KeyFeatures({ eyebrow = 'Built to fit your process', title, features, action, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <p className={css.eyebrow}>{eyebrow}</p>
        <h2 className={css.title}>{title}</h2>
        <ul className={css.list}>{features.map((f) => <li key={f}>{f}</li>)}</ul>
        {action}
      </div>
    </section>
  );
});
