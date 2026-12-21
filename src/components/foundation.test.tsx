import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  ConfidenceAccordion, FoundationForm, ImageStack, MetricRows, PracticeStack, ProgramHero, ProgramNotes, ProgramsList, SplitFeature, StatPanel,
  StorySteps, VideoShowcase,
} from '../index';

const two = [{ title: 'One', description: 'First text' }, { title: 'Two', description: 'Second text' }];

describe('Foundation and Enterprise readiness components', () => {
  it.each([
    ['MetricRows', <MetricRows items={two} />],
    ['PracticeStack', <PracticeStack practices={two} defaultStage={0} />],
    ['ConfidenceAccordion', <ConfidenceAccordion items={two} />],
  ])('%s shows one description at a time', (_name, element) => {
    render(element);
    expect(screen.getByText('First text')).toBeVisible();
    fireEvent.click(screen.getByRole('button', { name: 'Two' }));
    expect(screen.getByRole('button', { name: 'Two' })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: 'One' })).toHaveAttribute('aria-expanded', 'false');
  });
  it('FoundationForm labels its fields and passes FormData on submit', () => {
    const submit = vi.fn();
    const { container } = render(<FoundationForm onSubmit={submit} />);
    fireEvent.change(screen.getByLabelText('Full Name *'), { target: { value: 'Asha' } });
    fireEvent.submit(container.querySelector('form')!);
    expect(submit.mock.calls[0]![0].get('fullName')).toBe('Asha');
  });
  it('the content sections render', () => {
    render(
      <>
        <ProgramHero title="Hero">Copy</ProgramHero>
        <StatPanel statement="Statement" stats={[{ value: '4', label: 'Label' }]} />
        <SplitFeature title="Split" media={<ImageStack />}>Body</SplitFeature>
        <StorySteps statement="Opening" steps={two} />
        <ProgramNotes title="Notes" notes={['A note']} />
        <ProgramsList items={['A program']} />
        <VideoShowcase title="Videos" />
      </>,
    );
    for (const text of ['Hero', 'Statement', 'Split', 'Opening', 'A note', 'A program', 'Videos']) expect(screen.getByText(text)).toBeInTheDocument();
  });
});
