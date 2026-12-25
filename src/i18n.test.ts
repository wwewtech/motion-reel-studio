// @vitest-environment jsdom
import { afterEach, describe, expect, test } from 'vitest';
import { STRINGS } from './i18n/strings';
import { initialLocale, saveLocale, translate, translationKeys } from './i18n';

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

  test('ignores unknown stored values', () => {
    window.localStorage.setItem('motion-reel-studio.locale', 'de');
    expect(initialLocale()).toBe('ru');
  });

  test('every key has a non-empty Russian and English string', () => {
    const keys = translationKeys();
    expect(keys.length).toBeGreaterThan(250);
    for (const key of keys) {
      expect(STRINGS[key].ru.trim().length, `empty ru for ${key}`).toBeGreaterThan(0);
      expect(STRINGS[key].en.trim().length, `empty en for ${key}`).toBeGreaterThan(0);
    }
  });

  test('English strings contain no Cyrillic letters', () => {
    const offenders = translationKeys().filter((key) => /[А-Яа-яЁё]/.test(STRINGS[key].en));
    expect(offenders).toEqual([]);
  });

  test('both locales use the same placeholders', () => {
    const placeholders = (text: string) => [...text.matchAll(/\{(\w+)\}/g)].map((m) => m[1]).sort();
    for (const key of translationKeys()) {
      expect(placeholders(STRINGS[key].en), `placeholder mismatch in ${key}`).toEqual(
        placeholders(STRINGS[key].ru),
      );
    }
  });

  test('translate fills placeholders and keeps unknown ones', () => {
    expect(translate('en', 'transport.stepBack')).toBe('Back 1 frame');
    expect(translate('ru', 'transport.stepBack')).toBe('Назад на 1 кадр');
    expect(translate('en', 'transport.stepBack')).not.toMatch(/[А-Яа-яЁё]/);
    expect(translate('en', 'player.sceneCount', { count: 31 })).toBe('31 scenes');
    expect(translate('ru', 'player.sceneCount', { count: 31 })).toBe('31 сцен');
    expect(translate('en', 'player.sceneCount', { count: 31, extra: 1 })).toBe('31 scenes');
    expect(translate('en', 'error.reload', {})).toBe('Reload the page');
  });

  test('navigation labels match the shipped locale', () => {
    expect(translate('en', 'nav.player')).toBe('Player');
    expect(translate('ru', 'nav.player')).toBe('Плеер');
    expect(translate('en', 'nav.library')).toBe('Library');
    expect(translate('ru', 'nav.library')).toBe('Библиотека');
  });
});
