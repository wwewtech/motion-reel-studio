import { test } from 'vitest';
import assert from 'node:assert/strict';
import { formatUrlTime, parseStudioUrl, serializeStudioUrl } from './studioUrl';

test('parses every part of the studio URL', () => {
  const state = parseStudioUrl('?reel=limits&t=12.6&mode=library&sub=openui&fps=60&ref=1641945550');
  assert.equal(state.reel, 'limits');
  assert.equal(state.time, 12.6);
  assert.equal(state.view, 'library');
  assert.equal(state.sub, 'openui');
  assert.equal(state.fps, 60);
  assert.equal(state.ref, '1641945550');
});

test('defaults to the player when mode is missing or unknown', () => {
  assert.equal(parseStudioUrl('').view, 'player');
  assert.equal(parseStudioUrl('?mode=wat').view, 'player');
  assert.equal(parseStudioUrl('?mode=compare').view, 'compare');
  assert.equal(parseStudioUrl('?mode=scenes').view, 'scenes');
});

test('drops values that cannot be trusted', () => {
  const state = parseStudioUrl('?t=abc&fps=61&mode=library&sub=nope');
  assert.equal(state.time, undefined);
  assert.equal(state.fps, undefined);
  assert.equal(state.sub, 'nope');
});

test('serialize omits defaults and keeps a player link short', () => {
  assert.equal(serializeStudioUrl({ view: 'player' }), '');
  assert.equal(
    serializeStudioUrl({ view: 'player', reel: 'neon-audit', time: 12.6, fps: 60 }),
    '?reel=neon-audit&t=12.6&fps=60',
  );
  assert.equal(
    serializeStudioUrl({ view: 'compare', reel: 'neon-audit', time: 12.6 }),
    '?reel=neon-audit&t=12.6&mode=compare',
  );
});

test('serialize encodes library sub-sections and the Open UI ref', () => {
  assert.equal(
    serializeStudioUrl({ view: 'library', sub: 'openui', ref: '1641945550' }),
    '?mode=library&sub=openui&ref=1641945550',
  );
  // `ref` is only meaningful in the library; it is still accepted elsewhere,
  // but the player never writes one.
  assert.equal(serializeStudioUrl({ view: 'player', sub: 'openui' }), '');
});

test('a parsed URL round-trips through serialize', () => {
  const query = '?reel=dual-review&t=3.25&mode=compare&fps=30';
  const state = parseStudioUrl(query);
  assert.equal(serializeStudioUrl(state), query);
  assert.deepEqual(parseStudioUrl(serializeStudioUrl(state)), state);
});

test('time is rounded to a millisecond and never negative', () => {
  assert.equal(formatUrlTime(12.6000000001), '12.6');
  assert.equal(formatUrlTime(12.3456789), '12.346');
  assert.equal(formatUrlTime(-3), '0');
  assert.equal(parseStudioUrl('?t=-3').time, -3);
});
