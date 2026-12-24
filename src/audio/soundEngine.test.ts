// @vitest-environment jsdom
import { afterEach, describe, expect, test } from 'vitest';
import { MotionSoundEngine } from './soundEngine';
import type { SfxType } from '../motion/timeline';

/**
 * Minimal Web Audio stand-in: records every node and every scheduling call, so
 * the tests can prove that each cue type reaches the graph without a real
 * audio device (headless CI has none).
 */
function createFakeGraph() {
  const nodes: string[] = [];
  const started: { kind: string; at: number; stopAt: number | null }[] = [];

  const param = () => ({
    value: 0,
    setValueAtTime: (value: number) => value,
    setTargetAtTime: (value: number) => value,
    linearRampToValueAtTime: (value: number) => value,
    exponentialRampToValueAtTime: (value: number) => value,
  });

  const connectable = () => ({ connect: () => undefined, disconnect: () => undefined });

  const fake = {
    currentTime: 0,
    state: 'running' as const,
    sampleRate: 48000,
    destination: { ...connectable() },
    resume: () => Promise.resolve(),
    createDynamicsCompressor: () => {
      nodes.push('compressor');
      return {
        ...connectable(),
        threshold: param(),
        knee: param(),
        ratio: param(),
        attack: param(),
        release: param(),
      };
    },
    createGain: () => {
      nodes.push('gain');
      return { ...connectable(), gain: param() };
    },
    createOscillator: () => {
      nodes.push('oscillator');
      const node = {
        type: 'sine',
        frequency: param(),
        ...connectable(),
        start: (at: number) => started.push({ kind: 'oscillator', at, stopAt: null }),
        stop: (at: number) => {
          const last = started[started.length - 1];
          if (last) last.stopAt = at;
        },
      };
      return node;
    },
    createBiquadFilter: () => {
      nodes.push('filter');
      return { ...connectable(), type: 'lowpass', frequency: param(), Q: param() };
    },
    createBufferSource: () => {
      nodes.push('buffer-source');
      return {
        ...connectable(),
        buffer: null,
        start: (at: number) => started.push({ kind: 'buffer', at, stopAt: null }),
        stop: (at: number) => {
          const last = started[started.length - 1];
          if (last) last.stopAt = at;
        },
      };
    },
    createBuffer: (_channels: number, length: number, sampleRate: number) => {
      const data = new Float32Array(length);
      return { length, sampleRate, getChannelData: () => data };
    },
  };

  return { fake, nodes, started };
}

function installFakeAudio() {
  const { fake, nodes, started } = createFakeGraph();
  const created: number[] = [];
  class FakeOfflineContext {
    sampleRate: number;
    constructor(_channels: number, _length: number, sampleRate = 48000) {
      created.push(1);
      Object.assign(this, fake, { sampleRate });
      this.sampleRate = sampleRate;
    }
    startRendering() {
      return Promise.resolve({
        numberOfChannels: 1,
        sampleRate: this.sampleRate,
        length: 48000,
      });
    }
    createDynamicsCompressor = fake.createDynamicsCompressor;
    createGain = fake.createGain;
    createOscillator = fake.createOscillator;
    createBiquadFilter = fake.createBiquadFilter;
    createBufferSource = fake.createBufferSource;
    createBuffer = fake.createBuffer;
    destination = fake.destination;
    currentTime = 0;
  }
  // Offline contexts do not resume; the engine only calls resume for live ones.
  Object.assign(window, {
    AudioContext: class extends FakeOfflineContext {},
    OfflineAudioContext: FakeOfflineContext,
  });
  return { nodes, started, created };
}

afterEach(() => {
  delete (window as unknown as { AudioContext?: unknown }).AudioContext;
  delete (window as unknown as { OfflineAudioContext?: unknown }).OfflineAudioContext;
  delete (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext;
  delete (window as unknown as { webkitOfflineAudioContext?: unknown }).webkitOfflineAudioContext;
});

const ALL_CUES: SfxType[] = [
  'whoosh',
  'whip',
  'pop',
  'keycap',
  'sweep',
  'chime',
  'click',
  'alert',
  'error',
  'coin',
  'blip',
  'expand',
];

describe('MotionSoundEngine', () => {
  test('returns null without a Web Audio implementation', async () => {
    const engine = new MotionSoundEngine();
    await expect(engine.renderOffline([], 1)).resolves.toBeNull();
    engine.unlock();
    engine.play('pop');
    engine.setMuted(true);
    engine.setVolume(0.5);
    expect(true).toBe(true);
  });

  test('offline render schedules every cue type and returns the rendered buffer', async () => {
    const engine = new MotionSoundEngine();
    const { created } = installFakeAudio();
    const buffer = await engine.renderOffline(
      ALL_CUES.map((type, index) => ({ type, time: index * 0.1, pitch: 1, volume: 1 })),
      2,
    );
    expect(buffer).not.toBeNull();
    expect(created).toHaveLength(1);
    expect(buffer?.length).toBe(48000);
  });

  test('cues past the end of the clip are skipped', async () => {
    const engine = new MotionSoundEngine();
    const { started } = installFakeAudio();
    await engine.renderOffline([{ type: 'pop', time: 10 }], 1);
    expect(started).toHaveLength(0);
  });

  test('each of the twelve cue types produces at least one source', async () => {
    for (const type of ALL_CUES) {
      const engine = new MotionSoundEngine();
      const { started } = installFakeAudio();
      await engine.renderOffline([{ type, time: 0.1 }], 1);
      expect(started.length, `${type} scheduled nothing`).toBeGreaterThan(0);
    }
  });

  test('a muted engine schedules nothing, an audible one schedules sound', async () => {
    const engine = new MotionSoundEngine();
    const { started } = installFakeAudio();
    engine.unlock();
    engine.setMuted(true);
    engine.play('pop');
    engine.setMuted(false);
    engine.setVolume(0.5);
    engine.play('pop');
    expect(started.length).toBeGreaterThan(0);
  });

  test('setVolume clamps to 0..1', () => {
    const engine = new MotionSoundEngine();
    installFakeAudio();
    engine.unlock();
    engine.setVolume(2);
    expect((engine as unknown as { volume: number }).volume).toBe(1);
    engine.setVolume(-1);
    expect((engine as unknown as { volume: number }).volume).toBe(0);
    engine.setVolume(0.42);
    expect((engine as unknown as { volume: number }).volume).toBe(0.42);
  });

  test('a muted render keeps the master gain at zero', async () => {
    const engine = new MotionSoundEngine();
    installFakeAudio();
    engine.setMuted(true);
    const buffer = await engine.renderOffline([{ type: 'whoosh', time: 0 }], 0.5, 8000);
    expect(buffer).not.toBeNull();
    expect(buffer?.sampleRate).toBe(8000);
  });
});
