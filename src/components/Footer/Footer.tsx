import { forwardRef, useId, useState, type HTMLAttributes, type ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import { Logo } from '../Logo/Logo';
import { NewsletterSignup, type NewsletterSignupProps } from '../NewsletterSignup/NewsletterSignup';
import css from './Footer.module.css';

export interface FooterLink { label: string; href: string }
export interface FooterGroup { title: string; links: FooterLink[] }
export interface FooterSocial { name: Extract<IconName, 'linkedin' | 'x' | 'instagram' | 'facebook'>; href: string; label: string }
export interface FooterProps extends HTMLAttributes<HTMLElement> {
  groups: FooterGroup[];
  newsletter?: NewsletterSignupProps;
  social?: FooterSocial[];
  legalLinks?: FooterLink[];
  copyright?: ReactNode;
  logo?: ReactNode;
}

function Group({ group }: { group: FooterGroup }) {
  const [open, setOpen] = useState(false); const id = useId();
  return (
    <div className={css.group} data-open={open}>
      <h3 className={css.heading}>
        <button type="button" className={css.toggle} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
          <span>{group.title}</span><span className={css.leader} aria-hidden="true" /><Icon name="chevronDown" size={14} className={css.chev} />
        </button>
      </h3>
      <ul id={id} className={css.links}>{group.links.map((l) => <li key={l.href + l.label}><a href={l.href}>{l.label}</a></li>)}</ul>
    </div>
  );
}

/** Footer: link groups (accordion on narrow screens), newsletter, brand and social, legal row. */
export const Footer = forwardRef<HTMLElement, FooterProps>(function Footer({ groups, newsletter, social = [], legalLinks = [], copyright, logo, className = '', ...rest }, ref) {
  return (
    <footer ref={ref} className={`${css.root} ${className}`} {...rest}>
      <nav className={css.groups} aria-label="Footer">{groups.map((g) => <Group key={g.title} group={g} />)}</nav>
      <div className={css.subs}>
        <NewsletterSignup {...newsletter} className={css.newsletter} />
        <div className={css.brand}>
          <span className={css.logo}>{logo ?? <Logo width={136} />}</span>
          {social.length > 0 && <ul className={css.social}>{social.map((s) => <li key={s.name}><a href={s.href} aria-label={s.label}><Icon name={s.name} size={25} /></a></li>)}</ul>}
        </div>
      </div>
      <div className={css.bottom}>
        <small className={css.copy}>{copyright}</small>
        <ul className={css.legal}>{legalLinks.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
      </div>
    </footer>
  );
});
