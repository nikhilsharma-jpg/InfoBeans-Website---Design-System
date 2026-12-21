import { forwardRef, type HTMLAttributes } from 'react';
import css from './NameBlock.module.css';
export interface NameBlockProps extends HTMLAttributes<HTMLDivElement> { name: string; designation: string }
/** Figma "Name block". */
export const NameBlock = forwardRef<HTMLDivElement, NameBlockProps>(function NameBlock({ name, designation, className = '', ...rest }, ref) {
  return <div ref={ref} className={`${css.root} ${className}`} {...rest}><p className={css.name}>{name}</p><p className={css.designation}>{designation}</p></div>;
});
