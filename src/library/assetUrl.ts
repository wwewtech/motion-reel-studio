/**
 * Local assets are authored as root-absolute `/assets/...` paths. The same
 * build runs at the domain root (dev, local smoke, Vercel) and under the
 * GitHub Pages project prefix `/motion-reel-studio/`, so those paths go
 * through the Vite base URL at runtime.
 */

/** Normalizes a Vite base (`/`, `/motion-reel-studio/`) to a non-empty value. */
export function normalizeBase(base: string): string {
  if (!base) return '/';
  return base.endsWith('/') ? base : `${base}/`;
}

/** Prefixes any root-absolute local path (`/site.webmanifest`) with the base. */
export function basePath(path: string, base: string = import.meta.env.BASE_URL): string {
  if (!path.startsWith('/') || path.startsWith('//')) return path;
  const normalized = normalizeBase(base);
  const prefix = normalized === '/' ? '' : normalized.slice(0, -1);
  if (prefix && path.startsWith(`${prefix}/`)) return path;
  return `${prefix}${path}`;
}

/**
 * Prefixes a local `/assets/...` path with the deployment base. External URLs,
 * data URIs and paths outside `/assets/` pass through unchanged. Applying it
 * twice is safe: a path already under the base is returned as is.
 */
export function assetUrl(path: string, base: string = import.meta.env.BASE_URL): string {
  if (!path.startsWith('/assets/')) return path;
  return basePath(path, base);
}

/**
 * Replaces every local `/assets/` occurrence in a snippet or manifest string
 * with the base-prefixed form. Used for copyable JSX and agent manifests, where
 * the path is embedded inside quotes rather than at the start of a value.
 * URL-looking paths (`https://host/assets/`) are left alone.
 */
export function rewriteAssetUrls(text: string, base: string = import.meta.env.BASE_URL): string {
  const normalized = normalizeBase(base);
  if (normalized === '/') return text;
  const prefix = normalized.slice(0, -1);
  // Strip an existing prefix first so applying the rewrite twice is safe.
  return text
    .replaceAll(`${prefix}/assets/`, '/assets/')
    .replace(/(^|[^\w.~-])\/assets\//g, (_match, lead: string) => `${lead}${prefix}/assets/`);
}
