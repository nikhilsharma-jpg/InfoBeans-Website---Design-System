import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ProductIntroBanner.module.css';
export interface ProductIntroBannerProps extends HTMLAttributes<HTMLElement> {
  /** Product logo artwork (Figma "Banner Logo": Qava, BeanTrail, Stanza, Spacewarp). */
  logo: ReactNode;
  /** Opening words, shown in the blue to red gradient. */
  highlight?: string;
  headline: string;
  /** Leave out for Figma State=Without Button. */
  action?: ReactNode;
}
/** Figma "Product Intro Banner". */
export const ProductIntroBanner = forwardRef<HTMLElement, ProductIntroBannerProps>(function ProductIntroBanner({ logo, highlight, headline, action, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.logo}>{logo}</div>
      <h1 className={css.headline}>{highlight && <span>{highlight} </span>}{headline}</h1>
      {action}
    </section>
  );
});
