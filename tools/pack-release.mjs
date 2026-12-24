#!/usr/bin/env node
/**
 * Packs the deployable studio (dist/) and the legal/readme files into a
 * versioned release archive with a SHA-256 checksum.
 *
 *   node tools/pack-release.mjs             # builds, then packs
 *   node tools/pack-release.mjs --no-build  # packs the existing dist/
 *
 * Output (both ignored by git):
 *   release/motion-reel-studio-<version>.tar.gz
 *   release/motion-reel-studio-<version>.tar.gz.sha256
 *
 * The archive expands to motion-reel-studio-<version>/ with dist/ inside;
 * serve that folder with any static file server.
 */
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const version = pkg.version;
const name = `${pkg.name}-${version}`;
const outDir = join(ROOT, 'release');
const archive = join(outDir, `${name}.tar.gz`);
const checksum = `${archive}.sha256`;
const stage = join(outDir, 'stage', name);
const noBuild = process.argv.includes('--no-build');

function fail(message) {
  console.error(`\nРелиз не упакован: ${message}`);
  process.exit(1);
}

function run(command, args, { shell = false } = {}) {
  const result = spawnSync(command, args, {
    cwd: ROOT,
    stdio: 'inherit',
    shell,
  });
  if (result.error) fail(result.error.message);
  if (result.status !== 0) fail(`${command} завершился с кодом ${result.status}`);
}

if (!/^\d+\.\d+\.\d+$/.test(version)) fail(`версия не SemVer: ${version}`);

// A release without release notes is a support problem waiting to happen.
const changelog = readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8');
if (!changelog.includes(`## [${version}]`)) {
  fail(`в CHANGELOG.md нет раздела ## [${version}] — опишите изменения перед упаковкой.`);
}

// `--no-build` is for CI, which already ran the build. Locally an existing
// dist/ can still be stale, so the default rebuilds.
if (!noBuild) run('npm', ['run', 'build'], { shell: process.platform === 'win32' });

const dist = join(ROOT, 'dist');
if (!existsSync(join(dist, 'index.html')))
  fail('нет dist/index.html — сначала выполните npm run build.');

rmSync(join(outDir, 'stage'), { recursive: true, force: true });
mkdirSync(stage, { recursive: true });

cpSync(dist, join(stage, 'dist'), { recursive: true });
for (const file of ['README.md', 'LICENSE', 'CHANGELOG.md']) {
  cpSync(join(ROOT, file), join(stage, file));
}
// README links to these, and they carry the licence/provenance caveats that
// must travel with any redistributed build.
cpSync(join(ROOT, 'docs'), join(stage, 'docs'), { recursive: true });

rmSync(archive, { force: true });
rmSync(checksum, { force: true });
run('tar', ['-czf', archive, '-C', join(outDir, 'stage'), name]);
rmSync(join(outDir, 'stage'), { recursive: true, force: true });

const hash = createHash('sha256').update(readFileSync(archive)).digest('hex');
writeFileSync(checksum, `${hash}  ${name}.tar.gz\n`);

const mb = (path) => `${(statSync(path).size / 1024 / 1024).toFixed(1)} МБ`;
console.log(`\nАрхив:    ${archive} (${mb(archive)})`);
console.log(`Контроль: ${checksum}`);
console.log(`SHA-256:  ${hash}`);
console.log(`\nВнутри: ${name}/dist (сайт), README.md, LICENSE, CHANGELOG.md, docs/`);
