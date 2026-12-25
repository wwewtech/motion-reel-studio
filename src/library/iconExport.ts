import type { Locale } from '../i18n';
import { localize } from '../i18n/localize';
import {
  buildIconJsxSnippet,
  buildIconSvgMarkup,
  type CatalogIconItem,
  type CatalogOfficialVariant,
} from './iconCatalog';

/** The snippet's `alt` is catalogue copy, so English exports carry English alt text. */
function withLocalizedAlt(item: CatalogIconItem, locale: Locale, usage: string): string {
  const title = localize(locale, item.title);
  return usage.replace(/alt="[^"]*"/g, `alt="${title}"`);
}

/** JSX usage line as displayed in the inspector, with the localized `alt`. */
export function localizedIconUsage(item: CatalogIconItem, locale: Locale): string {
  if (locale === 'ru') return item.jsxUsage;
  return withLocalizedAlt(item, locale, item.jsxUsage);
}

/** Standalone SVG / `<img>` markup with a localized title where the format has one. */
export function buildLocalizedIconSvg(
  item: CatalogIconItem,
  locale: Locale,
  size = 32,
  darkSurface = true,
  variant: CatalogOfficialVariant | null = null,
): string {
  return buildIconSvgMarkup(item, size, darkSurface, variant, {
    title: localize(locale, item.title),
    variantLabel: variant ? localize(locale, variant.label) : undefined,
  });
}

/** JSX snippet for the clipboard, with the localized title in `alt`. */
export function buildLocalizedIconJsx(
  item: CatalogIconItem,
  locale: Locale,
  size = 32,
  variant: CatalogOfficialVariant | null = null,
): string {
  return buildIconJsxSnippet(item, size, variant, {
    title: localize(locale, item.title),
    variantLabel: variant ? localize(locale, variant.label) : undefined,
    usage: localizedIconUsage(item, locale),
  });
}
