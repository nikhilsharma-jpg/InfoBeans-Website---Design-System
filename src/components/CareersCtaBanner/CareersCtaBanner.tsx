import { forwardRef, useId, type HTMLAttributes, type ReactNode } from 'react';
import { Button } from '../Button/Button';
import css from './CareersCtaBanner.module.css';

/** Arrow outline copied from the Figma export (591x339). */
const arrow = 'M20 127C27 123 61 102 94 85C98 83 103 82 108 82C112 82 117 83 121 85C125 87 129 89 132 93C135 96 137 100 138 105C181 228 323 238 399 170L362 148C337 134 338 113 363 100L546 5C570 -8 591 4 591 31V227C591 254 571 265 547 252L507 229C423 366 144 401 9 183C10 183 -18 147 20 127Z';
export interface CareersCtaBannerProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the gradient words in <em>. */
  title?: ReactNode;
  ctaLabel?: string;
  onCta?: () => void;
  /** Figma Media = Arrow (Filled) or Arrow (Outline). */
  art?: 'filled' | 'outline';
  /** Figma Media = Video: pass your video element. It replaces the heading, button and arrow. */
  media?: ReactNode;
}
export const CareersCtaBanner = forwardRef<HTMLElement, CareersCtaBannerProps>(function CareersCtaBanner({ title = <>Careers are built in <em>everyday moments.</em></>, ctaLabel = 'See where you fit', onCta, art = 'filled', media, className = '', ...rest }, ref) {
  const clip = useId();
  if (media) return <section ref={ref} className={`${css.root} ${className}`} {...rest}><div className={css.media}>{media}</div></section>;
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.content}>
        <h2 className={css.title}>{title}</h2>
        <Button className={css.cta} onClick={onCta}>{ctaLabel}</Button>
        <svg className={css.art} viewBox="0 0 591 339" aria-hidden="true" focusable="false">
          {art === 'filled'
            ? <path d={arrow} fill="var(--color-gray-deep)" />
            : <><clipPath id={clip}><path d={arrow} /></clipPath><path d={arrow} fill="none" stroke="var(--color-red-brand)" strokeWidth="6" clipPath={`url(#${clip})`} /></>}
        </svg>
      </div>
    </section>
  );
});
