import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import { MotionReelStage } from './components/motion/MotionReelStage';
import { SceneNavigator } from './components/studio/SceneNavigator';
import { TransportBar } from './components/studio/TransportBar';
import type { LibrarySection } from './components/studio/DesignSystemView';
import { formatShortTime, type SceneDef } from './motion/timeline';
import {
  getReelById,
  getSceneInReel,
  getTriggeredCuesInReel,
  REELS,
  stepByFrames,
  type ReelConfig,
  type ReelId,
  type TargetFps,
} from './motion/reels';
import { soundEngine } from './audio/soundEngine';

type ViewTab = 'player' | 'compare' | 'scenes' | 'library';

/**
 * The library tab pulls ~1.5 MB of icon, logo and component data.
 * It is loaded on demand so the player and timeline stay light.
 */
const DesignSystemView = lazy(() =>
  import('./components/studio/DesignSystemView').then((module) => ({
    default: module.DesignSystemView,
  })),
);

function getInitialQueryState(): {
  reelId: ReelId;
  time: number;
  tab: ViewTab;
  librarySub: LibrarySection;
  fps: TargetFps;
} {
  if (typeof window === 'undefined') {
    return {
      reelId: 'neon-audit',
      time: 12.6,
      tab: 'player',
      librarySub: 'icons',
      fps: 120,
    };
  }
  const params = new URLSearchParams(window.location.search);
  const reel = getReelById(params.get('reel') ?? 'neon-audit');
  const tRaw = params.get('t');
  const parsedT = tRaw !== null ? parseFloat(tRaw) : NaN;
  const time = Number.isFinite(parsedT)
    ? Math.max(0, Math.min(reel.duration, parsedT))
    : reel.defaultPreviewTime;
  const modeParam = params.get('mode');
  const tab: ViewTab =
    modeParam === 'compare'
      ? 'compare'
      : modeParam === 'scenes'
        ? 'scenes'
        : modeParam === 'library'
          ? 'library'
          : 'player';
  const subParam = params.get('sub');
  const librarySub: LibrarySection =
    subParam === 'components'
      ? 'components'
      : subParam === 'leaders'
        ? 'leaders'
        : subParam === 'forge'
          ? 'forge'
          : 'icons';
  const fpsRaw = Number(params.get('fps'));
  const fps: TargetFps = fpsRaw === 30 || fpsRaw === 60 || fpsRaw === 120 ? fpsRaw : 120;
  return { reelId: reel.id, time, tab, librarySub, fps };
}

function LibraryFallback() {
  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-4 py-24">
      <div className="h-10 w-10 rounded-full border-2 border-[#ED8839]/30 border-t-[#ED8839] animate-spin" />
      <p className="text-sm text-[#8E95A3]">Загружаем библиотеку компонентов…</p>
    </div>
  );
}

export default function App() {
  const initial = getInitialQueryState();
  const [activeReelId, setActiveReelId] = useState<ReelId>(initial.reelId);
  const [viewTab, setViewTab] = useState<ViewTab>(initial.tab);
  const [sidebarMode, setSidebarMode] = useState<'scenes' | 'audio'>('scenes');
  const [currentTime, setCurrentTime] = useState<number>(initial.time);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [targetFps, setTargetFps] = useState<TargetFps>(initial.fps);
  const [measuredFps, setMeasuredFps] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.78);
  const [lastSfxLabel, setLastSfxLabel] = useState<string>('');

  const activeReel = getReelById(activeReelId);
  const activeScene = getSceneInReel(activeReel, currentTime);

  const timeRef = useRef<number>(currentTime);
  const reelRef = useRef<ReelConfig>(activeReel);
  const rafRef = useRef<number | null>(null);
  const lastClockTsRef = useRef<number | null>(null);
  const lastRenderCommitRef = useRef<number>(0);
  const fpsSamplesRef = useRef<number[]>([]);
  const refVideoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    reelRef.current = activeReel;
  }, [activeReel]);

  const syncReferenceVideo = useCallback(
    (targetTime: number, playing: boolean, forceSeek = false) => {
      const vid = refVideoRef.current;
      if (!vid) return;
      vid.playbackRate = playbackRate;
      if (forceSeek || Math.abs(vid.currentTime - targetTime) > 0.12) {
        try {
          vid.currentTime = targetTime;
        } catch {
          // Video metadata may still be loading
        }
      }
      if (playing && vid.paused) {
        void vid.play().catch(() => {});
      } else if (!playing && !vid.paused) {
        vid.pause();
      }
    },
    [playbackRate],
  );

  // Master high-refresh 120 FPS-capable playback clock + Web Audio SFX dispatcher
  useEffect(() => {
    if (!isPlaying) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      lastClockTsRef.current = null;
      lastRenderCommitRef.current = 0;
      fpsSamplesRef.current = [];
      setMeasuredFps(null);
      syncReferenceVideo(timeRef.current, false, false);
      return;
    }

    const minFrameIntervalMs = targetFps === 120 ? 0 : 1000 / targetFps;

    const tick = (now: number) => {
      if (lastClockTsRef.current === null) {
        lastClockTsRef.current = now;
        lastRenderCommitRef.current = now;
      }

      const rawDtMs = now - lastClockTsRef.current;
      const deltaSec = Math.min(0.1, rawDtMs / 1000) * playbackRate;
      lastClockTsRef.current = now;

      // Honest browser refresh measurement via trailing rAF window
      if (rawDtMs > 1 && rawDtMs < 120) {
        const samples = fpsSamplesRef.current;
        samples.push(1000 / rawDtMs);
        if (samples.length > 24) samples.shift();
        if (samples.length % 8 === 0) {
          const avg = samples.reduce((a, b) => a + b, 0) / samples.length;
          setMeasuredFps(Math.round(avg));
        }
      }

      const reel = reelRef.current;
      const prevT = timeRef.current;
      let nextT = prevT + deltaSec;

      if (nextT >= reel.duration) {
        nextT = reel.duration;
        timeRef.current = nextT;
        setCurrentTime(nextT);
        setIsPlaying(false);
        syncReferenceVideo(nextT, false, true);
        return;
      }

      const cues = getTriggeredCuesInReel(reel, prevT, nextT);
      for (const cue of cues) {
        soundEngine.play(cue.type, cue.pitch ?? 1, cue.volume ?? 1);
        setLastSfxLabel(cue.label);
      }

      timeRef.current = nextT;

      // Commit React frame immediately at 120fps (uncapped native refresh), or paced at 30/60fps
      if (minFrameIntervalMs === 0 || now - lastRenderCommitRef.current >= minFrameIntervalMs - 1) {
        lastRenderCommitRef.current = now;
        setCurrentTime(nextT);
      }

      syncReferenceVideo(nextT, true, false);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isPlaying, playbackRate, targetFps, syncReferenceVideo]);

  useEffect(() => {
    if (viewTab === 'compare' && activeReel.referenceVideoSrc) {
      syncReferenceVideo(timeRef.current, isPlaying, true);
    }
  }, [viewTab, activeReel.referenceVideoSrc, isPlaying, syncReferenceVideo]);

  const handleSelectReel = useCallback((reel: ReelConfig) => {
    soundEngine.unlock();
    setIsPlaying(false);
    setActiveReelId(reel.id);
    timeRef.current = reel.defaultPreviewTime;
    setCurrentTime(reel.defaultPreviewTime);
    setLastSfxLabel('');
    soundEngine.play('whoosh', 1.08, 0.7);
  }, []);

  const handleSeek = useCallback(
    (newTime: number) => {
      const clamped = Math.max(0, Math.min(reelRef.current.duration, newTime));
      timeRef.current = clamped;
      setCurrentTime(clamped);
      syncReferenceVideo(clamped, isPlaying, true);
    },
    [isPlaying, syncReferenceVideo],
  );

  const handleStepFrame = useCallback(
    (delta: number) => {
      setIsPlaying(false);
      const next = stepByFrames(timeRef.current, delta, targetFps, reelRef.current.duration);
      timeRef.current = next;
      setCurrentTime(next);
      syncReferenceVideo(next, false, true);
    },
    [targetFps, syncReferenceVideo],
  );

  const handleTogglePlay = useCallback(() => {
    soundEngine.unlock();
    setIsPlaying((prev) => {
      if (!prev && timeRef.current >= reelRef.current.duration - 0.15) {
        timeRef.current = 0;
        setCurrentTime(0);
        syncReferenceVideo(0, true, true);
      }
      return !prev;
    });
  }, [syncReferenceVideo]);

  const handleSelectScene = useCallback(
    (scene: SceneDef) => {
      soundEngine.unlock();
      const target = Math.min(reelRef.current.duration, scene.start + 0.02);
      timeRef.current = target;
      setCurrentTime(target);
      syncReferenceVideo(target, true, true);
      soundEngine.play('whoosh', 1.05, 0.75);
      setLastSfxLabel(`Переход: ${scene.title}`);
      if (viewTab === 'scenes') {
        setViewTab('player');
      }
      setIsPlaying(true);
    },
    [syncReferenceVideo, viewTab],
  );

  const handlePrevScene = useCallback(() => {
    const idx = activeReel.scenes.findIndex((s) => s.id === activeScene.id);
    const prevScene = activeReel.scenes[Math.max(0, idx - 1)];
    handleSeek(prevScene.start + 0.02);
  }, [activeReel.scenes, activeScene.id, handleSeek]);

  const handleNextScene = useCallback(() => {
    const idx = activeReel.scenes.findIndex((s) => s.id === activeScene.id);
    const nextScene = activeReel.scenes[Math.min(activeReel.scenes.length - 1, idx + 1)];
    handleSeek(nextScene.start + 0.02);
  }, [activeReel.scenes, activeScene.id, handleSeek]);

  const handleRestart = useCallback(() => {
    soundEngine.unlock();
    handleSeek(0);
    setIsPlaying(true);
  }, [handleSeek]);

  const handleToggleMute = useCallback(() => {
    soundEngine.unlock();
    setIsMuted((prev) => {
      const next = !prev;
      soundEngine.setMuted(next);
      return next;
    });
  }, []);

  const handleChangeVolume = useCallback((vol: number) => {
    soundEngine.unlock();
    setVolume(vol);
    setIsMuted(vol <= 0.001);
    soundEngine.setMuted(vol <= 0.001);
    soundEngine.setVolume(vol);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        handleTogglePlay();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        handleSeek(timeRef.current + 2);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        handleSeek(timeRef.current - 2);
      } else if (e.key === '.') {
        e.preventDefault();
        handleStepFrame(1);
      } else if (e.key === ',') {
        e.preventDefault();
        handleStepFrame(-1);
      } else if (e.key === ']') {
        handleNextScene();
      } else if (e.key === '[') {
        handlePrevScene();
      } else if (e.key === 'm' || e.key === 'M') {
        handleToggleMute();
      } else if (e.key === 'c' || e.key === 'C') {
        setViewTab((prev) => (prev === 'compare' ? 'player' : 'compare'));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleNextScene,
    handlePrevScene,
    handleSeek,
    handleStepFrame,
    handleToggleMute,
    handleTogglePlay,
  ]);

  return (
    <div className="min-h-screen h-screen flex flex-col bg-[#0c0d10] text-[#f3f5f8] overflow-hidden">
      {/* Clean 3-Zone Top Bar Contract */}
      <header className="w-full border-b border-white/[0.08] bg-[#0e1014]/95 backdrop-blur-md shrink-0">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 h-14 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setViewTab('player')}
            className="text-[16px] font-bold tracking-[-0.02em] text-[#F5F7FA] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Motion Reel Studio
          </button>

          <nav
            aria-label="Режимы студии"
            className="flex items-center gap-5 sm:gap-7 text-sm font-medium"
          >
            <button
              type="button"
              onClick={() => setViewTab('player')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewTab === 'player'
                  ? 'border-[#ED8839] text-[#F5F7FA]'
                  : 'border-transparent text-[#8F97A5] hover:text-[#E5E9F0]'
              }`}
            >
              Плеер
            </button>
            <button
              type="button"
              onClick={() => setViewTab('compare')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewTab === 'compare'
                  ? 'border-[#ED8839] text-[#F5F7FA]'
                  : 'border-transparent text-[#8F97A5] hover:text-[#E5E9F0]'
              }`}
            >
              Сравнение 1:1
            </button>
            <button
              type="button"
              onClick={() => setViewTab('scenes')}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewTab === 'scenes'
                  ? 'border-[#ED8839] text-[#F5F7FA]'
                  : 'border-transparent text-[#8F97A5] hover:text-[#E5E9F0]'
              }`}
            >
              Все сцены
            </button>
            <button
              type="button"
              onClick={() => {
                setViewTab('player');
                setSidebarMode('audio');
              }}
              className={`hidden md:inline-block py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewTab === 'player' && sidebarMode === 'audio'
                  ? 'border-[#ED8839] text-[#F5F7FA]'
                  : 'border-transparent text-[#8F97A5] hover:text-[#E5E9F0]'
              }`}
            >
              Саунд-дизайн
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setViewTab('library');
              }}
              className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                viewTab === 'library'
                  ? 'border-[#ED8839] text-[#F5F7FA]'
                  : 'border-transparent text-[#8F97A5] hover:text-[#E5E9F0]'
              }`}
            >
              Компоненты и иконки
            </button>
          </nav>

          <button
            type="button"
            onClick={() => {
              if (viewTab === 'library') {
                setViewTab('player');
              } else {
                handleTogglePlay();
              }
            }}
            className="px-4 py-1.5 rounded-lg bg-[#ED8839] hover:bg-[#f2954b] text-[#111317] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {viewTab === 'library' ? 'К плееру' : isPlaying ? 'Пауза' : 'Запустить ролик'}
          </button>
        </div>
      </header>

      {/* Workspace Reel Library Switcher (Hidden in Design System Library mode for max canvas room) */}
      {viewTab !== 'library' && (
        <div className="w-full border-b border-white/[0.06] bg-[#0f1116] shrink-0">
          <div
            className="max-w-[1440px] mx-auto px-4 sm:px-8 py-2 flex items-center gap-2 overflow-x-auto studio-scroll"
            role="tablist"
            aria-label="Выбор ролика (4 видео)"
          >
            {REELS.map((reel) => {
              const selected = reel.id === activeReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectReel(reel)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-2 ${
                    selected
                      ? 'bg-[#222731] text-[#F5F7FA] ring-1 ring-[#ED8839]/60'
                      : 'text-[#8C94A3] hover:text-[#E5E9F0] hover:bg-white/[0.04]'
                  }`}
                >
                  <span>{reel.shortTitle}</span>
                  <span className="font-mono text-[10.5px] text-[#788090] tabular-nums">
                    {formatShortTime(reel.duration)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Main workspace area */}
      <main className="flex-1 min-h-0 overflow-hidden">
        {viewTab === 'player' && (
          <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 py-3 lg:py-4 grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-6 items-center">
            <div className="h-full min-h-0 flex items-center justify-center">
              <div
                style={{
                  height: 'min(640px, calc(100vh - 236px))',
                  width: 'calc(min(640px, calc(100vh - 236px)) * 9 / 16)',
                }}
                className="relative rounded-[28px] overflow-hidden border border-white/[0.12] shadow-[0_28px_70px_rgba(0,0,0,0.65)] shrink-0"
              >
                <MotionReelStage
                  reel={activeReel}
                  currentTime={currentTime}
                  targetFps={targetFps}
                  className="w-full h-full"
                />
              </div>
            </div>

            <div className="hidden lg:block h-full max-h-[640px] min-h-0">
              <SceneNavigator
                reel={activeReel}
                activeScene={activeScene}
                currentTime={currentTime}
                onSelectScene={handleSelectScene}
                mode={sidebarMode}
                onChangeMode={setSidebarMode}
              />
            </div>
          </div>
        )}

        {viewTab === 'compare' && (
          <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-8 py-3 flex items-center justify-center min-h-0">
            <div className="flex items-center justify-center gap-6 sm:gap-12">
              <div className="flex flex-col items-center shrink-0">
                <div className="text-xs font-medium text-[#D8DEE9] mb-2 whitespace-nowrap">
                  Motion-реконструкция · до {targetFps} fps + SFX
                </div>
                <div
                  style={{
                    height: 'min(610px, calc(100vh - 262px))',
                    width: 'calc(min(610px, calc(100vh - 262px)) * 9 / 16)',
                  }}
                  className="relative rounded-[24px] overflow-hidden border border-[#ED8839]/50 shadow-[0_24px_60px_rgba(0,0,0,0.6)]"
                >
                  <MotionReelStage
                    reel={activeReel}
                    currentTime={currentTime}
                    targetFps={targetFps}
                    className="w-full h-full"
                  />
                </div>
              </div>

              <div className="flex flex-col items-center shrink-0">
                <div className="text-xs font-medium text-[#8C94A3] mb-2 whitespace-nowrap">
                  {activeReel.referenceVideoSrc
                    ? 'Оригинал MP4 · 1080×1920'
                    : 'Оригинальный ролик студии'}
                </div>
                <div
                  style={{
                    height: 'min(610px, calc(100vh - 262px))',
                    width: 'calc(min(610px, calc(100vh - 262px)) * 9 / 16)',
                  }}
                  className="relative rounded-[24px] overflow-hidden border border-white/[0.12] bg-[#141518] shadow-[0_24px_60px_rgba(0,0,0,0.6)] flex flex-col items-center justify-center p-6 text-center"
                >
                  {activeReel.referenceVideoSrc ? (
                    <video
                      key={activeReel.referenceVideoSrc}
                      ref={refVideoRef}
                      src={activeReel.referenceVideoSrc}
                      muted
                      playsInline
                      preload="auto"
                      onLoadedMetadata={() => syncReferenceVideo(timeRef.current, isPlaying, true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="space-y-4">
                      <div className="text-base font-bold text-[#F5F7FA]">{activeReel.title}</div>
                      <p className="text-xs text-[#8E95A3] leading-relaxed">
                        Этот ролик создан напрямую в Motion-движке по мотивам ваших референсов. Для
                        покадрового сравнения 1:1 с исходным MP4 выберите видео №1 или №2.
                      </p>
                      <div className="flex flex-col gap-2 pt-2">
                        <button
                          type="button"
                          onClick={() => handleSelectReel(REELS[0])}
                          className="px-4 py-2 rounded-lg bg-white/[0.08] hover:bg-white/[0.14] text-xs font-semibold text-[#F5F7FA] transition-colors cursor-pointer"
                        >
                          Сравнить видео №1 (Лимиты)
                        </button>
                        <button
                          type="button"
                          onClick={() => handleSelectReel(REELS[1])}
                          className="px-4 py-2 rounded-lg bg-[#ED8839] hover:bg-[#f2954b] text-xs font-bold text-[#111317] transition-colors cursor-pointer"
                        >
                          Сравнить видео №2 (Neon аудит)
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {viewTab === 'scenes' && (
          <div className="max-w-[1200px] mx-auto h-full overflow-y-auto studio-scroll px-5 sm:px-8 py-6">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight text-[#F5F7FA]">
                {activeReel.title} · {activeReel.scenes.length} сцен
              </h1>
              <p className="text-sm text-[#8E95A3] mt-1">
                {activeReel.subtitle} · Режим {targetFps} fps. Нажмите на сцену для перехода и
                воспроизведения со звуком.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pb-6">
              {activeReel.scenes.map((scene) => {
                const isActive = scene.id === activeScene.id;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    onClick={() => handleSelectScene(scene)}
                    className={`text-left p-4 rounded-xl border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#1a1f27] border-[#ED8839]/60'
                        : 'bg-[#121419] border-white/[0.08] hover:border-white/[0.18] hover:bg-[#171a21]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-xs text-[#838B9A] mb-1.5">
                      <span>{scene.chapterLabel}</span>
                      <span className="font-mono tabular-nums text-[#ED8839]">
                        {formatShortTime(scene.start)} – {formatShortTime(scene.end)}
                      </span>
                    </div>
                    <div className="text-[15px] font-semibold text-[#F2F5F9]">
                      <span className="font-mono text-xs text-[#6F7787] mr-2 tabular-nums">
                        {String(scene.id).padStart(2, '0')}
                      </span>
                      {scene.title}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
        {viewTab === 'library' && (
          <Suspense fallback={<LibraryFallback />}>
            <DesignSystemView initialSection={initial.librarySub} />
          </Suspense>
        )}
      </main>

      {/* Bottom Transport & 120 FPS Timeline */}
      {viewTab !== 'library' && (
        <TransportBar
          reel={activeReel}
          currentTime={currentTime}
          isPlaying={isPlaying}
          playbackRate={playbackRate}
          targetFps={targetFps}
          measuredFps={measuredFps}
          isMuted={isMuted}
          volume={volume}
          activeScene={activeScene}
          lastSfxLabel={lastSfxLabel}
          onTogglePlay={handleTogglePlay}
          onSeek={handleSeek}
          onStepFrame={handleStepFrame}
          onPrevScene={handlePrevScene}
          onNextScene={handleNextScene}
          onRestart={handleRestart}
          onChangeRate={setPlaybackRate}
          onChangeFps={setTargetFps}
          onToggleMute={handleToggleMute}
          onChangeVolume={handleChangeVolume}
        />
      )}
    </div>
  );
}
