import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './LogoStrip.module.css';
export interface LogoStripProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the red word in <em>. */
  title?: ReactNode;
  /** Logo images, each with alt text. */
  logos: ReactNode[];
}
/** Figma "Partner Logo Strip" and "Client Logos List". */
export const LogoStrip = forwardRef<HTMLElement, LogoStripProps>(function LogoStrip({ title, logos, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      {title && <h2 className={css.title}>{title}</h2>}
      <ul className={css.strip}>{logos.map((l, i) => <li key={i} className={css.logo}>{l}</li>)}</ul>
    </section>
  );
});
