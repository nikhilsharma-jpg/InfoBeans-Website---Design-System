import { createRef, useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { Accordion, Button, Checkbox, Chip, Pagination, SearchInput, Switch, Tabs, TextField } from '../index';

const items = [{ value: 'a', label: 'A' }, { value: 'b', label: 'B', disabled: true }, { value: 'c', label: 'C' }];
function TabsHarness() { const [v, set] = useState('a'); return <Tabs aria-label="t" items={items} value={v} onChange={set} />; }

describe('Button', () => {
  it('defaults to type="button" and forwards refs', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<Button ref={ref}>Go</Button>);
    expect(ref.current).toHaveAttribute('type', 'button');
  });
  it('does not fire when disabled', async () => {
    const fn = vi.fn(); render(<Button disabled onClick={fn}>Go</Button>);
    await userEvent.click(screen.getByRole('button'));
    expect(fn).not.toHaveBeenCalled();
  });
  it('names icon-only buttons', () => {
    render(<Button iconOnly aria-label="Next" />);
    expect(screen.getByRole('button', { name: 'Next' })).toBeInTheDocument();
  });
});
describe('TextField', () => {
  it('links label and error to the input', () => {
    render(<TextField label="First Name" required error="This field is required" />);
    const input = screen.getByRole('textbox', { name: 'First Name *' });
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('This field is required');
  });
});
describe('selection controls', () => {
  it('Checkbox toggles by keyboard and supports indeterminate', async () => {
    const ref = createRef<HTMLInputElement>();
    render(<><Checkbox aria-label="one" /><Checkbox ref={ref} aria-label="some" indeterminate readOnly /></>);
    await userEvent.tab(); await userEvent.keyboard(' ');
    expect(screen.getByRole('checkbox', { name: 'one' })).toBeChecked();
    expect(ref.current?.indeterminate).toBe(true);
  });
  it('Switch exposes the switch role', async () => {
    render(<Switch aria-label="s" />);
    await userEvent.click(screen.getByRole('switch'));
    expect(screen.getByRole('switch')).toBeChecked();
  });
  it('SearchInput is named by its placeholder', () => {
    render(<SearchInput placeholder="Search" />);
    expect(screen.getByRole('searchbox', { name: 'Search' })).toBeInTheDocument();
  });
});
describe('navigation', () => {
  it('Tabs arrow keys skip disabled tabs', async () => {
    render(<TabsHarness />);
    await userEvent.tab(); await userEvent.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'C' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'C' })).toHaveFocus();
  });
  it('Accordion toggles its panel', async () => {
    render(<Accordion title="More">Body</Accordion>);
    expect(screen.getByText('Body')).not.toBeVisible();
    await userEvent.click(screen.getByRole('button', { name: 'More' }));
    expect(screen.getByText('Body')).toBeVisible();
  });
  it('Pagination disables Prev on page 1 and reports changes', async () => {
    const fn = vi.fn(); render(<Pagination page={1} pageCount={6} onPageChange={fn} />);
    expect(screen.getByRole('button', { name: 'Prev' })).toBeDisabled();
    await userEvent.click(screen.getByRole('button', { name: 'Next' }));
    expect(fn).toHaveBeenCalledWith(2);
  });
});
describe('Chip', () => {
  it('passes through content', () => { render(<Chip>ServiceNow</Chip>); expect(screen.getByText('ServiceNow')).toBeInTheDocument(); });
});
