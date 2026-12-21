import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './CtaCard.module.css';
export interface CtaCardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: string;
  /** Body content (text, lists). */
  children?: ReactNode;
  /** Usually a <Button>. */
  action?: ReactNode;
}
/** Figma "Card with CTA button": cream panel with notched top-left and bottom-right corners. */
export const CtaCard = forwardRef<HTMLElement, CtaCardProps>(function CtaCard({ title, children, action, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.title}>{title}</h2>
      {children && <div className={css.content}>{children}</div>}
      {action && <div className={css.action}>{action}</div>}
    </section>
  );
});
