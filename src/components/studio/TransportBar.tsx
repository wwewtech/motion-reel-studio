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
  const pct = (currentTime / reel.duration) * 100;
  const stepResolution = Number((1 / targetFps).toFixed(4));

  return (
    <div className="w-full bg-[#111317] border-t border-white/[0.08] px-4 sm:px-6 py-2.5 shrink-0">
      <div className="max-w-[1440px] mx-auto flex flex-col gap-2">
        {/* Interactive timeline scrubber with scene cuts & SFX markers */}
        <div className="relative h-6 flex items-center group">
          <div className="w-full h-2 rounded-full bg-[#1e222a] relative overflow-hidden">
            <div
              style={{ width: `${pct.toFixed(3)}%` }}
              className="h-full bg-gradient-to-r from-[#E57A2E] to-[#F39644] rounded-full"
            />
            {reel.scenes.slice(1).map((scene) => (
              <span
                key={scene.id}
                style={{ left: `${((scene.start / reel.duration) * 100).toFixed(3)}%` }}
                className="absolute top-0 bottom-0 w-[1px] bg-black/55 pointer-events-none"
              />
            ))}
          </div>

          <div className="absolute inset-x-0 bottom-0 h-[4px] pointer-events-none">
            {reel.cues.map((cue) => (
              <span
                key={cue.id}
                style={{ left: `${((cue.time / reel.duration) * 100).toFixed(3)}%` }}
                className={`absolute bottom-0 w-[2px] h-[3px] rounded-full ${
                  currentTime >= cue.time ? 'bg-[#ED8839]/75' : 'bg-white/15'
                }`}
              />
            ))}
          </div>

          <div
            style={{ left: `${pct.toFixed(3)}%` }}
            className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#F5F7FA] shadow-[0_0_0_3px_rgba(237,136,57,0.35)] pointer-events-none transition-transform group-hover:scale-110"
          />

          <input
            type="range"
            min={0}
            max={reel.duration}
            step={stepResolution}
            value={currentTime}
            aria-label="Таймлайн воспроизведения"
            onChange={(e) => onSeek(parseFloat(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
        </div>

        {/* Transport buttons, SMPTE frame timecode, FPS selector & audio */}
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Playback + 1-frame step + SMPTE frame timecode */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Пауза' : 'Воспроизвести'}
              className="w-9 h-9 rounded-xl bg-[#ED8839] hover:bg-[#f2954b] text-[#111317] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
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
              aria-label="Предыдущая сцена"
              className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-[#D7DDE8] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <SkipBack className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onStepFrame(-1)}
              aria-label={`Назад на 1 кадр (1/${targetFps}с)`}
              title={`−1 кадр (1/${targetFps}с)`}
              className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-[#D7DDE8] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => onStepFrame(1)}
              aria-label={`Вперёд на 1 кадр (1/${targetFps}с)`}
              title={`+1 кадр (1/${targetFps}с)`}
              className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-[#D7DDE8] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onNextScene}
              aria-label="Следующая сцена"
              className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-[#D7DDE8] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <SkipForward className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onRestart}
              aria-label="С начала"
              className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-[#D7DDE8] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            <div className="ml-1.5 font-mono text-xs text-[#D8DEE9] tabular-nums whitespace-nowrap">
              <span>{formatFrameTimecode(currentTime, reel.duration, targetFps)}</span>
              <span className="text-[#697180] mx-1">/</span>
              <span className="text-[#868F9F]">
                {formatFrameTimecode(reel.duration, reel.duration, targetFps)}
              </span>
            </div>
          </div>

          {/* Center: Clean unboxed metadata */}
          <div className="hidden xl:flex items-center gap-2 text-xs text-[#9098A6] min-w-0 truncate">
            <span className="text-[#E5E9F0] font-medium truncate">
              {String(activeScene.id).padStart(2, '0')}. {activeScene.title}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#A5AEBD]">
              {targetFps} fps{isPlaying && measuredFps ? ` (экран ~${measuredFps} Hz)` : ''}
            </span>
            {lastSfxLabel && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#ED8839] truncate">{lastSfxLabel}</span>
              </>
            )}
          </div>

          {/* Right: Target FPS (30/60/120) + Speed + Audio */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div
              className="flex items-center gap-0.5 p-0.5 bg-[#181b21] rounded-lg"
              role="group"
              aria-label="Частота кадров (FPS)"
            >
              {FPS_OPTIONS.map((fps) => (
                <button
                  key={fps}
                  type="button"
                  onClick={() => onChangeFps(fps)}
                  className={`px-2 py-1 text-[11px] font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    targetFps === fps
                      ? 'bg-[#ED8839] text-[#111317] font-bold'
                      : 'text-[#848C9B] hover:text-[#D5DBE5]'
                  }`}
                >
                  {fps} fps
                </button>
              ))}
            </div>

            <div
              className="hidden sm:flex items-center gap-0.5 p-0.5 bg-[#181b21] rounded-lg"
              role="group"
              aria-label="Скорость воспроизведения"
            >
              {RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onChangeRate(r)}
                  className={`px-1.5 py-1 text-[11px] font-mono rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    playbackRate === r
                      ? 'bg-[#2a303b] text-[#F5F7FA]'
                      : 'text-[#848C9B] hover:text-[#D5DBE5]'
                  }`}
                >
                  {r}×
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Включить саунд-дизайн' : 'Выключить звук'}
                className="w-8 h-8 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] text-[#D7DDE8] inline-flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-[#E56B5D]" />
                ) : (
                  <Volume2 className="w-4 h-4 text-[#ED8839]" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                aria-label="Громкость саунд-дизайна"
                onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                className="w-14 sm:w-16 accent-[#ED8839] cursor-pointer"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
