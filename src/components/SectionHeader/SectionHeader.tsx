import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import css from './SectionHeader.module.css';
export interface SectionHeaderProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  title: ReactNode;
  /** Passing a description selects Figma Layout "With Description"; leaving it out gives "Title Only". */
  description?: ReactNode;
  /** Section number shown in brackets, e.g. "04". Only shown with a description, as in Figma. */
  index?: string;
  headingLevel?: 1 | 2 | 3;
}
export const SectionHeader = forwardRef<HTMLElement, SectionHeaderProps>(function SectionHeader({ title, description, index, headingLevel = 2, className = '', ...rest }, ref) {
  const Heading = `h${headingLevel}` as 'h1' | 'h2' | 'h3';
  const withDescription = Boolean(description);
  return (
    <header ref={ref} className={`${css.root} ${withDescription ? css.withDescription : css.titleOnly} ${className}`} {...rest}>
      {withDescription && <p className={css.description}>{description}</p>}
      {withDescription && index && <span className={css.index}>[{index}]</span>}
      <Heading className={css.title}>{title}</Heading>
    </header>
  );
});
