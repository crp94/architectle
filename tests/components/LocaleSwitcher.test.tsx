import { describe, it, expect, afterEach } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { LocaleSwitcher } from '@/components/game/LocaleSwitcher';

describe('LocaleSwitcher', () => {
  afterEach(cleanup);

  it('links to the same page in every language, marking the current one', () => {
    render(<LocaleSwitcher locale="es" pathname="/building/therme-vals" />);
    const href = (l: string) => screen.getByTestId(`locale-link-${l}`).getAttribute('href');
    expect([href('en'), href('es'), href('it')]).toEqual([
      '/building/therme-vals', '/es/building/therme-vals', '/it/building/therme-vals',
    ]);
    expect(screen.getByTestId('locale-link-es').getAttribute('aria-current')).toBeTruthy();
    expect(screen.getByTestId('locale-link-en').getAttribute('aria-current')).toBeNull();
  });
});
