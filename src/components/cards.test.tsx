import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { IndustrySolutionCard, PressCard, QuestionCard, TeamMemberCard } from '../index';

describe('cards', () => {
  it('PressCard shows content and calls onVisit', async () => {
    const fn = vi.fn(); render(<PressCard date="June 2026" source="CNBC" title="Disruptor 50" onVisit={fn} />);
    expect(screen.getByRole('heading', { name: 'Disruptor 50' })).toBeInTheDocument();
    await userEvent.click(screen.getByRole('button', { name: 'Visit' })); expect(fn).toHaveBeenCalled();
  });
  it('PressCard has no Visit button without onVisit', () => { render(<PressCard date="d" source="s" title="t" />); expect(screen.queryByRole('button')).toBeNull(); });
  it('QuestionCard renders label and question', () => { render(<QuestionCard label="Legacy">Why?</QuestionCard>); expect(screen.getByText('Legacy')).toBeInTheDocument(); expect(screen.getByText('Why?')).toBeInTheDocument(); });
  it('IndustrySolutionCard renders tag only when given', () => {
    const { rerender } = render(<IndustrySolutionCard title="Manufacturing" tag="S/4HANA">Text</IndustrySolutionCard>);
    expect(screen.getByText('S/4HANA')).toBeInTheDocument();
    rerender(<IndustrySolutionCard title="Manufacturing">Text</IndustrySolutionCard>); expect(screen.queryByText('S/4HANA')).toBeNull();
  });
  it('TeamMemberCard omits empty sections and labels social links', () => {
    render(<TeamMemberCard name="A B" title="CTO" aimsTo="Build" social={{ x: '#x' }} />);
    expect(screen.getByRole('heading', { name: 'Aims to' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Philosophy' })).toBeNull();
    expect(screen.getByRole('link', { name: 'A B on X' })).toHaveAttribute('href', '#x');
    expect(screen.queryByRole('link', { name: /LinkedIn/ })).toBeNull();
  });
});
