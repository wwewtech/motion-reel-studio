import type { SoundCue, SfxType } from '../motion/timeline';

/**
 * Procedural Web Audio API sound-design synthesizer tailored for modern
 * motion graphics (whooshes, whip-pans, organic UI pops, glass keycaps,
 * harmonic chimes, progress sweeps, mechanical clicks, and coin shimmers).
 */
export class MotionSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private noiseBuffer: AudioBuffer | null = null;
  private muted = false;
  private volume = 0.78;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-14, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(18, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(6, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.14, this.ctx.currentTime);

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.muted ? 0 : this.volume, this.ctx.currentTime);

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.noiseBuffer = this.createNoiseBuffer(this.ctx);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /** 1.5s pink-ish noise bed, shared by the live engine and the offline renderer. */
  private createNoiseBuffer(ctx: BaseAudioContext): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = Math.floor(sampleRate * 1.5);
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.997 * b0 + white * 0.029;
      b1 = 0.985 * b1 + white * 0.032;
      b2 = 0.95 * b2 + white * 0.048;
      data[i] = (b0 + b1 + b2 + white * 0.14) * 0.65;
    }
    return buffer;
  }

  /**
   * Renders the reel's cue track to an AudioBuffer with an OfflineAudioContext.
   * Used by `npm run render` so the exported MP4 has sound; the live engine's
   * nodes are swapped in for the duration of the render and restored after.
   */
  public async renderOffline(
    cues: Pick<SoundCue, 'time' | 'type' | 'pitch' | 'volume'>[],
    duration: number,
    sampleRate = 48000,
  ): Promise<AudioBuffer | null> {
    if (typeof window === 'undefined') return null;
    const OfflineCtx =
      window.OfflineAudioContext ||
      (window as unknown as { webkitOfflineAudioContext?: typeof OfflineAudioContext })
        .webkitOfflineAudioContext;
    if (!OfflineCtx) return null;

    const ctx = new OfflineCtx(1, Math.max(1, Math.ceil(duration * sampleRate)), sampleRate);
    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-14, 0);
    compressor.knee.setValueAtTime(18, 0);
    compressor.ratio.setValueAtTime(6, 0);
    compressor.attack.setValueAtTime(0.003, 0);
    compressor.release.setValueAtTime(0.14, 0);
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(this.volume, 0);
    compressor.connect(masterGain);
    masterGain.connect(ctx.destination);

    const saved = {
      ctx: this.ctx,
      compressor: this.compressor,
      masterGain: this.masterGain,
      noiseBuffer: this.noiseBuffer,
    };
    this.ctx = ctx as unknown as AudioContext;
    this.compressor = compressor;
    this.masterGain = masterGain;
    this.noiseBuffer = this.createNoiseBuffer(ctx);
    try {
      for (const cue of cues) {
        if (cue.time >= duration) continue;
        this.schedule(
          cue.type,
          ctx as unknown as AudioContext,
          cue.time,
          cue.pitch ?? 1,
          cue.volume ?? 1,
        );
      }
      return await ctx.startRendering();
    } finally {
      this.ctx = saved.ctx;
      this.compressor = saved.compressor;
      this.masterGain = saved.masterGain;
      this.noiseBuffer = saved.noiseBuffer;
    }
  }

  public unlock(): void {
    this.ensureContext();
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(muted ? 0 : this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && !this.muted) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.02);
    }
  }

  public play(type: SfxType, pitch = 1, gainScale = 1): void {
    if (this.muted || this.volume <= 0.001) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.compressor) return;
    this.schedule(type, ctx, ctx.currentTime, pitch, gainScale);
  }

  /** Schedules one SFX at an absolute context time (live playback and offline render). */
  private schedule(
    type: SfxType,
    ctx: BaseAudioContext,
    now: number,
    pitch: number,
    gainScale: number,
  ): void {
    switch (type) {
      case 'whoosh':
        this.playWhoosh(ctx, now, pitch, gainScale, 0.34, 240, 2200, 1.8);
        break;
      case 'whip':
        this.playWhoosh(ctx, now, pitch, gainScale * 1.15, 0.22, 340, 4400, 2.8);
        this.playSubPunch(ctx, now + 0.03, 130 * pitch, 48, 0.16, 0.24 * gainScale);
        break;
      case 'pop':
        this.playPop(ctx, now, pitch, gainScale);
        break;
      case 'keycap':
        this.playKeycap(ctx, now, pitch, gainScale);
        break;
      case 'sweep':
        this.playSweep(ctx, now, pitch, gainScale);
        break;
      case 'chime':
        this.playChime(ctx, now, pitch, gainScale);
        break;
      case 'click':
        this.playClick(ctx, now, pitch, gainScale);
        break;
      case 'alert':
        this.playAlert(ctx, now, pitch, gainScale);
        break;
      case 'error':
        this.playError(ctx, now, pitch, gainScale);
        break;
      case 'coin':
        this.playCoin(ctx, now, pitch, gainScale);
        break;
      case 'blip':
        this.playBlip(ctx, now, pitch, gainScale);
        break;
      case 'expand':
        this.playExpand(ctx, now, pitch, gainScale);
        break;
    }
  }

  private playWhoosh(
    ctx: BaseAudioContext,
    now: number,
    pitch: number,
    gainScale: number,
    duration: number,
    fStart: number,
    fPeak: number,
    q: number,
  ): void {
    if (!this.noiseBuffer || !this.compressor) return;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(q, now);
    filter.frequency.setValueAtTime(fStart * pitch, now);
    filter.frequency.exponentialRampToValueAtTime(fPeak * pitch, now + duration * 0.42);
    filter.frequency.exponentialRampToValueAtTime(fStart * 0.7 * pitch, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.36 * gainScale, now + duration * 0.36);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    src.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    src.start(now);
    src.stop(now + duration + 0.03);
  }

  private playSubPunch(
    ctx: BaseAudioContext,
    now: number,
    fStart: number,
    fEnd: number,
    duration: number,
    level: number,
  ): void {
    if (!this.compressor) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(fStart, now);
    osc.frequency.exponentialRampToValueAtTime(fEnd, now + duration);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(level, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  private playPop(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(190 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(520 * pitch, now + 0.045);
    osc.frequency.exponentialRampToValueAtTime(280 * pitch, now + 0.11);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.24 * gainScale, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.14);
  }

  private playKeycap(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    // Warm marimba fundamental + glassy upper harmonic
    const base = 440 * pitch;
    const osc1 = ctx.createOscillator();
    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(base * 0.92, now);
    osc1.frequency.exponentialRampToValueAtTime(base, now + 0.025);

    const osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(base * 2.0, now);

    const g1 = ctx.createGain();
    g1.gain.setValueAtTime(0.0001, now);
    g1.gain.linearRampToValueAtTime(0.22 * gainScale, now + 0.008);
    g1.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.0001, now);
    g2.gain.linearRampToValueAtTime(0.09 * gainScale, now + 0.006);
    g2.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

    osc1.connect(g1);
    osc2.connect(g2);
    g1.connect(this.compressor);
    g2.connect(this.compressor);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.2);
    osc2.stop(now + 0.11);
  }

  private playSweep(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(660 * pitch, now + 0.26);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(600, now);
    filter.frequency.exponentialRampToValueAtTime(2400, now + 0.24);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.14 * gainScale, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.3);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);

    osc.start(now);
    osc.stop(now + 0.32);

    this.playWhoosh(ctx, now, pitch * 1.1, gainScale * 0.45, 0.25, 420, 1900, 2.2);
  }

  private playChime(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    const notes = [587.33 * pitch, 880 * pitch];
    notes.forEach((freq, idx) => {
      const t0 = now + idx * 0.045;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.18 * gainScale, t0 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.32);

      osc.connect(gain);
      gain.connect(this.compressor!);
      osc.start(t0);
      osc.stop(t0 + 0.35);
    });
  }

  private playClick(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    // Tactile key switch transient
    const osc = ctx.createOscillator();
    osc.type = 'square';
    osc.frequency.setValueAtTime(1400 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(320 * pitch, now + 0.025);

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1900 * pitch, now);
    filter.Q.setValueAtTime(1.5, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.28 * gainScale, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.045);

    this.playSubPunch(ctx, now, 180, 75, 0.04, 0.14 * gainScale);
  }

  private playAlert(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    // Crisp modern double-tick status switch
    [0, 0.07].forEach((offset, i) => {
      const t0 = now + offset;
      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      const f = (i === 0 ? 520 : 390) * pitch;
      osc.frequency.setValueAtTime(f, t0);
      osc.frequency.exponentialRampToValueAtTime(f * 0.85, t0 + 0.06);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.22 * gainScale, t0 + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.09);

      osc.connect(gain);
      gain.connect(this.compressor!);
      osc.start(t0);
      osc.stop(t0 + 0.11);
    });
  }

  private playError(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(175 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(112 * pitch, now + 0.22);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(680, now);
    filter.frequency.exponentialRampToValueAtTime(220, now + 0.22);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.22 * gainScale, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.26);
  }

  private playCoin(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    const freqs = [987.77 * pitch, 1318.51 * pitch];
    freqs.forEach((freq, i) => {
      const t0 = now + i * 0.032;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t0);

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(0.14 * gainScale, t0 + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.19);

      osc.connect(gain);
      gain.connect(this.compressor!);
      osc.start(t0);
      osc.stop(t0 + 0.21);
    });
  }

  private playBlip(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    if (!this.compressor) return;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(640 * pitch, now);
    osc.frequency.exponentialRampToValueAtTime(840 * pitch, now + 0.055);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12 * gainScale, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);

    osc.connect(gain);
    gain.connect(this.compressor);
    osc.start(now);
    osc.stop(now + 0.09);
  }

  private playExpand(ctx: BaseAudioContext, now: number, pitch: number, gainScale: number): void {
    this.playWhoosh(ctx, now, pitch * 0.9, gainScale * 0.65, 0.26, 260, 1450, 2.0);
    this.playPop(ctx, now + 0.04, pitch * 0.85, gainScale * 0.7);
  }
}

export const soundEngine = new MotionSoundEngine();
