import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import {
  Blinker, BottomDrawer, ExponaBottomSection, ExponaChatInput, ExponaChatQuestion, ExponaChatResponse, ExponaFloatingButton,
  ExponaHeader, ExponaInputField, ExponaLogo, ExponaTypingDots, LanguageSwitcher, PromptTypewriter, SuggestedPrompt,
} from '../index';

describe('Expona components', () => {
  it('ExponaChatInput sends on Enter and keeps Shift+Enter', () => {
    const send = vi.fn();
    render(<ExponaChatInput onSend={send} />);
    const box = screen.getByRole('textbox', { name: 'Your question' });
    fireEvent.change(box, { target: { value: 'Hello' } });
    fireEvent.keyDown(box, { key: 'Enter', shiftKey: true });
    expect(send).not.toHaveBeenCalled();
    fireEvent.keyDown(box, { key: 'Enter' });
    expect(send).toHaveBeenCalledWith('Hello');
    expect(screen.getByRole('button', { name: 'Send' })).toBeDisabled();
  });
  it('ExponaInputField sends the question', () => {
    const send = vi.fn();
    render(<ExponaInputField defaultValue="Hi" onSend={send} />);
    fireEvent.click(screen.getByRole('button', { name: 'Send' }));
    expect(send).toHaveBeenCalledWith('Hi');
  });
  it('ExponaChatResponse shows dots until there is an answer', () => {
    const { rerender } = render(<ExponaChatResponse />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    rerender(<ExponaChatResponse>Answer</ExponaChatResponse>);
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.getByText('Answer')).toBeInTheDocument();
  });
  it('LanguageSwitcher changes language', () => {
    const change = vi.fn();
    render(<LanguageSwitcher languages={['EN', 'DU']} value="EN" onChange={change} />);
    fireEvent.click(screen.getByRole('button', { name: 'Language: EN' }));
    fireEvent.click(screen.getByRole('button', { name: 'DU' }));
    expect(change).toHaveBeenCalledWith('DU');
  });
  it('PromptTypewriter gives the whole prompt to assistive tech and on select', () => {
    const select = vi.fn();
    render(<PromptTypewriter prompts={['Who are the founders?']} onSelect={select} />);
    fireEvent.click(screen.getByRole('button', { name: 'Who are the founders?' }));
    expect(select).toHaveBeenCalledWith('Who are the founders?');
  });
  it('the simple pieces render', () => {
    render(
      <>
        <Blinker /><BottomDrawer /><ExponaBottomSection intro /><ExponaChatQuestion text="Asked" state="typing" /><ExponaFloatingButton />
        <ExponaHeader /><ExponaLogo poweredBy /><ExponaTypingDots /><SuggestedPrompt>Try this</SuggestedPrompt>
      </>,
    );
    for (const text of ['InfoBeans', 'Just start typing', 'Asked', 'Try this']) expect(screen.getAllByText(text, { exact: false }).length).toBeGreaterThan(0);
    expect(screen.getByRole('button', { name: 'Ask Expona' })).toBeInTheDocument();
  });
});
