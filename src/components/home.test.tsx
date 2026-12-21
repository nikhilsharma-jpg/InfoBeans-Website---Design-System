import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  CaseStudyShowcase, CaseStudyTeaserCard, ExponaDrawer, FooterBanner, FullFooter, MenuAccordionRow, MenuColumn, PartnersStrip,
  PrivacyConsentPanel, SiteMenu, WowBox, WowStoryCube,
} from '../index';

describe('home, menu and footer components', () => {
  it('PrivacyConsentPanel enables agree only after ticking', () => {
    const agree = vi.fn();
    render(<PrivacyConsentPanel privacyHref="/privacy" onAgree={agree} />);
    const button = screen.getByRole('button', { name: 'Agree and continue' });
    expect(button).toBeDisabled();
    fireEvent.click(screen.getByRole('checkbox'));
    fireEvent.click(button);
    expect(agree).toHaveBeenCalled();
  });
  it('FullFooter sends the question', () => {
    const ask = vi.fn();
    render(<FullFooter footer={{ groups: [] }} onAsk={ask} />);
    fireEvent.change(screen.getByRole('textbox', { name: 'Ask Expona' }), { target: { value: ' pricing ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Send question' }));
    expect(ask).toHaveBeenCalledWith('pricing');
  });
  it('MenuAccordionRow opens', () => {
    render(<MenuAccordionRow title="About">inside</MenuAccordionRow>);
    fireEvent.click(screen.getByRole('button', { name: 'About' }));
    expect(screen.getByRole('button', { name: 'About' })).toHaveAttribute('aria-expanded', 'true');
  });
  it('SiteMenu closes from the button and Escape', () => {
    const close = vi.fn();
    render(<SiteMenu sections={[]} onClose={close} />);
    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(close).toHaveBeenCalledTimes(2);
  });
  it('CaseStudyShowcase shows the browse panel', () => {
    render(<CaseStudyShowcase categories={[{ label: 'One', study: { client: 'c', title: 't' } }]} browse={{ description: 'Discover stories', links: [{ label: 'Insurance', href: '#' }], allHref: '#' }} />);
    fireEvent.click(screen.getByRole('button', { name: 'Browse all stories' }));
    expect(screen.getByRole('link', { name: 'Insurance' })).toBeInTheDocument();
  });
  it('the static pieces render their content', () => {
    render(
      <>
        <CaseStudyTeaserCard title="Teaser" storyHref="#s" quote="A quote" />
        <ExponaDrawer />
        <FooterBanner title="Banner" action={{ label: 'Go', href: '#go' }} />
        <MenuColumn title="Strategy" links={[{ label: 'Design', href: '#d' }]} />
        <PartnersStrip partners={[<img key="a" src="a.svg" alt="Acme" />]} />
        <WowBox label="Box" />
        <WowStoryCube href="#w" />
      </>,
    );
    for (const text of ['Teaser', 'A quote', 'Banner', 'Strategy', 'WoW Stories']) expect(screen.getAllByText(text).length).toBeGreaterThan(0);
    expect(screen.getByRole('img', { name: 'Box' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /ask expona/i })).toBeInTheDocument();
  });
});
