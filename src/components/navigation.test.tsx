import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ExponaTab, Footer, MenuLink, MobileHeader, NavBar, NewsletterSignup } from '../index';

describe('NavBar', () => {
  it('marks the active item and fires the Expona action', async () => {
    const fn = vi.fn();
    render(<NavBar items={[{ label: 'About', href: '#a' }, { label: 'Insights', href: '#i' }]} activeItem="About" onAskExpona={fn} />);
    expect(screen.getByRole('link', { name: 'About' })).toHaveAttribute('aria-current', 'true');
    expect(screen.getByRole('link', { name: 'Insights' })).not.toHaveAttribute('aria-current');
    await userEvent.click(screen.getByRole('button', { name: /ask expona/i }));
    expect(fn).toHaveBeenCalled();
  });
  it('renders buttons with aria-expanded for items without href', () => {
    render(<NavBar items={[{ label: 'About' }]} activeItem="About" />);
    expect(screen.getByRole('button', { name: 'About' })).toHaveAttribute('aria-expanded', 'true');
  });
});
describe('MobileHeader', () => {
  it('has a labelled menu button', async () => {
    const fn = vi.fn(); render(<MobileHeader onMenuClick={fn} />);
    await userEvent.click(screen.getByRole('button', { name: 'Open menu' }));
    expect(fn).toHaveBeenCalled();
  });
});
describe('ExponaTab', () => {
  it('compact keeps an accessible name', () => { render(<ExponaTab compact />); expect(screen.getByRole('button', { name: 'Ask Expona' })).toBeInTheDocument(); });
});
describe('MenuLink', () => { it('renders a link with subtitle', () => { render(<MenuLink href="#x" subtitle="Sub">Title</MenuLink>); expect(screen.getByRole('link')).toHaveTextContent('TitleSub'); }); });
describe('NewsletterSignup', () => {
  it('submits the email', async () => {
    const fn = vi.fn(); render(<NewsletterSignup onSubmit={fn} />);
    await userEvent.type(screen.getByRole('textbox', { name: 'Email address' }), 'a@b.co'); await userEvent.click(screen.getByRole('button', { name: 'Subscribe' }));
    expect(fn).toHaveBeenCalledWith('a@b.co');
  });
  it('announces the error and ties it to the input', () => {
    render(<NewsletterSignup status="error" />);
    expect(screen.getByRole('alert')).toHaveTextContent('Email does not exist');
    expect(screen.getByRole('textbox')).toHaveAccessibleDescription(/Email does not exist/);
  });
  it('does not resubmit once subscribed', async () => {
    const fn = vi.fn(); render(<NewsletterSignup status="subscribed" onSubmit={fn} />);
    await userEvent.click(screen.getByRole('button', { name: 'Subscribed' })); expect(fn).not.toHaveBeenCalled();
  });
});
describe('Footer', () => {
  it('toggles a group and lists links, social and legal', async () => {
    render(<Footer groups={[{ title: 'About', links: [{ label: 'Careers', href: '#c' }] }]} social={[{ name: 'x', href: '#', label: 'X' }]} legalLinks={[{ label: 'Privacy Policy', href: '#p' }]} copyright="© 2026" />);
    const t = screen.getByRole('button', { name: 'About' });
    expect(t).toHaveAttribute('aria-expanded', 'false'); await userEvent.click(t); expect(t).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('link', { name: 'Careers' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'X' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Privacy Policy' })).toBeInTheDocument();
  });
});
