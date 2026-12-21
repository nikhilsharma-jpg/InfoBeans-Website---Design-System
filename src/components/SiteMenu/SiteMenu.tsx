import { forwardRef, useEffect, useImperativeHandle, useRef, type HTMLAttributes, type ReactNode } from 'react';
import { Icon } from '../Icon/Icon';
import { Logo } from '../Logo/Logo';
import { MenuAccordionRow } from '../MenuAccordionRow/MenuAccordionRow';
import { MenuColumn, type MenuColumnLink } from '../MenuColumn/MenuColumn';
import { PartnersStrip } from '../PartnersStrip/PartnersStrip';
import { WowStoryCube } from '../WowStoryCube/WowStoryCube';
import css from './SiteMenu.module.css';

export interface MenuSection { title: string; groups: { title: string; links: MenuColumnLink[] }[] }
export interface SiteMenuProps extends HTMLAttributes<HTMLDivElement> {
  /** Desktop shows every group as a column. Narrow screens show each section as a row that opens. */
  sections: MenuSection[];
  partners?: ReactNode[];
  wowHref?: string;
  languages?: string[];
  language?: string;
  onLanguageChange?: (language: string) => void;
  onClose?: () => void;
}
/** The pop-out menu built from the Figma "Menu / …" components, including "Menu / Mobile Header". */
export const SiteMenu = forwardRef<HTMLDivElement, SiteMenuProps>(function SiteMenu({ sections, partners, wowHref, languages, language, onLanguageChange, onClose, className = '', ...rest }, forwarded) {
  const ref = useRef<HTMLDivElement>(null);
  useImperativeHandle(forwarded, () => ref.current as HTMLDivElement, []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose?.(); };
    const el = ref.current;
    el?.addEventListener('keydown', key);
    return () => el?.removeEventListener('keydown', key);
  }, [onClose]);
  return (
    <div ref={ref} className={`${css.root} ${className}`} role="dialog" aria-label="Menu" {...rest}>
      <div className={css.top}>
        <span className={css.logo}><Logo width={118} /></span>
        {languages && (
          <div className={css.languages} role="group" aria-label="Language">
            {languages.map((l) => <button key={l} type="button" className={css.language} aria-pressed={l === language} onClick={() => onLanguageChange?.(l)}>{l}</button>)}
          </div>
        )}
        <button type="button" className={css.close} aria-label="Close menu" onClick={onClose}><Icon name="close" size={18} /></button>
      </div>
      <nav className={css.columns} aria-label="Main">{sections.flatMap((s) => s.groups.map((g) => <MenuColumn key={s.title + g.title} title={g.title} links={g.links} />))}</nav>
      <nav className={css.rows} aria-label="Main">
        {sections.map((s) => <MenuAccordionRow key={s.title} title={s.title}>{s.groups.map((g) => <MenuColumn key={g.title} title={g.title} links={g.links} />)}</MenuAccordionRow>)}
      </nav>
      {(partners || wowHref) && (
        <div className={css.foot}>
          {partners && <PartnersStrip partners={partners} />}
          {wowHref && <WowStoryCube href={wowHref} />}
        </div>
      )}
    </div>
  );
});
