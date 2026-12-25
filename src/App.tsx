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
import { initialLocale, saveLocale, translate, type Locale, type StringKey } from './i18n';
import { LocaleProvider } from './ui/locale';
import { useLocale } from './ui/locale';
import { ensureDataEn, localize } from './i18n/localize';
import { shouldHandleShortcut } from './ui/shortcuts';
import { applyPageMeta } from './ui/pageMeta';
import { parseStudioUrl, replaceStudioUrl } from './ui/studioUrl';

type ViewTab = 'player' | 'compare' | 'scenes' | 'library';

const NAV_ITEMS: { id: ViewTab; key: StringKey }[] = [
  { id: 'player', key: 'nav.player' },
  { id: 'compare', key: 'nav.compare' },
  { id: 'scenes', key: 'nav.scenes' },
  { id: 'library', key: 'nav.library' },
];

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
  ref: string | null;
} {
  if (typeof window === 'undefined') {
    return {
      reelId: 'neon-audit',
      time: 12.6,
      tab: 'player',
      librarySub: 'icons',
      fps: 120,
      ref: null,
    };
  }
  const url = parseStudioUrl(window.location.search);
  const reel = getReelById(url.reel ?? 'neon-audit');
  const time =
    url.time !== undefined
      ? Math.max(0, Math.min(reel.duration, url.time))
      : reel.defaultPreviewTime;
  const tab: ViewTab = url.view === 'player' ? 'player' : url.view;
  const subParam = url.sub;
  const librarySub: LibrarySection =
    subParam === 'components'
      ? 'components'
      : subParam === 'leaders'
        ? 'leaders'
        : subParam === 'forge'
          ? 'forge'
          : subParam === 'history'
            ? 'history'
            : subParam === 'openui'
              ? 'openui'
              : 'icons';
  const fps: TargetFps = url.fps ?? 120;
  return { reelId: reel.id, time, tab, librarySub, fps, ref: url.ref ?? null };
}

function BrandMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <rect width="64" height="64" rx="14" fill="#ed8839" />
      <rect
        x="16"
        y="16"
        width="32"
        height="32"
        rx="7"
        fill="none"
        stroke="#14171c"
        strokeWidth="4"
      />
      <path d="M32 16v32" stroke="#14171c" strokeWidth="4" />
    </svg>
  );
}

function LibraryFallback() {
  const { t } = useLocale();
  return (
    <div className="h-full w-full flex flex-col items-center justify-center gap-3 py-24">
      <div className="h-8 w-8 rounded-sm border-2 border-line-strong border-t-accent animate-spin" />
      <p className="text-ui text-ink-faint">{t('nav.libraryLoading')}</p>
    </div>
  );
}

/** A 9:16 frame on the page ground: one hairline ring, no glow. */
function StageFrame({
  reel,
  currentTime,
  targetFps,
  size,
}: {
  reel: ReelConfig;
  currentTime: number;
  targetFps: TargetFps;
  size: 'player' | 'compare';
}) {
  const height =
    size === 'player' ? 'min(660px, calc(100vh - 232px))' : 'min(600px, calc(100vh - 268px))';
  return (
    <div
      style={{ height, width: `calc(${height} * 9 / 16)` }}
      className="relative rounded-lg overflow-hidden border border-line bg-surface"
    >
      <MotionReelStage
        reel={reel}
        currentTime={currentTime}
        targetFps={targetFps}
        className="w-full h-full"
      />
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
  const [librarySection, setLibrarySection] = useState<LibrarySection>(initial.librarySub);
  const [openUiRef, setOpenUiRef] = useState<string | null>(initial.ref);
  const [locale, setLocale] = useState<Locale>(initialLocale);
  const [dictionaryVersion, setDictionaryVersion] = useState<number>(0);
  const t = useCallback(
    (key: StringKey, vars?: Record<string, string | number>) => translate(locale, key, vars),
    // dictionaryVersion makes the context change once the English overlay
    // arrives, so consumers re-render with the translated catalogue copy.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [locale, dictionaryVersion],
  );

  useEffect(() => {
    applyPageMeta(locale);
  }, [locale]);

  // The catalogue overlay (scene titles, component copy, logo eras) is fetched
  // only when English is actually selected.
  useEffect(() => {
    if (locale !== 'en') return;
    let cancelled = false;
    ensureDataEn()
      .then(() => {
        if (!cancelled) setDictionaryVersion((n) => n + 1);
      })
      .catch(() => {
        // Keep the Russian copy when the overlay cannot load.
      });
    return () => {
      cancelled = true;
    };
  }, [locale]);

  const handleChangeLocale = useCallback((next: Locale) => {
    setLocale(next);
    saveLocale(next);
  }, []);

  const activeReel = getReelById(activeReelId);
  const activeScene = getSceneInReel(activeReel, currentTime);

  const timeRef = useRef<number>(currentTime);
  const reelRef = useRef<ReelConfig>(activeReel);
  const rafRef = useRef<number | null>(null);
  const lastClockTsRef = useRef<number | null>(null);
  const lastRenderCommitRef = useRef<number>(0);
  const fpsSamplesRef = useRef<number[]>([]);
  const refVideoRef = useRef<HTMLVideoElement | null>(null);
  const localeRef = useRef<Locale>(locale);

  useEffect(() => {
    reelRef.current = activeReel;
  }, [activeReel]);

  useEffect(() => {
    localeRef.current = locale;
  }, [locale]);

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
        setLastSfxLabel(localize(localeRef.current, cue.label));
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
      setLastSfxLabel(t('player.sceneTransition', { title: localize(locale, scene.title) }));
      if (viewTab === 'scenes') {
        setViewTab('player');
      }
      setIsPlaying(true);
    },
    [syncReferenceVideo, viewTab, locale, t],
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

  // Keep the address bar shareable: the link always describes the frame, tab,
  // library section and Open UI card that are on screen. replaceState, not
  // pushState, so scrubbing does not flood the history.
  const URL_SYNC_INTERVAL_MS = 250;
  const lastUrlSyncRef = useRef(0);
  useEffect(() => {
    const now = Date.now();
    if (isPlaying && now - lastUrlSyncRef.current < URL_SYNC_INTERVAL_MS) {
      const timer = window.setTimeout(() => {
        lastUrlSyncRef.current = Date.now();
        replaceStudioUrl({
          reel: activeReelId,
          time: timeRef.current,
          view: viewTab,
          sub: viewTab === 'library' ? librarySection : undefined,
          fps: targetFps,
          ref:
            viewTab === 'library' && librarySection === 'openui'
              ? (openUiRef ?? undefined)
              : undefined,
        });
      }, URL_SYNC_INTERVAL_MS);
      return () => window.clearTimeout(timer);
    }
    lastUrlSyncRef.current = now;
    replaceStudioUrl({
      reel: activeReelId,
      time: currentTime,
      view: viewTab,
      sub: viewTab === 'library' ? librarySection : undefined,
      fps: targetFps,
      ref:
        viewTab === 'library' && librarySection === 'openui' ? (openUiRef ?? undefined) : undefined,
    });
  }, [activeReelId, currentTime, isPlaying, viewTab, librarySection, targetFps, openUiRef]);

  // Keyboard shortcuts. They belong to the player views: never in the library
  // (where `c` would navigate away), never while typing or over a focused
  // button, and never while a modal owns the keyboard.
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target;
      if (e.defaultPrevented) return;
      if (
        !shouldHandleShortcut({
          view: viewTab,
          tagName: target instanceof Element ? target.tagName : undefined,
          contentEditable: target instanceof HTMLElement && target.isContentEditable,
          dialogOpen: Boolean(document.querySelector('[role="dialog"][aria-modal="true"]')),
          ctrlKey: e.ctrlKey,
          metaKey: e.metaKey,
          altKey: e.altKey,
          code: e.code,
        })
      ) {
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
    viewTab,
  ]);

  return (
    <LocaleProvider value={{ locale, t, onChangeLocale: handleChangeLocale }}>
      <div className="min-h-screen h-screen flex flex-col bg-ground text-ink overflow-hidden">
        <header className="app-bar shrink-0">
          <div className="app-mark">
            <BrandMark />
            <span className="app-mark__name">Motion Reel Studio</span>
          </div>

          <nav aria-label={t('nav.aria')} className="app-nav">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setIsPlaying(false);
                  setViewTab(item.id);
                }}
                aria-current={viewTab === item.id ? 'page' : undefined}
                className="app-nav__item"
              >
                {t(item.key)}
              </button>
            ))}
          </nav>

          <div
            className="segment shrink-0"
            role="group"
            aria-label={t('nav.language')}
            title={t('nav.language')}
          >
            {(['ru', 'en'] as Locale[]).map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={locale === item}
                onClick={() => handleChangeLocale(item)}
                className={`segment__item font-mono text-ui px-2 py-1 ${locale === item ? 'text-ink' : ''}`}
              >
                {item.toUpperCase()}
              </button>
            ))}
          </div>
        </header>

        {viewTab !== 'library' && (
          <div className="reel-strip shrink-0" role="tablist" aria-label={t('nav.reelPicker')}>
            {REELS.map((reel) => {
              const selected = reel.id === activeReel.id;
              return (
                <button
                  key={reel.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleSelectReel(reel)}
                  className="reel-strip__item"
                >
                  <span className="reel-strip__name">{localize(locale, reel.shortTitle)}</span>
                  <span className="reel-strip__meta">{formatShortTime(reel.duration)}</span>
                </button>
              );
            })}
          </div>
        )}

        <main className="flex-1 min-h-0 overflow-hidden">
          {viewTab === 'player' && (
            <div className="max-w-[1440px] mx-auto h-full px-6 py-5 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8 items-center">
              <div className="h-full min-h-0 flex items-center justify-center">
                <StageFrame
                  reel={activeReel}
                  currentTime={currentTime}
                  targetFps={targetFps}
                  size="player"
                />
              </div>

              <div className="hidden lg:block h-full max-h-[660px] min-h-0">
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
            <div className="max-w-[1440px] mx-auto h-full px-6 py-5 flex items-center justify-center min-h-0">
              <div className="flex items-center justify-center gap-10">
                <div className="flex flex-col items-center shrink-0">
                  <div className="text-micro text-ink-faint mb-3 whitespace-nowrap">
                    {t('player.reconstructionLabel', { fps: targetFps })}
                  </div>
                  <StageFrame
                    reel={activeReel}
                    currentTime={currentTime}
                    targetFps={targetFps}
                    size="compare"
                  />
                </div>

                <div className="flex flex-col items-center shrink-0">
                  <div className="text-micro text-ink-faint mb-3 whitespace-nowrap">
                    {activeReel.referenceVideoSrc
                      ? `${t('player.original')} · 1080×1920`
                      : t('player.originalStudioReel')}
                  </div>
                  {activeReel.referenceVideoSrc ? (
                    <div
                      style={{
                        height: 'min(600px, calc(100vh - 268px))',
                        width: 'calc(min(600px, calc(100vh - 268px)) * 9 / 16)',
                      }}
                      className="relative rounded-lg overflow-hidden border border-line bg-surface"
                    >
                      <video
                        key={activeReel.referenceVideoSrc}
                        ref={refVideoRef}
                        src={activeReel.referenceVideoSrc}
                        muted
                        playsInline
                        preload="auto"
                        onLoadedMetadata={() =>
                          syncReferenceVideo(timeRef.current, isPlaying, true)
                        }
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      style={{
                        height: 'min(600px, calc(100vh - 268px))',
                        width: 'calc(min(600px, calc(100vh - 268px)) * 9 / 16)',
                      }}
                      className="rounded-lg border border-line bg-surface flex flex-col items-center justify-center p-8 text-center"
                    >
                      <div className="text-title font-semibold">
                        {localize(locale, activeReel.title)}
                      </div>
                      <p className="text-body text-ink-muted leading-relaxed mt-2">
                        {t('player.studioReelNote')}
                      </p>
                      <div className="flex flex-col gap-2 pt-4 w-full">
                        {REELS.filter((r) => r.referenceVideoSrc).map((r) => (
                          <button
                            key={r.id}
                            type="button"
                            onClick={() => handleSelectReel(r)}
                            className="btn btn--ghost w-full"
                          >
                            {t('player.compareWith', { title: localize(locale, r.shortTitle) })}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {viewTab === 'scenes' && (
            <div className="max-w-[1200px] mx-auto h-full overflow-y-auto studio-scroll px-6 py-6">
              <div className="mb-6">
                <h1 className="text-title font-semibold text-ink">
                  {localize(locale, activeReel.title)} ·{' '}
                  {t('player.sceneCount', { count: activeReel.scenes.length })}
                </h1>
                <p className="text-body text-ink-muted mt-1">
                  {localize(locale, activeReel.subtitle)} ·{' '}
                  {t('player.fpsMode', { fps: targetFps })}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1 pb-8">
                {activeReel.scenes.map((scene) => {
                  const isActive = scene.id === activeScene.id;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => handleSelectScene(scene)}
                      aria-current={isActive ? 'true' : undefined}
                      className="rail__scene"
                    >
                      <span className="rail__scene-title">{localize(locale, scene.title)}</span>
                      <span className="rail__time">{formatShortTime(scene.start)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {viewTab === 'library' && (
            <Suspense fallback={<LibraryFallback />}>
              <DesignSystemView
                initialSection={initial.librarySub}
                section={librarySection}
                onSectionChange={setLibrarySection}
                openUiRef={openUiRef}
                onOpenUiRefChange={setOpenUiRef}
              />
            </Suspense>
          )}
        </main>

        {viewTab !== 'library' && (
          <TransportBar
            reel={activeReel}
            currentTime={currentTime}
            isPlaying={isPlaying}
            playbackRate={playbackRate}
            targetFps={targetFps}
            measuredFps={isPlaying ? measuredFps : null}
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
    </LocaleProvider>
  );
}
