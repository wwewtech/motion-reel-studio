// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { VariantForgeView } from './VariantForgeView';
import { ICON_CATALOG } from '../../library/iconCatalog';

afterEach(cleanup);

describe('VariantForgeView', () => {
  test('renders the selected icon, the twelve style presets and export actions', () => {
    render(<VariantForgeView />);
    expect(screen.getByText('12 видео-вариантов')).toBeTruthy();
    expect(screen.getByRole('button', { name: /Сменить иконку/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Добавить свой SVG/ })).toBeTruthy();
    expect(screen.getAllByLabelText(/Копировать SVG:/).length).toBeGreaterThan(0);
  });

  test('opens the picker and searches the catalog', () => {
    render(<VariantForgeView />);
    fireEvent.click(screen.getByRole('button', { name: /Сменить иконку/ }));
    const search = screen.getByLabelText('Поиск иконок');
    fireEvent.change(search, { target: { value: 'telegram' } });
    expect(screen.getAllByText('Telegram').length).toBeGreaterThan(0);
  });

  test('starts from the icon passed by the library', () => {
    const target =
      ICON_CATALOG.find((item) => item.id !== 'modern:deepseek-harness') ?? ICON_CATALOG[0];
    render(<VariantForgeView initialItem={target} />);
    expect(screen.getAllByText(target.title).length).toBeGreaterThan(0);
  });

  test('opens the custom SVG drawer', () => {
    render(<VariantForgeView />);
    fireEvent.click(screen.getByRole('button', { name: /Добавить свой SVG/ }));
    expect(screen.getByLabelText('Название инструмента')).toBeTruthy();
    expect(screen.getByLabelText('SVG-код')).toBeTruthy();
  });
});
