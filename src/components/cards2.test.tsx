import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { JobListingCard, ReadinessCard, TestimonialCard } from '../index';

describe('cards batch 2', () => {
  it('TestimonialCard renders quote with attribution', () => {
    render(<TestimonialCard author="A B" role="CTO" heading="Great">Quote text</TestimonialCard>);
    expect(screen.getByText('Quote text').tagName).toBe('BLOCKQUOTE');
    expect(screen.getByText('A B')).toBeInTheDocument(); expect(screen.getByRole('heading', { name: 'Great' })).toBeInTheDocument();
  });
  it('ReadinessCard renders number, title and body', () => {
    render(<ReadinessCard number="01" title="Secure" body="Body text" />);
    expect(screen.getByRole('heading', { name: 'Secure' })).toBeInTheDocument(); expect(screen.getByText('01')).toBeInTheDocument();
  });
  it('JobListingCard is a single link and shows tags only in the default variant', () => {
    const { rerender } = render(<JobListingCard href="#j" title="Dev" location="Indore" tags={['5+ Years', 'Full Time']} />);
    expect(screen.getAllByRole('link')).toHaveLength(1); expect(screen.getByText('5+ Years')).toBeInTheDocument();
    rerender(<JobListingCard href="#j" title="Dev" location="Indore" tags={['5+ Years', 'Full Time']} variant="compact" />);
    expect(screen.queryByText('5+ Years')).toBeNull(); expect(screen.getByText('Full Time, Indore')).toBeInTheDocument();
  });
});
import { CtaCard } from '../index';
describe('CtaCard', () => {
  it('renders title, body and action', () => {
    render(<CtaCard title="Centres" action={<button>Go</button>}>Body</CtaCard>);
    expect(screen.getByRole('heading', { name: 'Centres' })).toBeInTheDocument(); expect(screen.getByRole('button', { name: 'Go' })).toBeInTheDocument();
  });
});
import { Badge } from '../index';
describe('Badge', () => {
  it('renders the event invite content', () => {
    render(<Badge message="Msg" cta="Meet us" meta="Sept" eyebrow="E" />);
    ['Msg', 'Meet us', 'Sept', 'E'].forEach((t) => expect(screen.getByText(t)).toBeInTheDocument());
  });
  it('collapsed shows only the ribbon head', () => {
    render(<Badge message="Hidden" collapsed />);
    expect(screen.queryByText('Hidden')).toBeNull();
  });
});
