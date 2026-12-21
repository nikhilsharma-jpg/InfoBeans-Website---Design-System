import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './CityPreview.module.css';
export interface CityPreviewProps extends HTMLAttributes<HTMLElement> {
  name: string;
  /** City illustration. */
  image: ReactNode;
  /** Figma Prop = expanded: larger, with the name above. It also expands on hover and focus. */
  expanded?: boolean;
}
/** Figma "City Preview". */
export const CityPreview = forwardRef<HTMLElement, CityPreviewProps>(function CityPreview({ name, image, expanded = false, className = '', ...rest }, ref) {
  return (
    <figure ref={ref} className={`${css.root} ${expanded ? css.expanded : ''} ${className}`} tabIndex={0} {...rest}>
      <figcaption className={css.name}>{name}</figcaption>
      <div className={css.image}>{image}</div>
    </figure>
  );
});
