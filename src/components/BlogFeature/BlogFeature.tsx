import { forwardRef, type AnchorHTMLAttributes, type HTMLAttributes, type ReactNode } from 'react';
import css from './BlogFeature.module.css';
export interface BlogFeatureProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> {
  title: string;
  summary?: string;
  image?: ReactNode;
  tags?: string[];
  /** "title-first" is the mobile Figma "featured" order: title, summary, then image. */
  layout?: 'image-first' | 'title-first';
}
/** One story of Figma "featured blog" (desktop shows two side by side) and "featured" (mobile). */
export const BlogFeature = forwardRef<HTMLAnchorElement, BlogFeatureProps>(function BlogFeature({ title, summary, image, tags = [], layout = 'image-first', href = '#', className = '', ...rest }, ref) {
  return (
    <a ref={ref} href={href} className={`${css.root} ${layout === 'title-first' ? css.titleFirst : ''} ${className}`} {...rest}>
      <span className={css.media}>{image}</span>
      <span className={css.title}>{title}</span>
      {summary && <span className={css.summary}>{summary}</span>}
      {tags.length > 0 && <span className={css.tags}>{tags.map((t) => <span key={t} className={css.tag}>{t}</span>)}</span>}
    </a>
  );
});

export interface FeaturedBlogsProps extends HTMLAttributes<HTMLElement> { items: BlogFeatureProps[] }
/** Figma "featured blog": the cream band with stories side by side. */
export const FeaturedBlogs = forwardRef<HTMLElement, FeaturedBlogsProps>(function FeaturedBlogs({ items, className = '', ...rest }, ref) {
  return <section ref={ref} className={`${css.section} ${className}`} aria-label="Featured articles" {...rest}>{items.map((item) => <BlogFeature key={item.title} {...item} />)}</section>;
});
