import { forwardRef, useEffect, useState, type HTMLAttributes } from 'react';
import { Blinker } from '../Blinker/Blinker';
import css from './TypewriterHeadline.module.css';
export interface TypewriterHeadlineProps extends HTMLAttributes<HTMLHeadingElement> {
  text: string;
  /** Milliseconds per character. */
  speed?: number;
  /** Hold at this many characters (one Figma step). Without it the text types itself. */
  characters?: number;
}
/** Figma "Headline / Typewriter Reveal" (Step = 01 to 45 and Complete). The full text is always available to assistive technology. */
export const TypewriterHeadline = forwardRef<HTMLHeadingElement, TypewriterHeadlineProps>(function TypewriterHeadline({ text, speed = 40, characters, className = '', ...rest }, ref) {
  const [typed, setTyped] = useState(0);
  useEffect(() => {
    if (characters !== undefined) return;
    if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) { setTyped(text.length); return; }
    setTyped(0);
    const timer = setInterval(() => setTyped((n) => { if (n + 1 >= text.length) clearInterval(timer); return n + 1; }), speed);
    return () => clearInterval(timer);
  }, [text, speed, characters]);
  const n = characters ?? typed;
  return (
    <h2 ref={ref} className={`${css.root} ${className}`} {...rest}>
      <span className={css.full}>{text}</span>
      <span aria-hidden="true" className={css.typed}>{text.slice(0, n)}{n < text.length && <Blinker />}<span className={css.rest}>{text.slice(n)}</span></span>
    </h2>
  );
});
