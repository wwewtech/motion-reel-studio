import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { frameTransitionStyle, getTransitionVariants } from '../../motion/transitions';
import { getSceneInReel, type ReelConfig, type TargetFps } from '../../motion/reels';
import {
  Scene01Limits,
  Scene02Waste,
  Scene03FiveTips,
  Scene04PlanFirst,
  Scene05HalfProject,
  Scene06RewriteLoop,
  Scene07AnalyzeTask,
  Scene08DecideEarly,
  Scene09NoGuessing,
  Scene10StopImmediately,
  Scene11Telegram,
} from './ScenesPart1';
import {
  Scene12EffortMax,
  Scene13ExtraReasoning,
  Scene14AlreadyPlanned,
  Scene15Overthinking,
  Scene16UseMedium,
  Scene17EffortHigh,
  Scene18LongSession,
  Scene19ContextClogs,
  Scene20FixInHarness,
  Scene21FreshContext,
} from './ScenesPart2';
import {
  Scene22Orchestration,
  Scene23AgentTeam,
  Scene24TeamBill,
  Scene25Advantage,
  Scene26SubagentsUseful,
  Scene27NotNeeded,
  Scene28AgentsMdIntro,
  Scene29HugeInstruction,
  Scene30ExtractSkills,
  Scene31Finale,
} from './ScenesPart3';
import { renderReel2Scene } from './Reel2NeonAudit';
import { renderReel3Scene } from './Reel3PromptMistakes';
import { renderReel4Scene } from './Reel4DualReview';

interface MotionReelStageProps {
  reel: ReelConfig;
  currentTime: number;
  targetFps?: TargetFps;
  className?: string;
  /**
   * Deterministic mode for the offline renderer (`?mode=render`): scene
   * transitions are computed from the reel clock instead of wall-clock time,
   * so a captured frame always shows the same picture at the same time.
   */
  frameMode?: boolean;
}

const LOGICAL_WIDTH = 540;
const LOGICAL_HEIGHT = 960;

function renderReel1Scene(id: number, lt: number, t: number): React.ReactNode {
  switch (id) {
    case 1:
      return <Scene01Limits lt={lt} t={t} />;
    case 2:
      return <Scene02Waste lt={lt} t={t} />;
    case 3:
      return <Scene03FiveTips lt={lt} t={t} />;
    case 4:
      return <Scene04PlanFirst lt={lt} t={t} />;
    case 5:
      return <Scene05HalfProject lt={lt} t={t} />;
    case 6:
      return <Scene06RewriteLoop lt={lt} t={t} />;
    case 7:
      return <Scene07AnalyzeTask lt={lt} t={t} />;
    case 8:
      return <Scene08DecideEarly lt={lt} t={t} />;
    case 9:
      return <Scene09NoGuessing lt={lt} t={t} />;
    case 10:
      return <Scene10StopImmediately lt={lt} t={t} />;
    case 11:
      return <Scene11Telegram lt={lt} t={t} />;
    case 12:
      return <Scene12EffortMax lt={lt} t={t} />;
    case 13:
      return <Scene13ExtraReasoning lt={lt} t={t} />;
    case 14:
      return <Scene14AlreadyPlanned lt={lt} t={t} />;
    case 15:
      return <Scene15Overthinking lt={lt} t={t} />;
    case 16:
      return <Scene16UseMedium lt={lt} t={t} />;
    case 17:
      return <Scene17EffortHigh lt={lt} t={t} />;
    case 18:
      return <Scene18LongSession lt={lt} t={t} />;
    case 19:
      return <Scene19ContextClogs lt={lt} t={t} />;
    case 20:
      return <Scene20FixInHarness lt={lt} t={t} />;
    case 21:
      return <Scene21FreshContext lt={lt} t={t} />;
    case 22:
      return <Scene22Orchestration lt={lt} t={t} />;
    case 23:
      return <Scene23AgentTeam lt={lt} t={t} />;
    case 24:
      return <Scene24TeamBill lt={lt} t={t} />;
    case 25:
      return <Scene25Advantage lt={lt} t={t} />;
    case 26:
      return <Scene26SubagentsUseful lt={lt} t={t} />;
    case 27:
      return <Scene27NotNeeded lt={lt} t={t} />;
    case 28:
      return <Scene28AgentsMdIntro lt={lt} t={t} />;
    case 29:
      return <Scene29HugeInstruction lt={lt} t={t} />;
    case 30:
      return <Scene30ExtractSkills lt={lt} t={t} />;
    case 31:
      return <Scene31Finale lt={lt} t={t} />;
    default:
      return <Scene01Limits lt={lt} t={t} />;
  }
}

function renderActiveScene(
  reel: ReelConfig,
  sceneId: number,
  lt: number,
  t: number,
): React.ReactNode {
  switch (reel.id) {
    case 'limits':
      return renderReel1Scene(sceneId, lt, t);
    case 'neon-audit':
      return renderReel2Scene(sceneId, lt, t);
    case 'prompt-mistakes':
      return renderReel3Scene(sceneId, lt, t);
    case 'dual-review':
      return renderReel4Scene(sceneId, lt, t);
  }
}

/**
 * High-refresh 9:16 Motion Graphics stage (up to 120fps native display interpolation)
 * scaled cleanly from its 540x960 logical artboard.
 */
export const MotionReelStage: React.FC<MotionReelStageProps> = ({
  reel,
  currentTime,
  targetFps = 120,
  className = '',
  frameMode = false,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.65);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const s = Math.min(rect.width / LOGICAL_WIDTH, rect.height / LOGICAL_HEIGHT);
        setScale(s);
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const scene = getSceneInReel(reel, currentTime);
  const localTime = Math.max(0, currentTime - scene.start);
  const variants = getTransitionVariants(scene.transition);
  const isLight = reel.theme === 'light';

  // In frame mode the entrance transition is a pure function of the scene-local
  // clock: at localTime >= 0.24 the frame is fully settled, so a captured frame
  // never depends on when the browser happened to mount it.
  const TRANSITION_DURATION = targetFps === 120 ? 0.24 : 0.28;
  const transitionStyle: React.CSSProperties = frameMode
    ? frameTransitionStyle(scene.transition, localTime / TRANSITION_DURATION)
    : {};

  return (
    <div
      ref={containerRef}
      data-testid="motion-stage"
      data-reel-id={reel.id}
      data-scene-id={scene.id}
      data-target-fps={targetFps}
      className={`relative aspect-[9/16] overflow-hidden select-none ${
        isLight ? 'bg-white' : 'bg-[#141518]'
      } ${className}`}
    >
      <div
        style={{
          width: LOGICAL_WIDTH,
          height: LOGICAL_HEIGHT,
          transform: `translate(-50%, -50%) scale(${scale})`,
          left: '50%',
          top: '50%',
        }}
        className={`absolute overflow-hidden ${isLight ? 'bg-white' : 'bg-[#141518]'}`}
      >
        {!isLight && (
          <>
            <div className="absolute inset-0 mg-stage-grid pointer-events-none" />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 75% 70% at 50% 48%, rgba(255,255,255,0.018) 0%, rgba(10,11,14,0.45) 100%)',
              }}
            />
          </>
        )}

        {frameMode ? (
          <div key={`${reel.id}-${scene.id}`} style={transitionStyle} className="absolute inset-0">
            {renderActiveScene(reel, scene.id, localTime, currentTime)}
          </div>
        ) : (
          <AnimatePresence mode="sync" initial={false}>
            <motion.div
              key={`${reel.id}-${scene.id}`}
              initial={variants.initial}
              animate={variants.animate}
              exit={variants.exit}
              transition={{
                duration: targetFps === 120 ? 0.24 : 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="absolute inset-0"
            >
              {renderActiveScene(reel, scene.id, localTime, currentTime)}
            </motion.div>
          </AnimatePresence>
        )}
      </div>
    </div>
  );
};
