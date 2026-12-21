import { forwardRef, useEffect, useRef, type HTMLAttributes } from 'react';
import { Button } from '../Button/Button';
import { Checkbox } from '../Checkbox/Checkbox';
import { Icon } from '../Icon/Icon';
import css from './FilterDrawer.module.css';
export interface FilterGroup { id: string; label: string; options: string[] }
export type FilterSelection = Record<string, string[]>;
/** Adds or removes one option and returns a new selection. */
export const toggleFilter = (selected: FilterSelection, group: string, option: string): FilterSelection => {
  const current = selected[group] ?? [];
  return { ...selected, [group]: current.includes(option) ? current.filter((o) => o !== option) : [...current, option] };
};
export interface FilterDrawerProps extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> {
  groups: FilterGroup[];
  selected: FilterSelection;
  onChange: (selected: FilterSelection) => void;
  onClose?: () => void;
  resultCount?: number;
}
/** Figma "filter-drawer" (mobile). The app positions it over the page. */
export const FilterDrawer = forwardRef<HTMLDivElement, FilterDrawerProps>(function FilterDrawer({ groups, selected, onChange, onClose, resultCount, className = '', ...rest }, ref) {
  const close = useRef<HTMLButtonElement>(null);
  useEffect(() => { if (onClose) close.current?.focus(); }, [onClose]);
  return (
    <div ref={ref} role="dialog" aria-label="Filters" className={`${css.root} ${className}`} onKeyDown={(e) => { if (e.key === 'Escape') onClose?.(); }} {...rest}>
      <div className={css.head}>
        <h2 className={css.title}>Filters</h2>
        {onClose && <button ref={close} type="button" className={css.close} aria-label="Close filters" onClick={onClose}><Icon name="close" size={20} /></button>}
      </div>
      <div className={css.body}>
        {groups.map((g) => (
          <fieldset key={g.id} className={css.group}>
            <legend className={css.legend}>{g.label}</legend>
            {g.options.map((o) => <label key={o} className={css.option}><Checkbox checked={(selected[g.id] ?? []).includes(o)} onChange={() => onChange(toggleFilter(selected, g.id, o))} />{o}</label>)}
          </fieldset>
        ))}
      </div>
      <div className={css.foot}>
        <button type="button" className={css.clear} onClick={() => onChange({})}>Clear all</button>
        <Button onClick={onClose}>{resultCount === undefined ? 'Show results' : `Show ${resultCount} results`}</Button>
      </div>
    </div>
  );
});
