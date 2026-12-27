// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { LogoHistoryView } from './LogoHistoryView';
import { LOGO_HISTORY_TIMELINES } from '../../library/logoHistoryData';

afterEach(cleanup);

describe('LogoHistoryView', () => {
  test('lists the brand timelines and filters them by query', { timeout: 120_000 }, () => {
    render(<LogoHistoryView />);
    const search = screen.getByLabelText('Поиск в истории логотипов') as HTMLInputElement;
    expect(search.value).toBe('');
    fireEvent.change(search, { target: { value: 'apple' } });
    expect(screen.getAllByText(/Apple/i).length).toBeGreaterThan(0);
    expect(screen.getAllByRole('button', { name: /Apple/i }).length).toBeLessThan(
      LOGO_HISTORY_TIMELINES.length,
    );
  });

  test('reports the selected brand back to the icon pack', { timeout: 120_000 }, () => {
    const calls: string[] = [];
    render(<LogoHistoryView onOpenIconInCatalog={(id) => calls.push(id)} />);
    fireEvent.change(screen.getByLabelText('Поиск в истории логотипов'), {
      target: { value: 'apple' },
    });
    const buttons = screen.getAllByRole('button', { name: /Открыть в паке иконок/ });
    expect(buttons.length).toBeGreaterThan(0);
    fireEvent.click(buttons[0]);
    expect(calls.length).toBe(1);
    expect(calls[0].length).toBeGreaterThan(0);
  });
});
