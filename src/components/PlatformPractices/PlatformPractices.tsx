import { forwardRef, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import css from './PlatformPractices.module.css';
export interface PlatformCard { title: string; body: ReactNode }
export interface PlatformPracticesProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap the pink words in <em>. */
  title: ReactNode;
  items: PlatformCard[];
  /** Holds Figma "Active Card": 1 shows every card, 2 the first one, 3 the first two, and so on. Without it, cards stack with the page scroll. */
  activeCard?: number;
  /** Figma "Enterprise Platforms" Stack=Yes: the cards sit on top of one another. */
  stack?: boolean;
}
/** Figma "Platform Practices / Section" and the "Enterprise Platforms" card stack. Cards stack as the page scrolls. */
export const PlatformPractices = forwardRef<HTMLElement, PlatformPracticesProps>(function PlatformPractices({ title, items, activeCard, stack = false, className = '', ...rest }, ref) {
  const held = activeCard !== undefined || stack;
  const shown = activeCard !== undefined && activeCard > 1 ? activeCard - 1 : items.length;
  return (
    <section ref={ref} className={`${css.root} ${className}`} data-static={held || undefined} data-stack={stack || undefined} {...rest}>
      <div className={css.inner}>
        <h2 className={css.title}>{title}</h2>
        <ul className={css.stack} style={{ '--count': items.length } as CSSProperties}>
          {items.map((c, i) => (
            <li key={c.title + i} data-after={(!stack && i >= shown) || undefined} className={css.card} style={{ '--i': i, '--shade': `${items.length < 2 ? 100 : Math.round((i / (items.length - 1)) * 100)}%` } as CSSProperties}>
              <h3 className={css.name}>{c.title}</h3>
              <div className={css.body}>{c.body}</div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
});
