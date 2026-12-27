#!/usr/bin/env node
/**
 * Re-captures the README screenshots from the built studio.
 *
 *   node tools/capture-screenshots.mjs [--out docs/screenshots] [--width 1600] [--height 900]
 *
 * Needs a production build in dist/ (`npm run build`) and Chrome or Edge.
 * The build is served on 127.0.0.1 for the duration of the run; nothing is
 * written into the source tree except the PNGs.
 */
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome } from './lib/chrome.mjs';
import { serveFolder } from './lib/serve.mjs';
import { resolveBase } from './lib/base.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));

const SHOTS = [
  { name: 'hero.png', query: '?reel=neon-audit&t=12.6&fps=60', scale: 2 },
  { name: 'compare-1x1.png', query: '?reel=neon-audit&t=12.6&mode=compare&fps=60' },
  {
    name: 'scenes.png',
    query: '?reel=limits&mode=scenes',
    settle: 1200,
  },
  { name: 'library-icons.png', query: '?mode=library&sub=icons' },
  { name: 'library-components.png', query: '?mode=library&sub=components' },
  { name: 'library-history.png', query: '?mode=library&sub=history' },
  {
    name: 'library-openui.png',
    query: '?mode=library&sub=openui',
    wait: 25000,
    settle: 2500,
    extraWait: 800,
  },
];

function parseArgs(argv) {
  const args = { out: 'docs/screenshots', width: 1600, height: 900 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--out') args.out = argv[++i];
    else if (a === '--width') args.width = Number(argv[++i]);
    else if (a === '--height') args.height = Number(argv[++i]);
    else if (a === '--help' || a === '-h') {
      console.log(
        'node tools/capture-screenshots.mjs [--out docs/screenshots] [--width 1600] [--height 900]',
      );
      process.exit(0);
    } else {
      console.error(`Неизвестный аргумент: ${a}`);
      process.exit(2);
    }
  }
  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const dist = join(ROOT, 'dist');
  if (!existsSync(join(dist, 'index.html'))) {
    console.error('Нет dist/index.html — сначала выполните npm run build.');
    process.exit(1);
  }
  const outDir = resolve(ROOT, args.out);
  mkdirSync(outDir, { recursive: true });

  let server = null;
  let chrome = null;
  try {
    const served = await serveFolder(dist, { base: resolveBase() });
    server = served.server;
    const baseUrl = served.url.replace(/\/$/, '');
    const launched = await launchChrome({ args: [`--window-size=${args.width},${args.height}`] });
    chrome = launched;
    const browser = launched.browser;
    await browser.viewport(args.width, args.height, 1);

    for (const shot of SHOTS) {
      await browser.viewport(args.width, args.height, shot.scale ?? 1);
      await browser.goto(`${baseUrl}/${shot.query}`);
      if (shot.prepare) await browser.evaluate(shot.prepare);
      // Wait for fonts and for images that are actually on screen (lazy images
      // below the fold never load, so they must not block the capture).
      await browser.evaluate(`(async () => {
        if (document.fonts && document.fonts.ready) await document.fonts.ready;
        await new Promise((r) => setTimeout(r, ${shot.settle ?? 900}));
        const deadline = Date.now() + ${shot.wait ?? 15000};
        while (Date.now() < deadline) {
          const pending = Array.from(document.images).filter((img) => {
            if (img.loading === 'lazy') {
              const rect = img.getBoundingClientRect();
              if (rect.bottom < -200 || rect.top > innerHeight + 200) return false;
            }
            return !img.complete;
          });
          if (pending.length === 0) break;
          await new Promise((r) => setTimeout(r, 150));
        }
        await new Promise((r) => setTimeout(r, ${shot.extraWait ?? 300}));
      })()`);
      if (shot.query.includes('mode=compare')) {
        await browser.evaluate(`(async () => {
          const video = document.querySelector('video');
          if (!video) return;
          video.pause();
          if (video.readyState < 2) {
            await new Promise((resolve, reject) => {
              const timer = setTimeout(() => reject(new Error('видео не загрузилось')), 20000);
              video.addEventListener('loadeddata', () => { clearTimeout(timer); resolve(); }, { once: true });
            });
          }
          const fps = 60;
          // Land on the same frame as the reconstruction (12.6 s at 60 fps).
          video.currentTime = Math.round(12.6 * fps) / fps;
          await new Promise((resolve) => {
            video.addEventListener('seeked', resolve, { once: true });
            setTimeout(resolve, 4000);
          });
          await new Promise((r) => setTimeout(r, 250));
        })()`);
      }
      const png = await browser.screenshot('png');
      const file = join(outDir, shot.name);
      writeFileSync(file, png);
      console.log(`  ${shot.name} · ${png.length} байт`);
    }
    console.log(`\nСкриншоты обновлены в ${outDir}`);
  } finally {
    if (chrome) await chrome.close();
    if (server) await new Promise((r) => server.close(r));
  }
}

main().catch((error) => {
  console.error(`\nСкриншоты не сняты: ${error.message}`);
  process.exit(1);
});
