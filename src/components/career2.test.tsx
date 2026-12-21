import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ContactHero, CareersCtaBanner, FlipCard, JobDetail, JobList, LocationsSection, ShareLinks, ValuesSection } from '../index';

describe('career page sections', () => {
  it('ContactHero sends the trimmed question', () => {
    const onAsk = vi.fn();
    render(<ContactHero title="Talk" paths={[]} onAsk={onAsk} />);
    fireEvent.change(screen.getByRole('textbox'), { target: { value: ' hello ' } });
    fireEvent.click(screen.getByRole('button', { name: 'Ask Expona' }));
    expect(onAsk).toHaveBeenCalledWith('hello');
  });
  it('LocationsSection opens one row at a time', () => {
    const onSelect = vi.fn();
    render(<LocationsSection onSelect={onSelect} locations={[{ name: 'Pune', details: 'A' }, { name: 'Chennai', details: 'B' }]} />);
    const pune = screen.getByRole('button', { name: 'Pune' });
    fireEvent.click(pune);
    expect(pune).toHaveAttribute('aria-expanded', 'true');
    fireEvent.click(screen.getByRole('button', { name: 'Chennai' }));
    expect(pune).toHaveAttribute('aria-expanded', 'false');
    expect(onSelect).toHaveBeenLastCalledWith('Chennai');
  });
  it('CareersCtaBanner shows only the media when given', () => {
    render(<CareersCtaBanner media={<span>clip</span>} />);
    expect(screen.getByText('clip')).toBeInTheDocument();
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('ValuesSection numbers items in order', () => {
    render(<ValuesSection title="Values" items={[{ title: 'A', description: 'a' }, { title: 'B', description: 'b' }]} />);
    expect(screen.getByText('[02]')).toBeInTheDocument();
  });
  it('JobList renders one link per job under its department', () => {
    render(<JobList groups={[{ department: 'Sales', jobs: [{ title: 'Intern', location: 'Pune', href: '#1' }] }]} />);
    expect(screen.getByRole('region', { name: 'Sales' })).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '#1');
  });
  it('FlipCard toggles only when it has a back', () => {
    const { rerender } = render(<FlipCard front="F" back="B" />);
    fireEvent.click(screen.getByRole('button', { name: 'Flip card' }));
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
    rerender(<FlipCard front="F" />);
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('ShareLinks shows only the targets it was given', () => {
    render(<ShareLinks linkedinHref="#l" />);
    expect(screen.getAllByRole('link')).toHaveLength(1);
    expect(screen.queryByRole('button')).toBeNull();
  });
  it('JobDetail switches panels with its tabs', () => {
    render(<JobDetail info={[]} overview="About" application="Form" />);
    fireEvent.click(screen.getByRole('tab', { name: 'Application' }));
    expect(screen.getByRole('tabpanel')).toHaveTextContent('Form');
  });
});
