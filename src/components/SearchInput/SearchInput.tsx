import { forwardRef, type InputHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './SearchInput.module.css';
/** Figma "Input" (States: Default, Focused). */
export type SearchInputProps = InputHTMLAttributes<HTMLInputElement>;
export const SearchInput = forwardRef<HTMLInputElement, SearchInputProps>(function SearchInput({ className = '', ...rest }, ref) {
  return <label className={`${css.root} ${className}`}><Icon name="search" /><input ref={ref} type="search" className={css.input} aria-label={rest.placeholder} {...rest} /></label>;
});
