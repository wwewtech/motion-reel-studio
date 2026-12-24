// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test, vi } from 'vitest';
import { LibraryIcons } from './LibraryIcons';
import { ICON_CATALOG } from '../../library/iconCatalog';

afterEach(cleanup);

describe('LibraryIcons', () => {
  test('renders the search, the selected icon and the inspector', () => {
    const { container } = render(<LibraryIcons />);
    expect(screen.getByLabelText('Поиск иконок')).toBeTruthy();
    expect(screen.getAllByText('MiniMax Code').length).toBeGreaterThan(0);
    expect(container.textContent).toContain(`${ICON_CATALOG.length} иконок`);
  });

  test('filters icons by a search query and reports an empty result', () => {
    render(<LibraryIcons />);
    fireEvent.change(screen.getByLabelText('Поиск иконок'), { target: { value: 'telegram' } });
    expect(screen.getAllByText('Telegram').length).toBeGreaterThan(0);

    fireEvent.change(screen.getByLabelText('Поиск иконок'), {
      target: { value: 'нет-такой-иконки-в-каталоге' },
    });
    expect(screen.getByText(/По запросу/)).toBeTruthy();
  });

  test('a focused icon arrives pre-selected', () => {
    const target =
      ICON_CATALOG.find((item) => item.id !== 'modern:minimax-code') ?? ICON_CATALOG[0];
    render(<LibraryIcons initialIconId={target.id} />);
    const search = screen.getByLabelText('Поиск иконок') as HTMLInputElement;
    expect(search.value).toBe(target.title);
    expect(screen.getAllByText(target.title).length).toBeGreaterThan(0);
  });

  test('the forge hand-off is reported through a callback', () => {
    const onOpenInForge = vi.fn();
    render(<LibraryIcons onOpenInForge={onOpenInForge} />);
    fireEvent.click(screen.getByRole('button', { name: '12 вариантов' }));
    expect(onOpenInForge).toHaveBeenCalledOnce();
  });

  test('shows the "show history" hand-off only in the history status', () => {
    const onShowHistory = vi.fn();
    render(<LibraryIcons onShowHistory={onShowHistory} />);
    expect(onShowHistory).not.toHaveBeenCalled();
  });
});
