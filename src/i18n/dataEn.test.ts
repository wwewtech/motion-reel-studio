import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DATA_EN } from './dataEn';
import { ensureDataEn, localize } from './localize';
import { collectDataStrings } from '../../tools/i18n-coverage.mjs';

const CYRILLIC = /[\u0400-\u04FF]/;

test('English overlay has a translation for every Russian string in the catalogue data', () => {
  const strings = collectDataStrings(process.cwd());
  assert.ok(strings.length > 700, `unexpectedly few strings: ${strings.length}`);
  const missing = strings.filter((text) => !(text in DATA_EN));
  assert.deepEqual(
    missing.slice(0, 20),
    [],
    `${missing.length} strings have no English translation`,
  );
});

test('no English translation is empty or still contains Cyrillic', () => {
  const offenders = Object.entries(DATA_EN).filter(
    ([, value]) => value.trim().length === 0 || CYRILLIC.test(value),
  );
  assert.deepEqual(offenders.slice(0, 20), []);
});

test('the overlay is loaded on demand and then localize swaps English in', async () => {
  assert.equal(localize('ru', 'Почему лимиты улетают'), 'Почему лимиты улетают');
  // Before the chunk arrives the Russian copy is kept, never blank.
  assert.equal(localize('en', 'Почему лимиты улетают'), 'Почему лимиты улетают');
  const overlay = await ensureDataEn();
  assert.equal(overlay, DATA_EN);
  assert.equal(localize('en', 'Почему лимиты улетают'), DATA_EN['Почему лимиты улетают']);
  assert.equal(localize('en', 'Not a catalogue string'), 'Not a catalogue string');
});

test('data overlay covers scene titles, cue labels, component metadata and logo eras', () => {
  const timelineSource = readFileSync('src/motion/timeline.ts', 'utf8');
  const reelSource = readFileSync('src/motion/reels.ts', 'utf8');
  for (const source of [timelineSource, reelSource]) {
    for (const field of ['title', 'chapterLabel', 'label']) {
      const values = [...source.matchAll(new RegExp(`\\b${field}: '([^']+)'`, 'g'))]
        .map((match) => match[1])
        .filter((value) => CYRILLIC.test(value));
      assert.ok(values.length > 0);
      for (const value of values) {
        assert.ok(value in DATA_EN, `missing translation for ${value}`);
      }
    }
  }
});
