import { Icon } from '../Icon/Icon';
import css from './Pagination.module.css';
export interface PaginationProps { page: number; pageCount: number; onPageChange: (page: number) => void }
const range = (p: number, n: number): (number | '…')[] => {
  if (n <= 5) return Array.from({ length: n }, (_, i) => i + 1);
  if (p <= 2) return [1, 2, 3, '…', n];
  if (p >= n - 1) return [1, '…', n - 2, n - 1, n];
  return [1, '…', p, '…', n];
};
export function Pagination({ page, pageCount, onPageChange }: PaginationProps) {
  return (
    <nav className={css.root} aria-label="Pagination">
      <ul className={css.pages}>
        <li className={css.label}>Page</li>
        {range(page, pageCount).map((p, i) => <li key={i}>{p === '…' ? <span className={css.item}>…</span> : <button type="button" className={css.item} aria-current={p === page ? 'page' : undefined} onClick={() => onPageChange(p)}>{p}</button>}</li>)}
      </ul>
      <div className={css.steps}>
        <button type="button" className={css.step} disabled={page <= 1} onClick={() => onPageChange(page - 1)}><Icon name="arrowLeft" size={20} />Prev</button>
        <button type="button" className={css.step} disabled={page >= pageCount} onClick={() => onPageChange(page + 1)}>Next<Icon name="arrowRight" size={20} /></button>
      </div>
    </nav>
  );
}
