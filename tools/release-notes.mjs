#!/usr/bin/env node
/**
 * Builds the GitHub release notes for the current package version from the
 * matching CHANGELOG.md section, plus links to the live site and the full
 * changelog. The Release workflow passes the file to `softprops/action-gh-release`
 * through `body_path`, so GitHub does not replace the curated notes with an
 * auto-generated commit list.
 *
 *   node tools/release-notes.mjs                        # release/RELEASE_NOTES-<version>.md
 *   node tools/release-notes.mjs --out release/notes.md # custom location
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const version = pkg.version;
const changelog = readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8');

function fail(message) {
  console.error(`\nЗаметки не собраны: ${message}`);
  process.exit(1);
}

let out = join(ROOT, 'release', `RELEASE_NOTES-${version}.md`);
const argv = process.argv.slice(2);
for (let i = 0; i < argv.length; i += 1) {
  if (argv[i] === '--out') {
    const value = argv[++i];
    if (!value) fail('после --out нужен путь');
    out = resolve(ROOT, value);
  } else if (argv[i] === '--help' || argv[i] === '-h') {
    console.log('node tools/release-notes.mjs [--out file]');
    process.exit(0);
  } else {
    fail(`неизвестный аргумент: ${argv[i]}`);
  }
}

const versions = [...changelog.matchAll(/^## \[([^\]]+)\]/gm)].map((match) => match[1]);
if (!versions.includes(version)) fail(`в CHANGELOG.md нет раздела ## [${version}]`);

const marker = `## [${version}]`;
const start = changelog.indexOf(marker);
const lineEnd = changelog.indexOf('\n', start);
const heading = changelog.slice(start, lineEnd === -1 ? undefined : lineEnd);
const after = changelog.slice(lineEnd === -1 ? start + marker.length : lineEnd + 1);
const nextSection = /^## \[/m.exec(after);
const body = (nextSection ? after.slice(0, nextSection.index) : after).trim();
const date = /(\d{4}-\d{2}-\d{2})/.exec(heading)?.[1] ?? '';

const previous = versions.find((candidate) => candidate !== version);
const repo = String(pkg.repository?.url ?? '')
  .replace(/^git\+/, '')
  .replace(/\.git$/, '');
const lines = [`# Motion Reel Studio ${version}${date ? ` — ${date}` : ''}`, '', body, ''];
lines.push('**Живая версия:** https://wwewtech.github.io/motion-reel-studio/');
if (previous && repo) {
  lines.push(`**Полный список изменений:** ${repo}/compare/v${previous}...v${version}`);
}

mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, `${lines.join('\n')}\n`, 'utf8');
console.log(`Заметки релиза: ${out}`);
