import { test } from 'vitest';
import assert from 'node:assert/strict';
import { shouldHandleShortcut } from './shortcuts';

test('shortcuts are disabled in the library and while a dialog is open', () => {
  assert.equal(shouldHandleShortcut({ view: 'library', tagName: 'BODY', code: 'Space' }), false);
  assert.equal(shouldHandleShortcut({ view: 'library', tagName: 'BODY', code: 'KeyC' }), false);
  assert.equal(
    shouldHandleShortcut({ view: 'player', tagName: 'BODY', code: 'Space', dialogOpen: true }),
    false,
  );
});

test('shortcuts ignore modifiers, contenteditable and text entry', () => {
  for (const modifier of [{ ctrlKey: true }, { metaKey: true }, { altKey: true }] as const) {
    assert.equal(
      shouldHandleShortcut({ view: 'player', tagName: 'BODY', code: 'KeyC', ...modifier }),
      false,
    );
  }
  assert.equal(
    shouldHandleShortcut({ view: 'player', tagName: 'DIV', code: 'Space', contentEditable: true }),
    false,
  );
  for (const tag of ['INPUT', 'TEXTAREA', 'SELECT', 'input']) {
    assert.equal(shouldHandleShortcut({ view: 'player', tagName: tag, code: 'KeyC' }), false);
    assert.equal(shouldHandleShortcut({ view: 'player', tagName: tag, code: 'Space' }), false);
  }
});

test('Space is left to focused buttons and links, other keys still seek', () => {
  for (const tag of ['BUTTON', 'button', 'A', 'summary', 'OPTION']) {
    assert.equal(shouldHandleShortcut({ view: 'player', tagName: tag, code: 'Space' }), false);
    assert.equal(shouldHandleShortcut({ view: 'player', tagName: tag, code: 'ArrowRight' }), true);
  }
});

test('plain keys and Space on the page body reach the player', () => {
  assert.equal(shouldHandleShortcut({ view: 'player', tagName: 'BODY', code: 'Space' }), true);
  assert.equal(shouldHandleShortcut({ view: 'compare', tagName: 'DIV', code: 'KeyC' }), true);
  assert.equal(shouldHandleShortcut({ view: 'scenes', tagName: 'DIV', code: 'ArrowLeft' }), true);
  assert.equal(shouldHandleShortcut({ view: 'player', code: 'KeyM' }), true);
});
