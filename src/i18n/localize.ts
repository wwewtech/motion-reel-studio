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

function lookup(text: string): string | undefined {
  return overlay?.[text];
}

/**
 * Icon variants compose their labels from parts: logo eras as
 * `"1972–present · New mark"`, official SVG variants as `"2026 Icon"` or
 * `"Official For dark"`. Each part has its own overlay entry, so an exact
 * whole-label miss is retried by decomposing the label.
 */
function translateComposed(text: string): string | undefined {
  for (const prefix of ['2026 ', 'Official ']) {
    if (!text.startsWith(prefix)) continue;
    const rest = text.slice(prefix.length);
    const translated = lookup(rest) ?? translateComposed(rest);
    if (translated === undefined) return undefined;
    return translated.toLowerCase() === prefix.trim().toLowerCase()
      ? translated
      : `${prefix.trim()} ${translated}`;
  }
  if (text.includes(' · ')) {
    const parts = text.split(' · ');
    const translated = parts.map((part) => {
      const known = lookup(part) ?? translateComposed(part);
      // Year ranges like `2016–2024` need no translation, and a whole
      // `year · label` string is rarely in the overlay on its own.
      return known ?? (/[А-Яа-яЁё]/.test(part) ? undefined : part);
    });
    if (translated.every((part) => part !== undefined)) return translated.join(' · ');
  }
  return undefined;
}

export function localize(locale: Locale, text: string): string {
  if (locale === 'ru') return text;
  return lookup(text) ?? translateComposed(text) ?? text;
}

export function localizeList(locale: Locale, items: readonly string[]): string[] {
  return items.map((item) => localize(locale, item));
}
