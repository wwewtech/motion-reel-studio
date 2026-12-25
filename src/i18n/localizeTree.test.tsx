// @vitest-environment jsdom
import React from 'react';
import { beforeAll, test } from 'vitest';
import assert from 'node:assert/strict';
import { renderToStaticMarkup } from 'react-dom/server';
import { localizeTree } from './localizeTree';
import { ensureDataEn } from './localize';
import { DATA_EN } from './dataEn';

beforeAll(async () => {
  await ensureDataEn();
});

function render(node: React.ReactNode, locale: 'ru' | 'en'): string {
  return renderToStaticMarkup(React.createElement('div', null, localizeTree(node, locale)));
}

test('translates text children and copy props, leaving layout attributes alone', () => {
  const tree = React.createElement(
    'div',
    { className: 'flex items-center', title: 'Вступление' },
    React.createElement('span', { className: 'text-ink' }, 'Почему лимиты улетают'),
  );
  const html = render(tree, 'en');
  assert.ok(html.includes(DATA_EN['Почему лимиты улетают']));
  assert.ok(html.includes(DATA_EN['Вступление']));
  assert.ok(html.includes('class="flex items-center"'));
  assert.ok(html.includes('class="text-ink"'));
  assert.ok(!/[А-Яа-яЁё]/.test(html.replace(/[^<>]*>[^<>]*/g, '')));
});

test('translates strings inside array and object props of preview components', () => {
  const tree = React.createElement(
    'div',
    null,
    React.createElement(
      'ul',
      null,
      ['Собери', 'видео', 'в', '120 fps'].map((word) =>
        React.createElement('li', { key: word }, word),
      ),
    ),
    React.createElement(Probe, { words: ['Собери', 'видео', '120 fps'], speaker: 'Сэм Альтман' }),
    React.createElement(Probe, {
      messages: [
        { side: 'in', text: 'Собрал ролик?' },
        { side: 'out', text: 'Да, 120fps!' },
      ],
    }),
  );
  const html = render(tree, 'en');
  assert.ok(html.includes('Make'));
  assert.ok(html.includes('video'));
  assert.ok(html.includes('Sam Altman'));
  assert.ok(html.includes('Made the reel?'));
  assert.ok(html.includes('Yes, 120fps!'));
  assert.ok(!/[А-Яа-яЁё]/.test(html));
});

test('Russian output is untouched and unknown strings pass through', () => {
  const tree = React.createElement('p', { title: 'Вступление' }, 'Почему лимиты улетают');
  const ru = render(tree, 'ru');
  assert.ok(ru.includes('Почему лимиты улетают'));
  assert.ok(ru.includes('Вступление'));
  const unknown = render(React.createElement('p', null, 'Some product text'), 'en');
  assert.ok(unknown.includes('Some product text'));
});

function Probe(props: Record<string, unknown>): React.ReactElement {
  return React.createElement('span', null, JSON.stringify(props));
}
