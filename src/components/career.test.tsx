import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { JobApplicationForm, JobInfoList, RoleCard, SectionHeader } from '../index';

describe('career components', () => {
  it('SectionHeader shows the number only in the With Description layout', () => {
    const { rerender } = render(<SectionHeader title="Platforms" index="04" description="About" />);
    expect(screen.getByRole('heading', { level: 2, name: 'Platforms' })).toBeInTheDocument();
    expect(screen.getByText('[04]')).toBeInTheDocument();
    rerender(<SectionHeader title="Platforms" index="04" />);
    expect(screen.queryByText('[04]')).toBeNull();
  });
  it('RoleCard calls onApply', () => {
    const onApply = vi.fn();
    render(<RoleCard department="Sales" title="GTM Intern" meta="Full Time, Pune" experience="Experience: 5+ years" onApply={onApply} />);
    fireEvent.click(screen.getByRole('button', { name: 'Apply' }));
    expect(onApply).toHaveBeenCalledOnce();
  });
  it('JobInfoList pairs each label with its value', () => {
    render(<JobInfoList items={[{ label: 'Location', value: 'Remote' }]} />);
    expect(screen.getByRole('term')).toHaveTextContent('Location');
    expect(screen.getByRole('definition')).toHaveTextContent('Remote');
  });
  it('JobApplicationForm has ten required fields and an optional resume input', () => {
    const { container } = render(<JobApplicationForm privacyHref="#p" />);
    expect(container.querySelectorAll('input[required]')).toHaveLength(10);
    expect(container.querySelector('input[type="file"]')).not.toHaveAttribute('required');
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toHaveAttribute('href', '#p');
    expect(screen.getByRole('button', { name: 'Submit' })).toHaveAttribute('type', 'submit');
  });
});
