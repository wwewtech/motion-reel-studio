import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { SceneDef } from '../../motion/timeline';
import { formatFrameTimecode, type ReelConfig, type TargetFps } from '../../motion/reels';
import { useLocale } from '../../ui/locale';
import { localize } from '../../i18n/localize';

interface TransportBarProps {
  reel: ReelConfig;
  currentTime: number;
  isPlaying: boolean;
  playbackRate: number;
  targetFps: TargetFps;
  measuredFps: number | null;
  isMuted: boolean;
  volume: number;
  activeScene: SceneDef;
  lastSfxLabel: string;
  onTogglePlay: () => void;
  onSeek: (time: number) => void;
  onStepFrame: (delta: number) => void;
  onPrevScene: () => void;
  onNextScene: () => void;
  onRestart: () => void;
  onChangeRate: (rate: number) => void;
  onChangeFps: (fps: TargetFps) => void;
  onToggleMute: () => void;
  onChangeVolume: (vol: number) => void;
}

const RATES = [0.5, 1, 1.25, 1.5] as const;
const FPS_OPTIONS: TargetFps[] = [30, 60, 120];

export const TransportBar: React.FC<TransportBarProps> = ({
  reel,
  currentTime,
  isPlaying,
  playbackRate,
  targetFps,
  measuredFps,
  isMuted,
  volume,
  activeScene,
  lastSfxLabel,
  onTogglePlay,
  onSeek,
  onStepFrame,
  onPrevScene,
  onNextScene,
  onRestart,
  onChangeRate,
  onChangeFps,
  onToggleMute,
  onChangeVolume,
}) => {
  const { locale, t } = useLocale();
  const pct = (currentTime / reel.duration) * 100;
  const stepResolution = Number((1 / targetFps).toFixed(4));

  return (
    <div className="w-full bg-ground border-t border-line px-4 sm:px-6 py-3 shrink-0">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-3">
        {/* Timeline: scene cuts and sound cues under a scrubbable track */}
        <div className="timeline">
          <div className="timeline__track">
            <div className="timeline__played" style={{ width: `${pct.toFixed(3)}%` }} />
            {reel.scenes.slice(1).map((scene) => (
              <span
                key={scene.id}
                style={{ left: `${((scene.start / reel.duration) * 100).toFixed(3)}%` }}
                className="timeline__cut"
              />
            ))}
          </div>

          {reel.cues.map((cue) => (
            <span
              key={cue.id}
              style={{ left: `${((cue.time / reel.duration) * 100).toFixed(3)}%` }}
              data-played={currentTime >= cue.time}
              className="timeline__cue"
            />
          ))}

          <div
            style={{ left: `${pct.toFixed(3)}%` }}
            className="timeline__playhead"
            aria-hidden="true"
          />

          <input
            type="range"
            min={0}
            max={reel.duration}
            step={stepResolution}
            value={currentTime}
            aria-label={t('transport.timeline')}
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="timeline__input"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Playback, one-frame stepping, SMPTE timecode */}
          <div className="flex items-center flex-wrap gap-1.5 min-w-0">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? t('transport.pause') : t('transport.play')}
              className="btn btn--primary w-9 h-9 px-0 rounded-md"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 fill-current" />
              ) : (
                <Play className="w-4 h-4 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={onPrevScene}
              aria-label={t('transport.prevScene')}
              title={`${t('transport.prevScene')} — [`}
              className="btn btn--icon"
            >
              <SkipBack className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onStepFrame(-1)}
              aria-label={`${t('transport.stepBack')} (${t('transport.frameSeconds', { fps: targetFps })})`}
              title={`${t('transport.stepBack')} — ,`}
              className="btn btn--icon"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onStepFrame(1)}
              aria-label={`${t('transport.stepForward')} (${t('transport.frameSeconds', { fps: targetFps })})`}
              title={`${t('transport.stepForward')} — .`}
              className="btn btn--icon"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onNextScene}
              aria-label={t('transport.nextScene')}
              title={`${t('transport.nextScene')} — ]`}
              className="btn btn--icon"
            >
              <SkipForward className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onRestart}
              aria-label={t('transport.restart')}
              title={t('transport.restart')}
              className="btn btn--icon"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <div className="timecode ml-1 sm:ml-2 flex items-baseline">
              <span>{formatFrameTimecode(currentTime, reel.duration, targetFps)}</span>
              <span className="timecode__total mx-1.5">/</span>
              <span className="timecode__total hidden sm:inline">
                {formatFrameTimecode(reel.duration, reel.duration, targetFps)}
              </span>
            </div>
          </div>

          {/* What is playing right now */}
          <div className="hidden xl:flex items-center gap-3 min-w-0 text-ui">
            <span className="text-ink truncate">{localize(locale, activeScene.title)}</span>
            <span className="font-mono text-micro text-ink-faint tnum shrink-0">
              {targetFps} fps
              {isPlaying && measuredFps ? ` · ${t('transport.onScreenHz')} ~${measuredFps} Hz` : ''}
            </span>
            {lastSfxLabel && <span className="text-accent truncate">{lastSfxLabel}</span>}
          </div>

          {/* Target FPS, playback rate, audio */}
          <div className="flex items-center flex-wrap gap-x-4 gap-y-2 shrink-0 max-w-full">
            <div className="segment" role="group" aria-label={t('transport.fps')}>
              {FPS_OPTIONS.map((fps) => (
                <button
                  key={fps}
                  type="button"
                  onClick={() => onChangeFps(fps)}
                  aria-pressed={targetFps === fps}
                  className="segment__item"
                >
                  {fps} fps
                </button>
              ))}
            </div>

            <div className="hidden sm:flex segment" role="group" aria-label={t('transport.rate')}>
              {RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeRate(r)}
                  aria-pressed={playbackRate === r}
                  className="segment__item"
                >
                  {r}×
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? t('transport.unmute') : t('transport.mute')}
                aria-pressed={isMuted}
                className="btn btn--icon"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                aria-label={t('transport.volume')}
                onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                className="w-16 accent-accent cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
