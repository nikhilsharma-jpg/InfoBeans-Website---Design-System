import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import {
  BenefitsCardPair, ChallengeNarrative, DecisionPoint, ExperienceShowcase, FindingCard, KeyFeatures, ProductBenefits, ProductIntroBanner,
  ResearchSequence, StagesTimeline, Ticker, TypewriterHeadline,
} from '../index';

const finding = { title: 'Audit', points: ['A point'], outcome: 'An outcome' };
const metrics = [{ label: 'Cost', value: '~ 85%' }];

describe('Case study and product components', () => {
  it('TypewriterHeadline keeps the full text available while held part way', () => {
    render(<TypewriterHeadline text="Full headline" characters={4} />);
    expect(screen.getByText('Full headline')).toBeInTheDocument();
  });
  it('ResearchSequence numbers each finding', () => {
    render(<ResearchSequence title="Title" findings={[finding, { ...finding, title: 'Second' }]} />);
    expect(screen.getByText('[ 02 / 02 ]')).toBeInTheDocument();
  });
  it('ChallengeNarrative marks the focused part', () => {
    render(<ChallengeNarrative parts={[{ title: 'A', text: 'a' }, { title: 'B', text: 'b' }]} defaultFocus={1} />);
    expect(screen.getByRole('heading', { name: 'B' }).closest('li')).toHaveAttribute('aria-current', 'true');
  });
  it('ProductIntroBanner works with and without an action', () => {
    const { rerender } = render(<ProductIntroBanner logo="Logo" headline="Headline" />);
    expect(screen.queryByRole('button')).toBeNull();
    rerender(<ProductIntroBanner logo="Logo" headline="Headline" action={<button type="button">Go</button>} />);
    expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
  });
  it('the content sections render', () => {
    render(
      <>
        <ExperienceShowcase items={[{ title: 'Panel', description: 'd' }]} />
        <FindingCard {...finding} />
        <DecisionPoint description="Decide" person={{ name: 'Person', role: 'Role' }} />
        <KeyFeatures title="Features" features={['One feature']} />
        <StagesTimeline stages={[{ title: 'A stage', description: 'd' }]} />
        <BenefitsCardPair summary="Summary" metrics={metrics} />
        <ProductBenefits title="Benefits" cards={{ summary: 'Other', metrics }} />
        <Ticker items={['Tick']} />
      </>,
    );
    for (const text of ['Panel', 'A point', 'Decide', 'One feature', 'A stage', 'Summary', 'Benefits', 'Tick']) expect(screen.getByText(text)).toBeInTheDocument();
  });
});
