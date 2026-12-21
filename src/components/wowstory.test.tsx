import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { NameBlock, NextStory, Sparkle, StoryBackdrop, StoryCard, StoryContent, StoryPhoto, StoryProgress, StoryRail } from '../index';

describe('WOW story components', () => {
  it('StoryRail marks the current story and reports a choice', () => {
    const select = vi.fn();
    render(<StoryRail stories={['A', 'B']} active={1} onSelect={select} />);
    expect(screen.getByRole('button', { name: 'A' })).toHaveAttribute('aria-current', 'step');
    fireEvent.click(screen.getByRole('button', { name: 'B' }));
    expect(select).toHaveBeenCalledWith(2);
  });
  it('StoryProgress names its position', () => {
    render(<StoryProgress step={2} />);
    expect(screen.getByRole('img', { name: 'Story 2 of 4' })).toBeInTheDocument();
  });
  it('story links carry their text', () => {
    render(<><NextStory name="Tarulata" href="/next" /><StoryCard title="A title" name="A name" href="/s" /></>);
    expect(screen.getByRole('link', { name: /Tarulata/ })).toHaveAttribute('href', '/next');
    expect(screen.getByRole('link', { name: /A title/ })).toHaveAttribute('href', '/s');
  });
  it('the simple pieces render', () => {
    render(<StoryBackdrop><Sparkle /><StoryPhoto /><NameBlock name="Person" designation="Role" /><StoryContent title="Heading">Body</StoryContent></StoryBackdrop>);
    expect(screen.getByRole('heading', { name: 'Heading' })).toBeInTheDocument();
    expect(screen.getByText('Person')).toBeInTheDocument();
  });
});
