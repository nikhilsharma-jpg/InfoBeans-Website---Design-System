import { forwardRef, type HTMLAttributes } from 'react';
import { ArticleRow, type ArticleRowProps } from '../ArticleRow/ArticleRow';
import { Pagination } from '../Pagination/Pagination';
import { SearchInput } from '../SearchInput/SearchInput';
import css from './ArticleList.module.css';
export interface ArticleListProps extends HTMLAttributes<HTMLElement> {
  heading?: string;
  items: ArticleRowProps[];
  categories?: string[];
  category?: string;
  onCategoryChange?: (category: string) => void;
  query?: string;
  onQueryChange?: (query: string) => void;
  searchPlaceholder?: string;
  page?: number;
  pageCount?: number;
  onPageChange?: (page: number) => void;
}
/** Figma "blog list" (desktop) and "all-articles" (mobile). Filtering and paging happen in the app. */
export const ArticleList = forwardRef<HTMLElement, ArticleListProps>(function ArticleList({ heading = 'All articles', items, categories = [], category, onCategoryChange, query, onQueryChange, searchPlaceholder = 'Search True Stories', page = 1, pageCount = 1, onPageChange, className = '', ...rest }, ref) {
  return (
    <section ref={ref} className={`${css.root} ${className}`} {...rest}>
      <h2 className={css.heading}>{heading}</h2>
      <div className={css.tools}>
        <SearchInput className={css.search} placeholder={searchPlaceholder} value={query} onChange={(e) => onQueryChange?.(e.target.value)} />
        {categories.length > 0 && (
          <div className={css.categories} role="group" aria-label="Category">
            {categories.map((c) => <button key={c} type="button" className={css.category} aria-pressed={c === category} onClick={() => onCategoryChange?.(c)}>{c}</button>)}
          </div>
        )}
      </div>
      {items.length === 0 ? <p className={css.empty}>No articles found.</p> : <ul className={css.list}>{items.map((item) => <li key={item.title}><ArticleRow {...item} /></li>)}</ul>}
      {pageCount > 1 && <Pagination page={page} pageCount={pageCount} onPageChange={(p) => onPageChange?.(p)} />}
    </section>
  );
});
