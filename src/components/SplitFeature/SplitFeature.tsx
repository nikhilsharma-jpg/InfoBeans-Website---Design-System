import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './SplitFeature.module.css';
export interface SplitFeatureProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  accent?: string;
  children: ReactNode;
  action?: ReactNode;
  /** Usually an ImageStack. */
  media?: ReactNode;
}
/** Figma "Content / Split Feature": dark band, copy left and media right. */
export const SplitFeature = forwardRef<HTMLElement, SplitFeatureProps>(function SplitFeature({ title, accent, children, action, media, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <div className={css.copy}>
          <h2 className={css.title}>{title}{accent && <span>{accent}</span>}</h2>
          <div className={css.body}>{children}</div>
          {action}
        </div>
        {media && <div className={css.media}>{media}</div>}
      </div>
    </section>
  );
});
