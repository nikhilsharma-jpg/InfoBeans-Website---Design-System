import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './IndustrySolutionCard.module.css';
export interface IndustrySolutionCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  /** Platform tag, e.g. "S/4HANA · Asset Management". */
  tag?: string;
  /** Description. Wrap product names in <strong> for the medium-weight emphasis used in Figma. */
  children: ReactNode;
}
export const IndustrySolutionCard = forwardRef<HTMLElement, IndustrySolutionCardProps>(function IndustrySolutionCard({ title, tag, children, className = '', ...rest }, ref) {
  return (
    <article ref={ref} className={`${css.root} ${className}`} {...rest}>
      <header className={css.header}><h3 className={css.title}>{title}</h3>{tag && <span className={css.tag}>{tag}</span>}</header>
      <p className={css.body}>{children}</p>
    </article>
  );
});
