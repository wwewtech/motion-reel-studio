import { test } from 'vitest';
import assert from 'node:assert/strict';
import { encodeWav } from './wav';

test('encodeWav writes a valid 16-bit mono PCM WAV header and data', () => {
  const samples = new Float32Array([0, 1, -1, 0.5]);
  const wav = encodeWav(samples, 48000);
  const view = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  const text = (offset: number, length: number) =>
    String.fromCharCode(...wav.subarray(offset, offset + length));

  assert.equal(text(0, 4), 'RIFF');
  assert.equal(text(8, 4), 'WAVE');
  assert.equal(text(12, 4), 'fmt ');
  assert.equal(view.getUint32(4, true), wav.length - 8);
  assert.equal(view.getUint16(20, true), 1);
  assert.equal(view.getUint16(22, true), 1);
  assert.equal(view.getUint32(24, true), 48000);
  assert.equal(view.getUint16(34, true), 16);
  assert.equal(text(36, 4), 'data');
  assert.equal(view.getUint32(40, true), samples.length * 2);
  assert.equal(view.getInt16(44, true), 0);
  assert.equal(view.getInt16(46, true), 32767);
  assert.equal(view.getInt16(48, true), -32767);
  assert.equal(view.getInt16(50, true), 16384);
  assert.equal(wav.length, 44 + samples.length * 2);
});

test('encodeWav clamps samples outside -1..1', () => {
  const wav = encodeWav(new Float32Array([2, -2]), 8000);
  const view = new DataView(wav.buffer, wav.byteOffset, wav.byteLength);
  assert.equal(view.getInt16(44, true), 32767);
  assert.equal(view.getInt16(46, true), -32767);
});
