#!/usr/bin/env node
/**
 * Collects every Russian string the interface can display from the catalogue
 * data modules, so the English overlay can be checked for completeness.
 *
 * Only fields that are rendered are collected: search tags for people and
 * file names in source labels stay as authored.
 *
 * Usage: node tools/i18n-coverage.mjs [--write]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const CYRILLIC = /[\u0400-\u04FF]/;

/** Field names per source file that end up on screen. */
const FIELD_FILES = {
  'src/motion/timeline.ts': ['title', 'chapterLabel', 'label'],
  'src/motion/reels.ts': ['title', 'chapterLabel', 'label', 'shortTitle', 'subtitle'],
  'src/library/componentRegistry.ts': ['title', 'description', 'whenToUse', 'avoidWhen', 'snippet'],
  'src/components/studio/StandardComponentsKit.tsx': ['title', 'description', 'snippet'],
  'src/components/studio/extraVideoAssets.tsx': ['title', 'description', 'snippet'],
  'src/library/iconCatalog.ts': ['title', 'label'],
  'src/library/lobeIconsData.ts': ['title', 'label'],
  'src/library/ecosystemIconsData.ts': ['title', 'label'],
  'src/library/socialIconsData.ts': ['title', 'label'],
  'src/library/modernAiIconsData.ts': ['title', 'label'],
  'src/library/logoHistoryData.ts': ['label', 'reason', 'brandName', 'years'],
};

/** Files where the data literals use double quotes (JSON extracts). */
const DOUBLE_QUOTED = new Set([
  'src/library/logoHistoryData.ts',
  'src/library/lobeIconsData.ts',
  'src/library/ecosystemIconsData.ts',
  'src/library/socialIconsData.ts',
  'src/library/modernAiIconsData.ts',
]);

function fieldLiterals(source, field, doubleQuoted) {
  const quote = doubleQuoted ? '"' : "'";
  const escaped = quote === '"' ? '\\"' : "\\'";
  // JSON extracts quote their keys too: `"years": "1976"`.
  const pattern = new RegExp(
    `['"]?\\b${field}['"]?\\s*:\\s*${quote}((?:[^${escaped}\\n]|\\\\.)*)${quote}`,
    'g',
  );
  return [...source.matchAll(pattern)].map((match) => match[1]);
}

function templateSnippets(source) {
  return [...source.matchAll(/snippet:\s*`([^`]*)`/g)].map((match) => match[1]);
}

function tagLiterals(source) {
  const blocks = [...source.matchAll(/tags:\s*\[([^\]]*)\]/g)].map((match) => match[1]);
  return blocks.flatMap((block) => [...block.matchAll(/'([^']*)'/g)].map((match) => match[1]));
}

function roleLiterals(source) {
  const block = source.match(/SCENE_ROLE_LABELS[^=]*=\s*\{([\s\S]*?)\};/);
  if (!block) return [];
  return [...block[1].matchAll(/:\s*'([^']*)'/g)].map((match) => match[1]);
}

export function collectDataStrings(root) {
  const found = new Set();
  const add = (values) => {
    for (const value of values) {
      if (value && CYRILLIC.test(value) && !value.includes('${')) found.add(value);
    }
  };

  for (const [file, fields] of Object.entries(FIELD_FILES)) {
    const source = readFileSync(path.join(root, file), 'utf8');
    const doubleQuoted = DOUBLE_QUOTED.has(file);
    for (const field of fields) add(fieldLiterals(source, field, doubleQuoted));
  }

  const registry = readFileSync(path.join(root, 'src/library/componentRegistry.ts'), 'utf8');
  add(templateSnippets(registry));
  add(tagLiterals(registry));
  add(roleLiterals(registry));

  for (const file of [
    'src/components/studio/StandardComponentsKit.tsx',
    'src/components/studio/extraVideoAssets.tsx',
  ]) {
    add(templateSnippets(readFileSync(path.join(root, file), 'utf8')));
  }

  return [...found].sort();
}

/** Parses `src/i18n/dataEn.ts` without compiling TypeScript. */
function readQuoted(source, start) {
  const quote = source[start];
  let value = '';
  let i = start + 1;
  while (i < source.length) {
    const char = source[i];
    if (char === '\\') {
      const next = source[i + 1];
      value += next === 'n' ? '\n' : next;
      i += 2;
      continue;
    }
    if (char === quote) return { value, next: i + 1 };
    value += char;
    i += 1;
  }
  throw new Error('unterminated string in dataEn.ts');
}

/**
 * Reads `src/i18n/dataEn.ts` without compiling TypeScript. Prettier may switch
 * any literal to double quotes, so the parser follows the actual delimiters
 * instead of matching single-quoted lines.
 */
export function readOverlay(root) {
  const source = readFileSync(path.join(root, 'src/i18n/dataEn.ts'), 'utf8');
  const entries = new Map();
  for (let i = 0; i < source.length; i += 1) {
    const char = source[i];
    let key;
    if (char === "'" || char === '"') {
      key = readQuoted(source, i);
    } else if (/[A-Za-z_$\u0400-\u04FF]/.test(char)) {
      // Prettier may drop quotes around identifier-like keys (e.g. `Авито`).
      const match = /^[A-Za-z0-9_$\u0400-\u04FF]+/.exec(source.slice(i));
      key = { value: match[0], next: i + match[0].length };
    } else {
      continue;
    }
    let j = key.next;
    while (/\s/.test(source[j] ?? '')) j += 1;
    if (source[j] !== ':') {
      i = key.next - 1;
      continue;
    }
    j += 1;
    while (/\s/.test(source[j] ?? '')) j += 1;
    const valueQuote = source[j];
    if (valueQuote !== "'" && valueQuote !== '"') {
      i = key.next - 1;
      continue;
    }
    const value = readQuoted(source, j);
    entries.set(key.value, value.value);
    i = value.next - 1;
  }
  return entries;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
  const all = collectDataStrings(root);
  const overlay = readOverlay(root);
  const missing = all.filter((s) => !overlay.has(s));
  const withCyrillic = all.filter((s) => overlay.has(s) && CYRILLIC.test(overlay.get(s)));
  console.log(`Всего русских строк в данных: ${all.length}`);
  console.log(`Переведено: ${all.length - missing.length}`);
  console.log(`Не переведено: ${missing.length}`);
  if (withCyrillic.length) console.log(`Перевод с кириллицей: ${withCyrillic.length}`);
  if (process.argv.includes('--write')) {
    writeFileSync(
      path.join(root, '.i18n-missing.json'),
      JSON.stringify(missing, null, 2) + '\n',
      'utf8',
    );
    console.log('Список: .i18n-missing.json');
  }
  process.exitCode = missing.length || withCyrillic.length ? 1 : 0;
}
