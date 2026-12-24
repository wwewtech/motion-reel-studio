import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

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

function siteUrlPlugin(): Plugin {
  return {
    name: 'motion-reel-site-url',
    transformIndexHtml(html) {
      return html.replaceAll('__SITE_URL__', SITE_URL);
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteUrlPlugin()],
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
