// Walks the English UI in real Chrome and reports any Cyrillic text that is
// still visible. Reconstructed motion scenes (`motion-stage`) are video data,
// not chrome, so they are reported separately and do not fail the check.
//
// Usage: node tools/check-en.mjs [sections] [--base /motion-reel-studio/]
//   sections: comma-separated library sections (default: all six)
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { launchChrome } from './lib/chrome.mjs';
import { serveFolder } from './lib/serve.mjs';
import { positionalArgs, resolveBase } from './lib/base.mjs';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const DIST = join(ROOT, 'dist');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
// The positional argument is optional; `--base <path>` is a flag, not a section.
const sectionsArg = positionalArgs(process.argv.slice(2)).find((arg) => !arg.startsWith('--'));
const sections = (sectionsArg ?? 'icons,history,leaders,forge,components,openui').split(',');

const FIND_TEXT = (limit) => `(() => {
  const out = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!/[А-Яа-яЁё]/.test(node.textContent ?? '')) continue;
    const el = node.parentElement;
    if (!el) continue;
    if (el.closest('[data-testid="motion-stage"]')) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    const style = getComputedStyle(el);
    if (style.display === 'none' || style.visibility === 'hidden') continue;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) continue;
    out.push((node.textContent ?? '').trim().slice(0, 80));
    if (out.length >= ${limit}) break;
  }
  return out;
})()`;

const served = await serveFolder(DIST, { base: resolveBase() });
const root = served.url.replace(/\/$/, '');
const launched = await launchChrome();
const { browser } = launched;
let failures = 0;
try {
  await browser.viewport(1440, 900, 1);
  await browser.goto(`${root}/?reel=neon-audit`);
  await sleep(1500);
  await browser.evaluate(`localStorage.setItem('motion-reel-studio.locale', 'en')`);

  for (const tab of ['player', 'compare', 'scenes']) {
    await browser.goto(`${root}/?reel=neon-audit&mode=${tab}`);
    await sleep(1600);
    const found = await browser.evaluate(FIND_TEXT(25));
    console.log(`[${tab}] leftover: ${found.length}`);
    for (const text of found) console.log('  ', JSON.stringify(text));
    failures += found.length;
  }

  for (const sub of sections) {
    await browser.goto(`${root}/?mode=library&sub=${sub}`);
    await sleep(3500);
    const found = await browser.evaluate(FIND_TEXT(30));
    console.log(`[library:${sub}] leftover: ${found.length}`);
    for (const text of found) console.log('  ', JSON.stringify(text));
    failures += found.length;
  }
} finally {
  await launched.close();
  await new Promise((r) => served.server.close(r));
}

if (failures > 0) {
  console.error(`\nEnglish mode still shows ${failures} Cyrillic strings.`);
  process.exit(1);
}
console.log('\nEnglish mode: no Cyrillic outside the motion stage.');
