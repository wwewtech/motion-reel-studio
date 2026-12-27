import React from 'react';
import { assetUrl, rewriteAssetUrls } from './assetUrl';

/**
 * Component previews are sample frames whose image props are authored as
 * `/assets/...` strings. On GitHub Pages the studio lives under
 * `/motion-reel-studio/`, so those paths must follow the build base just like
 * ordinary `index.html` assets. Text copy and layout attributes are untouched.
 */
function rewriteValue(value: unknown, base: string): unknown {
  if (typeof value === 'string') {
    if (value.startsWith('/assets/')) return assetUrl(value, base);
    // Inline `url(/assets/...)` values in style objects and SVG markup.
    if (/url\(["']?\/assets\//.test(value)) return rewriteAssetUrls(value, base);
    return value;
  }
  if (Array.isArray(value)) return value.map((item) => rewriteValue(item, base));
  if (React.isValidElement(value)) return withBaseAssets(value as React.ReactNode, base);
  if (value && typeof value === 'object' && Object.getPrototypeOf(value) === Object.prototype) {
    const next: Record<string, unknown> = {};
    let changed = false;
    for (const [key, item] of Object.entries(value as Record<string, unknown>)) {
      const rewritten = rewriteValue(item, base);
      next[key] = rewritten;
      if (rewritten !== item) changed = true;
    }
    return changed ? next : value;
  }
  return value;
}

/** Prefixes local `/assets/...` values inside a rendered preview tree. */
export function withBaseAssets(
  node: React.ReactNode,
  base: string = import.meta.env.BASE_URL,
): React.ReactNode {
  if (
    node === null ||
    node === undefined ||
    typeof node === 'boolean' ||
    typeof node === 'number'
  ) {
    return node;
  }
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map((child) => withBaseAssets(child, base));
  if (React.isValidElement(node)) {
    const element = node as React.ReactElement<Record<string, unknown>>;
    let changed = false;
    const next: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(element.props)) {
      if (key.startsWith('data-')) {
        next[key] = value;
        continue;
      }
      // Children are copy: recurse into nested elements/arrays but never
      // rewrite the text itself.
      const rewritten =
        key === 'children'
          ? withBaseAssets(value as React.ReactNode, base)
          : rewriteValue(value, base);
      next[key] = rewritten;
      if (rewritten !== value) changed = true;
    }
    if (!changed) return element;
    return React.cloneElement(element, next);
  }
  return node;
}
