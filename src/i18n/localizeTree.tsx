import React from 'react';
import type { Locale } from '../i18n';
import { localize } from './localize';

/**
 * Shown strings keep their own leading/trailing whitespace in JSX.
 * Only exact catalogue strings are replaced; anything else passes through.
 */
function translateNodeText(locale: Locale, text: string): string {
  if (locale === 'ru') return text;
  const trimmed = text.trim();
  if (!trimmed) return text;
  const translated = localize(locale, trimmed);
  if (translated === trimmed) return text;
  const leading = text.slice(0, text.indexOf(trimmed));
  const trailing = text.slice(text.indexOf(trimmed) + trimmed.length);
  return leading + translated + trailing;
}

/** Props that describe rendering, never copy. */
const NON_COPY_PROPS = new Set([
  'className',
  'style',
  'src',
  'href',
  'srcSet',
  'srcset',
  'key',
  'id',
  'type',
  'd',
  'viewBox',
  'fill',
  'stroke',
  'data-testid',
  'data-component-id',
  'data-agent-role',
  'data-agent-tags',
  'xmlns',
]);

function localizeValue(value: unknown, locale: Locale): unknown {
  if (typeof value === 'string') return translateNodeText(locale, value);
  if (Array.isArray(value)) return value.map((item) => localizeValue(item, locale));
  if (React.isValidElement(value)) return localizeTree(value as React.ReactNode, locale);
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const next: Record<string, unknown> = {};
    let changed = false;
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      const translated = localizeValue(item, locale);
      next[key] = translated;
      if (translated !== item) changed = true;
    }
    return changed ? next : value;
  }
  return value;
}

/**
 * Walks a rendered preview tree and swaps Russian strings for the English
 * overlay. Component previews are sample motion frames whose copy lives in
 * JSX and in props like `lines`, `words` or `messages`; one tree pass covers
 * every artboard without touching layouts. Layout attributes are skipped.
 */
export function localizeTree(node: React.ReactNode, locale: Locale): React.ReactNode {
  if (locale === 'ru' || node === null || node === undefined || typeof node === 'boolean') {
    return node;
  }
  if (typeof node === 'string') return translateNodeText(locale, node);
  if (typeof node === 'number') return node;
  if (Array.isArray(node)) return node.map((child) => localizeTree(child, locale));
  if (React.isValidElement(node)) {
    const element = node as React.ReactElement<Record<string, unknown>>;
    let changed = false;
    const next: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(element.props)) {
      if (key === 'children') {
        const translated = localizeTree(value as React.ReactNode, locale);
        next[key] = translated;
        if (translated !== value) changed = true;
      } else if (NON_COPY_PROPS.has(key) || key.startsWith('data-')) {
        next[key] = value;
      } else {
        const translated = localizeValue(value, locale);
        next[key] = translated;
        if (translated !== value) changed = true;
      }
    }
    if (!changed) return element;
    return React.cloneElement(element, next);
  }
  return node;
}
