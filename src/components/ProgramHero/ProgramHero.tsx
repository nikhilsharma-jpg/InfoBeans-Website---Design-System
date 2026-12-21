import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ProgramHero.module.css';
export interface ProgramHeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  /** Part of the title shown in red. */
  accent?: string;
  /** Introduction paragraphs. */
  children: ReactNode;
  action?: ReactNode;
  image?: ReactNode;
}
/** Figma "ITEP / Hero Section". */
export const ProgramHero = forwardRef<HTMLElement, ProgramHeroProps>(function ProgramHero({ title, accent, children, action, image, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h1 className={css.title}>{title}{accent && <span> {accent}</span>}</h1>
      <div className={css.copy}>{children}</div>
      {action && <div className={css.action}>{action}</div>}
      {image && <div className={css.image}>{image}</div>}
    </section>
  );
});
