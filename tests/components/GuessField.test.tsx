import { describe, it, expect, afterEach, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { GuessField } from '@/components/game/GuessField';
import { GAME_ROSTER, gameArchitect } from '@/lib/game';

const input = () => screen.getByRole('combobox') as HTMLInputElement;
const type = (value: string) => fireEvent.change(input(), { target: { value } });
const submit = () => fireEvent.submit(input().closest('form')!);

function setup(guessedIds?: Set<string>) {
  const onGuess = vi.fn();
  render(<GuessField locale="en" roster={GAME_ROSTER} onGuess={onGuess} guessedIds={guessedIds} />);
  return onGuess;
}

describe('GuessField', () => {
  afterEach(cleanup);

  it('takes a pointer choice and keeps focus in the field', () => {
    const onGuess = setup();
    type('zumth');
    fireEvent.click(screen.getByRole('option'));
    expect(onGuess).toHaveBeenCalledWith(gameArchitect('peter-zumthor'));
    expect(document.activeElement).toBe(input());
    expect(input().value).toBe('');
  });

  it('shows dates and usual work beside each suggestion', () => {
    setup();
    type('zumth');
    expect(screen.getByRole('option').textContent).toMatch(/Peter Zumthor.*1943/);
  });

  it('accepts a bare surname and ignores accents and case', () => {
    const onGuess = setup();
    type('barragan');
    submit();
    expect(onGuess).toHaveBeenCalledWith(gameArchitect('luis-barragan'));
  });

  it('can be used with the keyboard alone', () => {
    const onGuess = setup();
    type('zumth');
    fireEvent.keyDown(input(), { key: 'ArrowDown' });
    expect(input().getAttribute('aria-activedescendant')).toBe(screen.getByRole('option').id);
    submit();
    expect(onGuess).toHaveBeenCalledTimes(1);
  });

  it('reads a shared first name as the one still in play', () => {
    const onGuess = setup(new Set(['frank-gehry']));
    type('frank');
    submit();
    expect(onGuess).toHaveBeenCalledWith(gameArchitect('frank-lloyd-wright'));
  });

  it('does not send a themed round to another list', () => {
    render(<GuessField locale="en" roster={GAME_ROSTER} onGuess={vi.fn()} listed />);
    type('Nobody Real');
    submit();
    expect(screen.getByTestId('guess-notice').textContent).toContain('Nobody Real');
    expect(screen.queryByRole('link')).toBeNull();
  });

  it('says so, and spends nothing, for a repeat or an unknown name', () => {
    const onGuess = setup(new Set(['peter-zumthor']));
    type('Peter Zumthor');
    expect(screen.queryByRole('option')).toBeNull();
    submit();
    expect(screen.getByTestId('guess-notice').textContent).toContain('already guessed Peter Zumthor');
    type('Nobody Real');
    submit();
    expect(screen.getByTestId('guess-notice').textContent).toContain('Nobody Real');
    expect(onGuess).not.toHaveBeenCalled();
  });
});
