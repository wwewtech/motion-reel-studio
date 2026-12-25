import { STRINGS, type StringKey } from './i18n/strings';

/**
 * Interface language.
 *
 * Every string lives in `i18n/strings.ts` with both locales side by side, so a
 * missing translation is a compile-time error. The choice is persisted in
 * localStorage and applied to `<html lang>`.
 */
export type Locale = 'ru' | 'en';

export const LOCALES: Locale[] = ['ru', 'en'];

export type TranslateVars = Record<string, string | number>;

/** Translates a key and fills `{name}` placeholders. */
export function translate(locale: Locale, key: StringKey, vars?: TranslateVars): string {
  const template: string = STRINGS[key][locale];
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}

export type { StringKey };

const STORAGE_KEY = 'motion-reel-studio.locale';

/** Reads the saved language; the studio defaults to Russian. */
export function initialLocale(): Locale {
  if (typeof window === 'undefined') return 'ru';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'en' ? 'en' : 'ru';
}

export function saveLocale(locale: Locale): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, locale);
}

/** All keys, for tests that assert both locales are complete. */
export function translationKeys(): StringKey[] {
  return Object.keys(STRINGS) as StringKey[];
}
