import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionReelStage } from '../motion/MotionReelStage';
import type { ReelConfig, TargetFps } from '../../motion/reels';
import { soundEngine } from '../../audio/soundEngine';
import { bytesToBase64, encodeWav } from '../../audio/wav';

/**
 * Render mode (`?mode=render&reel=<id>&fps=<30|60>`).
 *
 * It shows only the 540×960 artboard and exposes
 * `window.__reelRender.setTime(seconds)` so the headless renderer
 * (`npm run render`) can step the timeline frame by frame and capture
 * every frame at 2× (1080×1920). Nothing here is part of the editor.
 */

interface ReelRenderBridge {
  setTime: (time: number) => Promise<void>;
  ready: () => Promise<void>;
  renderAudio: () => Promise<string | null>;
}

declare global {
  interface Window {
    __reelRender?: ReelRenderBridge;
  }
}

interface RenderStageProps {
  reel: ReelConfig;
  targetFps: TargetFps;
}

export const RenderStage: React.FC<RenderStageProps> = ({ reel, targetFps }) => {
  const [frame, setFrame] = useState({ time: reel.defaultPreviewTime, seq: 0 });
  const resolverRef = useRef<(() => void) | null>(null);

  const ready = useCallback(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    await Promise.all(
      Array.from(document.images).map((img) =>
        img.complete ? undefined : img.decode().catch(() => undefined),
      ),
    );
  }, []);

  const setTime = useCallback(
    (time: number) => {
      return new Promise<void>((resolve) => {
        resolverRef.current = resolve;
        setFrame((prev) => ({
          time: Math.max(0, Math.min(reel.duration, time)),
          seq: prev.seq + 1,
        }));
      });
    },
    [reel.duration],
  );

  // Resolve after React committed the frame, the browser painted it and any
  // image introduced by the scene finished decoding.
  useEffect(() => {
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        void Promise.all(
          Array.from(document.images).map((img) =>
            img.complete ? undefined : img.decode().catch(() => undefined),
          ),
        ).then(() => {
          const resolve = resolverRef.current;
          resolverRef.current = null;
          resolve?.();
        });
      });
    });
    return () => cancelAnimationFrame(raf);
  }, [frame.seq]);

  const renderAudio = useCallback(async () => {
    const buffer = await soundEngine.renderOffline(
      reel.cues.map((cue) => ({
        time: cue.time,
        type: cue.type,
        pitch: cue.pitch,
        volume: cue.volume,
      })),
      reel.duration,
    );
    if (!buffer) return null;
    const samples = buffer.getChannelData(0);
    return bytesToBase64(encodeWav(samples, buffer.sampleRate));
  }, [reel]);

  useEffect(() => {
    window.__reelRender = { setTime, ready, renderAudio };
    return () => {
      delete window.__reelRender;
    };
  }, [setTime, ready, renderAudio]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-ground overflow-hidden">
      <div id="reel-render-frame" style={{ width: 540, height: 960 }} className="shrink-0">
        <MotionReelStage
          reel={reel}
          currentTime={frame.time}
          targetFps={targetFps}
          frameMode
          className="w-full h-full"
        />
      </div>
    </div>
  );
};
