import { test } from 'vitest';
import assert from 'node:assert/strict';
import {
  SCENES,
  SOUND_CUES,
  TOTAL_DURATION,
  getSceneAtTime,
  getTriggeredCues,
  progressBetween,
  easeOutCubic,
  easeOutBack,
  formatTimecode,
  formatShortTime,
} from './timeline';

test('scenes cover 0 to TOTAL_DURATION contiguously with zero gaps or overlaps', () => {
  assert.equal(SCENES.length, 31);
  assert.equal(SCENES[0].start, 0);
  for (let i = 1; i < SCENES.length; i++) {
    assert.equal(
      SCENES[i].start,
      SCENES[i - 1].end,
      `Gap or overlap between scene ${SCENES[i - 1].id} and ${SCENES[i].id}`,
    );
    assert.ok(SCENES[i].end > SCENES[i].start, `Scene ${SCENES[i].id} has non-positive duration`);
  }
  assert.equal(SCENES[SCENES.length - 1].end, TOTAL_DURATION);
});

test('sound cues are monotonically sorted and within video bounds', () => {
  assert.ok(SOUND_CUES.length >= 90);
  for (let i = 0; i < SOUND_CUES.length; i++) {
    const cue = SOUND_CUES[i];
    assert.ok(cue.time >= 0 && cue.time <= TOTAL_DURATION, `Cue ${cue.id} out of range`);
    if (i > 0) {
      assert.ok(
        cue.time >= SOUND_CUES[i - 1].time,
        `Cue ${cue.id} (${cue.time}) out of chronological order after ${SOUND_CUES[i - 1].id}`,
      );
    }
  }
});

test('getSceneAtTime resolves boundary timestamps accurately', () => {
  assert.equal(getSceneAtTime(0).id, 1);
  assert.equal(getSceneAtTime(2.79).id, 1);
  assert.equal(getSceneAtTime(2.8).id, 2);
  assert.equal(getSceneAtTime(41.5).id, 11);
  assert.equal(getSceneAtTime(157.87).id, 31);
  assert.equal(getSceneAtTime(200).id, 31);
});

test('getTriggeredCues triggers cues only on forward playback steps, never on big scrubs', () => {
  const cues = getTriggeredCues(6.05, 6.32);
  assert.deepEqual(
    cues.map((c) => c.id),
    ['s3-k1', 's3-k2', 's3-k3'],
  );
  // Large scrub jump should not blast accumulated SFX
  assert.deepEqual(getTriggeredCues(0, 10), []);
  // Reverse step should not fire cues
  assert.deepEqual(getTriggeredCues(6.5, 6.0), []);
});

test('interpolation and formatting helpers behave deterministically', () => {
  assert.equal(progressBetween(5, 10, 20), 0);
  assert.equal(progressBetween(15, 10, 20), 0.5);
  assert.equal(progressBetween(25, 10, 20), 1);
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.ok(easeOutBack(0.7) > 1.0);
  assert.equal(formatTimecode(0), '00:00.0');
  assert.equal(formatTimecode(65.43), '01:05.4');
  assert.equal(formatShortTime(157.87), '02:37');
});
