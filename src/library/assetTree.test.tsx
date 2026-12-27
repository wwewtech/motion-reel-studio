// @vitest-environment jsdom
import React from 'react';
import { test } from 'vitest';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { withBaseAssets } from './assetTree';

const PAGES_BASE = '/motion-reel-studio/';

/** Renders its props as JSON so object/array values survive static rendering. */
function Probe(props: Record<string, unknown>): React.ReactElement {
  return React.createElement('pre', null, JSON.stringify(props));
}

test('rewrites asset props inside nested preview trees, including arrays and objects', () => {
  const tree = React.createElement(
    'div',
    { 'data-testid': 'preview' },
    React.createElement('img', { src: '/assets/lobe-icons/openai.svg', alt: 'OpenAI' }),
    React.createElement('div', {
      style: { backgroundImage: 'url(/assets/logo-history/ibm-1947.svg)' },
    }),
    React.createElement(Probe, {
      data: {
        items: [
          { icon: '/assets/social-icons/x-official.svg' },
          { icon: 'https://example.test/a.svg' },
        ],
      },
    }),
  );
  const html = renderToStaticMarkup(withBaseAssets(tree, PAGES_BASE));
  assert.ok(html.includes(`${PAGES_BASE}assets/lobe-icons/openai.svg`));
  assert.ok(html.includes(`${PAGES_BASE}assets/logo-history/ibm-1947.svg`));
  assert.ok(html.includes(`${PAGES_BASE}assets/social-icons/x-official.svg`));
  assert.ok(html.includes('https://example.test/a.svg'));
  assert.ok(html.includes('data-testid="preview"'));
});

test('external URLs, copy text, children and data attributes stay untouched', () => {
  const tree = React.createElement(
    'p',
    { title: 'Текст', className: 'text-ink', 'data-src': '/assets/keep.svg' },
    'Путь /assets/leaders/ остаётся текстом',
    React.createElement('img', { src: '/assets/lobe-icons/openai.svg', alt: 'OpenAI' }),
  );
  const html = renderToStaticMarkup(withBaseAssets(tree, PAGES_BASE));
  assert.ok(html.includes('class="text-ink"'));
  assert.ok(html.includes('title="Текст"'));
  assert.ok(html.includes('data-src="/assets/keep.svg"'));
  assert.ok(html.includes('/assets/leaders/'));
  assert.ok(!html.includes(`${PAGES_BASE}assets/leaders/`));
  assert.ok(html.includes(`${PAGES_BASE}assets/lobe-icons/openai.svg`));
});
