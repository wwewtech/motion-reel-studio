/**
 * Minimal static file server for dist/, shared by the screenshot and render
 * scripts. Binds an ephemeral port on 127.0.0.1 so parallel runs do not clash.
 *
 * When `base` is set (for example `/motion-reel-studio/` for a GitHub Pages
 * build), only paths under that prefix are served; `url` already includes it.
 */
import { createServer } from 'node:http';
import { existsSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
};

/**
 * @param {string} folder absolute path to the directory to serve
 * @param {{ base?: string }} [options] mount prefix, default `/`
 * @returns {Promise<{ server: import('node:http').Server, url: string }>}
 */
export function serveFolder(folder, options = {}) {
  const base =
    options.base && options.base !== '/' ? `/${options.base.replace(/^\/+|\/+$/g, '')}/` : '/';
  return new Promise((resolveServer, reject) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url ?? '/', 'http://127.0.0.1');
      let pathname = decodeURIComponent(url.pathname);
      if (base !== '/') {
        if (pathname === base.slice(0, -1)) {
          res.writeHead(302, { location: base }).end();
          return;
        }
        if (!pathname.startsWith(base)) {
          res.writeHead(404).end('Not found');
          return;
        }
        pathname = `/${pathname.slice(base.length)}`;
      }
      if (pathname === '/') pathname = '/index.html';
      const file = join(folder, pathname);
      if (!file.startsWith(folder) || !existsSync(file)) {
        res.writeHead(404).end('Not found');
        return;
      }
      res.writeHead(200, {
        'content-type': MIME[extname(file).toLowerCase()] ?? 'application/octet-stream',
        'cache-control': 'no-store',
      });
      res.end(readFileSync(file));
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () =>
      resolveServer({
        server,
        url: `http://127.0.0.1:${server.address().port}${base}`,
      }),
    );
  });
}
