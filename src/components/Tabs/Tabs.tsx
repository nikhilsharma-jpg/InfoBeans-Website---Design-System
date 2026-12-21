import { useRef, type KeyboardEvent } from 'react';
import css from './Tabs.module.css';
export interface TabItem { value: string; label: string; disabled?: boolean }
export interface TabsProps {
  items: TabItem[];
  value: string;
  onChange: (value: string) => void;
  size?: 'sm' | 'md' | 'lg';
  'aria-label': string;
}
export function Tabs({ items, value, onChange, size = 'md', ...rest }: TabsProps) {
  const ref = useRef<HTMLDivElement>(null);
  const onKey = (e: KeyboardEvent) => {
    const en = items.filter((i) => !i.disabled); const at = en.findIndex((i) => i.value === value);
    const next = e.key === 'ArrowRight' ? at + 1 : e.key === 'ArrowLeft' ? at - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? en.length - 1 : null;
    if (next === null) return;
    e.preventDefault(); const t = en[(next + en.length) % en.length]; onChange(t.value);
    ref.current?.querySelector<HTMLButtonElement>(`[data-value="${t.value}"]`)?.focus();
  };
  return (
    <div ref={ref} role="tablist" className={`${css.list} ${css[size]}`} onKeyDown={onKey} {...rest}>
      {items.map((i) => (
        <button key={i.value} type="button" role="tab" data-value={i.value} className={css.tab} aria-selected={i.value === value} tabIndex={i.value === value ? 0 : -1} disabled={i.disabled} onClick={() => onChange(i.value)}>{i.label}</button>
      ))}
    </div>
  );
}
