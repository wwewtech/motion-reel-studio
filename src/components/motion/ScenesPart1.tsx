import React from 'react';
import {
  AVATAR_SRC,
  clamp,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  progressBetween,
} from '../../motion/timeline';
import {
  BlueKeycapBadge,
  BlueLaptopIcon,
  BluePencilIcon,
  CaterpillarBugIcon,
  ClaudeStarburstIcon,
  CodexKnotIcon,
  DocPencilIcon,
  GearIcon,
  GreenCheckIcon,
  MatrixSpinner,
  MinusOrangeIcon,
  MouseCursorIcon,
  QuestionCircleIcon,
  RefreshSquareIcon,
  SpeechBubbleIcon,
  SpiralNotepadIcon,
  TargetIcon,
  TelegramPlaneIcon,
  WingedWalletIcon,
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

export interface SceneProps {
  /** Local elapsed time inside this scene (seconds from scene.start) */
  lt: number;
  /** Global absolute time (seconds from 0) */
  t: number;
}

/** Scene 1 (0.0s – 2.8s): "почему лимиты улетают" + Claude Code & Codex limit cards */
export const Scene01Limits: React.FC<SceneProps> = ({ lt }) => {
  const bar1 = 55 + 45 * easeOutCubic(progressBetween(lt, 0.0, 1.05));
  const bar2 = 25 + 75 * easeOutCubic(progressBetween(lt, 0.15, 1.25));
  const exhausted1 = lt >= 1.6;
  const exhausted2 = lt >= 1.75;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[46px]">
      <SceneHeading
        lines={['почему лимиты', 'улетают']}
        t={lt}
        startTimes={[0, 0.35]}
        className="mb-[56px]"
      />

      <div className="w-full flex flex-col gap-[22px]">
        {/* Claude Code card */}
        <GlassCard
          radius={34}
          className="px-[26px] py-[24px]"
          style={revealStyle(lt, 0.0, 0.45, { y: 18 })}
        >
          <div className="flex items-center justify-between mb-[18px]">
            <div className="flex items-center gap-[14px]">
              <ClaudeStarburstIcon size={34} />
              <span className="text-[24px] font-semibold tracking-[-0.015em] text-[#F5F7FA]">
                Claude Code
              </span>
            </div>
            <div className="min-w-[116px] flex justify-end">
              {exhausted1 ? (
                <div style={revealStyle(lt, 1.6, 0.25, { y: 6, blur: 4 })}>
                  <StatusIndicator label="исчерпан" color="coral" />
                </div>
              ) : (
                <span className="text-[17px] tracking-[0.06em] text-[#7D8594] font-medium">
                  ЛИМИТ
                </span>
              )}
            </div>
          </div>
          <ProgressTrack percent={bar1} tone="orange" height={13} />
        </GlassCard>

        {/* Codex card */}
        <GlassCard
          radius={34}
          className="px-[26px] py-[24px]"
          style={revealStyle(lt, 0.16, 0.48, { y: 20 })}
        >
          <div className="flex items-center justify-between mb-[18px]">
            <div className="flex items-center gap-[14px]">
              <CodexKnotIcon size={34} />
              <span className="text-[24px] font-semibold tracking-[-0.015em] text-[#F5F7FA]">
                Codex
              </span>
            </div>
            <div className="min-w-[116px] flex justify-end">
              {exhausted2 ? (
                <div style={revealStyle(lt, 1.75, 0.25, { y: 6, blur: 4 })}>
                  <StatusIndicator label="исчерпан" color="coral" />
                </div>
              ) : (
                <span className="text-[17px] tracking-[0.06em] text-[#7D8594] font-medium">
                  ЛИМИТ
                </span>
              )}
            </div>
          </div>
          <ProgressTrack percent={bar2} tone="orange" height={13} />
        </GlassCard>
      </div>
    </div>
  );
};

/** Scene 2 (2.8s – 6.0s): "тратить впустую" + mascot + flying winged wallet */
export const Scene02Waste: React.FC<SceneProps> = ({ lt, t }) => {
  const showFullSub = lt >= 0.72;
  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['тратить', 'впустую']}
        t={lt}
        startTimes={[0.05, 0.22]}
        className="mb-[56px]"
      />

      <div className="flex items-center justify-center gap-[56px] mb-[48px]">
        <div style={popStyle(lt, 0.15, 0.45)}>
          <PixelMascot variant="laptop" time={t} size={136} />
        </div>
        <div style={popStyle(lt, 0.28, 0.48)}>
          <WingedWalletIcon size={126} time={t} />
        </div>
      </div>

      <div className="min-h-[60px] text-center text-[22px] leading-[1.35] text-[#9097A5] font-medium">
        {!showFullSub ? (
          <span style={revealStyle(lt, 0.32, 0.35, { y: 8, blur: 6 })}>часто</span>
        ) : (
          <div style={revealStyle(lt, 0.72, 0.4, { y: 6, blur: 6 })}>
            <span className="block">часто мы сами</span>
            <span className="block">заставляем агента</span>
          </div>
        )}
      </div>
    </div>
  );
};

/** Scene 3 (6.0s – 8.1s): "пять советов" + 1 2 3 4 5 keycaps + "как это исправить" */
export const Scene03FiveTips: React.FC<SceneProps> = ({ lt }) => (
  <div className="flex flex-col items-center justify-center w-full h-full px-[36px]">
    <SceneHeading lines={['пять советов']} t={lt} startTimes={[0.02]} className="mb-[52px]" />

    <div className="flex items-center justify-center gap-[15px] mb-[54px]">
      {[1, 2, 3, 4, 5].map((n, i) => (
        <div key={n} style={popStyle(lt, 0.08 + i * 0.1, 0.36, 26)}>
          <BlueKeycapBadge num={n} size={74} />
        </div>
      ))}
    </div>

    <p
      className="text-[22px] text-[#9097A5] font-medium text-center"
      style={revealStyle(lt, 0.42, 0.5, { y: 8, blur: 8 })}
    >
      как это исправить
    </p>
  </div>
);

/** Scene 4 (8.1s – 11.0s): "первое [1] планируй работу" + план -> потом -> реализация */
export const Scene04PlanFirst: React.FC<SceneProps> = ({ lt }) => {
  const arcProg = easeOutCubic(progressBetween(lt, 1.32, 1.82));
  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <div className="flex flex-col items-center mb-[64px]">
        <div
          className="flex items-center gap-[14px] mb-[6px]"
          style={revealStyle(lt, 0.0, 0.4, { y: 12 })}
        >
          <span className="text-[37px] font-bold tracking-[-0.025em] text-[#F5F7FA]">первое</span>
          <BlueKeycapBadge num={1} size={52} />
        </div>
        <div className="text-[37px] font-bold tracking-[-0.025em] text-[#F5F7FA] leading-[1.15]">
          <span style={revealStyle(lt, 0.15, 0.42, { y: 10, blur: 10 })}>планируй </span>
          <span style={revealStyle(lt, 0.45, 0.42, { y: 10, blur: 10 })}>работу</span>
        </div>
      </div>

      <div className="w-full relative h-[220px]">
        {/* Top-left card: план */}
        <GlassCard
          radius={22}
          className="absolute left-[4px] top-0 w-[300px] px-[24px] py-[22px] flex items-center gap-[20px]"
          style={popStyle(lt, 0.22, 0.42, 18)}
        >
          <SpiralNotepadIcon size={48} />
          <span className="text-[22px] font-semibold text-[#F2F5F9]">план</span>
        </GlassCard>

        {/* Curved dotted connector with "потом" */}
        <svg
          className="absolute right-[52px] top-[34px] pointer-events-none"
          width="110"
          height="112"
          viewBox="0 0 110 112"
          fill="none"
          style={{ opacity: clamp(arcProg * 1.4, 0, 1) }}
        >
          <path
            d="M 10 12 Q 78 24, 62 98"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2.2"
            strokeDasharray="3 8"
            strokeLinecap="round"
            pathLength={100}
            strokeDashoffset={100 * (1 - arcProg)}
          />
          <text
            x="64"
            y="48"
            fill="#8F97A6"
            fontSize="15"
            fontWeight="500"
            transform="rotate(42, 64, 48)"
          >
            потом
          </text>
        </svg>

        {/* Bottom-right card: реализация */}
        <GlassCard
          radius={22}
          className="absolute right-[4px] bottom-0 w-[312px] px-[24px] py-[22px] flex items-center gap-[20px]"
          style={popStyle(lt, 1.55, 0.42, 22)}
        >
          <BlueLaptopIcon size={50} />
          <span className="text-[22px] font-semibold text-[#F2F5F9]">реализация</span>
        </GlassCard>
      </div>
    </div>
  );
};

/** Scene 5 (11.0s – 15.8s): "агент написал половину проекта" + 50% -> X вообще не то */
export const Scene05HalfProject: React.FC<SceneProps> = ({ lt, t }) => {
  const barPct = 50 * easeOutCubic(progressBetween(lt, 0.65, 1.45));
  const showError = lt >= 4.2;
  const errProg = easeOutCubic(progressBetween(lt, 4.2, 4.55));

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['агент написал', 'половину проекта']}
        t={lt}
        startTimes={[0.0, 0.35]}
        className="mb-[26px]"
      />

      <div className="mb-[-14px] z-10" style={popStyle(lt, 0.15, 0.42, 16)}>
        <PixelMascot variant="laptop" time={t} size={118} />
      </div>

      <GlassCard
        radius={24}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.12, 0.45, { y: 18 })}
      >
        {/* Window top bar */}
        <div className="px-[26px] py-[20px] border-b border-white/[0.08] flex items-center gap-[12px]">
          <svg width="24" height="22" viewBox="0 0 24 22" fill="none" aria-hidden="true">
            <path
              d="M 2 5 C 2 3.3, 3.3 2, 5 2 H 9.6 L 12 4.8 H 19 C 20.7 4.8, 22 6.1, 22 7.8 V 17 C 22 18.7, 20.7 20, 19 20 H 5 C 3.3 20, 2 18.7, 2 17 Z"
              fill="#EAEFF6"
            />
          </svg>
          <span className="text-[21px] font-semibold text-[#F2F5F9]">проект</span>
        </div>

        {/* Progress section */}
        <div className="px-[26px] pt-[26px] pb-[28px]">
          <div
            className="flex items-center justify-between mb-[14px]"
            style={revealStyle(lt, 0.55, 0.38, { y: 8 })}
          >
            <span className="text-[21px] font-medium text-[#E5E9F0]">написано</span>
            <span className="text-[21px] font-semibold text-[#ED8839] tabular-nums">
              {Math.round(barPct)}%
            </span>
          </div>
          <ProgressTrack percent={barPct} tone="orange" height={11} />

          {/* Error expansion: X • вообще не то */}
          <div
            style={{
              maxHeight: showError ? `${Math.round(errProg * 72)}px` : '0px',
              opacity: errProg,
              marginTop: showError ? `${Math.round(errProg * 22)}px` : '0px',
              paddingTop: showError ? `${Math.round(errProg * 18)}px` : '0px',
              borderTop: showError ? '1px solid rgba(255,255,255,0.08)' : '0px solid transparent',
            }}
            className="overflow-hidden flex items-center gap-[14px]"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M 4 4 L 20 20 M 20 4 L 4 20"
                stroke="#D98243"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
            <StatusIndicator label="вообще не то" color="coral" />
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

/** Scene 6 (15.8s – 19.2s): Circular dotted orbit: переписывание -> новые ошибки -> ещё правки */
export const Scene06RewriteLoop: React.FC<SceneProps> = ({ lt }) => {
  const orbitRot = lt * 12;
  return (
    <div className="flex items-center justify-center w-full h-full px-[36px]">
      <div className="relative w-[420px] h-[420px] flex items-center justify-center">
        {/* Rotating dotted orbit circle */}
        <svg
          width="330"
          height="330"
          viewBox="0 0 330 330"
          className="absolute"
          style={{
            opacity: clamp(progressBetween(lt, 0, 0.4), 0, 1),
            transform: `rotate(${orbitRot}deg)`,
          }}
        >
          <circle
            cx="165"
            cy="165"
            r="142"
            fill="none"
            stroke="rgba(255,255,255,0.42)"
            strokeWidth="2.2"
            strokeDasharray="2 9"
            strokeLinecap="round"
          />
        </svg>

        {/* Top card: переписывание */}
        <GlassCard
          radius={20}
          className="absolute top-[12px] left-1/2 -translate-x-1/2 w-[144px] h-[144px] flex flex-col items-center justify-center gap-[12px] px-[10px]"
          style={popStyle(lt, 0.08, 0.4, 16)}
        >
          <RefreshSquareIcon size={54} />
          <span className="text-[15.5px] font-medium text-[#E5E9F0] text-center leading-tight">
            переписывание
          </span>
        </GlassCard>

        {/* Bottom-right card: новые ошибки */}
        <GlassCard
          radius={20}
          className="absolute bottom-[36px] right-[8px] w-[144px] h-[144px] flex flex-col items-center justify-center gap-[10px] px-[10px]"
          style={popStyle(lt, 1.0, 0.4, 18)}
        >
          <CaterpillarBugIcon size={52} />
          <span className="text-[15.5px] font-medium text-[#E5E9F0] text-center leading-[1.2]">
            новые
            <br />
            ошибки
          </span>
        </GlassCard>

        {/* Bottom-left card: ещё правки */}
        <GlassCard
          radius={20}
          className="absolute bottom-[36px] left-[8px] w-[144px] h-[144px] flex flex-col items-center justify-center gap-[10px] px-[10px]"
          style={popStyle(lt, 2.0, 0.4, 18)}
        >
          <BluePencilIcon size={50} />
          <span className="text-[15.5px] font-medium text-[#E5E9F0] text-center leading-[1.2]">
            ещё
            <br />
            правки
          </span>
        </GlassCard>
      </div>
    </div>
  );
};

/** Scene 7 (19.2s – 24.2s): "сначала разбери задачу" + гриллинг -> спецификация -> 3rd card teaser */
export const Scene07AnalyzeTask: React.FC<SceneProps> = ({ lt }) => {
  const showSpec = lt >= 3.35;
  const showThird = lt >= 3.95;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[38px]">
      <SceneHeading
        lines={['сначала разбери', 'задачу']}
        t={lt}
        startTimes={[0.02, 0.45]}
        className="mb-[56px]"
      />

      <div className="w-full flex items-center justify-start gap-[16px] pl-[10px]">
        <GlassCard
          radius={20}
          className="w-[146px] h-[154px] flex flex-col items-center justify-center gap-[14px] shrink-0"
          style={popStyle(lt, 0.16, 0.42, 18)}
        >
          <SpeechBubbleIcon size={56} />
          <span className="text-[17px] font-medium text-[#E5E9F0]">гриллинг</span>
        </GlassCard>

        {showSpec && (
          <GlassCard
            radius={20}
            className="w-[160px] h-[154px] flex flex-col items-center justify-center gap-[14px] shrink-0"
            style={popStyle(lt, 3.35, 0.42, 18)}
          >
            <DocPencilIcon size={56} />
            <span className="text-[17px] font-medium text-[#E5E9F0]">спецификация</span>
          </GlassCard>
        )}

        {showThird && (
          <GlassCard
            radius={18}
            className="w-[104px] h-[108px] shrink-0 opacity-75"
            style={popStyle(lt, 3.95, 0.35, 16)}
          >
            <div />
          </GlassCard>
        )}
      </div>
    </div>
  );
};

/** Scene 8 (24.2s – 30.8s): "принять решения заранее" + checklist with ? -> green checks */
export const Scene08DecideEarly: React.FC<SceneProps> = ({ lt }) => {
  const rows = [
    { icon: <TargetIcon size={28} />, label: 'что делаем', checkAt: 3.4 },
    { icon: <GearIcon size={28} />, label: 'как должно работать', checkAt: 4.4 },
    { icon: <MinusOrangeIcon size={28} />, label: 'какие ограничения', checkAt: 5.4 },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['принять решения', 'заранее']}
        t={lt}
        startTimes={[0.1, 0.35]}
        className="mb-[48px]"
      />

      <GlassCard
        radius={24}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.15, 0.48, { y: 20 })}
      >
        {/* Header row */}
        <div className="px-[26px] py-[20px] border-b border-white/[0.08] flex items-center gap-[14px]">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="4" stroke="#C5CCD8" strokeWidth="1.8" />
            <path
              d="M 7.5 11.8 L 10.5 14.8 L 16.5 8.8"
              stroke="#C5CCD8"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="text-[21px] font-semibold text-[#F2F5F9]">что решили</span>
        </div>

        {/* Decision rows */}
        <div className="px-[26px] py-[22px] flex flex-col gap-[26px]">
          {rows.map((row, idx) => {
            const checked = lt >= row.checkAt;
            return (
              <div
                key={row.label}
                className="flex items-center justify-between gap-[12px]"
                style={revealStyle(lt, 0.28 + idx * 0.14, 0.38, { y: 10 })}
              >
                <div className="flex items-center gap-[16px]">
                  {row.icon}
                  <span className="text-[21px] font-medium text-[#E8ECF2]">{row.label}</span>
                </div>
                <div className="shrink-0">
                  {checked ? (
                    <div style={popStyle(lt, row.checkAt, 0.32, 0)}>
                      <GreenCheckIcon size={28} />
                    </div>
                  ) : (
                    <QuestionCircleIcon size={28} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </div>
  );
};

/** Scene 9 (30.8s – 34.8s): "чтобы агент не додумывал" + thinking mascot + "100 раз переделать" */
export const Scene09NoGuessing: React.FC<SceneProps> = ({ lt, t }) => {
  const show100 = lt >= 2.75;
  const shiftLeft = easeOutCubic(progressBetween(lt, 2.75, 3.15)) * 14;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[42px]">
      <SceneHeading
        lines={['чтобы агент', 'не додумывал']}
        t={lt}
        startTimes={[0.04, 0.24]}
        className="mb-[54px]"
      />

      <div className="w-full flex items-center justify-center gap-[26px] min-h-[220px]">
        <div
          style={{
            ...popStyle(lt, 0.14, 0.45),
            transform: `translateX(${-shiftLeft}px)`,
          }}
        >
          <PixelMascot variant="thinking" time={t} size={146} />
        </div>

        {show100 && (
          <GlassCard
            radius={24}
            className="w-[218px] h-[222px] flex flex-col items-center justify-center gap-[10px] px-[16px]"
            style={popStyle(lt, 2.75, 0.42, 22)}
          >
            <RefreshSquareIcon size={50} />
            <span className="text-[35px] font-extrabold text-[#ED8839] leading-none tracking-[-0.02em] mt-[6px]">
              100 раз
            </span>
            <span className="text-[19px] font-medium text-[#9DA5B4]">переделать</span>
          </GlassCard>
        )}
      </div>
    </div>
  );
};

/** Scene 10 (34.8s – 38.4s): "сразу его останавливай" + Claude Code Working... -> click esc -> Interrupted */
export const Scene10StopImmediately: React.FC<SceneProps> = ({ lt, t }) => {
  const cursorAppear = progressBetween(lt, 0.75, 1.25);
  const clickPhase = progressBetween(lt, 1.32, 1.52);
  const interrupted = lt >= 1.68;
  const exitWhip = easeInOutCubic(progressBetween(lt, 3.18, 3.6));

  const cursorX = 76 * (1 - easeOutCubic(cursorAppear));
  const cursorY = 58 * (1 - easeOutCubic(cursorAppear));
  const escPressed = clickPhase > 0.15 && clickPhase < 0.85;

  return (
    <div
      className="flex flex-col items-center justify-center w-full h-full px-[44px]"
      style={{
        transform: `translate3d(${-exitWhip * 260}px, 0, 0)`,
        filter: exitWhip > 0.05 ? `blur(${(exitWhip * 16).toFixed(1)}px)` : 'none',
        opacity: 1 - exitWhip * 0.7,
      }}
    >
      <SceneHeading
        lines={['сразу его', 'останавливай']}
        t={lt}
        startTimes={[0.04, 0.24]}
        className="mb-[54px]"
      />

      <GlassCard
        radius={26}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.1, 0.44, { y: 18 })}
      >
        {/* Header */}
        <div className="px-[26px] py-[20px] border-b border-white/[0.08] flex items-center gap-[14px]">
          <ClaudeStarburstIcon size={32} />
          <span className="text-[23px] font-semibold text-[#F5F7FA]">Claude Code</span>
        </div>

        {/* Status body */}
        <div className="px-[26px] py-[26px] flex flex-col gap-[24px]">
          <div className="h-[34px] flex items-center gap-[16px]">
            {interrupted ? (
              <div style={revealStyle(lt, 1.68, 0.26, { y: 6, blur: 4 })}>
                <StatusIndicator label="Interrupted by user" color="coral" />
              </div>
            ) : (
              <>
                <MatrixSpinner time={t} size={28} />
                <span className="text-[22px] font-medium text-[#E5E9F0]">Working...</span>
              </>
            )}
          </div>

          {/* ESC button row */}
          <div className="flex items-center gap-[20px] relative">
            <div
              style={{
                transform: escPressed ? 'scale(0.93) translateY(2px)' : 'scale(1)',
                transition: 'transform 80ms ease-out',
              }}
              className="px-[34px] py-[13px] rounded-[16px] bg-[#22272f] border border-white/[0.12] text-[22px] font-medium text-[#F1F4F8] shadow-inner select-none"
            >
              esc
            </div>
            <span className="text-[21px] text-[#8E95A3] font-medium">to interrupt</span>

            {/* Animated pointer cursor */}
            {cursorAppear > 0 && !interrupted && (
              <div
                style={{
                  position: 'absolute',
                  left: 74 + cursorX,
                  top: 24 + cursorY,
                  opacity: clamp(cursorAppear * 2, 0, 1),
                  transform: escPressed ? 'scale(0.88)' : 'scale(1)',
                }}
                className="pointer-events-none drop-shadow-[0_6px_10px_rgba(0,0,0,0.6)]"
              >
                <MouseCursorIcon size={30} />
              </div>
            )}
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

/** Scene 11 (38.4s – 43.8s): "в своём Telegram-канале" + Кирилл Сачков card expanding to Subscribe */
export const Scene11Telegram: React.FC<SceneProps> = ({ lt }) => {
  const expandP = easeOutCubic(progressBetween(lt, 3.15, 3.72));
  const cursorP = easeOutCubic(progressBetween(lt, 3.75, 4.18));
  const clickDown = lt >= 4.22 && lt <= 4.5;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['в своём', 'Telegram-канале']}
        t={lt}
        startTimes={[0.04, 0.24]}
        className="mb-[56px]"
      />

      <GlassCard
        radius={24}
        className="w-full px-[28px] py-[30px] flex flex-col items-center relative"
        style={revealStyle(lt, 0.14, 0.46, { y: 18 })}
      >
        <div className="w-[82px] h-[82px] rounded-full overflow-hidden ring-2 ring-white/15 mb-[18px] bg-[#101c30]">
          <img src={AVATAR_SRC} alt="Кирилл Сачков" className="w-full h-full object-cover" />
        </div>
        <div className="text-[24px] font-bold text-[#F5F7FA] tracking-[-0.015em]">
          Кирилл Сачков
        </div>
        <div className="text-[17px] text-[#8E95A3] mt-[6px] tabular-nums">6 216 подписчиков</div>

        {/* Expanding Telegram handle + Subscribe CTA */}
        <div
          style={{
            maxHeight: `${Math.round(expandP * 136)}px`,
            opacity: expandP,
            marginTop: `${Math.round(expandP * 22)}px`,
          }}
          className="w-full overflow-hidden flex flex-col gap-[16px]"
        >
          <div className="flex items-center gap-[10px]">
            <TelegramPlaneIcon size={24} />
            <span className="text-[18px] font-medium text-[#8ECAF9]">t.me/sachkov_blog</span>
          </div>

          <div
            style={{
              background: clickDown
                ? 'linear-gradient(180deg, #279FE2 0%, #1F8DCB 100%)'
                : 'linear-gradient(180deg, #43BDF9 0%, #30A8EB 100%)',
              transform: clickDown ? 'scale(0.975)' : 'scale(1)',
            }}
            className="w-full py-[13px] rounded-[14px] text-center text-[19px] font-semibold text-white shadow-[0_10px_24px_rgba(56,182,247,0.28)]"
          >
            подписаться
          </div>
        </div>

        {/* Cursor gliding onto Subscribe button */}
        {cursorP > 0 && (
          <div
            style={{
              position: 'absolute',
              right: 84 - (1 - cursorP) * 45,
              bottom: 18 - (1 - cursorP) * 38,
              opacity: clamp(cursorP * 1.8, 0, 1),
              transform: clickDown ? 'scale(0.88)' : 'scale(1)',
            }}
            className="pointer-events-none drop-shadow-[0_6px_10px_rgba(0,0,0,0.65)]"
          >
            <MouseCursorIcon size={30} />
          </div>
        )}
      </GlassCard>

      <p
        className="text-[19px] text-[#8F97A5] font-medium text-center mt-[46px]"
        style={revealStyle(lt, 0.45, 0.45, { y: 10, blur: 6 })}
      >
        как я выстраиваю работу с агентом
      </p>
    </div>
  );
};
