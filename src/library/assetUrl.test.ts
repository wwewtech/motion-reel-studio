import { test } from 'vitest';
import assert from 'node:assert/strict';
import { assetUrl, basePath, normalizeBase, rewriteAssetUrls } from './assetUrl';
import { rewriteAssetUrlsWith } from './assetUrlCore';

const PAGES_BASE = '/motion-reel-studio/';

test('normalizeBase keeps exactly one trailing slash', () => {
  assert.equal(normalizeBase(''), '/');
  assert.equal(normalizeBase('/'), '/');
  assert.equal(normalizeBase('/motion-reel-studio'), '/motion-reel-studio/');
  assert.equal(normalizeBase('/motion-reel-studio/'), '/motion-reel-studio/');
});

test('assetUrl prefixes local assets and leaves other URLs alone', () => {
  assert.equal(assetUrl('/assets/lobe-icons/openai.svg', '/'), '/assets/lobe-icons/openai.svg');
  assert.equal(
    assetUrl('/assets/lobe-icons/openai.svg', PAGES_BASE),
    '/motion-reel-studio/assets/lobe-icons/openai.svg',
  );
  assert.equal(
    assetUrl('/assets/lobe-icons/openai.svg', '/motion-reel-studio'),
    `${PAGES_BASE}assets/lobe-icons/openai.svg`,
  );
  // Already-prefixed values are not doubled.
  assert.equal(
    assetUrl('/motion-reel-studio/assets/lobe-icons/openai.svg', PAGES_BASE),
    '/motion-reel-studio/assets/lobe-icons/openai.svg',
  );
  assert.equal(
    assetUrl('https://example.test/assets/x.svg', PAGES_BASE),
    'https://example.test/assets/x.svg',
  );
  assert.equal(assetUrl('/favicon.svg', PAGES_BASE), '/favicon.svg');
});

test('basePath prefixes root-absolute files while leaving external URLs alone', () => {
  assert.equal(basePath('/favicon.svg', '/'), '/favicon.svg');
  assert.equal(basePath('/site.webmanifest', PAGES_BASE), '/motion-reel-studio/site.webmanifest');
  assert.equal(
    basePath('/motion-reel-studio/favicon.svg', PAGES_BASE),
    '/motion-reel-studio/favicon.svg',
  );
  assert.equal(basePath('https://example.test/x', PAGES_BASE), 'https://example.test/x');
  assert.equal(basePath('//cdn.example.test/x', PAGES_BASE), '//cdn.example.test/x');
});

test('rewriteAssetUrls updates paths embedded in snippets and is idempotent', () => {
  const snippet =
    '<LeaderQuoteCard avatar="/assets/leaders/sam-altman.jpg" icon="/assets/lobe-icons/openai.svg" />';
  const expected =
    '<LeaderQuoteCard avatar="/motion-reel-studio/assets/leaders/sam-altman.jpg" icon="/motion-reel-studio/assets/lobe-icons/openai.svg" />';
  assert.equal(rewriteAssetUrls(snippet, PAGES_BASE), expected);
  assert.equal(rewriteAssetUrls(expected, PAGES_BASE), expected);
  assert.equal(rewriteAssetUrls(snippet, '/'), snippet);
  // An external URL that happens to contain /assets/ keeps its origin.
  assert.equal(
    rewriteAssetUrls('<a href="https://example.test/assets/doc.md">docs</a>', PAGES_BASE),
    '<a href="https://example.test/assets/doc.md">docs</a>',
  );
  // Text mentions of the source folder follow the deployed path too.
  assert.equal(
    rewriteAssetUrls('Путь к портрету из /assets/leaders/.', PAGES_BASE),
    'Путь к портрету из /motion-reel-studio/assets/leaders/.',
  );
});

test('the pure core used by the build config matches the runtime helper', () => {
  const text = '<img src="/assets/leaders/sam-altman.jpg" />';
  assert.equal(rewriteAssetUrlsWith(text, PAGES_BASE), rewriteAssetUrls(text, PAGES_BASE));
  assert.equal(rewriteAssetUrlsWith(text, '/'), text);
  assert.equal(
    rewriteAssetUrlsWith('https://example.test/assets/x.svg', PAGES_BASE),
    'https://example.test/assets/x.svg',
  );
});
