import { translate, type Locale } from '../i18n';
import { basePath } from '../library/assetUrl';

/** Updates a head meta tag, creating it when the page did not ship one. */
function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

/**
 * Applies the page language to the document: `<html lang>`, the tab title and
 * the sharing metadata. `index.html` ships Russian defaults; once the user
 * picks English, the head follows so the tab, bookmarks and share cards do too.
 */
export function applyPageMeta(locale: Locale): void {
  if (typeof document === 'undefined') return;

  document.documentElement.lang = locale;
  document.title = translate(locale, 'meta.title');

  setMeta('name', 'description', translate(locale, 'meta.description'));
  setMeta('property', 'og:title', translate(locale, 'meta.title'));
  setMeta('property', 'og:description', translate(locale, 'meta.ogDescription'));
  setMeta('property', 'og:locale', locale === 'en' ? 'en_US' : 'ru_RU');
  setMeta('property', 'og:image:alt', translate(locale, 'meta.imageAlt'));
  setMeta('name', 'twitter:title', translate(locale, 'meta.title'));
  setMeta('name', 'twitter:description', translate(locale, 'meta.twitterDescription'));

  // The install prompt follows the same language as the page.
  let manifest = document.head.querySelector<HTMLLinkElement>('link[rel="manifest"]');
  if (!manifest) {
    manifest = document.createElement('link');
    manifest.rel = 'manifest';
    document.head.appendChild(manifest);
  }
  manifest.setAttribute(
    'href',
    basePath(locale === 'en' ? '/site.en.webmanifest' : '/site.webmanifest'),
  );
}
