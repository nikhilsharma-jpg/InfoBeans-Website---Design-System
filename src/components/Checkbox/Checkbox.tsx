import { forwardRef, useEffect, useImperativeHandle, useRef, type InputHTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './Checkbox.module.css';
export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  indeterminate?: boolean;
}
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox({ indeterminate = false, className = '', ...rest }, forwarded) {
  const ref = useRef<HTMLInputElement>(null);
  useImperativeHandle(forwarded, () => ref.current as HTMLInputElement, []);
  useEffect(() => { if (ref.current) ref.current.indeterminate = indeterminate; });
  return (
    <span className={`${css.root} ${className}`}>
      <input ref={ref} type="checkbox" className={css.input} {...rest} />
      <span className={css.box} aria-hidden="true"><Icon name="check" className={css.check} /><Icon name="indeterminate" className={css.indet} /></span>
    </span>
  );
});
