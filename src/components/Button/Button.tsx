import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './Button.module.css';

type Base = ButtonHTMLAttributes<HTMLButtonElement>;
/** Mirrors Figma "Button / Type". Only combinations that exist in Figma type-check. */
export type ButtonProps = Base & (
  | { variant?: 'primary' | 'secondary'; withIcon?: boolean; iconOnly?: false }
  | { variant?: 'primary' | 'secondary'; iconOnly: true; withIcon?: never; 'aria-label': string }
  | { variant: 'tertiary'; withIcon?: boolean; iconOnly?: false }
  | { variant: 'primaryLight'; withIcon?: false; iconOnly?: false }
);
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button({ variant = 'primary', withIcon, iconOnly, children, className = '', type = 'button', ...rest }, ref) {
  const cls = [css.root, css[variant], withIcon && css.withIcon, iconOnly && css.iconOnly, className].filter(Boolean).join(' ');
  return (
    <button ref={ref} type={type} className={cls} {...rest}>
      {!iconOnly && <span className={css.label}>{children}</span>}
      {(withIcon || iconOnly) && <Icon name="buttonArrow" size={20} />}
    </button>
  );
});
