// @vitest-environment jsdom
import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, test } from 'vitest';
import { DesignSystemView } from './DesignSystemView';

afterEach(cleanup);

describe('DesignSystemView', () => {
  test('shows the section switcher with real counts and loads a section lazily', async () => {
    render(<DesignSystemView initialSection="leaders" />);
    expect(screen.getByRole('group', { name: 'Раздел библиотеки' })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Пак иконок/ })).toBeTruthy();
    expect(screen.getByRole('button', { name: /Open UI/ })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Дизайн-система и пак иконок' })).toBeTruthy();
    // The leaders gallery is a lazy chunk; it must arrive without a crash.
    expect(await screen.findByText(/Личности/)).toBeTruthy();
  });

  test('uses the controlled section callback when switching', async () => {
    const calls: string[] = [];
    render(<DesignSystemView initialSection="leaders" onSectionChange={(s) => calls.push(s)} />);
    screen.getByRole('button', { name: /Генератор вариантов/ }).click();
    expect(calls).toContain('forge');
    expect(await screen.findByText(/Генератор/)).toBeTruthy();
  });
});
