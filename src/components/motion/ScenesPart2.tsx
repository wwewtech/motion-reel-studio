import React from 'react';
import { easeInOutCubic, easeOutCubic, progressBetween } from '../../motion/timeline';
import {
  BlueBrainIcon,
  BlueClipboardIcon,
  BlueFolderIcon,
  BlueHourglassIcon,
  BlueKeycapBadge,
  CaterpillarBugIcon,
  ChainLinkIcon,
  ClaudeStarburstIcon,
  GreenCheckIcon,
  MatrixSpinner,
  PushpinIcon,
  PuzzleIcon,
  ReceiptIcon,
  SetSquareIcon,
  SpeechBubbleIcon,
  TargetIcon,
  WarningTriangleIcon,
} from './Icons';
import { PixelMascot } from './PixelMascot';
import {
  GlassCard,
  popStyle,
  ProgressTrack,
  revealStyle,
  SceneHeading,
  StatusIndicator,
} from './Primitives';
import type { SceneProps } from './ScenesPart1';

const EFFORT_LEVELS = ['low', 'medium', 'high', 'xhigh', 'max'] as const;

/** Scene 12 (43.8s – 47.6s): "второе [2] не выкручивай" + blue brain + slider to max */
export const Scene12EffortMax: React.FC<SceneProps> = ({ lt, t }) => {
  const slideP = easeOutCubic(progressBetween(lt, 0.2, 0.72));
  // Thumb moves from slot 1 ("medium") to slot 4 ("max")
  const thumbLeftPct = 20 + slideP * 60;
  const floatY = Math.sin(t * 2.8) * 5;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <div className="flex flex-col items-center mb-[44px]">
        <div
          className="flex items-center gap-[14px] mb-[6px]"
          style={revealStyle(lt, 0.0, 0.4, { y: 12 })}
        >
          <span className="text-[37px] font-bold tracking-[-0.025em] text-[#F5F7FA]">второе</span>
          <BlueKeycapBadge num={2} size={52} />
        </div>
        <div
          className="text-[37px] font-bold tracking-[-0.025em] text-[#F5F7FA] leading-[1.15]"
          style={revealStyle(lt, 0.16, 0.44, { y: 10, blur: 10 })}
        >
          не выкручивай
        </div>
      </div>

      <div
        className="mb-[48px]"
        style={{
          ...popStyle(lt, 0.14, 0.48, 16),
          transform: `translateY(${floatY.toFixed(1)}px)`,
        }}
      >
        <BlueBrainIcon size={126} />
      </div>

      {/* Effort pill selector */}
      <GlassCard
        radius={32}
        className="w-full px-[16px] py-[14px]"
        style={revealStyle(lt, 0.18, 0.45, { y: 14 })}
      >
        <div className="relative grid grid-cols-5 items-center h-[44px]">
          <div
            style={{
              left: `${thumbLeftPct}%`,
              width: '20%',
            }}
            className="absolute top-[2px] bottom-[2px] rounded-full bg-[#F5F7FA] shadow-[0_4px_14px_rgba(255,255,255,0.22)]"
          />
          {EFFORT_LEVELS.map((lvl, idx) => {
            const active = idx === 4 && slideP > 0.72;
            return (
              <span
                key={lvl}
                className={`relative z-10 text-center text-[17px] font-semibold transition-colors ${
                  active ? 'text-[#12151A]' : 'text-[#8F96A4]'
                }`}
              >
                {lvl}
              </span>
            );
          })}
        </div>
      </GlassCard>

      <p
        className="text-[20px] text-[#9097A5] font-medium text-center mt-[36px]"
        style={revealStyle(lt, 0.45, 0.46, { y: 8, blur: 6 })}
      >
        мышление на максимум
      </p>
    </div>
  );
};

/** Scene 13 (47.6s – 53.8s): "дополнительные рассуждения" + Thinking -> токены -> иногда мешает */
export const Scene13ExtraReasoning: React.FC<SceneProps> = ({ lt, t }) => {
  const showTokens = lt >= 1.9;
  const tokP = easeOutCubic(progressBetween(lt, 1.9, 2.38));
  const barPct = 82 * easeOutCubic(progressBetween(lt, 2.05, 3.1));
  const showWarn = lt >= 4.95;
  const warnP = easeOutCubic(progressBetween(lt, 4.95, 5.38));

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['дополнительные', 'рассуждения']}
        t={lt}
        startTimes={[0.02, 0.22]}
        className="mb-[54px]"
      />

      <GlassCard
        radius={26}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.1, 0.44, { y: 18 })}
      >
        <div className="px-[26px] py-[20px] border-b border-white/[0.08] flex items-center gap-[14px]">
          <ClaudeStarburstIcon size={32} />
          <span className="text-[23px] font-semibold text-[#F5F7FA]">Claude Code</span>
        </div>

        <div className="px-[26px] py-[24px]">
          <div className="flex items-center gap-[16px]">
            <MatrixSpinner time={t} size={28} />
            <span className="text-[22px] font-medium text-[#E5E9F0]">Thinking...</span>
          </div>

          {/* Tokens expansion */}
          <div
            style={{
              maxHeight: showTokens ? `${Math.round(tokP * 92)}px` : '0px',
              opacity: tokP,
              marginTop: showTokens ? `${Math.round(tokP * 24)}px` : '0px',
            }}
            className="overflow-hidden"
          >
            <div className="text-[21px] font-medium text-[#E5E9F0] mb-[12px]">токены</div>
            <ProgressTrack percent={barPct} tone="orange" height={12} />
          </div>

          {/* Warning expansion */}
          <div
            style={{
              maxHeight: showWarn ? `${Math.round(warnP * 76)}px` : '0px',
              opacity: warnP,
              marginTop: showWarn ? `${Math.round(warnP * 22)}px` : '0px',
              paddingTop: showWarn ? `${Math.round(warnP * 18)}px` : '0px',
              borderTop: showWarn ? '1px solid rgba(255,255,255,0.08)' : '0px solid transparent',
            }}
            className="overflow-hidden flex items-center gap-[16px]"
          >
            <WarningTriangleIcon size={28} />
            <StatusIndicator label="иногда мешает" color="coral" />
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

/** Scene 14 (53.8s – 58.4s): "всё уже спланировали" + clipboard + план / решения / реализовать */
export const Scene14AlreadyPlanned: React.FC<SceneProps> = ({ lt }) => {
  const exitBlur = easeInOutCubic(progressBetween(lt, 4.15, 4.6));
  return (
    <div
      className="flex flex-col items-center justify-center w-full h-full px-[46px]"
      style={{
        transform: `scale(${1 + exitBlur * 0.08})`,
        filter: exitBlur > 0.04 ? `blur(${(exitBlur * 14).toFixed(1)}px)` : 'none',
        opacity: 1 - exitBlur * 0.65,
      }}
    >
      <SceneHeading
        lines={['всё уже', 'спланировали']}
        t={lt}
        startTimes={[0.02, 0.2]}
        className="mb-[62px]"
      />

      <div className="w-full flex items-center justify-center gap-[42px]">
        <div style={popStyle(lt, 0.14, 0.44, 18)}>
          <BlueClipboardIcon size={92} />
        </div>

        <div className="flex flex-col gap-[20px] min-w-[216px]">
          <div
            className="flex items-center gap-[14px]"
            style={revealStyle(lt, 0.2, 0.36, { y: 10 })}
          >
            <GreenCheckIcon size={28} />
            <span className="text-[24px] font-semibold text-[#F2F5F9]">план</span>
          </div>

          {lt >= 1.7 && (
            <div
              className="flex items-center gap-[14px]"
              style={revealStyle(lt, 1.7, 0.36, { y: 10 })}
            >
              <GreenCheckIcon size={28} />
              <span className="text-[24px] font-semibold text-[#F2F5F9]">решения</span>
            </div>
          )}

          {lt >= 2.75 && (
            <div style={popStyle(lt, 2.75, 0.4, 14)} className="mt-[4px]">
              <div className="inline-flex items-center justify-center px-[34px] py-[14px] rounded-full bg-gradient-to-r from-[#E67B2E] to-[#F29140] text-[21px] font-bold text-[#FFF9F2] shadow-[0_12px_28px_rgba(237,136,57,0.34)]">
                реализовать
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

/** Scene 15 (58.4s – 63.0s): Pixel agent overthinking + 3 stacked pills */
export const Scene15Overthinking: React.FC<SceneProps> = ({ lt, t }) => {
  const pills = [
    { text: 'обдумывает заново', at: 0.25 },
    { text: 'придумывает альтернативы', at: 2.15 },
    { text: 'усложняет решения', at: 3.35 },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <div className="mb-[52px]" style={popStyle(lt, 0.08, 0.42, 16)}>
        <PixelMascot variant="thinking" time={t} size={150} />
      </div>

      <div className="w-full flex flex-col items-start gap-[16px] min-h-[210px]">
        {pills.map((pill) =>
          lt >= pill.at ? (
            <div
              key={pill.text}
              style={popStyle(lt, pill.at, 0.38, 16)}
              className="px-[26px] py-[15px] rounded-[18px] bg-[#1f242c] border border-white/[0.08] text-[21px] font-medium text-[#E5E9F0] shadow-[0_10px_24px_rgba(0,0,0,0.32)]"
            >
              {pill.text}
            </div>
          ) : null,
        )}
      </div>
    </div>
  );
};

/** Scene 16 (63.0s – 67.6s): "чаще всего использую medium" + /effort card + уровень сохранён */
export const Scene16UseMedium: React.FC<SceneProps> = ({ lt }) => {
  const savedP = easeOutCubic(progressBetween(lt, 1.55, 2.02));
  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['чаще всего', 'использую medium']}
        t={lt}
        startTimes={[0.02, 0.28]}
        className="mb-[50px]"
      />

      <GlassCard
        radius={24}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.12, 0.44, { y: 18 })}
      >
        <div className="px-[24px] py-[18px] border-b border-white/[0.08] flex items-center gap-[12px]">
          <ClaudeStarburstIcon size={28} />
          <span className="text-[20px] font-semibold font-mono text-[#E8ECF2]">/effort</span>
        </div>

        <div className="px-[18px] py-[22px]">
          <div className="relative grid grid-cols-5 items-center h-[42px]">
            {/* White active capsule on "medium" (index 1) */}
            <div
              style={{ left: '19%', width: '24%' }}
              className="absolute top-0 bottom-0 rounded-full bg-[#F5F7FA] shadow-[0_4px_14px_rgba(255,255,255,0.2)]"
            />
            {EFFORT_LEVELS.map((lvl, idx) => (
              <span
                key={lvl}
                className={`relative z-10 text-center text-[16.5px] font-semibold ${
                  idx === 1 ? 'text-[#12151A]' : 'text-[#8F96A4]'
                }`}
              >
                {lvl}
              </span>
            ))}
          </div>

          <div
            style={{
              maxHeight: `${Math.round(savedP * 54)}px`,
              opacity: savedP,
              marginTop: `${Math.round(savedP * 18)}px`,
            }}
            className="overflow-hidden flex items-center gap-[12px] pl-[6px]"
          >
            <GreenCheckIcon size={24} />
            <span className="text-[18px] font-medium text-[#A2AAB8]">уровень сохранён</span>
          </div>
        </div>
      </GlassCard>

      <div
        className="text-center text-[20px] leading-[1.35] text-[#9097A5] font-medium mt-[44px]"
        style={revealStyle(lt, 0.55, 0.45, { y: 8, blur: 6 })}
      >
        <span className="block">то есть средний</span>
        <span className="block">уровень мышления</span>
      </div>
    </div>
  );
};

/** Scene 17 (67.6s – 73.0s): "повышаю только тогда" + /effort high + сложная задача / спроектировать */
export const Scene17EffortHigh: React.FC<SceneProps> = ({ lt }) => (
  <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
    <SceneHeading
      lines={['повышаю', 'только тогда']}
      t={lt}
      startTimes={[0.02, 0.22]}
      className="mb-[54px]"
    />

    <GlassCard
      radius={999}
      className="px-[22px] py-[13px] flex items-center gap-[14px] mb-[32px]"
      style={popStyle(lt, 0.16, 0.42, 16)}
    >
      <ClaudeStarburstIcon size={32} />
      <span className="text-[22px] font-semibold font-mono text-[#F5F7FA] pr-[6px]">
        /effort high
      </span>
    </GlassCard>

    <div className="w-full grid grid-cols-2 gap-[18px] min-h-[196px]">
      {lt >= 3.15 && (
        <GlassCard
          radius={22}
          className="h-[192px] flex flex-col items-center justify-center gap-[16px] px-[14px]"
          style={popStyle(lt, 3.15, 0.42, 20)}
        >
          <PuzzleIcon size={68} />
          <span className="text-[19px] font-medium text-[#E5E9F0] text-center">сложная задача</span>
        </GlassCard>
      )}

      {lt >= 3.95 && (
        <GlassCard
          radius={22}
          className="h-[192px] flex flex-col items-center justify-center gap-[16px] px-[14px]"
          style={popStyle(lt, 3.95, 0.42, 20)}
        >
          <SetSquareIcon size={68} />
          <span className="text-[19px] font-medium text-[#E5E9F0] text-center">спроектировать</span>
        </GlassCard>
      )}
    </div>
  </div>
);

/** Scene 18 (73.0s – 76.4s): "третье [3] не держи одну сессию" + hourglass + "слишком долго" */
export const Scene18LongSession: React.FC<SceneProps> = ({ lt }) => {
  const exitWhip = easeInOutCubic(progressBetween(lt, 2.95, 3.4));
  const sandProg = 0.2 + 0.55 * progressBetween(lt, 0.0, 3.0);

  return (
    <div
      className="flex flex-col items-center justify-center w-full h-full px-[38px]"
      style={{
        transform: `translate3d(${exitWhip * 260}px, 0, 0)`,
        filter: exitWhip > 0.05 ? `blur(${(exitWhip * 16).toFixed(1)}px)` : 'none',
        opacity: 1 - exitWhip * 0.7,
      }}
    >
      <div className="flex flex-col items-center mb-[48px]">
        <div
          className="flex items-center gap-[14px] mb-[6px]"
          style={revealStyle(lt, 0.0, 0.4, { y: 12 })}
        >
          <span className="text-[36px] font-bold tracking-[-0.025em] text-[#F5F7FA]">третье</span>
          <BlueKeycapBadge num={3} size={50} />
        </div>
        <div
          className="text-[34px] font-bold tracking-[-0.025em] text-[#F5F7FA] text-center leading-[1.15]"
          style={revealStyle(lt, 0.45, 0.44, { y: 10, blur: 10 })}
        >
          не держи одну сессию
        </div>
      </div>

      <div className="mb-[48px]" style={popStyle(lt, 0.14, 0.46, 18)}>
        <BlueHourglassIcon size={118} progress={sandProg} />
      </div>

      <p
        className="text-[21px] text-[#9097A5] font-medium text-center"
        style={revealStyle(lt, 0.75, 0.42, { y: 8, blur: 6 })}
      >
        слишком долго
      </p>
    </div>
  );
};

/** Scene 19 (76.4s – 83.6s): "контекст забивается" + session card filling up */
export const Scene19ContextClogs: React.FC<SceneProps> = ({ lt }) => {
  const rows = [
    {
      icon: <SpeechBubbleIcon size={30} />,
      label: 'обсуждения',
      at: 0.4,
      targetPct: 43,
      tone: 'white' as const,
    },
    {
      icon: <CaterpillarBugIcon size={30} />,
      label: 'ошибки',
      at: 2.35,
      targetPct: 30,
      tone: 'white' as const,
    },
    {
      icon: <ReceiptIcon size={28} />,
      label: 'логи',
      at: 3.35,
      targetPct: 52,
      tone: 'white' as const,
    },
    {
      icon: <TargetIcon size={30} />,
      label: 'важно сейчас',
      at: 6.0,
      targetPct: 8,
      tone: 'orange' as const,
    },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['контекст', 'забивается']}
        t={lt}
        startTimes={[0.02, 0.22]}
        className="mb-[46px]"
      />

      <GlassCard
        radius={24}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.12, 0.42, { y: 18 })}
      >
        <div className="px-[24px] py-[18px] border-b border-white/[0.08] flex items-center gap-[12px]">
          <ClaudeStarburstIcon size={28} />
          <span className="text-[21px] font-semibold text-[#F2F5F9]">сессия</span>
        </div>

        <div className="px-[24px] py-[24px] flex flex-col gap-[24px] min-h-[322px] justify-center">
          {rows.map((row) => {
            if (lt < row.at) return null;
            const fill =
              row.targetPct * easeOutCubic(progressBetween(lt, row.at + 0.08, row.at + 0.65));
            return (
              <div
                key={row.label}
                className="flex items-center gap-[18px]"
                style={revealStyle(lt, row.at, 0.36, { y: 12, blur: 6 })}
              >
                <div className="w-[34px] flex items-center justify-center shrink-0">{row.icon}</div>
                <div className="flex-1">
                  <div className="text-[21px] font-medium text-[#E5E9F0] mb-[8px]">{row.label}</div>
                  <ProgressTrack percent={fill} tone={row.tone} height={11} />
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
};

/** Scene 20 (83.6s – 88.4s): "фиксируй в харнессе" + folder AGENTS.md/решения + 3 agent cards */
export const Scene20FixInHarness: React.FC<SceneProps> = ({ lt, t }) => {
  const exitBlur = easeInOutCubic(progressBetween(lt, 4.35, 4.8));
  return (
    <div
      className="flex flex-col items-center justify-center w-full h-full px-[44px]"
      style={{
        transform: `translate3d(${-exitBlur * 160}px, 0, 0)`,
        filter: exitBlur > 0.05 ? `blur(${(exitBlur * 14).toFixed(1)}px)` : 'none',
        opacity: 1 - exitBlur * 0.65,
      }}
    >
      <SceneHeading
        lines={['фиксируй', 'в харнессе']}
        t={lt}
        startTimes={[0.02, 0.2]}
        className="mb-[52px]"
      />

      <GlassCard
        radius={28}
        className="w-full px-[28px] py-[26px] flex items-center gap-[32px] mb-[46px]"
        style={revealStyle(lt, 0.14, 0.44, { y: 18 })}
      >
        <BlueFolderIcon size={86} />
        <div className="flex flex-col gap-[16px]">
          <div className="flex items-center gap-[12px]">
            <svg width="22" height="24" viewBox="0 0 22 24" fill="none" aria-hidden="true">
              <path d="M 3 2 H 13 L 19 8 V 22 H 3 V 2 Z" fill="#D4E5FA" />
              <path d="M 13 2 L 19 8 H 13 V 2 Z" fill="#8BB7F5" />
            </svg>
            <span className="text-[22px] font-semibold font-mono text-[#F2F5F9]">AGENTS.md</span>
          </div>
          <div className="flex items-center gap-[12px]">
            <PushpinIcon size={24} />
            <span className="text-[22px] font-medium text-[#E5E9F0]">решения</span>
          </div>
        </div>
      </GlassCard>

      {/* 3 mini agent cards below */}
      <div className="w-full grid grid-cols-3 gap-[14px] min-h-[144px]">
        {[0, 1, 2].map((idx) => {
          const at = 2.15 + idx * 0.28;
          if (lt < at) return <div key={idx} />;
          return (
            <GlassCard
              key={idx}
              radius={18}
              className="h-[140px] flex flex-col items-center justify-center gap-[10px] px-[8px]"
              style={popStyle(lt, at, 0.4, 20)}
            >
              <PixelMascot variant="laptop" time={t + idx * 0.5} size={78} />
              <div className="flex items-center gap-[5px]">
                <PushpinIcon size={15} />
                <span className="text-[14px] font-medium text-[#AEB5C2]">решения</span>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};

/** Scene 21 (88.4s – 93.2s): "начать с чистого контекста" + новая сессия card */
export const Scene21FreshContext: React.FC<SceneProps> = ({ lt }) => {
  const showHarness = lt >= 2.15;
  const hP = easeOutCubic(progressBetween(lt, 2.15, 2.6));

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['начать', 'с чистого контекста']}
        t={lt}
        startTimes={[0.02, 0.9]}
        className="mb-[54px]"
      />

      <GlassCard
        radius={24}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.14, 0.44, { y: 18 })}
      >
        <div className="px-[24px] py-[18px] border-b border-white/[0.08] flex items-center gap-[12px]">
          <ClaudeStarburstIcon size={28} />
          <span className="text-[21px] font-semibold text-[#F2F5F9]">новая сессия</span>
        </div>

        <div className="px-[24px] py-[24px]">
          <div className="flex items-center justify-between mb-[14px]">
            <span className="text-[21px] font-medium text-[#E5E9F0]">контекст</span>
            <span className="text-[18px] font-semibold tracking-[0.04em] text-[#ED8839]">
              ЧИСТЫЙ
            </span>
          </div>
          <ProgressTrack percent={7} tone="orange" height={11} />

          <div
            style={{
              maxHeight: showHarness ? `${Math.round(hP * 92)}px` : '0px',
              opacity: hP,
              marginTop: showHarness ? `${Math.round(hP * 24)}px` : '0px',
              paddingTop: showHarness ? `${Math.round(hP * 20)}px` : '0px',
              borderTop: showHarness ? '1px solid rgba(255,255,255,0.08)' : '0px solid transparent',
            }}
            className="overflow-hidden flex items-center justify-between"
          >
            <div className="flex items-center gap-[16px]">
              <ChainLinkIcon size={32} />
              <span className="text-[20px] font-medium text-[#E8ECF2] leading-[1.2]">
                решения
                <br />
                из харнесса
              </span>
            </div>
            <GreenCheckIcon size={28} />
          </div>
        </div>
      </GlassCard>
    </div>
  );
};
