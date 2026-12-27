import { assetUrlWith, basePathWith, normalizeBase, rewriteAssetUrlsWith } from './assetUrlCore';

/**
 * Local assets are authored as root-absolute `/assets/...` paths. The same
 * build runs at the domain root (dev, local smoke, Vercel) and under the
 * GitHub Pages project prefix `/motion-reel-studio/`, so those paths go
 * through the Vite base URL at runtime.
 *
 * The pure implementations live in `assetUrlCore.ts` so the Vite config can
 * reuse them for static files such as the agent manifest.
 */
export { normalizeBase };

/** Prefixes any root-absolute local path (`/site.webmanifest`) with the base. */
export function basePath(path: string, base: string = import.meta.env.BASE_URL): string {
  return basePathWith(path, base);
}

/**
 * Prefixes a local `/assets/...` path with the deployment base. External URLs,
 * data URIs and paths outside `/assets/` pass through unchanged. Applying it
 * twice is safe: a path already under the base is returned as is.
 */
export function assetUrl(path: string, base: string = import.meta.env.BASE_URL): string {
  return assetUrlWith(path, base);
}

/**
 * Replaces every local `/assets/` occurrence in a snippet or manifest string
 * with the base-prefixed form. Used for copyable JSX and agent manifests, where
 * the path is embedded inside quotes rather than at the start of a value.
 * URL-looking paths (`https://host/assets/`) are left alone.
 */
export function rewriteAssetUrls(text: string, base: string = import.meta.env.BASE_URL): string {
  return rewriteAssetUrlsWith(text, base);
}
