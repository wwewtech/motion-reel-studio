import { test } from 'vitest';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  countOpenUiFacet,
  filterOpenUi,
  formatOpenUiDuration,
  openUiGuideUrl,
  openUiPosterUrl,
  OPEN_UI_COMMIT,
  parseOpenUiCatalog,
  type OpenUiCatalog,
  type OpenUiEntry,
} from './openUiCatalog';

/** Node-only: reads the shipped static index straight from public/. */
function readOpenUiCatalogFromDisk(): OpenUiCatalog {
  const path = 'public/assets/open-ui/catalog.json';
  return parseOpenUiCatalog(JSON.parse(readFileSync(path, 'utf8')));
}

const sample: OpenUiEntry[] = [
  {
    ref: '1641945550',
    section: 'shots',
    title: 'Bevel Personality Picker Dark Mode Interaction',
    app: 'Bevel',
    category: 'Health & Fitness',
    tags: ['Carousel', 'Onboarding', 'Swipe'],
    poster: 'https://example.test/poster.png',
    video: 'https://example.test/video.mp4',
    duration: 13.716667,
    size: '2160x2160',
  },
  {
    ref: '3429453705',
    section: 'appsites',
    title: 'Melike Turgut Snow Wipe Gesture Animation',
    app: 'Melike Turgut',
    category: null,
    tags: [],
    poster: 'https://example.test/poster2.png',
    video: 'https://example.test/video2.mp4',
    duration: 15.3,
    size: '2160x2160',
  },
  {
    ref: '4425726747',
    section: 'motion',
    title: 'LG Electronics by Wolff Olins',
    app: 'LG Electronics',
    category: null,
    tags: ['3D', 'Logo', 'Identity'],
    poster: 'https://example.test/poster3.png',
    video: 'https://example.test/video3.mp4',
    duration: 11.9,
    size: '1920x1920',
  },
];

test('the shipped Open UI index matches the pinned upstream revision and is complete', () => {
  const catalog = readOpenUiCatalogFromDisk();
  assert.equal(catalog.commit, OPEN_UI_COMMIT);
  assert.equal(catalog.schema, 'open-ui-index/1');
  assert.equal(catalog.entries.length, 2475);
  assert.equal(
    catalog.entries.reduce((sum, entry) => sum + 1, 0),
    Object.values(catalog.counts).reduce((a, b) => a + b, 0),
  );
  assert.equal(catalog.counts.shots, 2177);
  assert.equal(catalog.counts.appsites, 99);
  assert.equal(catalog.counts.motion, 199);
  assert.equal(new Set(catalog.entries.map((entry) => entry.ref)).size, catalog.entries.length);
});

test('every Open UI entry has a reference code, title, app and both media links', () => {
  const { entries } = readOpenUiCatalogFromDisk();
  for (const entry of entries) {
    assert.ok(entry.ref.length >= 6, `bad ref: ${JSON.stringify(entry)}`);
    assert.ok(entry.title.trim().length > 0, `no title: ${entry.ref}`);
    assert.ok(entry.app.trim().length > 0, `no app: ${entry.ref}`);
    assert.match(entry.poster, /^https:\/\//, `poster not https: ${entry.ref}`);
    assert.match(entry.video, /^https:\/\//, `video not https: ${entry.ref}`);
    assert.ok(Array.isArray(entry.tags), `tags: ${entry.ref}`);
  }
});

test('filterOpenUi searches title, app, category and tags with every token', () => {
  assert.equal(filterOpenUi(sample, { query: 'bevel picker' }).length, 1);
  assert.equal(filterOpenUi(sample, { query: 'PICKER' }).length, 1);
  assert.equal(filterOpenUi(sample, { query: 'health' }).length, 1);
  assert.equal(filterOpenUi(sample, { query: 'onboarding swipe' }).length, 1);
  assert.equal(filterOpenUi(sample, { query: 'onboarding snow' }).length, 0);
  assert.equal(filterOpenUi(sample, {}).length, 3);
});

test('filterOpenUi narrows by section, category and tag', () => {
  assert.equal(filterOpenUi(sample, { section: 'appsites' }).length, 1);
  assert.equal(filterOpenUi(sample, { section: 'all' }).length, 3);
  assert.equal(filterOpenUi(sample, { tag: 'Logo' }).length, 1);
  assert.equal(filterOpenUi(sample, { category: 'Health & Fitness' }).length, 1);
  assert.equal(filterOpenUi(sample, { category: 'Games' }).length, 0);
  assert.equal(filterOpenUi(sample, { section: 'motion', tag: 'Logo' }).length, 1);
});

test('countOpenUiFacet orders by frequency then value and skips empty values', () => {
  const tags = countOpenUiFacet(sample, 'tag');
  assert.deepEqual(tags[0], { value: '3D', count: 1 });
  assert.equal(tags.length, 6);
  assert.equal(countOpenUiFacet(sample, 'category').length, 1);
  assert.equal(countOpenUiFacet(sample, 'app').length, 3);
});

test('the catalogue ships a separate details file with descriptions and prompts', () => {
  const catalog = readOpenUiCatalogFromDisk();
  const details = JSON.parse(readFileSync('public/assets/open-ui/details.json', 'utf8')) as {
    schema: string;
    commit: string;
    details: Record<string, { slug: string; short: string; long: string; prompt: string }>;
  };
  assert.equal(details.schema, 'open-ui-details/1');
  assert.equal(details.commit, OPEN_UI_COMMIT);
  assert.equal(Object.keys(details.details).length, catalog.entries.length);
  assert.equal('details' in catalog.entries[0], false, 'index must stay lean');
  const withPrompt = Object.values(details.details).filter((item) => item.prompt.length > 0);
  assert.ok(withPrompt.length > 1500, 'most app shots carry an agent prompt');
  for (const entry of catalog.entries) {
    const item = details.details[entry.ref];
    assert.ok(item, `no details for ${entry.ref}`);
    assert.ok(item.short.length > 0, `empty short description for ${entry.ref}`);
    assert.ok(item.slug.length > 0, `empty slug for ${entry.ref}`);
  }
});

test('guide links and durations are stable', () => {
  assert.equal(
    openUiGuideUrl('1641945550'),
    `https://raw.githubusercontent.com/21ar/open-ui/${OPEN_UI_COMMIT}/guides/references/1641945550/DESIGN.md`,
  );
  assert.equal(formatOpenUiDuration(13.716667), '13.7 с');
  assert.equal(formatOpenUiDuration(103.3), '1:43');
  assert.equal(formatOpenUiDuration(null), '');
});

test('grid posters are downscaled to webp, while unknown urls pass through', () => {
  const poster =
    'https://video.gumlet.io/66b49d08225b7b88f78b7b44/6b005ebbc442db95b94578e3/thumbnail-1-0.png?width=800';
  assert.equal(
    openUiPosterUrl(poster, 480),
    'https://video.gumlet.io/66b49d08225b7b88f78b7b44/6b005ebbc442db95b94578e3/thumbnail-1-0.png?width=480&format=webp',
  );
  assert.equal(openUiPosterUrl(poster, 320).endsWith('format=webp'), true);
  assert.equal(openUiPosterUrl('', 480), '');
  assert.equal(openUiPosterUrl('data:image/png;base64,AAAA', 480), 'data:image/png;base64,AAAA');
  assert.equal(openUiPosterUrl('not a url', 480), 'not a url');
});
