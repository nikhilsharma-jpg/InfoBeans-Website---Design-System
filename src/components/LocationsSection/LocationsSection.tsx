import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import css from './LocationsSection.module.css';

export interface OfficeLocation { name: string; details?: ReactNode }
export interface LocationsSectionProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onSelect'> {
  title?: ReactNode;
  locations: OfficeLocation[];
  /** Globe or map. */
  media?: ReactNode;
  /** Called with the name when a row is opened, so the app can move the globe. */
  onSelect?: (name: string) => void;
}
/** Figma "our locations" and "mobile-where-to-find-us". */
export const LocationsSection = forwardRef<HTMLElement, LocationsSectionProps>(function LocationsSection({ title = 'Where to find us', locations, media, onSelect, className = '', ...rest }, ref) {
  const [open, setOpen] = useState<string | null>(null);
  const id = useId();
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <div className={css.inner}>
        <h2 className={css.title}>{title}</h2>
        {media && <div className={css.media}>{media}</div>}
        <ul className={css.list}>
          {locations.map((l, i) => {
            const isOpen = open === l.name;
            return (
              <li key={l.name} className={css.item}>
                <button type="button" className={css.row} aria-expanded={l.details ? isOpen : undefined} aria-controls={l.details ? `${id}${i}` : undefined} onClick={() => { setOpen(isOpen ? null : l.name); if (!isOpen) onSelect?.(l.name); }}>
                  {l.name}<Icon name={isOpen ? 'minus' : 'plus'} size={20} />
                </button>
                {l.details && <div id={`${id}${i}`} className={css.details} hidden={!isOpen}>{l.details}</div>}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
});
