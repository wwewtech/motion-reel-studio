#!/usr/bin/env node
/**
 * Render smoke test: proves the real renderer still produces a playable MP4.
 *
 *   node tools/smoke-render.mjs
 *
 * Renders half a second of one reel (270×480, 30 fps, no audio) into a temp
 * folder, then asks ffprobe for the codec and dimensions. The output never
 * enters the repository. Needs Chrome/Edge (CHROME_PATH if non-standard) and
 * ffmpeg on PATH; `npm run build` must have run first.
 */
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('..', import.meta.url)));
const outDir = mkdtempSync(join(tmpdir(), 'mrs-render-smoke-'));
const outFile = join(outDir, 'dual-review-30fps.mp4');

try {
  const render = spawnSync(
    process.execPath,
    [
      join(ROOT, 'tools', 'render-reel.mjs'),
      '--reel',
      'dual-review',
      '--fps',
      '30',
      '--from',
      '0',
      '--to',
      '0.5',
      '--out',
      outDir,
      '--serve',
      '--width',
      '270',
      '--height',
      '480',
      '--no-audio',
    ],
    { cwd: ROOT, stdio: 'inherit' },
  );
  if (render.status !== 0) throw new Error(`render-reel завершился с кодом ${render.status}`);

  const probe = spawnSync(
    'ffprobe',
    [
      '-v',
      'error',
      '-show_entries',
      'format=duration:stream=codec_name,width,height',
      '-of',
      'json',
      outFile,
    ],
    { encoding: 'utf8' },
  );
  if (probe.status !== 0) throw new Error('ffprobe не смог прочитать результат');
  const info = JSON.parse(probe.stdout);
  const stream = info.streams?.[0];
  const checks = [
    [`кодек H.264 (${stream?.codec_name})`, stream?.codec_name === 'h264'],
    [
      `размер 270×480 (${stream?.width}×${stream?.height})`,
      stream?.width === 270 && stream?.height === 480,
    ],
    [
      `длительность ≈0.5 с (${Number(info.format?.duration).toFixed(2)})`,
      Math.abs(Number(info.format?.duration) - 0.5) < 0.2,
    ],
  ];
  let failed = 0;
  for (const [name, ok] of checks) {
    console.log(`  ${ok ? 'ok  ' : 'FAIL'} ${name}`);
    if (!ok) failed += 1;
  }
  if (failed > 0) {
    console.error(`Смоук рендера не пройден: ${failed} проверок упали.`);
    process.exitCode = 1;
  } else {
    console.log(`Смоук рендера пройден: ${checks.length} проверок.`);
  }
} finally {
  rmSync(outDir, { recursive: true, force: true });
}
