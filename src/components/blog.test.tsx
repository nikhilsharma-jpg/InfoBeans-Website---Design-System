import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ArticleBody, ArticleHero, ArticleList, AuthorByline, BlogFeature, FilterDrawer, ProjectFilterBar, StoryRow, toggleFilter } from '../index';

const groups = [{ id: 'industry', label: 'industry', options: ['Healthcare', 'Logistics'] }];

describe('Blog and True stories components', () => {
  it('toggleFilter adds and removes without changing the input', () => {
    const start = { industry: ['Healthcare'] };
    expect(toggleFilter(start, 'industry', 'Logistics')).toEqual({ industry: ['Healthcare', 'Logistics'] });
    expect(toggleFilter(start, 'industry', 'Healthcare')).toEqual({ industry: [] });
    expect(start).toEqual({ industry: ['Healthcare'] });
  });
  it('ProjectFilterBar opens a group and reports the choice', () => {
    const change = vi.fn();
    render(<ProjectFilterBar count={2} groups={groups} selected={{}} onChange={change} />);
    fireEvent.click(screen.getByRole('button', { name: 'industry' }));
    fireEvent.click(screen.getByRole('checkbox', { name: 'Logistics' }));
    expect(change).toHaveBeenCalledWith({ industry: ['Logistics'] });
  });
  it('FilterDrawer clears and closes on Escape', () => {
    const change = vi.fn();
    const close = vi.fn();
    render(<FilterDrawer groups={groups} selected={{ industry: ['Logistics'] }} onChange={change} onClose={close} resultCount={8} />);
    fireEvent.click(screen.getByRole('button', { name: 'Clear all' }));
    expect(change).toHaveBeenCalledWith({});
    fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });
    expect(close).toHaveBeenCalled();
  });
  it('ArticleList changes category and shows an empty state', () => {
    const change = vi.fn();
    render(<ArticleList items={[]} categories={['All', 'Press']} category="All" onCategoryChange={change} />);
    expect(screen.getByText('No articles found.')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Press' }));
    expect(change).toHaveBeenCalledWith('Press');
  });
  it('the display pieces render', () => {
    render(<><ArticleHero title="Hero" /><ArticleBody><p>Copy</p></ArticleBody><AuthorByline author="A. Writer" date="Today" /><BlogFeature title="Feature" /><StoryRow category="Cat" title="Row" /></>);
    for (const text of ['Hero', 'Copy', 'A. Writer', 'Feature', 'Row']) expect(screen.getByText(text)).toBeInTheDocument();
  });
});
