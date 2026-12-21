import { forwardRef, type AnchorHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './NextStory.module.css';
export interface NextStoryProps extends AnchorHTMLAttributes<HTMLAnchorElement> { name: string; label?: string }
/** Figma "Next story". */
export const NextStory = forwardRef<HTMLAnchorElement, NextStoryProps>(function NextStory({ name, label = 'Next story', className = '', href = '#', ...rest }, ref) {
  return (
    <a ref={ref} href={href} className={`${css.root} ${className}`} {...rest}>
      <span><span className={css.label}>{label}</span><span className={css.name}>{name}</span></span>
      <Icon name="arrowRight" size={20} className={css.arrow} />
    </a>
  );
});
