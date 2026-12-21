import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './ServiceHero.module.css';
export interface ServiceHeroProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Wrap gradient words in <em>. */
  title: ReactNode;
  /** One to three award badges, platform logos or images. */
  media?: ReactNode;
  /** Figma State = Scrolled: media on the left, smaller title. The app decides when to switch. */
  scrolled?: boolean;
}
/** Figma "Service Hero" set. The "Type" variants differ only by what you pass as media. */
export const ServiceHero = forwardRef<HTMLElement, ServiceHeroProps>(function ServiceHero({ title, media, scrolled = false, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${scrolled ? css.scrolled : ''} ${className}`} {...rest}>
      <div className={css.inner}>
        {media && <div className={css.media}>{media}</div>}
        <h1 className={css.title}>{title}</h1>
      </div>
    </section>
  );
});
