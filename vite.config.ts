import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { rewriteAssetUrlsWith } from './src/library/assetUrlCore';

/**
 * The site is a static SPA, so every canonical URL in the HTML (og:image,
 * twitter:image, canonical) has to be absolute. The deployment URL is not
 * known at build time: set SITE_URL in the environment, or fall back to the
 * GitHub Pages URL of this repository. Local `npm run dev` uses localhost so
 * the preview shows real links.
 */
const SITE_URL = (
  process.env.SITE_URL ??
  (process.env.NODE_ENV === 'development'
    ? 'http://localhost:3000'
    : 'https://wwewtech.github.io/motion-reel-studio')
).replace(/\/$/, '');

/**
 * The site can be served from the domain root (dev, Vercel, local smoke) or
 * from a project path like GitHub Pages' `/motion-reel-studio/`. `base` covers
 * bundled files and `index.html`; runtime data URLs go through `src/library/assetUrl.ts`.
 * The build command passes `--base` (or BASE_PATH) for GitHub Pages.
 */
const BASE_PATH = process.env.BASE_PATH ?? '/';

function siteUrlPlugin(): Plugin {
  return {
    name: 'motion-reel-site-url',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', SITE_URL);
    },
  };
}

/**
 * `public/` files are copied verbatim, but the static agent manifest embeds
 * local `/assets/...` paths inside snippets and descriptions. Under a project
 * base those paths would 404 for anyone reading the manifest, so rewrite them
 * the same way the runtime manifest does (see `src/library/assetUrl.ts`).
 */
function staticManifestBasePlugin(): Plugin {
  let base = '/';
  let outDir = 'dist';
  return {
    name: 'motion-reel-static-manifest-base',
    apply: 'build',
    configResolved(config) {
      base = config.base;
      outDir = config.build.outDir;
    },
    closeBundle() {
      if (base === '/') return;
      const file = resolve(outDir, 'assets', 'agent-component-manifest.json');
      if (!existsSync(file)) return;
      const source = readFileSync(file, 'utf8');
      const next = rewriteAssetUrlsWith(source, base);
      if (next !== source) writeFileSync(file, next);
    },
  };
}

export default defineConfig({
  base: BASE_PATH,
  plugins: [react(), tailwindcss(), siteUrlPlugin(), staticManifestBasePlugin()],
  resolve: {
    dedupe: ['react', 'react-dom'],
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'motion/react', 'lucide-react'],
  },
  server: {
    port: 3000,
    host: true,
  },
  preview: {
    port: 4173,
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
});
