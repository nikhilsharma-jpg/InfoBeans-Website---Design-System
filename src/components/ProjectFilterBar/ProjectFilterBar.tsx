import { forwardRef, useState, type HTMLAttributes } from 'react';
import { Checkbox } from '../Checkbox/Checkbox';
import { FilterDrawer, toggleFilter, type FilterGroup, type FilterSelection } from '../FilterDrawer/FilterDrawer';
import { Icon } from '../Icon/Icon';
import { SearchInput } from '../SearchInput/SearchInput';
import css from './ProjectFilterBar.module.css';
export interface ProjectFilterBarProps extends Omit<HTMLAttributes<HTMLElement>, 'title' | 'onChange'> {
  title?: string;
  /** Last word(s) of the title, shown in red. */
  accent?: string;
  count: number;
  groups: FilterGroup[];
  selected: FilterSelection;
  onChange: (selected: FilterSelection) => void;
  query?: string;
  onQueryChange?: (query: string) => void;
  searchPlaceholder?: string;
  defaultOpenGroup?: string;
}
/** Figma "FILTER SELECTION" (Default, Dropdown Open, Filters Selected) and the head of "Project Search" (mobile). */
export const ProjectFilterBar = forwardRef<HTMLElement, ProjectFilterBarProps>(function ProjectFilterBar({ title = 'A look at what we’ve been', accent = 'building', count, groups, selected, onChange, query, onQueryChange, searchPlaceholder = 'Search True Stories', defaultOpenGroup, className = '', ...rest }, ref) {
  const [open, setOpen] = useState<string | null>(defaultOpenGroup ?? null);
  const [drawer, setDrawer] = useState(false);
  return (
    <section ref={ref} className={`${css.root} ${className}`} onKeyDown={(e) => { if (e.key === 'Escape') setOpen(null); }} {...rest}>
      <div className={css.inner}>
        <h2 className={css.title}>{title} <span>{accent}</span></h2>
        <div className={css.tools}>
          <div className={css.filters}>
            <span>{count} projects.</span>
            <span>Explore by</span>
            {groups.map((g) => {
              const chosen = selected[g.id] ?? [];
              return (
                <div key={g.id} className={css.group} onBlur={(e) => { if (open === g.id && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null); }}>
                  <button type="button" className={css.trigger} aria-expanded={open === g.id} onClick={() => setOpen(open === g.id ? null : g.id)}>{g.label}{chosen.length > 0 && ` [${chosen.length}]`}<Icon name="chevronDown" size={14} /></button>
                  {open === g.id && (
                    <div className={css.menu} role="group" aria-label={g.label}>
                      {g.options.map((o) => <label key={o} className={css.option}><Checkbox checked={chosen.includes(o)} onChange={() => onChange(toggleFilter(selected, g.id, o))} />{o}</label>)}
                      <button type="button" className={css.clear} onClick={() => onChange({ ...selected, [g.id]: [] })}>Clear all</button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
          <div className={css.find}>
            <SearchInput className={css.search} placeholder={searchPlaceholder} value={query} onChange={(e) => onQueryChange?.(e.target.value)} />
            <button type="button" className={css.filterButton} aria-label="Filters" aria-expanded={drawer} onClick={() => setDrawer(true)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 4v16M12 4v16M18 4v16M3.5 9h5M9.5 15h5M15.5 9h5" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
            </button>
          </div>
        </div>
      </div>
      {drawer && <div className={css.sheet}><FilterDrawer groups={groups} selected={selected} onChange={onChange} onClose={() => setDrawer(false)} resultCount={count} /></div>}
    </section>
  );
});
