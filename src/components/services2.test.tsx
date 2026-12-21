import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  CapabilitiesAccordion, CaseStudyCard, CaseStudyShowcase, ChallengeOutcome, CityPreview, DarkListSection, LargeTestimonial, LogoStrip,
  OfferingSteps, PlatformPractices, ServiceAccordion, ServiceHero, ServicesSection, ShowcaseHero, StepIndicator, TalentHubs,
} from '../index';

describe('services page, part two', () => {
  it('ServiceAccordion opens and reports the change', () => {
    const change = vi.fn();
    render(<ServiceAccordion title="Consulting" onExpandedChange={change}>About</ServiceAccordion>);
    const button = screen.getByRole('button', { name: 'Consulting' });
    expect(button).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(change).toHaveBeenCalledWith(true);
  });
  it('CapabilitiesAccordion keeps one item open', () => {
    render(<CapabilitiesAccordion items={[{ title: 'A', description: 'a' }, { title: 'B', description: 'b' }]} />);
    fireEvent.click(screen.getByRole('button', { name: 'B' }));
    expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('button', { name: 'B' })).toHaveAttribute('aria-expanded', 'true');
  });
  it('OfferingSteps shows one step when step is given', () => {
    render(<OfferingSteps title="T" step={2} steps={[{ heading: 'First' }, { heading: 'Second' }]} />);
    expect(screen.queryByRole('heading', { name: 'First' })).toBeNull();
    expect(screen.getByRole('heading', { name: 'Second' })).toBeInTheDocument();
  });
  it('CaseStudyCard toggles the key impacts', () => {
    render(<CaseStudyCard client="Bank" title="Faster cases" impacts={[{ heading: 'What', body: 'A portal' }]} />);
    const button = screen.getByRole('button', { name: 'Key impacts' });
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('heading', { name: 'What' })).toBeVisible();
  });
  it('CaseStudyShowcase switches category', () => {
    render(<CaseStudyShowcase categories={[{ label: 'One', study: { client: 'c', title: 'First study' } }, { label: 'Two', study: { client: 'c', title: 'Second study' } }]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Two' }));
    expect(screen.getByRole('heading', { name: 'Second study' })).toBeInTheDocument();
  });
  it('StepIndicator marks the current step and reports clicks', () => {
    const select = vi.fn();
    render(<StepIndicator steps={['Deliver', 'Work']} step={2} onSelect={select} />);
    expect(screen.getByText('Work').closest('li')).toHaveAttribute('aria-current', 'step');
    fireEvent.click(screen.getByRole('button', { name: 'Deliver' }));
    expect(select).toHaveBeenCalledWith(1);
  });
  it('TalentHubs is a table with one row per city', () => {
    render(<TalentHubs title="Talent" columns={[{ title: 'Co-located' }]} hubs={[{ city: 'Indore', values: ['HQ Center'] }, { city: 'Pune', values: ['2 Offices'] }]} />);
    expect(screen.getByRole('table')).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(3);
  });
  it('the static sections show their content', () => {
    render(
      <>
        <ServicesSection title="Modernize"><p>items</p></ServicesSection>
        <ServiceHero title="Pay off" />
        <ChallengeOutcome items={[{ title: 'Challenge', body: 'Manual work' }]} />
        <PlatformPractices title="Practices" items={[{ title: 'Card one', body: 'text' }]} />
        <DarkListSection title="Types" items={['Cloud migration']} />
        <LargeTestimonial author="A Person">Quote</LargeTestimonial>
        <LogoStrip title="Partners" logos={[<img key="a" src="a.svg" alt="Acme" />]} />
        <CityPreview name="Mumbai" image={<span>art</span>} />
        <ShowcaseHero title="Showcase" tiles={[<span key="1">shot</span>]} />
      </>,
    );
    for (const text of ['items', 'Pay off', 'Manual work', 'Card one', 'Cloud migration', 'Quote', 'Mumbai', 'shot']) expect(screen.getByText(text)).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Acme' })).toBeInTheDocument();
  });
});
