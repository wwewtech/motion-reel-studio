import type { Locale } from '../i18n';

/**
 * Catalogue data (scene titles, cue labels, component metadata, logo-history
 * labels) is authored in Russian with an English overlay keyed by the exact
 * Russian string.
 *
 * The overlay is ~140 KB of text that Russian users never need, so it lives in
 * its own chunk and is fetched the first time English is selected. `localize`
 * is synchronous: until the chunk arrives it falls back to the Russian text.
 * `tools/i18n-coverage.mjs` and its test fail when a visible string is missing.
 */
type Overlay = Record<string, string>;

let overlay: Overlay | null = null;
let loading: Promise<Overlay> | null = null;

/** Loads the English overlay once. Resolves immediately when already loaded. */
export async function ensureDataEn(): Promise<Overlay> {
  if (overlay) return overlay;
  if (!loading) {
    loading = import('./dataEn')
      .then((module) => {
        overlay = module.DATA_EN;
        return overlay;
      })
      .catch((error) => {
        loading = null;
        throw error;
      });
  }
  return loading;
}

/** Test seam: publish a small overlay without touching the real dictionary. */
export function setDataEnForTests(map: Overlay | null): void {
  overlay = map;
}

export function localize(locale: Locale, text: string): string {
  if (locale === 'ru') return text;
  return overlay?.[text] ?? text;
}

export function localizeList(locale: Locale, items: readonly string[]): string[] {
  return items.map((item) => localize(locale, item));
}
