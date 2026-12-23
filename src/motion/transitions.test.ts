import { test } from 'vitest';
import assert from 'node:assert/strict';
import { frameTransitionStyle } from './transitions';

test('frameTransitionStyle settles to a fully opaque, untransformed frame at progress 1', () => {
  for (const style of ['fadeBlur', 'whipLeft', 'whipRight', 'zoomBlur'] as const) {
    const settled = frameTransitionStyle(style, 1);
    assert.equal(settled.opacity, 1);
    assert.equal(settled.filter, 'blur(0.00px)');
    assert.ok(
      settled.transform === undefined ||
        settled.transform === 'scale(1.0000)' ||
        settled.transform === 'translate3d(0.00px, 0, 0)' ||
        settled.transform === 'translate3d(0, 0.00px, 0)',
      `${style} settled transform was ${settled.transform}`,
    );
  }
});

test('frameTransitionStyle starts transparent and clamps its progress', () => {
  for (const style of ['fadeBlur', 'whipLeft', 'whipRight', 'zoomBlur'] as const) {
    assert.equal(frameTransitionStyle(style, 0).opacity, 0);
    assert.equal(frameTransitionStyle(style, -5).opacity, 0);
    assert.equal(frameTransitionStyle(style, 5).opacity, 1);
  }
});

test('frameTransitionStyle is deterministic for the same time and style', () => {
  const a = frameTransitionStyle('zoomBlur', 0.37);
  const b = frameTransitionStyle('zoomBlur', 0.37);
  assert.deepEqual(a, b);
  assert.match(String(a.transform), /^scale\(0\.9\d+\)$/);
  assert.match(String(a.filter), /^blur\(\d+\.\d+px\)$/);
});
