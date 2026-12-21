import { forwardRef, type HTMLAttributes } from 'react';
import css from './StepIndicator.module.css';
export interface StepIndicatorProps extends Omit<HTMLAttributes<HTMLOListElement>, 'onSelect'> {
  steps: string[];
  /** 1-based current step. */
  step?: number;
  onSelect?: (step: number) => void;
}
/** Figma "Case Study Step Indicator" and "Indicator 2": numbers, with the name of the current step. */
export const StepIndicator = forwardRef<HTMLOListElement, StepIndicatorProps>(function StepIndicator({ steps, step = 1, onSelect, className = '', ...rest }, ref) {
  return (
    <ol ref={ref} className={`${css.root} ${className}`} {...rest}>
      {steps.map((label, i) => {
        const current = i === step - 1;
        const content = <><span className={css.number} aria-hidden="true">[{String(i + 1).padStart(2, '0')}]</span><span className={current ? css.label : css.srOnly}>{label}</span></>;
        return (
          <li key={label} className={css.item} aria-current={current ? 'step' : undefined}>
            {onSelect ? <button type="button" className={css.button} onClick={() => onSelect(i + 1)}>{content}</button> : <span className={css.button}>{content}</span>}
          </li>
        );
      })}
    </ol>
  );
});
