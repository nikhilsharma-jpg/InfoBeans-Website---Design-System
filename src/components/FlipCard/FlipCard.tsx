import { forwardRef, useState, type HTMLAttributes, type ReactNode } from 'react';
import css from './FlipCard.module.css';
export interface FlipCardProps extends HTMLAttributes<HTMLDivElement> {
  /** Partner badge, award logo or photo. */
  front: ReactNode;
  /** Back face, usually a photo. Without it the card does not flip. */
  back?: ReactNode;
  /** Accessible name of the flip control. */
  label?: string;
}
/** Figma "cards" set: 320x400 with a front and a back face. */
export const FlipCard = forwardRef<HTMLDivElement, FlipCardProps>(function FlipCard({ front, back, label = 'Flip card', className = '', ...rest }, ref) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div ref={ref} className={`${css.root} ${className}`} data-flipped={flipped || undefined} {...rest}>
      <div className={css.inner}>
        <div className={css.front} aria-hidden={flipped || undefined}>{front}</div>
        {back && <div className={css.back} aria-hidden={!flipped}>{back}</div>}
      </div>
      {back && <button type="button" className={css.toggle} aria-pressed={flipped} aria-label={label} onClick={() => setFlipped((f) => !f)} />}
    </div>
  );
});
