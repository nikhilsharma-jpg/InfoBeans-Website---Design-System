import { forwardRef, useEffect, useState, type ButtonHTMLAttributes } from 'react';
import { Blinker } from '../Blinker/Blinker';
import css from './PromptTypewriter.module.css';
export interface PromptTypewriterProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'onSelect' | 'children'> {
  prompts: string[];
  size?: 'large' | 'small';
  onSelect?: (prompt: string) => void;
}
/** Figma "Ask Question Prototype" (and Small): suggested questions typed out one after another. */
export const PromptTypewriter = forwardRef<HTMLButtonElement, PromptTypewriterProps>(function PromptTypewriter({ prompts, size = 'large', onSelect, className = '', ...rest }, ref) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(0);
  const prompt = prompts[index % prompts.length] ?? '';
  const [still, setStill] = useState(false);
  useEffect(() => { setStill(typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches); }, []);
  useEffect(() => {
    if (still) return;
    const done = length >= prompt.length;
    const timer = setTimeout(() => { if (done) { setIndex((i) => (i + 1) % Math.max(prompts.length, 1)); setLength(0); } else setLength((n) => n + 1); }, done ? 2000 : 50);
    return () => clearTimeout(timer);
  }, [still, length, prompt, prompts.length]);
  return (
    <button ref={ref} type="button" className={`${css.root} ${css[size]} ${className}`} aria-label={prompt} onClick={() => onSelect?.(prompt)} {...rest}>
      <span aria-hidden="true">{still ? prompt : prompt.slice(0, length)}</span><Blinker active={!still} />
    </button>
  );
});
