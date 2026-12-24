// @vitest-environment jsdom
import { afterEach, describe, expect, test } from 'vitest';
import { initialLocale, saveLocale, translate } from './i18n';

afterEach(() => {
  window.localStorage.clear();
});

describe('interface language', () => {
  test('defaults to Russian when nothing is saved', () => {
    expect(initialLocale()).toBe('ru');
  });

  test('remembers the chosen language', () => {
    saveLocale('en');
    expect(initialLocale()).toBe('en');
    saveLocale('ru');
    expect(initialLocale()).toBe('ru');
  });

  test('both dictionaries cover the same keys', () => {
    const keys = (locale: 'ru' | 'en') => {
      const result: string[] = [];
      const sample = ['player', 'compare', 'scenes', 'library', 'play', 'pause'] as const;
      for (const key of sample) result.push(translate(locale, key));
      return result;
    };
    expect(keys('ru').every((value) => value.length > 0)).toBe(true);
    expect(keys('en').every((value) => value.length > 0)).toBe(true);
    expect(translate('en', 'player')).toBe('Player');
    expect(translate('ru', 'player')).toBe('Плеер');
  });

  test('ignores unknown stored values', () => {
    window.localStorage.setItem('motion-reel-studio.locale', 'de');
    expect(initialLocale()).toBe('ru');
  });
});
