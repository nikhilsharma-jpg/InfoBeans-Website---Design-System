import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnterpriseReadinessSection, IndustrySolutionsSection, LeadershipCard, QuestionCard, QuestionsSection } from '../index';

describe('services page sections', () => {
  it('QuestionsSection shows its title and cards', () => {
    render(<QuestionsSection title="Asked often"><QuestionCard label="A">Why?</QuestionCard></QuestionsSection>);
    expect(screen.getByRole('heading', { name: 'Asked often' })).toBeInTheDocument();
    expect(screen.getByText('Why?')).toBeInTheDocument();
  });
  it('EnterpriseReadinessSection renders one card per item', () => {
    render(<EnterpriseReadinessSection title="Ready" items={[{ number: '01', title: 'A', body: 'a' }, { number: '02', title: 'B', body: 'b' }]} />);
    expect(screen.getAllByRole('article')).toHaveLength(2);
  });
  it('IndustrySolutionsSection renders its children', () => {
    render(<IndustrySolutionsSection title="Industry"><p>card</p></IndustrySolutionsSection>);
    expect(screen.getByText('card')).toBeInTheDocument();
  });
  it('LeadershipCard calls onCta and shows the link only with an href', () => {
    const onCta = vi.fn();
    render(<LeadershipCard title="T" name="N" role="R" onCta={onCta}>Body</LeadershipCard>);
    fireEvent.click(screen.getByRole('button', { name: /talk/i }));
    expect(onCta).toHaveBeenCalled();
    expect(screen.queryByRole('link')).toBeNull();
  });
});
