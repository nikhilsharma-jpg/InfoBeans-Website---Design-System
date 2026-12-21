import { forwardRef, type HTMLAttributes } from 'react';
import { BenefitsCardPair, type BenefitsCardPairProps } from '../BenefitsCardPair/BenefitsCardPair';
import css from './ProductBenefits.module.css';
export interface ProductBenefitsProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  eyebrow?: string;
  title: string;
  cards: BenefitsCardPairProps;
}
/** Figma "Product Benefits Section" and its Mobile frame. */
export const ProductBenefits = forwardRef<HTMLElement, ProductBenefitsProps>(function ProductBenefits({ eyebrow = 'What you get', title, cards, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <p className={css.eyebrow}>{eyebrow}</p>
        <h2 className={css.title}>{title}</h2>
        <BenefitsCardPair {...cards} />
      </div>
    </section>
  );
});
