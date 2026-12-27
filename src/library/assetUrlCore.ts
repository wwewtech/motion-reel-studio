/**
 * Pure helpers shared by the browser bundle (via `assetUrl.ts`) and the Vite
 * config (which rewrites the static agent manifest at build time). No
 * `import.meta.env` here so the build config can import this module too.
 */

/** Normalizes a Vite base (`/`, `/motion-reel-studio/`) to a non-empty value. */
export function normalizeBase(base: string): string {
  if (!base) return '/';
  return base.endsWith('/') ? base : `${base}/`;
}

function basePrefix(base: string): string {
  const normalized = normalizeBase(base);
  return normalized === '/' ? '' : normalized.slice(0, -1);
}

/** Prefixes any root-absolute local path (`/site.webmanifest`) with the base. */
export function basePathWith(path: string, base: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const prefix = basePrefix(base);
  if (prefix && path.startsWith(`${prefix}/`)) return path;
  return `${prefix}${path}`;
}

/** Prefixes a local `/assets/...` path; other paths pass through. */
export function assetUrlWith(path: string, base: string): string {
  if (!path.startsWith('/assets/')) return path;
  return basePathWith(path, base);
}

/**
 * Replaces every local `/assets/` occurrence in a snippet or manifest string
 * with the base-prefixed form. Idempotent; URL-looking paths
 * (`https://host/assets/`) keep their origin.
 */
export function rewriteAssetUrlsWith(text: string, base: string): string {
  const prefix = basePrefix(base);
  if (!prefix) return text;
  return text
    .replaceAll(`${prefix}/assets/`, '/assets/')
    .replace(/(^|[^\w.~-])\/assets\//g, (_match, lead: string) => `${lead}${prefix}/assets/`);
}
