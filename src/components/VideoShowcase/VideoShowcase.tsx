import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './VideoShowcase.module.css';
export interface VideoShowcaseProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  description?: string;
  /** The video or embed. */
  children?: ReactNode;
}
/** Figma "DisciplinesSection" (Client Speaks). */
export const VideoShowcase = forwardRef<HTMLElement, VideoShowcaseProps>(function VideoShowcase({ title, description, children, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{title}</h2>
      {description && <p className={css.description}>{description}</p>}
      <div className={css.frame}>{children}</div>
    </section>
  );
});
