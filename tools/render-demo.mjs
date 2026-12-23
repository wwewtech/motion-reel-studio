#!/usr/bin/env node
/**
 * Builds the README demo: a 10-second clip of `neon-audit` rendered by the real
 * renderer and converted to a looping GIF for the README.
 *
 *   node tools/render-demo.mjs
 *
 * Writes docs/demo/neon-audit-60fps.mp4 and docs/demo/demo-preview.gif.
 * Needs the same tools as `npm run render`: Node ≥ 20.19, Chrome/Edge, ffmpeg.
 */
import { spawnSync } from 'node:child_process';
import { mkdirSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs', 'demo');
const MP4 = join(OUT, 'neon-audit-60fps.mp4');
const GIF = join(OUT, 'demo-preview.gif');

const run = (command, args) => {
  const result = spawnSync(command, args, {
    cwd: ROOT,
    stdio: 'inherit',
    shell: process.platform === 'win32',
  });
  if (result.error) throw result.error;
  if (result.status !== 0) process.exit(result.status ?? 1);
};

mkdirSync(OUT, { recursive: true });

// The clip is rendered with `--serve` only when dist/ already exists; otherwise
// render-reel builds from source on its own.
const hasBuild = (() => {
  try {
    return statSync(join(ROOT, 'dist', 'index.html')).isFile();
  } catch {
    return false;
  }
})();

run(process.execPath, [
  join(ROOT, 'tools', 'render-reel.mjs'),
  '--reel',
  'neon-audit',
  '--fps',
  '60',
  '--from',
  '10',
  '--to',
  '20',
  '--out',
  'docs/demo',
  '--crf',
  '20',
  ...(hasBuild ? ['--serve'] : []),
]);

run('ffmpeg', [
  '-y',
  '-hide_banner',
  '-loglevel',
  'error',
  '-i',
  MP4,
  '-vf',
  'fps=20,scale=480:-1:flags=lanczos,split[s0][s1];[s0]palettegen=max_colors=96:stats_mode=diff[p];[s1][p]paletteuse=dither=bayer:bayer_scale=3:diff_mode=rectangle',
  '-loop',
  '0',
  GIF,
]);

const kb = (path) => `${(statSync(path).size / 1024).toFixed(0)} KB`;
console.log(`\nДемо готово: ${MP4} (${kb(MP4)})`);
console.log(`GIF: ${GIF} (${kb(GIF)})`);
console.log(`Файлы в docs/demo: ${readdirSync(OUT).join(', ')}`);
