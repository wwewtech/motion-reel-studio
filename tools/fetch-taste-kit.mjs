#!/usr/bin/env node
/**
 * Fetches the parts of taste-skill that are not vendored into this repository.
 *
 *   node tools/fetch-taste-kit.mjs            # clone upstream into .taste-skill-cache
 *   node tools/fetch-taste-kit.mjs photos     # copy one folder into skills/taste-skill/assets
 *
 * The vendored copy is never overwritten.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, cpSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const UPSTREAM = 'https://github.com/Leonxlnx/taste-skill.git';
const COMMIT = 'bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const cache = join(root, '.taste-skill-cache');
const skillDir = join(root, 'skills', 'taste-skill');

function clone() {
  if (existsSync(join(cache, 'skills', 'taste-skill'))) {
    console.log('cache present:', cache);
    return;
  }
  mkdirSync(cache, { recursive: true });
  console.log('cloning', UPSTREAM, '…');
  execFileSync('git', ['clone', '--depth', '1', UPSTREAM, cache], { stdio: 'inherit' });
}

function copyFolder(name) {
  const from = join(cache, 'skills', 'taste-skill', 'assets', name);
  const to = join(skillDir, 'assets', name);
  if (!existsSync(from)) {
    console.error('not in upstream:', name);
    process.exitCode = 1;
    return;
  }
  mkdirSync(dirname(to), { recursive: true });
  cpSync(from, to, { recursive: true, force: true });
  console.log('copied', name, '->', to);
}

clone();

const requested = process.argv.slice(2);
if (requested.length === 0) {
  console.log('upstream cached at', cache);
  console.log('copy a folder with: node tools/fetch-taste-kit.mjs <name>');
} else {
  for (const name of requested) copyFolder(name);
}

console.log('upstream commit:', COMMIT);
