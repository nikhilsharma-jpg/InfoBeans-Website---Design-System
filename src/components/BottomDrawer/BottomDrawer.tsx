import { forwardRef, useId, type ButtonHTMLAttributes } from 'react';
import css from './BottomDrawer.module.css';
export interface BottomDrawerProps extends ButtonHTMLAttributes<HTMLButtonElement> { label?: string }
/** Figma "Bottom Drawer": the tab that rises from the bottom edge. */
export const BottomDrawer = forwardRef<HTMLButtonElement, BottomDrawerProps>(function BottomDrawer({ label = 'InfoBeans', className = '', type = 'button', ...rest }, ref) {
  const id = useId();
  return (
    <div className={`${css.root} ${className}`}>
      <button ref={ref} type={type} className={css.tab} {...rest}>
        <svg className={css.shape} viewBox="0 0 144 36" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id={id} x1="0" x2="1" y1="0" y2="0"><stop stopColor="#284cba" /><stop offset="1" stopColor="#ea1b3d" /></linearGradient></defs>
          <path d="M0 36L14 4Q16 0 21 0H123Q128 0 130 4L144 36Z" fill="var(--fills-primary)" />
          <path d="M0 36L14 4Q16 0 21 0H123Q128 0 130 4L144 36" fill="none" stroke={`url(#${id})`} strokeWidth="2" vectorEffect="non-scaling-stroke" />
        </svg>
        <span>{label}</span><span className={css.arrow} aria-hidden="true">↑</span>
      </button>
    </div>
  );
});
