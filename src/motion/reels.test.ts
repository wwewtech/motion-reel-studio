import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  REELS,
  getReelById,
  getSceneInReel,
  getTriggeredCuesInReel,
  stepByFrames,
  formatFrameTimecode,
} from './reels';

test('all 4 reels have contiguous scenes covering 0 to duration with sorted cues', () => {
  assert.equal(REELS.length, 4);
  for (const reel of REELS) {
    assert.ok(reel.scenes.length >= 9, `${reel.id} should have at least 9 scenes`);
    assert.equal(reel.scenes[0].start, 0, `${reel.id} must start at 0`);
    for (let i = 1; i < reel.scenes.length; i++) {
      assert.equal(
        reel.scenes[i].start,
        reel.scenes[i - 1].end,
        `Gap or overlap in ${reel.id} between scene ${reel.scenes[i - 1].id} and ${reel.scenes[i].id}`,
      );
      assert.ok(reel.scenes[i].end > reel.scenes[i].start);
    }
    assert.equal(reel.scenes[reel.scenes.length - 1].end, reel.duration);

    for (let i = 0; i < reel.cues.length; i++) {
      const cue = reel.cues[i];
      assert.ok(
        cue.time >= 0 && cue.time <= reel.duration,
        `${reel.id} cue ${cue.id} out of bounds`,
      );
      if (i > 0) {
        assert.ok(cue.time >= reel.cues[i - 1].time, `${reel.id} cue ${cue.id} out of order`);
      }
    }
  }
});

test('120fps frame stepping advances by exact 1/120s increments and clamps to reel duration', () => {
  const step1 = stepByFrames(0, 1, 120, 103.3);
  assert.ok(Math.abs(step1 - 1 / 120) < 0.0001);
  const step120 = stepByFrames(0, 120, 120, 103.3);
  assert.equal(step120, 1);
  const clampedLow = stepByFrames(0, -5, 120, 103.3);
  assert.equal(clampedLow, 0);
  const clampedHigh = stepByFrames(103.3, 10, 120, 103.3);
  assert.ok(clampedHigh <= 103.3);
});

test('formatFrameTimecode formats 120fps 3-digit frames and 60fps 2-digit frames accurately', () => {
  assert.equal(formatFrameTimecode(0, 100, 120), '00:00:000');
  assert.equal(formatFrameTimecode(1.5, 100, 120), '00:01:060');
  assert.equal(formatFrameTimecode(1.5, 100, 60), '00:01:30');
  assert.equal(formatFrameTimecode(65.25, 100, 120), '01:05:030');
});

test('reel lookup, scene lookup, and cue triggering work across all reels', () => {
  const neon = getReelById('neon-audit');
  assert.equal(neon.id, 'neon-audit');
  assert.equal(getSceneInReel(neon, 12.5).id, 5);
  assert.equal(getSceneInReel(neon, 92.0).id, 18);
  const triggered = getTriggeredCuesInReel(neon, 16.45, 16.8);
  assert.deepEqual(
    triggered.map((c) => c.id),
    ['r2-12', 'r2-13', 'r2-14'],
  );
});
