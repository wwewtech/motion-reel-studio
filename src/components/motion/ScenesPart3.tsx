import React from 'react';
import { easeInOutCubic, easeOutCubic, progressBetween } from '../../motion/timeline';
import {
  BalanceScalesIcon,
  BlueFolderIcon,
  BlueKeycapBadge,
  BraidedKnotIcon,
  BriefcaseIcon,
  CheckboxCheckedIcon,
  ClaudeStarburstIcon,
  CompassIcon,
  MarkdownDocIcon,
  MarkdownMiniBadge,
  ReceiptIcon,
  RefreshSquareIcon,
  ScrollIcon,
  SpeechBubbleIcon,
  TokenCoinIcon,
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

/** Scene 22 (93.2s – 96.2s): "не усложняй оркестрацию" + [4] + braided knot + "без необходимости" */
export const Scene22Orchestration: React.FC<SceneProps> = ({ lt }) => (
  <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
    <SceneHeading
      lines={['не усложняй', 'оркестрацию']}
      t={lt}
      startTimes={[0.02, 0.3]}
      className="mb-[54px]"
    />

    <div className="flex items-center justify-center gap-[36px] mb-[54px]">
      <div style={popStyle(lt, 0.12, 0.4, 18)}>
        <BlueKeycapBadge num={4} size={78} />
      </div>
      <div style={popStyle(lt, 0.22, 0.44, 18)}>
        <BraidedKnotIcon size={112} />
      </div>
    </div>

    <p
      className="text-[20px] text-[#9097A5] font-medium text-center"
      style={revealStyle(lt, 0.6, 0.44, { y: 8, blur: 6 })}
    >
      без необходимости
    </p>
  </div>
);

/** Scene 23 (96.2s – 103.6s): "целая команда агентов" + 6 animated agent cards + bottom captions */
export const Scene23AgentTeam: React.FC<SceneProps> = ({ lt, t }) => {
  const showRow2 = lt >= 2.35;
  const captionPhase = lt >= 6.35 ? 2 : lt >= 4.55 ? 1 : 0;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[40px]">
      <SceneHeading
        lines={['целая команда', 'агентов']}
        t={lt}
        startTimes={[0.02, 0.35]}
        className="mb-[48px]"
      />

      {/* Row 1: 3 agents */}
      <div className="w-full grid grid-cols-3 gap-[14px] items-center mb-[14px]">
        <GlassCard
          radius={18}
          className="h-[118px] flex items-center justify-center"
          style={popStyle(lt, 0.08, 0.4, 16)}
        >
          <PixelMascot variant="laptop" time={t} size={80} />
        </GlassCard>
        <GlassCard
          radius={18}
          className="h-[92px] flex items-center justify-center"
          style={popStyle(lt, 0.24, 0.4, 16)}
        >
          <PixelMascot variant="magnifier" time={t + 0.4} size={84} />
        </GlassCard>
        <GlassCard
          radius={18}
          className="h-[92px] flex items-center justify-center"
          style={popStyle(lt, 0.4, 0.4, 16)}
        >
          <PixelMascot variant="checker" time={t + 0.8} size={82} />
        </GlassCard>
      </div>

      {/* Row 2: 3 more agents */}
      <div className="w-full grid grid-cols-3 gap-[14px] items-center min-h-[136px] mb-[36px]">
        {showRow2 && (
          <>
            <GlassCard
              radius={18}
              className="h-[92px] flex items-center justify-center"
              style={popStyle(lt, 2.35, 0.4, 16)}
            >
              <PixelMascot variant="visor" time={t + 0.2} size={84} />
            </GlassCard>
            <GlassCard
              radius={18}
              className="h-[116px] flex items-center justify-center"
              style={popStyle(lt, 2.52, 0.4, 16)}
            >
              <PixelMascot variant="question" time={t + 0.6} size={84} />
            </GlassCard>
            <GlassCard
              radius={18}
              className="h-[136px] flex items-center justify-center"
              style={popStyle(lt, 2.68, 0.4, 16)}
            >
              <PixelMascot variant="thinking" time={t + 1.0} size={96} />
            </GlassCard>
          </>
        )}
      </div>

      {/* Rotating bottom captions */}
      <div className="h-[34px] flex items-center justify-center">
        {captionPhase === 1 && (
          <div
            className="flex items-center gap-[10px] text-[19px] text-[#9EA6B4] font-medium"
            style={revealStyle(lt, 4.55, 0.32, { y: 8, blur: 6 })}
          >
            <SpeechBubbleIcon size={24} />
            <span>переговариваются</span>
          </div>
        )}
        {captionPhase === 2 && (
          <div
            className="flex items-center gap-[10px] text-[19px] text-[#9EA6B4] font-medium"
            style={revealStyle(lt, 6.35, 0.32, { y: 8, blur: 6 })}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle
                cx="10.5"
                cy="10.5"
                r="6.5"
                stroke="#5EA6FF"
                strokeWidth="2.4"
                fill="rgba(94,166,255,0.22)"
              />
              <line
                x1="15.5"
                y1="15.5"
                x2="21"
                y2="21"
                stroke="#5EA6FF"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
            <span>проверяют друг друга</span>
          </div>
        )}
      </div>
    </div>
  );
};

/** Scene 24 (103.6s – 109.8s): "каждый расходует токены" + счёт команды receipt card */
export const Scene24TeamBill: React.FC<SceneProps> = ({ lt }) => {
  const items = [
    { text: 'работа всех агентов', at: 0.38 },
    { text: 'передать контекст', at: 2.15 },
    { text: 'согласовать решения', at: 3.35 },
    { text: 'разобраться\nс противоречиями', at: 4.75 },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['каждый', 'расходует токены']}
        t={lt}
        startTimes={[0.02, 0.22]}
        className="mb-[48px]"
      />

      <GlassCard
        radius={24}
        className="w-full overflow-hidden"
        style={revealStyle(lt, 0.1, 0.42, { y: 18 })}
      >
        <div className="px-[26px] py-[18px] border-b border-white/[0.08] flex items-center gap-[12px]">
          <ReceiptIcon size={24} />
          <span className="text-[20px] font-semibold text-[#F2F5F9]">счёт команды</span>
        </div>

        <div className="px-[26px] py-[26px] flex flex-col gap-[24px] min-h-[296px]">
          {items.map((item) =>
            lt >= item.at ? (
              <div
                key={item.text}
                className="flex items-start gap-[16px]"
                style={revealStyle(lt, item.at, 0.36, { y: 10, blur: 6 })}
              >
                <div className="mt-[2px] shrink-0" style={popStyle(lt, item.at, 0.32, 0)}>
                  <TokenCoinIcon size={25} />
                </div>
                <span className="text-[21px] font-medium text-[#E8ECF2] leading-[1.28] whitespace-pre-line">
                  {item.text}
                </span>
              </div>
            ) : null,
          )}
        </div>
      </GlassCard>
    </div>
  );
};

/** Scene 25 (109.8s – 116.0s): "не всегда дают преимущество" + команда vs один агент */
export const Scene25Advantage: React.FC<SceneProps> = ({ lt, t }) => {
  const showRight = lt >= 4.75;
  const tilt = showRight ? 6 * easeOutCubic(progressBetween(lt, 4.75, 5.25)) : -4;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[36px]">
      <SceneHeading
        lines={['не всегда дают', 'преимущество']}
        t={lt}
        startTimes={[0.02, 0.24]}
        className="mb-[56px]"
      />

      <div className="w-full flex items-center justify-center gap-[14px] mb-[48px]">
        {/* Left card: команда */}
        <GlassCard
          radius={20}
          className="w-[190px] h-[126px] flex flex-col items-center justify-center gap-[8px] px-[10px] shrink-0"
          style={popStyle(lt, 0.14, 0.42, 16)}
        >
          <div className="flex items-center gap-[4px]">
            <PixelMascot variant="laptop" time={t} size={48} />
            <PixelMascot variant="magnifier" time={t + 0.4} size={48} />
            <PixelMascot variant="checker" time={t + 0.8} size={48} />
          </div>
          <span className="text-[16px] font-medium text-[#E5E9F0]">команда</span>
        </GlassCard>

        {/* Center scales */}
        <div className="shrink-0" style={popStyle(lt, 0.24, 0.42, 14)}>
          <BalanceScalesIcon size={58} tilt={tilt} />
        </div>

        {/* Right card: один агент */}
        <div className="w-[144px] h-[126px] shrink-0">
          {showRight && (
            <GlassCard
              radius={20}
              className="w-full h-full flex flex-col items-center justify-center gap-[8px] px-[10px]"
              style={popStyle(lt, 4.75, 0.42, 18)}
            >
              <PixelMascot variant="laptop" time={t} size={62} />
              <span className="text-[16px] font-medium text-[#E5E9F0]">один агент</span>
            </GlassCard>
          )}
        </div>
      </div>

      <p
        className="text-[20px] text-[#9097A5] font-medium text-center"
        style={revealStyle(lt, 0.45, 0.45, { y: 8, blur: 6 })}
      >
        в исследованиях
      </p>
    </div>
  );
};

/** Scene 26 (116.0s – 125.0s): "когда субагенты полезны" + основная сессия + parallel subagents */
export const Scene26SubagentsUseful: React.FC<SceneProps> = ({ lt, t }) => {
  const showParallel = lt >= 3.55;
  const showLogs = lt >= 5.15;
  const showResult = lt >= 6.75;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['когда субагенты', 'полезны']}
        t={lt}
        startTimes={[0.02, 0.35]}
        className="mb-[44px]"
      />

      {/* Main session card */}
      <GlassCard
        radius={24}
        className="w-full overflow-hidden mb-[56px]"
        style={revealStyle(lt, 0.1, 0.44, { y: 18 })}
      >
        <div className="px-[24px] py-[18px] border-b border-white/[0.08] flex items-center gap-[12px]">
          <ClaudeStarburstIcon size={28} />
          <span className="text-[21px] font-semibold text-[#F2F5F9]">основная сессия</span>
        </div>

        <div className="px-[24px] py-[24px] h-[76px] flex items-center">
          {showResult ? (
            <div
              className="flex items-center gap-[14px]"
              style={revealStyle(lt, 6.75, 0.38, { y: 8, blur: 6 })}
            >
              <CheckboxCheckedIcon size={28} />
              <span className="text-[22px] font-semibold text-[#F2F5F9]">
                {lt >= 7.3 ? 'короткий итог' : 'короткий'}
              </span>
            </div>
          ) : (
            <span className="text-[22px] font-medium text-[#8C93A2]">ждёт результат</span>
          )}
        </div>
      </GlassCard>

      {/* Bottom parallel subagents row */}
      <div className="w-full min-h-[178px] flex flex-col items-center">
        <div className="w-full flex items-center justify-center gap-[14px] mb-[22px]">
          {showParallel && (
            <>
              <GlassCard
                radius={18}
                className="w-[138px] h-[112px] flex items-center justify-center"
                style={popStyle(lt, 3.55, 0.4, 18)}
              >
                <PixelMascot variant="checker" time={t} size={86} />
              </GlassCard>

              <GlassCard
                radius={18}
                className="w-[140px] h-[98px] flex items-center justify-center"
                style={popStyle(lt, 3.8, 0.4, 18)}
              >
                <PixelMascot variant="visor" time={t + 0.5} size={86} />
              </GlassCard>
            </>
          )}

          {showLogs && (
            <GlassCard
              radius={18}
              className="w-[132px] h-[132px] flex flex-col items-center justify-center gap-[10px]"
              style={popStyle(lt, 5.15, 0.42, 18)}
            >
              <ReceiptIcon size={50} />
              <span className="text-[17px] font-medium text-[#E5E9F0]">логи</span>
            </GlassCard>
          )}
        </div>

        {showParallel && (
          <p
            className="text-[16.5px] text-[#8E95A3] font-medium text-center"
            style={revealStyle(lt, 3.7, 0.42, { y: 8, blur: 5 })}
          >
            независимые задачи параллельно
          </p>
        )}
      </div>
    </div>
  );
};

/** Scene 27 (125.0s – 130.8s): "чаще всего не нужна" + busy team card + Diane Sarkis citation card */
export const Scene27NotNeeded: React.FC<SceneProps> = ({ lt, t }) => {
  const showCitation = lt >= 3.15;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['чаще всего', 'не нужна']}
        t={lt}
        startTimes={[0.75, 1.35]}
        className="mb-[34px]"
      />

      {/* Team on every task card */}
      <GlassCard
        radius={26}
        className="w-full px-[24px] py-[24px] flex flex-col items-center mb-[26px]"
        style={revealStyle(lt, 0.08, 0.44, { y: 18 })}
      >
        <div className="flex items-end justify-center gap-[12px] mb-[18px]">
          <PixelMascot variant="laptop" time={t} size={64} />
          <PixelMascot variant="thinking" time={t + 0.3} size={68} />
          <PixelMascot variant="wrench" time={t + 0.6} size={66} />
          <PixelMascot variant="visor" time={t + 0.9} size={62} />
        </div>
        <StatusIndicator label="команда на каждую задачу" color="coral" />
      </GlassCard>

      {/* Citation card: Diane Sarkis */}
      <div className="w-full min-h-[192px]">
        {showCitation && (
          <GlassCard
            radius={22}
            className="w-full px-[24px] py-[22px]"
            style={popStyle(lt, 3.15, 0.46, 22)}
          >
            <div className="flex items-center gap-[10px] mb-[14px]">
              <span className="w-[26px] h-[26px] rounded-[7px] bg-[#E8ECF2] text-[#14171D] text-[12px] font-extrabold inline-flex items-center justify-center">
                AV
              </span>
              <span className="text-[16.5px] font-semibold text-[#F2F5F9]">Diane Sarkis</span>
              <span className="text-[15.5px] text-[#838A98]">October 22, 2026</span>
            </div>

            <div className="text-[19px] font-bold text-[#F5F7FA] leading-[1.28] mb-[12px]">
              Building agents: When to fold subagents into your main agent loop
            </div>

            <p className="text-[16px] text-[#9EA6B4] leading-[1.35]">
              “a single agent with skills frequently outperformed...”
            </p>
          </GlassCard>
        )}
      </div>
    </div>
  );
};

/** Scene 28 (130.8s – 133.4s): "следи за AGENTS.md" + [5] + Markdown doc icon */
export const Scene28AgentsMdIntro: React.FC<SceneProps> = ({ lt }) => {
  const exitBlur = easeInOutCubic(progressBetween(lt, 2.2, 2.6));
  return (
    <div
      className="flex flex-col items-center justify-center w-full h-full px-[44px]"
      style={{
        transform: `scale(${1 + exitBlur * 0.08})`,
        filter: exitBlur > 0.05 ? `blur(${(exitBlur * 12).toFixed(1)}px)` : 'none',
        opacity: 1 - exitBlur * 0.6,
      }}
    >
      <SceneHeading
        lines={['следи за', 'AGENTS.md']}
        t={lt}
        startTimes={[0.02, 0.22]}
        className="mb-[56px]"
      />

      <div className="flex items-center justify-center gap-[42px]">
        <div style={popStyle(lt, 0.14, 0.4, 18)}>
          <BlueKeycapBadge num={5} size={78} />
        </div>
        <div style={popStyle(lt, 0.75, 0.44, 18)}>
          <MarkdownDocIcon size={102} />
        </div>
      </div>
    </div>
  );
};

/** Scene 29 (133.4s – 141.8s): "не нужна огромная инструкция" -> "половина может не относиться" + highlights */
export const Scene29HugeInstruction: React.FC<SceneProps> = ({ lt }) => {
  const swapped = lt >= 3.2;
  const showFooterNote = lt >= 1.15 && !swapped;
  const showBottomPill = lt >= 6.45;

  const lines = [
    { num: 1, text: '# Правила проекта', isComment: true, hlAt: null },
    { num: 2, text: '- если деплой: ...', isComment: false, hlAt: 4.0 },
    { num: 3, text: '- если ревью: ...', isComment: false, hlAt: null },
    { num: 4, text: '- если тесты: ...', isComment: false, hlAt: 4.4 },
    { num: 5, text: '- если миграция: ...', isComment: false, hlAt: null },
    { num: 6, text: '- если релиз: ...', isComment: false, hlAt: 4.8 },
    { num: 7, text: '- если баг: ...', isComment: false, hlAt: null },
    { num: 8, text: '- если ...', isComment: false, hlAt: 5.2 },
  ];

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <div className="h-[96px] flex items-center justify-center mb-[34px]">
        {!swapped ? (
          <SceneHeading
            lines={['не нужна', 'огромная инструкция']}
            t={lt}
            startTimes={[0.95, 1.18]}
          />
        ) : (
          <SceneHeading
            lines={['половина', 'может не относиться']}
            t={lt}
            startTimes={[3.2, 3.4]}
          />
        )}
      </div>

      {/* AGENTS.md editor card */}
      <GlassCard
        radius={22}
        className="w-full overflow-hidden mb-[34px]"
        style={revealStyle(lt, 0.08, 0.44, { y: 18 })}
      >
        <div className="px-[22px] py-[16px] border-b border-white/[0.08] flex items-center gap-[10px]">
          <MarkdownMiniBadge size={18} />
          <span className="text-[19px] font-semibold font-mono text-[#F2F5F9]">AGENTS.md</span>
        </div>

        <div className="px-[18px] py-[18px] font-mono text-[17.5px] leading-[1.72] flex flex-col gap-[2px]">
          {lines.map((line) => {
            const hlProg =
              line.hlAt !== null
                ? easeOutCubic(progressBetween(lt, line.hlAt, line.hlAt + 0.55))
                : 0;
            return (
              <div
                key={line.num}
                className="relative flex items-center px-[8px] rounded-[7px] overflow-hidden"
              >
                {/* Warm amber highlight sweep */}
                {hlProg > 0 && (
                  <div
                    style={{
                      width: `${(hlProg * 100).toFixed(1)}%`,
                      background:
                        'linear-gradient(90deg, rgba(217,128,50,0.42) 0%, rgba(217,128,50,0.28) 100%)',
                    }}
                    className="absolute inset-y-[1px] left-0 rounded-[7px] pointer-events-none"
                  />
                )}
                <span className="relative z-10 w-[26px] text-[#666E7C] select-none tabular-nums">
                  {line.num}
                </span>
                <span
                  className={`relative z-10 ${
                    line.isComment ? 'text-[#8C94A3]' : 'text-[#EDF0F6]'
                  }`}
                >
                  {line.text}
                </span>
              </div>
            );
          })}

          {showFooterNote && (
            <div
              className="mt-[10px] pt-[12px] border-t border-white/[0.07] font-sans text-[16px] text-[#8E95A3] pl-[8px]"
              style={revealStyle(lt, 1.15, 0.4, { y: 6, blur: 4 })}
            >
              и на все случаи жизни
            </div>
          )}
        </div>
      </GlassCard>

      {/* Bottom pill: но занимают контекст */}
      <div className="h-[76px] w-full flex items-center justify-center">
        {showBottomPill && (
          <GlassCard
            radius={999}
            className="w-full px-[28px] py-[18px] flex items-center justify-center gap-[16px]"
            style={popStyle(lt, 6.15, 0.42, 18)}
          >
            <BlueFolderIcon size={32} />
            <span className="text-[21px] font-semibold text-[#F2F5F9]">но занимают контекст</span>
          </GlassCard>
        )}
      </div>
    </div>
  );
};

/** Scene 30 (141.8s – 149.6s): "вынеси в скиллы" + AGENTS.md pill + 3 skill briefcases */
export const Scene30ExtractSkills: React.FC<SceneProps> = ({ lt }) => {
  const showSkills = lt >= 4.55;
  const deployLoaded = lt >= 5.35;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
      <SceneHeading
        lines={['вынеси', 'в скиллы']}
        t={lt}
        startTimes={[0.02, 0.22]}
        className="mb-[48px]"
      />

      <GlassCard
        radius={34}
        className="w-full px-[28px] py-[26px] flex items-center gap-[28px] mb-[48px]"
        style={revealStyle(lt, 0.14, 0.44, { y: 18 })}
      >
        <MarkdownDocIcon size={64} />
        <div className="flex flex-col gap-[16px]">
          <div
            className="flex items-center gap-[12px]"
            style={revealStyle(lt, 0.22, 0.36, { y: 8 })}
          >
            <ScrollIcon size={26} />
            <span className="text-[21px] font-medium text-[#E8ECF2]">основные правила</span>
          </div>
          {lt >= 0.8 && (
            <div
              className="flex items-center gap-[12px]"
              style={revealStyle(lt, 0.8, 0.38, { y: 8 })}
            >
              <CompassIcon size={26} />
              <span className="text-[21px] font-medium text-[#E8ECF2]">навигация</span>
            </div>
          )}
        </div>
      </GlassCard>

      {/* Bottom 3 skill cards */}
      <div className="w-full grid grid-cols-3 gap-[14px] items-center min-h-[192px]">
        {showSkills && (
          <>
            <GlassCard
              radius={20}
              className="h-[154px] flex flex-col items-center justify-center gap-[14px]"
              style={popStyle(lt, 4.55, 0.4, 18)}
            >
              <BriefcaseIcon size={58} />
              <span className="text-[19px] font-medium text-[#E5E9F0]">ревью</span>
            </GlassCard>

            <GlassCard
              radius={20}
              className="flex flex-col items-center justify-center gap-[12px] px-[8px]"
              style={{
                ...popStyle(lt, 4.75, 0.4, 18),
                height: deployLoaded ? 192 : 168,
                transition: 'height 260ms cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <BriefcaseIcon size={64} />
              <span className="text-[19px] font-semibold text-[#F5F7FA]">деплой</span>
              {deployLoaded && (
                <div
                  className="flex items-center gap-[6px] text-[14.5px] font-medium text-[#AEB5C2]"
                  style={revealStyle(lt, 5.35, 0.3, { y: 6, blur: 4 })}
                >
                  <span className="w-[9px] h-[9px] rounded-[3px] bg-[#65C484] inline-block" />
                  <span>загружен</span>
                </div>
              )}
            </GlassCard>

            <GlassCard
              radius={20}
              className="h-[154px] flex flex-col items-center justify-center gap-[14px]"
              style={popStyle(lt, 4.95, 0.4, 18)}
            >
              <BriefcaseIcon size={58} />
              <span className="text-[19px] font-medium text-[#E5E9F0]">тесты</span>
            </GlassCard>
          </>
        )}
      </div>
    </div>
  );
};

/** Scene 31 (149.6s – 157.87s): Finale — "начни там, где лишняя работа" + 3 cards + Claude Code limit callback */
export const Scene31Finale: React.FC<SceneProps> = ({ lt }) => {
  const showCard2 = lt >= 3.95;
  const showCard3 = lt >= 4.95;
  const showClaude = lt >= 5.95;
  const barPct = 62 + 38 * easeOutCubic(progressBetween(lt, 5.95, 7.05));
  const exhausted = lt >= 7.1;

  return (
    <div className="flex flex-col items-center justify-center w-full h-full px-[42px]">
      <SceneHeading
        lines={['начни там, где', 'лишняя работа']}
        t={lt}
        startTimes={[0.02, 0.24]}
        className="mb-[50px]"
      />

      {/* 3 recap cards */}
      <div className="w-full grid grid-cols-3 gap-[14px] mb-[48px] min-h-[168px]">
        <GlassCard
          radius={20}
          className="h-[164px] flex flex-col items-center justify-center gap-[14px] px-[8px]"
          style={popStyle(lt, 0.16, 0.4, 18)}
        >
          <RefreshSquareIcon size={54} />
          <span className="text-[16.5px] font-medium text-[#E5E9F0] text-center">переделки</span>
        </GlassCard>

        {showCard2 ? (
          <GlassCard
            radius={20}
            className="h-[164px] flex flex-col items-center justify-center gap-[12px] px-[8px]"
            style={popStyle(lt, 3.95, 0.4, 18)}
          >
            <BlueFolderIcon size={58} />
            <span className="text-[16.5px] font-medium text-[#E5E9F0] text-center leading-[1.2]">
              забитый
              <br />
              контекст
            </span>
          </GlassCard>
        ) : (
          <div />
        )}

        {showCard3 ? (
          <GlassCard
            radius={20}
            className="h-[164px] flex flex-col items-center justify-center gap-[12px] px-[8px]"
            style={popStyle(lt, 4.95, 0.4, 18)}
          >
            <BraidedKnotIcon size={62} />
            <span className="text-[16.5px] font-medium text-[#E5E9F0] text-center leading-[1.2]">
              сложная
              <br />
              оркестрация
            </span>
          </GlassCard>
        ) : (
          <div />
        )}
      </div>

      {/* Callback Claude Code limit card */}
      <div className="w-full min-h-[118px]">
        {showClaude && (
          <GlassCard
            radius={32}
            className="w-full px-[24px] py-[22px]"
            style={popStyle(lt, 5.95, 0.44, 22)}
          >
            <div className="flex items-center justify-between mb-[16px]">
              <div className="flex items-center gap-[14px]">
                <ClaudeStarburstIcon size={32} />
                <span className="text-[23px] font-semibold text-[#F5F7FA]">Claude Code</span>
              </div>
              <div className="min-w-[112px] flex justify-end">
                {exhausted ? (
                  <div style={revealStyle(lt, 7.1, 0.25, { y: 6, blur: 4 })}>
                    <StatusIndicator label="исчерпан" color="coral" />
                  </div>
                ) : (
                  <span className="text-[16px] tracking-[0.06em] text-[#7D8594] font-medium">
                    ЛИМИТ
                  </span>
                )}
              </div>
            </div>
            <ProgressTrack percent={barPct} tone="orange" height={12} />
          </GlassCard>
        )}
      </div>
    </div>
  );
};
