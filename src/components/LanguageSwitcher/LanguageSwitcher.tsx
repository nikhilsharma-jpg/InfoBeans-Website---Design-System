import { forwardRef, useId, useState, type HTMLAttributes } from 'react';
import { Icon } from '../Icon/Icon';
import css from './LanguageSwitcher.module.css';
export interface LanguageSwitcherProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  languages: string[];
  value: string;
  onChange: (language: string) => void;
  defaultOpen?: boolean;
}
/** Figma "Language" (Closed, Open). */
export const LanguageSwitcher = forwardRef<HTMLDivElement, LanguageSwitcherProps>(function LanguageSwitcher({ languages, value, onChange, defaultOpen = false, className = '', ...rest }, ref) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  return (
    <div ref={ref} className={`${css.root} ${className}`} data-open={open || undefined} onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }} {...rest}>
      <button type="button" className={css.current} aria-expanded={open} aria-controls={id} aria-label={`Language: ${value}`} onClick={() => setOpen((o) => !o)}>
        <Icon name="globe" size={18} className={css.globe} /><span>{value}</span><Icon name="chevronDown" size={12} className={css.chevron} />
      </button>
      <ul id={id} className={css.list} hidden={!open}>
        {languages.filter((l) => l !== value).map((l) => <li key={l}><button type="button" className={css.option} onClick={() => { onChange(l); setOpen(false); }}><span className={css.ring} aria-hidden="true" />{l}</button></li>)}
      </ul>
    </div>
  );
});
