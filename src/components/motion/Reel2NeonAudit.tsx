import React from 'react';
import { Ban, Check, DollarSign, Eye, Lock, User, X, Zap } from 'lucide-react';
import { clamp, easeInOutCubic, easeOutCubic, progressBetween } from '../../motion/timeline';
import { ALEKSEEV_AVATAR_SRC } from '../../motion/reels';
import { BlueFolderIcon, ClaudeStarburstGlyph, MouseCursorIcon, TelegramPlaneIcon } from './Icons';
import { popStyle, revealStyle } from './Primitives';
import {
  AuroraDome,
  CaseStepper,
  ClawdFlatIcon,
  LightHeadline,
  NeonSparkleIcon,
} from './LightPrimitives';

const CODE_LINES = [
  [
    { w: 42, c: '#F59E0B' },
    { w: 72, c: '#38BDF8' },
    { w: 30, c: '#C084FC' },
  ],
  [
    { w: 28, c: '#4ADE80' },
    { w: 88, c: '#FB7185' },
    { w: 44, c: '#60A5FA' },
  ],
  [
    { w: 56, c: '#C084FC' },
    { w: 60, c: '#FBBF24' },
  ],
  [
    { w: 36, c: '#38BDF8' },
    { w: 94, c: '#F472B6' },
    { w: 26, c: '#34D399' },
  ],
  [
    { w: 68, c: '#60A5FA' },
    { w: 48, c: '#F59E0B' },
  ],
  [
    { w: 34, c: '#34D399' },
    { w: 74, c: '#C084FC' },
    { w: 40, c: '#38BDF8' },
  ],
  [
    { w: 52, c: '#FB7185' },
    { w: 66, c: '#60A5FA' },
  ],
];

const RetroGrid: React.FC<{ lt: number }> = ({ lt }) => {
  const cells = [
    [0, 0, null],
    [1, 0, null],
    [2, 0, '#A855F7'],
    [3, 0, '#3B82F6'],
    [4, 0, null],
    [0, 1, null],
    [1, 1, '#3B82F6'],
    [2, 1, '#2563EB'],
    [3, 1, '#22C55E'],
    [4, 1, '#FACC15'],
    [0, 2, '#2563EB'],
    [1, 2, '#06B6D4'],
    [2, 2, '#3B82F6'],
    [3, 2, '#FACC15'],
    [4, 2, '#F97316'],
    [5, 2, '#EF4444'],
    [0, 3, '#3B82F6'],
    [1, 3, '#06B6D4'],
    [2, 3, '#FACC15'],
    [3, 3, '#F59E0B'],
    [4, 3, '#EC4899'],
    [5, 3, '#A855F7'],
    [0, 4, '#22C55E'],
    [1, 4, '#A3E635'],
    [2, 4, null],
    [3, 4, null],
    [4, 4, '#EC4899'],
    [5, 4, '#9333EA'],
    [0, 5, '#FACC15'],
    [1, 5, '#F97316'],
    [2, 5, '#EF4444'],
    [3, 5, '#EC4899'],
    [4, 5, '#A855F7'],
    [5, 5, '#22C55E'],
  ] as const;

  return (
    <div className="grid grid-cols-6 gap-[5px] w-[196px]">
      {cells.map(([cx, cy, color], idx) => (
        <div
          key={`${cx}-${cy}-${idx}`}
          style={{
            backgroundColor: color ?? 'transparent',
            ...(color ? popStyle(lt, 0.35 + idx * 0.022, 0.28, 8) : {}),
          }}
          className="w-[28px] h-[28px] rounded-[5px]"
        />
      ))}
    </div>
  );
};

export function renderReel2Scene(id: number, lt: number, t: number): React.ReactNode {
  switch (id) {
    // Scene 1 (0.0–2.0s): Floating Neon pill + "убирает за" + 4 orbiting white tiles + claude-code terminal
    case 1: {
      const phase2 = lt >= 0.9;
      const orb = Math.sin(t * 2.2) * 8;
      return (
        <div className="relative w-full h-full bg-white flex flex-col items-center justify-center px-[40px]">
          {/* Orbiting authentic Gemini & Clawd tiles matching Video 2 */}
          <div
            style={{ transform: `translate3d(0, ${orb}px, 0) rotate(-10deg)` }}
            className="absolute left-[64px] top-[248px] w-[68px] h-[68px] rounded-[20px] mg-light-tile flex items-center justify-center"
          >
            <NeonSparkleIcon size={36} />
          </div>
          <div
            style={{ transform: `translate3d(0, ${-orb}px, 0) rotate(9deg)` }}
            className="absolute right-[64px] top-[256px] w-[68px] h-[68px] rounded-[20px] mg-light-tile flex items-center justify-center"
          >
            <ClawdFlatIcon size={38} />
          </div>
          <div
            style={{ transform: `translate3d(0, ${-orb * 0.8}px, 0) rotate(-7deg)` }}
            className="absolute left-[82px] bottom-[214px] w-[66px] h-[66px] rounded-[20px] mg-light-tile flex items-center justify-center"
          >
            <ClawdFlatIcon size={36} />
          </div>
          <div
            style={{ transform: `translate3d(0, ${orb * 0.9}px, 0) rotate(11deg)` }}
            className="absolute right-[78px] bottom-[226px] w-[66px] h-[66px] rounded-[20px] mg-light-tile flex items-center justify-center"
          >
            <NeonSparkleIcon size={34} />
          </div>

          {/* Center headline / Neon pill */}
          <div className="mb-[110px] min-h-[110px] flex flex-col items-center justify-center">
            {!phase2 ? (
              <div className="flex flex-col items-center gap-[18px]">
                <div
                  style={popStyle(lt, 0.0, 0.36, 12)}
                  className="px-[26px] py-[12px] rounded-full mg-light-card inline-flex items-center gap-[10px]"
                >
                  <NeonSparkleIcon size={28} />
                  <span className="text-[31px] font-bold text-[#111318] tracking-[-0.02em]">
                    Neon
                  </span>
                </div>
                <span
                  style={revealStyle(lt, 0.32, 0.3, { y: 8 })}
                  className="text-[34px] font-semibold text-[#111318]"
                >
                  от Google
                </span>
              </div>
            ) : (
              <LightHeadline lines={['убирает за']} lt={lt - 0.9} />
            )}
          </div>

          {/* Compact dark claude-code terminal below */}
          <div
            style={popStyle(lt, 0.05, 0.42, 16)}
            className="w-[156px] rounded-[12px] bg-[#13151A] p-[11px] shadow-[0_18px_36px_rgba(15,23,42,0.22)]"
          >
            <div className="flex items-center gap-[5px] mb-[9px]">
              <span className="w-[6px] h-[6px] rounded-full bg-[#FF5F56]" />
              <span className="w-[6px] h-[6px] rounded-full bg-[#FFBD2E]" />
              <span className="w-[6px] h-[6px] rounded-full bg-[#27C93F]" />
              <span className="ml-auto mr-auto text-[7.5px] font-mono text-white/60">
                claude-code
              </span>
            </div>
            <div className="space-y-[5px]">
              {CODE_LINES.slice(0, 6).map((row, idx) => (
                <div key={idx} className="flex gap-[4px]">
                  {row.map((seg, j) => (
                    <span
                      key={j}
                      style={{ width: seg.w * 0.46, backgroundColor: seg.c }}
                      className="h-[4.5px] rounded-full block"
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // Scene 2 (2.0–6.0s): "разработчики массово жалуются," + zoomed terminal + scanning Neon lens finding 3 red blocks
    case 2: {
      const scanP = easeInOutCubic(progressBetween(lt, 0.4, 3.3));
      const lensX = 48 + scanP * 195;
      const lensY = 48 + Math.sin(scanP * Math.PI * 1.4) * 58 + scanP * 48;
      const redFound = lt >= 2.4;

      return (
        <div className="relative w-full h-full bg-white flex flex-col items-center justify-center px-[44px]">
          <div className="h-[136px] flex items-center justify-center mb-[34px]">
            {lt < 2.1 && (
              <LightHeadline
                lines={['разработчики', 'массово', 'жалуются,']}
                lt={lt}
                startTimes={[0.05, 0.55, 0.85]}
              />
            )}
          </div>

          {/* Zoomed claude-code terminal */}
          <div
            style={popStyle(lt, 0.04, 0.45, 22)}
            className="relative w-full rounded-[20px] bg-[#14161B] p-[22px] shadow-[0_28px_60px_rgba(15,23,42,0.24)]"
          >
            <div className="flex items-center gap-[8px] mb-[18px]">
              <span className="w-[10px] h-[10px] rounded-full bg-[#FF5F56]" />
              <span className="w-[10px] h-[10px] rounded-full bg-[#FFBD2E]" />
              <span className="w-[10px] h-[10px] rounded-full bg-[#27C93F]" />
              <span className="ml-auto mr-auto text-[12px] font-mono text-white/65">
                claude-code
              </span>
            </div>

            <div className="space-y-[13px]">
              {CODE_LINES.map((row, idx) => {
                const isRed = redFound && (idx === 1 || idx === 3 || idx === 5);
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between px-[8px] py-[4px] rounded-[7px] transition-colors ${
                      isRed ? 'bg-[#EF4444]/18' : ''
                    }`}
                  >
                    <div className="flex gap-[8px]">
                      {row.map((seg, j) => (
                        <span
                          key={j}
                          style={{
                            width: seg.w * 1.15,
                            backgroundColor: isRed ? '#EF4444' : seg.c,
                          }}
                          className="h-[8px] rounded-full block"
                        />
                      ))}
                    </div>
                    {isRed && (
                      <span
                        style={popStyle(lt, 2.45 + idx * 0.12, 0.28, 0)}
                        className="w-[22px] h-[22px] rounded-full bg-[#EF4444] text-white inline-flex items-center justify-center shrink-0"
                      >
                        <Ban size={13} strokeWidth={2.6} />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Scanning magnifying glass with Neon star */}
            <div
              style={{
                left: lensX,
                top: lensY,
                transform: 'translate(-50%, -50%)',
              }}
              className="absolute pointer-events-none"
            >
              <div className="w-[74px] h-[74px] rounded-full border-[5px] border-white bg-[#1D63ED]/15 backdrop-blur-[1px] flex items-center justify-center shadow-[0_12px_28px_rgba(0,0,0,0.45)] relative">
                <NeonSparkleIcon size={28} />
                <div className="w-[7px] h-[28px] bg-white rounded-full absolute -bottom-[20px] -right-[10px] rotate-[-42deg]" />
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Scene 3 (6.0–7.8s): "Всё началось на этой неделе:"
    case 3:
      return (
        <div className="w-full h-full bg-white flex items-center justify-center px-[44px]">
          <LightHeadline
            lines={['Всё', 'началось на', 'этой неделе:']}
            lt={lt}
            startTimes={[0.02, 0.35, 0.72]}
            className="text-[42px]"
          />
        </div>
      );

    // Scene 4 (7.8–11.0s): Cobalt dome + Neon icon + 3 team folders scanned by laser line
    case 4: {
      const phase = lt >= 2.15 ? 2 : lt >= 1.1 ? 1 : 0;
      const scanX = progressBetween(lt, 0.7, 2.9) * 390 - 20;
      const folders = ['team-a/app', 'team-b/ml', 'team-c/game'];

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="h-[46%] flex items-center justify-center px-[40px]">
            {phase === 0 && <LightHeadline lines={['несколько команд', 'попросили']} lt={lt} />}
            {phase === 1 && <LightHeadline lines={['проверить', 'свои']} lt={lt - 1.1} />}
            {phase === 2 && <LightHeadline lines={['на скрытые']} lt={lt - 2.15} />}
          </div>

          <AuroraDome tone="blue" t={t} heightPct={54}>
            <div
              style={popStyle(lt, 0.08, 0.4, 14)}
              className="w-[64px] h-[64px] rounded-[18px] bg-white shadow-xl flex items-center justify-center mb-[34px]"
            >
              <NeonSparkleIcon size={34} />
            </div>

            <div className="relative flex items-center justify-center gap-[16px]">
              {folders.map((name, idx) => (
                <div
                  key={name}
                  style={popStyle(lt, 0.16 + idx * 0.12, 0.38, 16)}
                  className="w-[122px] h-[112px] rounded-[18px] bg-white shadow-xl flex flex-col items-center justify-center gap-[10px] px-[8px]"
                >
                  <BlueFolderIcon size={46} />
                  <span className="text-[11.5px] font-mono font-semibold text-[#1E293B] truncate">
                    {name}
                  </span>
                </div>
              ))}

              {/* Vertical cyan laser scan line */}
              {lt >= 0.7 && (
                <div
                  style={{ left: scanX }}
                  className="absolute -top-[16px] -bottom-[16px] w-[4px] bg-gradient-to-b from-transparent via-[#38BDF8] to-transparent shadow-[0_0_20px_#38BDF8] pointer-events-none"
                />
              )}
            </div>
          </AuroraDome>
        </div>
      );
    }

    // Scene 5 (11.0–16.0s): Cobalt dome + "Neon · отчёт аудита" card with 3 red alert rows
    case 5: {
      const hStage = lt >= 3.6 ? 3 : lt >= 2.8 ? 2 : lt >= 1.8 ? 1 : lt >= 0.8 ? 0 : -1;
      const alerts: Array<{ label: string; kind: 'lock' | 'gauge' | 'warn'; at: number }> = [
        { label: 'Самовольные ограничения', kind: 'lock', at: 0.85 },
        { label: 'Лишняя нагрузка', kind: 'gauge', at: 1.85 },
        { label: 'Тихо сломанные фичи', kind: 'warn', at: 3.55 },
      ];

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="h-[45%] flex items-center justify-center px-[40px]">
            {hStage === -1 && <LightHeadline lines={['В отчётах']} lt={lt} />}
            {hStage === 0 && (
              <LightHeadline
                lines={[
                  <span key="a" className="text-[#1D63ED]">
                    самовольные
                  </span>,
                  <span key="b" className="text-[#1D63ED]">
                    ограничения,
                  </span>,
                ]}
                lt={lt - 0.8}
              />
            )}
            {hStage === 1 && (
              <LightHeadline
                lines={[
                  <span key="a" className="text-[#1D63ED]">
                    лишняя
                  </span>,
                  <span key="b" className="text-[#1D63ED]">
                    нагрузка
                  </span>,
                ]}
                lt={lt - 1.8}
              />
            )}
            {hStage === 2 && <LightHeadline lines={['и правки,']} lt={lt - 2.8} />}
            {hStage === 3 && <LightHeadline lines={['ломали', 'рабочие фичи.']} lt={lt - 3.6} />}
          </div>

          <AuroraDome tone="blue" t={t} heightPct={55}>
            <div
              style={popStyle(lt, 0.08, 0.42, 18)}
              className="w-full max-w-[392px] min-h-[268px] rounded-[24px] bg-white shadow-2xl p-[24px]"
            >
              <div className="flex items-center gap-[10px] mb-[20px]">
                <NeonSparkleIcon size={22} />
                <span className="text-[16px] font-bold text-[#111318]">Neon · отчёт аудита</span>
              </div>

              <div className="space-y-[14px]">
                {alerts.map((al) =>
                  lt >= al.at ? (
                    <div
                      key={al.label}
                      style={popStyle(lt, al.at, 0.36, 12)}
                      className="flex items-center justify-between gap-[10px] px-[15px] py-[13px] rounded-[14px] bg-[#FEF2F0]"
                    >
                      <div className="flex items-center gap-[11px] min-w-0">
                        <span className="w-[22px] h-[22px] inline-flex items-center justify-center shrink-0 text-[#F04438]">
                          {al.kind === 'lock' && (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"
                                stroke="currentColor"
                                strokeWidth="2.4"
                                strokeLinecap="round"
                              />
                              <rect
                                x="4.5"
                                y="10.5"
                                width="15"
                                height="10.5"
                                rx="3"
                                fill="currentColor"
                              />
                            </svg>
                          )}
                          {al.kind === 'gauge' && (
                            <svg
                              width="19"
                              height="19"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path d="M4 16.5a8.5 8.5 0 1 1 16 0" />
                              <path d="M12 14.5l4.2-4.2" />
                              <circle cx="12" cy="14.5" r="1.5" fill="currentColor" stroke="none" />
                            </svg>
                          )}
                          {al.kind === 'warn' && (
                            <svg
                              width="18"
                              height="18"
                              viewBox="0 0 24 24"
                              fill="none"
                              aria-hidden="true"
                            >
                              <path
                                d="M10.3 3.9 2.6 17.3A2 2 0 0 0 4.3 20h15.4a2 2 0 0 0 1.7-2.7L13.7 3.9a2 2 0 0 0-3.4 0Z"
                                fill="currentColor"
                              />
                              <path
                                d="M12 9v4.2"
                                stroke="white"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                              />
                              <circle cx="12" cy="16.4" r="1.15" fill="white" />
                            </svg>
                          )}
                        </span>
                        <span className="text-[15.5px] font-bold text-[#111318] truncate">
                          {al.label}
                        </span>
                      </div>
                      <span className="w-[26px] h-[26px] rounded-full bg-[#F04438] text-white text-[14px] font-extrabold inline-flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(240,68,56,0.34)]">
                        !
                      </span>
                    </div>
                  ) : null,
                )}
              </div>
            </div>
          </AuroraDome>
        </div>
      );
    }

    // Scene 6 (16.0–18.0s): "Вот пять самых громких кейсов." + connected 1-2-3-4-5 circles
    case 6:
      return (
        <div className="w-full h-full bg-white flex flex-col items-center justify-center px-[44px]">
          <LightHeadline
            lines={[
              <React.Fragment key="l1">
                Вот <span className="text-[#1D63ED]">пять</span>
              </React.Fragment>,
              'самых громких',
              'кейсов.',
            ]}
            lt={lt}
            startTimes={[0.02, 0.2, 0.36]}
            className="mb-[56px]"
          />

          <div className="flex items-center justify-center">
            {[1, 2, 3, 4, 5].map((n, idx) => (
              <React.Fragment key={n}>
                <div
                  style={popStyle(lt, 0.45 + idx * 0.11, 0.36, 18)}
                  className={`w-[58px] h-[58px] rounded-full inline-flex items-center justify-center text-[24px] font-bold text-white shadow-lg ${
                    n === 1 ? 'bg-[#F04C2C]' : 'bg-[#14161A]'
                  }`}
                >
                  {n}
                </div>
                {idx < 4 && (
                  <div
                    style={{
                      opacity: clamp(
                        progressBetween(lt, 0.55 + idx * 0.11, 0.8 + idx * 0.11),
                        0,
                        1,
                      ),
                    }}
                    className="w-[20px] h-[2.5px] bg-[#14161A]"
                  />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>
      );

    // Scene 7 (18.0–20.8s): Case 1 — Retro Diffusion mosaic emblem
    case 7:
      return (
        <div className="w-full h-full bg-white flex flex-col items-center pt-[104px] px-[40px]">
          <CaseStepper activeCase={1} />
          <div className="mt-[68px] mb-[48px] h-[108px] flex items-center justify-center">
            {lt < 1.85 ? (
              <LightHeadline
                lines={['Первый —', 'Retro Diffusion.']}
                lt={lt}
                startTimes={[0.02, 0.35]}
              />
            ) : (
              <LightHeadline lines={['Автор пиксель-арт', 'генератора']} lt={lt - 1.85} />
            )}
          </div>
          <RetroGrid lt={lt} />
          <span
            style={revealStyle(lt, 0.65, 0.35, { y: 8 })}
            className="mt-[22px] text-[22px] font-medium text-[#475569]"
          >
            Retro Diffusion
          </span>
        </div>
      );

    // Scene 8 (20.8–25.8s): Violet aurora dome + gears "пересчёт × каждый шаг"
    case 8: {
      const stepOffset = lt >= 3.9 ? 13 : lt >= 2.0 ? 7 : 1;
      const activeIdx = Math.floor(lt * 2.2) % 6;
      const headPhase = lt >= 3.8 ? 3 : lt >= 2.1 ? 2 : lt >= 1.1 ? 1 : 0;

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={1} />
            <div className="mt-[62px]">
              {headPhase === 0 && <LightHeadline lines={['что Claude']} lt={lt} />}
              {headPhase === 1 && <LightHeadline lines={['одни и те же']} lt={lt - 1.1} />}
              {headPhase === 2 && (
                <LightHeadline
                  lines={[
                    <React.Fragment key="a">
                      на <span className="text-[#1D63ED]">каждом</span>
                    </React.Fragment>,
                    'шаге обучения,',
                  ]}
                  lt={lt - 2.1}
                />
              )}
              {headPhase === 3 && (
                <LightHeadline lines={['вместо', 'того чтобы', 'посчитать их']} lt={lt - 3.8} />
              )}
            </div>
          </div>

          <AuroraDome tone="violet" t={t} heightPct={52}>
            {lt >= 2.1 && (
              <div
                style={popStyle(lt, 2.1, 0.34, 10)}
                className="px-[22px] py-[7px] rounded-full bg-[#EF4444] text-white text-[16px] font-bold mb-[24px] shadow-lg"
              >
                пересчёт × каждый шаг
              </div>
            )}

            <div className="grid grid-cols-6 gap-[10px] w-full max-w-[440px]">
              {[0, 1, 2, 3, 4, 5].map((i) => {
                const isActive = i === activeIdx;
                const spin = isActive ? t * 140 : t * 25;
                return (
                  <div key={i} className="flex flex-col items-center gap-[12px]">
                    <svg
                      width="44"
                      height="44"
                      viewBox="0 0 36 36"
                      style={{ transform: `rotate(${spin}deg)` }}
                      aria-hidden="true"
                    >
                      <g transform="translate(18 18)">
                        {[0, 45, 90, 135, 180, 225, 270, 315].map((d) => (
                          <rect
                            key={d}
                            x="-3"
                            y="-15"
                            width="6"
                            height="6"
                            rx="1.5"
                            fill={isActive ? '#FF4D29' : 'rgba(255,255,255,0.75)'}
                            transform={`rotate(${d})`}
                          />
                        ))}
                        <circle r="10.5" fill={isActive ? '#FF4D29' : 'rgba(255,255,255,0.75)'} />
                        <circle r="4.2" fill="#1E1038" />
                      </g>
                    </svg>
                    <div
                      className={`w-full py-[14px] rounded-[12px] text-center text-[13px] font-semibold transition-all ${
                        isActive
                          ? 'bg-white text-[#14161A] shadow-lg scale-105'
                          : 'bg-white/15 text-white/85'
                      }`}
                    >
                      шаг {stepOffset + i}
                    </div>
                  </div>
                );
              })}
            </div>
          </AuroraDome>
        </div>
      );
    }

    // Scene 9 (25.8–30.0s): Violet aurora dome + speed 1.0x -> 1.6x green bar
    case 9: {
      const boostP = easeOutCubic(progressBetween(lt, 2.2, 3.6));
      const afterVal = (1.0 + 0.6 * boostP).toFixed(1);
      const afterPct = 58 + 36 * boostP;

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={1} />
            <div className="mt-[66px]">
              {lt < 2.0 ? (
                <LightHeadline
                  lines={['После', 'чистки кода', 'генерация,']}
                  lt={lt}
                  startTimes={[0.02, 0.4, 0.9]}
                />
              ) : (
                <LightHeadline
                  lines={[
                    'ускорилась',
                    <React.Fragment key="b">
                      в <span className="text-[#1D63ED]">1,6</span> раза.
                    </React.Fragment>,
                  ]}
                  lt={lt - 2.0}
                />
              )}
            </div>
          </div>

          <AuroraDome tone="violet" t={t} heightPct={52}>
            <div className="w-full max-w-[400px] text-white">
              <div className="text-center text-[16px] font-medium text-white/85 mb-[22px]">
                скорость генерации
              </div>
              <div className="space-y-[24px]">
                <div>
                  <div className="flex justify-between text-[17px] font-semibold mb-[8px]">
                    <span>до</span>
                    <span className="font-mono tabular-nums">1.0×</span>
                  </div>
                  <div className="h-[24px] rounded-full bg-white/18 overflow-hidden">
                    <div className="h-full w-[58%] rounded-full bg-white/85" />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-[17px] font-semibold mb-[8px]">
                    <span>после</span>
                    <span className="font-mono tabular-nums text-[#4ADE80]">{afterVal}×</span>
                  </div>
                  <div className="h-[24px] rounded-full bg-white/18 overflow-hidden">
                    <div
                      style={{ width: `${afterPct.toFixed(1)}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-[#22C55E] to-[#4ADE80] shadow-[0_0_18px_rgba(74,222,128,0.5)]"
                    />
                  </div>
                </div>
              </div>
            </div>
          </AuroraDome>
        </div>
      );
    }

    // Scene 10 (30.0–33.0s): Case 2 — Mobile game phone + BETA badge
    case 10: {
      const sunX = 76 - easeInOutCubic(progressBetween(lt, 0.2, 2.5)) * 34;
      const sunY = 128 - easeInOutCubic(progressBetween(lt, 0.2, 2.5)) * 68;
      return (
        <div className="w-full h-full bg-white flex flex-col items-center pt-[104px] px-[44px]">
          <CaseStepper activeCase={2} />
          <div className="mt-[68px] mb-[44px] h-[112px] flex items-center justify-center">
            {lt < 1.8 ? (
              <LightHeadline
                lines={['Второй —', 'мобильная', 'игра.']}
                lt={lt}
                startTimes={[0.02, 0.3, 0.65]}
              />
            ) : (
              <LightHeadline lines={['Владелец', 'студии']} lt={lt - 1.8} />
            )}
          </div>

          <div
            style={popStyle(lt, 0.1, 0.45, 20)}
            className="w-[144px] h-[242px] rounded-[28px] border-[5px] border-[#111318] overflow-hidden relative shadow-xl"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-[#38BDF8] via-[#34D399] to-[#22C55E]" />
            <div
              style={{ left: sunX, top: sunY }}
              className="absolute w-[34px] h-[34px] rounded-full bg-[#FACC15] shadow-[0_0_18px_rgba(250,204,21,0.75)]"
            />
            <div className="absolute bottom-0 inset-x-0 h-[34px] bg-[#92400E]" />
          </div>

          <span
            style={popStyle(lt, 0.55, 0.3, 8)}
            className="mt-[18px] px-[14px] py-[4px] rounded-full bg-[#111318] text-white text-[13px] font-bold tracking-wider"
          >
            BETA
          </span>
        </div>
      );
    }

    // Scene 11 (33.0–36.8s): Cream "Черновик" document + orange "4 дня" + red stamp "ЗАКОН"
    case 11: {
      const show4Days = lt >= 2.2;
      const showStamp = lt >= 2.75;
      return (
        <div className="w-full h-full bg-white flex flex-col items-center pt-[104px] px-[44px]">
          <CaseStepper activeCase={2} />
          <div className="mt-[58px] mb-[44px] h-[136px] flex items-center justify-center">
            {lt < 1.55 ? (
              <LightHeadline lines={['что Claude принял', 'черновик правил,']} lt={lt} />
            ) : lt < 2.6 ? (
              <LightHeadline
                lines={[
                  'которому',
                  'было всего',
                  <React.Fragment key="f">
                    <span className="text-[#1D63ED]">четыре</span> дня,
                  </React.Fragment>,
                ]}
                lt={lt - 1.55}
              />
            ) : (
              <LightHeadline lines={['за', 'действующий', 'закон']} lt={lt - 2.6} />
            )}
          </div>

          <div
            style={popStyle(lt, 0.12, 0.42, 18)}
            className="w-[248px] h-[278px] rounded-[16px] bg-[#FAF8F2] border border-[#E5E2D7] shadow-[0_22px_48px_rgba(15,23,42,0.12)] p-[26px] relative"
          >
            <div className="flex items-center justify-between mb-[22px]">
              <span className="font-editorial italic text-[24px] text-[#111318]">Черновик</span>
              {show4Days && (
                <span
                  style={popStyle(lt, 2.2, 0.3, 0)}
                  className="px-[10px] py-[3px] rounded-full bg-[#F59E0B] text-white text-[12px] font-bold"
                >
                  4 дня
                </span>
              )}
            </div>
            <div className="space-y-[14px]">
              <div className="h-[8px] w-full rounded bg-[#E6E3D8]" />
              <div className="h-[8px] w-[86%] rounded bg-[#E6E3D8]" />
              <div className="h-[8px] w-[92%] rounded bg-[#E6E3D8]" />
              <div className="h-[8px] w-[72%] rounded bg-[#E6E3D8]" />
            </div>

            {showStamp && (
              <div
                style={{
                  ...popStyle(lt, 2.75, 0.32, -16),
                  transform: 'rotate(-11deg)',
                }}
                className="absolute left-[28px] bottom-[44px] px-[24px] py-[10px] rounded-[10px] border-[4px] border-[#EF4444] text-[#EF4444] text-[30px] font-extrabold tracking-widest bg-[#FAF8F2]/85"
              >
                ЗАКОН
              </div>
            )}
          </div>
        </div>
      );
    }

    // Scene 12 (36.8–39.8s): 20 user avatars — 12 (60%) grayed out with red X badges
    case 12: {
      const avatarColors = ['#60A5FA', '#F472B6', '#34D399', '#FBBF24', '#A78BFA'];
      const disabledCount = Math.floor(easeOutCubic(progressBetween(lt, 0.7, 2.0)) * 12);

      return (
        <div className="w-full h-full bg-white flex flex-col items-center pt-[104px] px-[40px]">
          <CaseStepper activeCase={2} />
          <div className="mt-[54px] mb-[42px] h-[126px] flex items-center justify-center">
            {lt < 0.9 ? (
              <LightHeadline lines={['и отключил']} lt={lt} />
            ) : (
              <LightHeadline
                lines={[
                  <React.Fragment key="a">
                    у <span className="text-[#1D63ED]">шестидесяти</span>
                  </React.Fragment>,
                  <span key="b" className="text-[#1D63ED]">
                    процентов
                  </span>,
                  'игроков беты.',
                ]}
                lt={lt - 0.9}
              />
            )}
          </div>

          <div className="grid grid-cols-5 gap-[16px] mb-[36px]">
            {Array.from({ length: 20 }).map((_, idx) => {
              const isOff = idx < disabledCount;
              const col = avatarColors[idx % 5];
              return (
                <div
                  key={idx}
                  className="relative w-[54px] h-[54px] rounded-full flex items-center justify-center transition-colors"
                  style={{
                    backgroundColor: isOff ? '#E5E7EB' : `${col}28`,
                  }}
                >
                  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <circle cx="12" cy="8.5" r="4" fill={isOff ? '#9CA3AF' : col} />
                    <path
                      d="M 5 19.5 C 5 16, 8.2 14, 12 14 C 15.8 14, 19 16, 19 19.5"
                      fill={isOff ? '#9CA3AF' : col}
                    />
                  </svg>
                  {isOff && (
                    <span className="absolute -top-[3px] -right-[3px] w-[20px] h-[20px] rounded-full bg-[#EF4444] text-white inline-flex items-center justify-center shadow-sm">
                      <X size={12} strokeWidth={3} />
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {lt >= 1.9 && (
            <div
              style={popStyle(lt, 1.9, 0.34, 10)}
              className="px-[20px] py-[7px] rounded-full bg-[#EF4444] text-white text-[14.5px] font-bold shadow-md"
            >
              60% игроков без трекинга
            </div>
          )}
        </div>
      );
    }

    // Scene 13 (39.8–43.0s): Rolling odometer -$40 000 + golden coins
    case 13: {
      const val = Math.round(32000 + 8000 * easeOutCubic(progressBetween(lt, 0.0, 2.0)));
      const formatted = val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
      return (
        <div className="w-full h-full bg-white flex flex-col items-center pt-[104px] px-[44px]">
          <CaseStepper activeCase={2} />
          <div className="mt-[74px] mb-[64px] h-[132px] flex items-center justify-center">
            {lt < 1.1 ? (
              <LightHeadline lines={['Студия', 'оценивает']} lt={lt} />
            ) : (
              <LightHeadline
                lines={[
                  <React.Fragment key="a">
                    в <span className="text-[#1D63ED]">десятки</span>
                  </React.Fragment>,
                  <span key="b" className="text-[#1D63ED]">
                    тысяч
                  </span>,
                  'долларов.',
                ]}
                lt={lt - 1.1}
              />
            )}
          </div>

          <div className="text-[64px] font-extrabold tracking-[-0.03em] text-[#EF4444] tabular-nums leading-none">
            −${formatted}
          </div>
          <div className="text-[19px] text-[#64748B] font-medium mt-[16px]">оценка студии</div>

          {/* Floating coins */}
          <div className="flex items-center gap-[24px] mt-[34px]">
            {[0, 1, 2].map((c) => (
              <div
                key={c}
                style={{
                  transform: `translateY(${Math.sin(t * 4 + c * 1.4) * 8}px)`,
                  opacity: clamp(1 - progressBetween(lt, 2.2, 3.0), 0.25, 1),
                }}
                className="w-[32px] h-[32px] rounded-full bg-[#FACC15] border-2 border-[#EAB308] text-[#854D0E] text-[16px] font-bold inline-flex items-center justify-center shadow"
              >
                $
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Scene 14 (43.0–56.8s): Case 3 — Keeper dating app + violet dome filter -> rule copied to project B
    case 14: {
      if (lt < 1.8) {
        return (
          <div className="w-full h-full bg-white flex flex-col items-center pt-[104px] px-[44px]">
            <CaseStepper activeCase={3} />
            <div className="mt-[80px] mb-[64px]">
              <LightHeadline
                lines={['Третий — сервис', 'знакомств Keeper.']}
                lt={lt}
                startTimes={[0.02, 0.35]}
              />
            </div>
            <div
              style={popStyle(lt, 0.14, 0.42, 18)}
              className="w-[144px] h-[144px] rounded-[34px] bg-gradient-to-br from-[#FB7185] to-[#F43F5E] shadow-[0_22px_44px_rgba(244,63,94,0.34)] flex items-center justify-center"
            >
              <svg width="68" height="68" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
            <span className="mt-[22px] text-[24px] font-semibold text-[#94A3B8]">Keeper</span>
          </div>
        );
      }

      const showMigration = lt >= 10.2;
      const filteredOut = lt >= 7.6;

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={3} />
            <div className="mt-[48px]">
              {!showMigration ? (
                lt < 5.6 ? (
                  <LightHeadline lines={['Основатель', 'выложил тест:']} lt={lt - 1.8} />
                ) : !filteredOut ? (
                  <LightHeadline lines={['фильтр молча', 'выкидывал всё']} lt={lt - 5.6} />
                ) : (
                  <LightHeadline lines={['вместе с', 'цветом глаз.']} lt={lt - 7.6} />
                )
              ) : (
                <LightHeadline
                  lines={[
                    'и оно потом',
                    'перекочевало',
                    <React.Fragment key="p">
                      в другой <span className="text-[#1D63ED]">проект.</span>
                    </React.Fragment>,
                  ]}
                  lt={lt - 10.2}
                />
              )}
            </div>
          </div>

          <AuroraDome tone="violet" t={t} heightPct={52}>
            {!showMigration ? (
              <div className="w-full max-w-[400px] flex flex-col items-center">
                <span className="font-mono text-[15px] text-white/85 mb-[22px]">
                  test_preferences.py
                </span>
                {!filteredOut ? (
                  <div className="flex items-center justify-center gap-[18px] w-full">
                    <div className="w-[210px] rounded-[18px] bg-white p-[18px] shadow-xl text-[#14161A]">
                      <div className="text-[13px] font-semibold text-[#64748B] mb-[12px]">
                        Предпочтения
                      </div>
                      <div className="flex items-center gap-[8px] text-[14.5px] font-medium mb-[8px]">
                        <span className="w-[14px] h-[14px] rounded-full bg-[#FDE68A]" />
                        <span>светлая кожа</span>
                      </div>
                      <div className="flex items-center gap-[8px] text-[14.5px] font-medium mb-[10px]">
                        <span className="w-[14px] h-[14px] rounded-full bg-[#60A5FA]" />
                        <span>голубые глаза</span>
                      </div>
                      <span className="inline-block px-[12px] py-[4px] rounded-full bg-[#F59E0B] text-white text-[12px] font-bold">
                        очень важно
                      </span>
                    </div>

                    {lt >= 5.6 && (
                      <div
                        style={popStyle(lt, 5.6, 0.36, 12)}
                        className="flex flex-col items-center"
                      >
                        <svg
                          width="86"
                          height="86"
                          viewBox="0 0 80 80"
                          fill="white"
                          aria-hidden="true"
                        >
                          <path d="M 8 14 H 72 L 47 46 V 70 H 33 V 46 Z" />
                        </svg>
                        <span className="text-[12px] font-bold text-[#1E1038] -mt-[62px]">
                          фильтр
                        </span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div
                    className="flex flex-col items-center gap-[16px]"
                    style={popStyle(lt, 7.6, 0.38, 12)}
                  >
                    <div className="px-[48px] py-[14px] rounded-full bg-white text-[#EF4444] text-[22px] font-bold shadow-xl">
                      удалено: 2 из 2
                    </div>
                    <span className="inline-flex items-center gap-[8px] text-[16px] text-white/92 font-medium">
                      <Eye size={17} strokeWidth={2.2} />
                      <span>и цвет глаз</span>
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full flex flex-col items-center gap-[22px]">
                <div className="flex items-center justify-center gap-[18px]">
                  <div className="flex flex-col items-center gap-[8px]">
                    <div className="relative w-[156px] h-[142px] rounded-[20px] bg-white shadow-xl flex flex-col items-center justify-center gap-[10px]">
                      <div className="absolute top-[10px] right-[10px]">
                        <ClaudeStarburstGlyph size={22} />
                      </div>
                      <Lock size={28} strokeWidth={2.3} className="text-[#111318]" />
                      <span className="text-[17px] font-bold text-[#111318]">правило</span>
                    </div>
                    <span className="text-[13px] text-white/80 font-mono">проект A</span>
                  </div>

                  <div className="w-[36px] border-t-2 border-dashed border-white/60" />

                  <div
                    className="flex flex-col items-center gap-[8px]"
                    style={popStyle(lt, 11.4, 0.4, 14)}
                  >
                    <div className="w-[156px] h-[142px] rounded-[20px] bg-white shadow-xl flex flex-col items-center justify-center gap-[10px]">
                      <Lock size={28} strokeWidth={2.3} className="text-[#111318]" />
                      <span className="text-[17px] font-bold text-[#111318]">правило</span>
                    </div>
                    <span className="text-[13px] text-white/80 font-mono">проект B</span>
                  </div>
                </div>
                <span className="px-[20px] py-[6px] rounded-full bg-white text-[#14161A] text-[14px] font-bold shadow">
                  по словам команды
                </span>
              </div>
            )}
          </AuroraDome>
        </div>
      );
    }

    // Scene 15 (56.8–68.8s): Case 4 — Teal aurora dome + 413 commits heatmap (142 red) -> 4x chip bar
    case 15: {
      const showChip = lt >= 8.7;
      const totalCells = 240; // visual grid representing 413 commits
      const filled = Math.floor(easeOutCubic(progressBetween(lt, 2.2, 4.4)) * totalCells);
      const redCount = Math.round(142 * easeOutCubic(progressBetween(lt, 5.0, 6.4)));
      const commitCount = Math.round(413 * easeOutCubic(progressBetween(lt, 2.2, 4.4)));
      const mult = (1.0 + 3.0 * easeOutCubic(progressBetween(lt, 9.6, 11.4))).toFixed(1);
      const afterW = 24 + 72 * easeOutCubic(progressBetween(lt, 9.6, 11.4));

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={4} />
            <div className="mt-[54px]">
              {!showChip ? (
                lt < 4.8 ? (
                  <LightHeadline lines={['движок для', 'локальных', 'нейросетей.']} lt={lt} />
                ) : (
                  <LightHeadline
                    lines={[
                      <React.Fragment key="c">
                        <span className="text-[#1D63ED]">142</span> коммита
                      </React.Fragment>,
                      'из 413',
                    ]}
                    lt={lt - 4.8}
                  />
                )
              ) : (
                <LightHeadline
                  lines={[
                    'на том же железе',
                    <React.Fragment key="x">
                      в <span className="text-[#1D63ED]">четыре</span> раза больше.
                    </React.Fragment>,
                  ]}
                  lt={lt - 8.7}
                />
              )}
            </div>
          </div>

          <AuroraDome tone="teal" t={t} heightPct={52}>
            {!showChip ? (
              <div className="w-full max-w-[404px] flex flex-col items-center">
                <div className="text-[16px] font-semibold text-white/90 mb-[16px] tabular-nums">
                  {commitCount} коммитов · 40 дней
                </div>
                <div className="grid grid-cols-20 gap-[4px] w-full mb-[22px]">
                  {Array.from({ length: totalCells }).map((_, idx) => {
                    const isVis = idx < filled;
                    // Deterministic pseudo-random scatter of ~34% red cells
                    const hash = (idx * 73 + 19) % 100;
                    const isRed = lt >= 5.0 && hash < 34 && idx < (redCount / 142) * totalCells;
                    return (
                      <span
                        key={idx}
                        style={{
                          opacity: isVis ? 1 : 0.12,
                          backgroundColor: isRed ? '#EF4444' : 'rgba(255,255,255,0.85)',
                        }}
                        className="w-full aspect-square rounded-[2px] block"
                      />
                    );
                  })}
                </div>
                {lt >= 5.0 && (
                  <div
                    style={popStyle(lt, 5.0, 0.36, 10)}
                    className="px-[28px] py-[10px] rounded-full bg-white text-[#EF4444] text-[17px] font-bold shadow-xl tabular-nums"
                  >
                    {redCount} с лишними лимитами
                  </div>
                )}
              </div>
            ) : (
              <div className="w-full max-w-[392px] flex flex-col items-center text-white">
                {/* Dark microchip badge */}
                <div
                  style={popStyle(lt, 8.75, 0.4, 14)}
                  className="px-[26px] py-[18px] rounded-[12px] bg-[#111418] border border-white/15 text-[15px] font-mono font-semibold mb-[30px] shadow-2xl"
                >
                  то же железо
                </div>
                <div className="w-full space-y-[16px] mb-[18px]">
                  <div className="flex items-center gap-[14px]">
                    <span className="w-[54px] text-[15px] font-medium text-white/80">до</span>
                    <div className="flex-1 h-[22px] rounded-full bg-white/16 overflow-hidden">
                      <div className="h-full w-[24%] rounded-full bg-white/85" />
                    </div>
                  </div>
                  <div className="flex items-center gap-[14px]">
                    <span className="w-[54px] text-[15px] font-medium text-white/80">после</span>
                    <div className="flex-1 h-[22px] rounded-full bg-white/16 overflow-hidden">
                      <div
                        style={{ width: `${afterW.toFixed(1)}%` }}
                        className="h-full rounded-full bg-gradient-to-r from-[#22C55E] to-[#4ADE80]"
                      />
                    </div>
                  </div>
                </div>
                <div className="text-[18px] font-bold font-mono tabular-nums">
                  {mult}× размер задачи
                </div>
              </div>
            )}
          </AuroraDome>
        </div>
      );
    }

    // Scene 16 (68.8–76.0s): Case 5 — Dual GPU cards + flat ECG chart + 74% простоя + mail badges
    case 16: {
      const idlePct = Math.round(74 * easeOutCubic(progressBetween(lt, 2.2, 3.8)));
      const showMail = lt >= 5.0;
      const fanRot = t * 180;

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={5} />
            <div className="mt-[54px]">
              {lt < 2.2 ? (
                <LightHeadline lines={['По отчёту,', 'видеокарты']} lt={lt} />
              ) : lt < 4.9 ? (
                <LightHeadline
                  lines={[
                    'больше',
                    <span key="s" className="text-[#1D63ED]">
                      семидесяти
                    </span>,
                    'процентов времени,',
                  ]}
                  lt={lt - 2.2}
                />
              ) : (
                <LightHeadline
                  lines={[
                    'пока агенты',
                    <span key="m" className="text-[#1D63ED]">
                      ждут сообщения.
                    </span>,
                  ]}
                  lt={lt - 4.9}
                />
              )}
            </div>
          </div>

          <AuroraDome tone="teal" t={t} heightPct={52}>
            <div className="w-full max-w-[404px] flex flex-col items-center">
              {/* Dual GPUs + optional mail bubbles */}
              <div className="relative flex items-center justify-center gap-[22px] mb-[22px]">
                {[0, 1].map((gpu) => (
                  <div
                    key={gpu}
                    className="w-[154px] h-[82px] rounded-[12px] bg-[#14171D] border border-white/15 flex items-center justify-center gap-[18px] shadow-2xl relative"
                  >
                    {[0, 1].map((fan) => (
                      <div
                        key={fan}
                        className="w-[48px] h-[48px] rounded-full border-2 border-white/25 bg-[#1B2028] flex items-center justify-center"
                      >
                        <svg
                          width="36"
                          height="36"
                          viewBox="0 0 36 36"
                          fill="none"
                          style={{ transform: `rotate(${fanRot}deg)` }}
                          aria-hidden="true"
                        >
                          {[0, 60, 120, 180, 240, 300].map((deg) => (
                            <path
                              key={deg}
                              d="M 18 18 C 15 11, 17 5, 22 4 C 23 10, 21 15, 18 18 Z"
                              fill="rgba(255,255,255,0.48)"
                              transform={`rotate(${deg} 18 18)`}
                            />
                          ))}
                          <circle
                            cx="18"
                            cy="18"
                            r="4"
                            fill="#3B4252"
                            stroke="rgba(255,255,255,0.35)"
                            strokeWidth="1"
                          />
                        </svg>
                      </div>
                    ))}
                    <div className="absolute -bottom-[3px] left-[18px] w-[42px] h-[4px] bg-[#D97706] rounded" />
                  </div>
                ))}

                {showMail && (
                  <>
                    <div
                      style={popStyle(lt, 5.0, 0.36, 10)}
                      className="absolute -left-[22px] -top-[14px] w-[48px] h-[48px] rounded-full bg-white shadow-xl flex items-center justify-center text-[#1E293B]"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                      <span className="absolute -top-[4px] -right-[4px] w-[20px] h-[20px] rounded-full bg-[#EF4444] text-white text-[11px] font-bold inline-flex items-center justify-center">
                        4
                      </span>
                    </div>
                    <div
                      style={popStyle(lt, 5.2, 0.36, 10)}
                      className="absolute -right-[22px] -top-[14px] w-[48px] h-[48px] rounded-full bg-white shadow-xl flex items-center justify-center text-[#1E293B]"
                    >
                      <svg
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="3" y="5" width="18" height="14" rx="2" />
                        <path d="m3 7 9 6 9-6" />
                      </svg>
                      <span className="absolute -top-[4px] -right-[4px] w-[20px] h-[20px] rounded-full bg-[#EF4444] text-white text-[11px] font-bold inline-flex items-center justify-center">
                        4
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* GPU utilization ECG waveform */}
              <div className="w-full mb-[20px]">
                <div className="text-[13px] font-medium text-white/80 mb-[6px]">загрузка GPU</div>
                <div className="w-full h-[64px] rounded-[10px] bg-white/10 border border-white/15 p-[8px] overflow-hidden">
                  <svg viewBox="0 0 360 48" className="w-full h-full" fill="none">
                    <path
                      d="M 0 42 H 92 L 98 8 L 106 42 H 120 L 128 10 L 138 42 H 236 L 242 8 L 252 42 H 314 L 320 9 L 330 42 H 360"
                      stroke="#4ADE80"
                      strokeWidth="2.4"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {lt >= 2.2 && (
                <div
                  style={popStyle(lt, 2.2, 0.36, 10)}
                  className="px-[42px] py-[11px] rounded-full bg-white text-[#EF4444] text-[19px] font-bold shadow-xl tabular-nums"
                >
                  {idlePct}% простоя
                </div>
              )}
            </div>
          </AuroraDome>
        </div>
      );
    }

    // Scene 17 (76.0–87.2s): Ответ Anthropic card (strikethrough саботаж + sticky notes) -> 3 green audits
    case 17: {
      const showAudits = lt >= 7.8;
      if (showAudits) {
        const al = lt - 7.8;
        return (
          <div className="w-full h-full bg-white flex flex-col items-center justify-center px-[40px]">
            <LightHeadline
              lines={[
                <React.Fragment key="a">
                  которые <span className="text-[#1D63ED]">ничего</span>
                </React.Fragment>,
                'подозрительного',
                'не нашли.',
              ]}
              lt={al}
              className="mb-[54px]"
            />
            <div className="flex items-center justify-center gap-[16px] mb-[32px]">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={popStyle(al, 0.1 + i * 0.18, 0.38, 16)}
                  className="w-[122px] h-[142px] rounded-[20px] mg-light-card flex flex-col items-center justify-center gap-[12px]"
                >
                  <NeonSparkleIcon size={28} />
                  <span className="text-[16px] font-semibold text-[#111318]">аудит</span>
                  {al >= 1.5 && (
                    <span
                      style={popStyle(al, 1.5 + i * 0.1, 0.28, 0)}
                      className="w-[26px] h-[26px] rounded-full bg-[#22C55E] text-white inline-flex items-center justify-center shadow-sm"
                    >
                      <Check size={15} strokeWidth={3} />
                    </span>
                  )}
                </div>
              ))}
            </div>
            {al >= 1.9 && (
              <div
                style={popStyle(al, 1.9, 0.34, 10)}
                className="px-[22px] py-[7px] rounded-full bg-[#22C55E] text-white text-[15px] font-bold shadow"
              >
                ничего не найдено
              </div>
            )}
          </div>
        );
      }

      const strikeP = easeOutCubic(progressBetween(lt, 1.8, 2.35));
      return (
        <div className="w-full h-full bg-white flex flex-col items-center justify-center px-[44px]">
          <div className="h-[132px] flex items-center justify-center mb-[40px]">
            {lt < 2.6 ? (
              <LightHeadline lines={['В Антропике', 'ответили:']} lt={lt} />
            ) : lt < 5.2 ? (
              <LightHeadline
                lines={['он может', 'ошибаться', 'и перестраховываться,']}
                lt={lt - 2.6}
              />
            ) : (
              <LightHeadline
                lines={['слишком держится', 'за правила, которые', 'сам себе придумал.']}
                lt={lt - 5.2}
              />
            )}
          </div>

          <div
            style={popStyle(lt, 0.08, 0.42, 16)}
            className="w-full max-w-[372px] rounded-[24px] mg-light-card p-[24px]"
          >
            <div className="flex items-center gap-[10px] pb-[14px] mb-[18px] border-b border-slate-100">
              <ClaudeStarburstGlyph size={24} />
              <span className="text-[17px] font-bold text-[#111318]">Ответ Anthropic</span>
            </div>

            <div className="flex items-start justify-between gap-[12px] mb-[20px]">
              <div className="relative text-[22px] font-medium text-[#334155]">
                саботаж
                {strikeP > 0 && (
                  <span
                    style={{ width: `${(strikeP * 108).toFixed(1)}%` }}
                    className="absolute left-[-4%] top-1/2 h-[3px] bg-[#EF4444] rounded-full"
                  />
                )}
              </div>

              <div className="flex flex-col items-end gap-[8px]">
                {lt >= 2.8 && (
                  <span
                    style={popStyle(lt, 2.8, 0.3, 8)}
                    className="px-[14px] py-[4px] rounded-full bg-[#F59E0B] text-white text-[13px] font-bold shadow-sm"
                  >
                    ошибки
                  </span>
                )}
                {lt >= 3.8 && (
                  <span
                    style={popStyle(lt, 3.8, 0.3, 8)}
                    className="px-[14px] py-[4px] rounded-full bg-[#F59E0B] text-white text-[13px] font-bold shadow-sm"
                  >
                    перестраховка
                  </span>
                )}
              </div>
            </div>

            {lt >= 5.5 && (
              <div className="grid grid-cols-3 gap-[12px]">
                {[
                  { label: 'правило 1', rot: -3.5 },
                  { label: 'правило 2', rot: 0 },
                  { label: 'правило 3', rot: 3.5 },
                ].map((r, i) => (
                  <div
                    key={r.label}
                    style={{
                      ...popStyle(lt, 5.5 + i * 0.14, 0.34, 12),
                      transform: `rotate(${r.rot}deg)`,
                    }}
                    className="py-[12px] rounded-[10px] bg-[#FFF2B2] flex flex-col items-center justify-center gap-[6px] text-[12.5px] font-bold text-[#111318] shadow-[0_6px_14px_rgba(15,23,42,0.08)]"
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                      <path
                        d="M7.5 11V7.5a4.5 4.5 0 0 1 9 0V11"
                        stroke="#111318"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      <rect x="4.5" y="10.5" width="15" height="10.5" rx="3" fill="#111318" />
                    </svg>
                    <span>{r.label}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    // Scene 18 (87.2–98.2s): Full-bleed cobalt aurora — PROD block -> PR #128 diff -> money/speed/users
    case 18: {
      const sub = lt >= 7.4 ? 2 : lt >= 3.6 ? 1 : 0;
      return (
        <div className="relative w-full h-full overflow-hidden">
          <AuroraDome tone="blue" t={t} fullBleed>
            {sub === 0 && (
              <div className="flex flex-col items-center w-full">
                <LightHeadline
                  darkBg
                  lines={
                    lt < 2.2
                      ? ['Но вывод в', 'любом случае', 'простой:']
                      : ['не доверяй одному', 'вслепую на проде.']
                  }
                  lt={lt}
                  className="mb-[56px]"
                />
                <div className="flex items-center justify-center gap-[18px]">
                  <div className="w-[104px] h-[104px] rounded-full bg-white shadow-2xl flex items-center justify-center">
                    <ClawdFlatIcon size={54} />
                  </div>
                  <div className="relative w-[64px] flex items-center justify-center">
                    <div className="w-full h-[3px] bg-white/70" />
                    {lt >= 2.4 && (
                      <div
                        style={popStyle(lt, 2.4, 0.34, 0)}
                        className="absolute w-[62px] h-[62px] rounded-full bg-[#EF4444] text-white inline-flex items-center justify-center shadow-2xl"
                      >
                        <X size={32} strokeWidth={3} />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-center gap-[10px]">
                    <div className="w-[106px] h-[116px] rounded-[18px] bg-white shadow-2xl p-[16px] flex flex-col justify-between">
                      {[0, 1, 2].map((r) => (
                        <div key={r} className="flex items-center gap-[8px]">
                          <span className="w-[9px] h-[9px] rounded-full bg-[#22C55E]" />
                          <span className="flex-1 h-[6px] rounded bg-slate-200" />
                        </div>
                      ))}
                    </div>
                    <span className="px-[14px] py-[3px] rounded-full bg-[#111318] text-white text-[12px] font-mono font-bold">
                      PROD
                    </span>
                  </div>
                </div>
              </div>
            )}

            {sub === 1 && (
              <div className="flex flex-col items-center w-full">
                <LightHeadline
                  darkBg
                  lines={
                    lt < 5.6
                      ? ['Прогоняй', 'через ревью', 'другой моделью']
                      : [
                          'и смотри',
                          'диффы',
                          <span key="it" className="font-editorial italic font-medium text-[44px]">
                            руками.
                          </span>,
                        ]
                  }
                  lt={lt - 3.6}
                  className="mb-[44px]"
                />

                <div className="relative w-full max-w-[416px]">
                  {/* Review dual badges */}
                  <div className="flex items-center justify-end gap-[8px] mb-[-18px] pr-[28px] relative z-10">
                    <div className="w-[50px] h-[50px] rounded-full bg-white shadow-lg flex items-center justify-center">
                      <ClaudeStarburstGlyph size={28} />
                    </div>
                    {lt >= 5.2 && (
                      <div
                        style={popStyle(lt, 5.2, 0.34, 8)}
                        className="w-[50px] h-[50px] rounded-full bg-white shadow-lg flex items-center justify-center"
                      >
                        <NeonSparkleIcon size={28} />
                      </div>
                    )}
                  </div>

                  <div className="w-full rounded-[20px] bg-[#14161B] border border-white/15 p-[22px] shadow-2xl font-mono text-[14.5px] space-y-[10px]">
                    <div className="text-white/55 text-[12.5px] mb-[12px]">PR #128 · diff</div>
                    <div className="px-[10px] py-[6px] rounded bg-[#22C55E]/15 text-[#4ADE80]">
                      + cache embeddings once
                    </div>
                    <div className="px-[10px] py-[6px] rounded bg-[#EF4444]/15 text-[#F87171]">
                      - recompute every step
                    </div>
                    <div className="px-[10px] py-[6px] rounded bg-[#22C55E]/15 text-[#4ADE80]">
                      + remove hidden limit
                    </div>
                    <div className="px-[10px] py-[6px] rounded bg-[#EF4444]/15 text-[#F87171]">
                      - if region == &quot;EU&quot;: block()
                    </div>
                  </div>
                </div>

                {lt >= 6.0 && (
                  <div
                    style={popStyle(lt, 6.0, 0.36, 12)}
                    className="mt-[26px] px-[26px] py-[11px] rounded-full bg-white text-[#111318] text-[16px] font-bold shadow-xl inline-flex items-center gap-[9px]"
                  >
                    <Eye size={19} strokeWidth={2.4} className="text-[#1D63ED]" />
                    <span>смотри глазами</span>
                  </div>
                )}
              </div>
            )}

            {sub === 2 && (
              <div className="flex flex-col items-center w-full">
                <LightHeadline
                  darkBg
                  lines={[
                    'куда делись',
                    'деньги,',
                    <React.Fragment key="s">
                      <span className="text-[#60A5FA]">скорость</span> или пользователи.
                    </React.Fragment>,
                  ]}
                  lt={lt - 7.4}
                  className="mb-[56px]"
                />
                <div className="flex items-center justify-center gap-[32px]">
                  {[
                    {
                      bg: '#FACC15',
                      icon: <DollarSign size={36} strokeWidth={2.8} />,
                      label: 'деньги',
                      color: '#111318',
                      alert: true,
                    },
                    {
                      bg: '#60A5FA',
                      icon: <Zap size={34} fill="currentColor" strokeWidth={2} />,
                      label: 'скорость',
                      color: '#111318',
                      alert: false,
                    },
                    {
                      bg: '#F472B6',
                      icon: <User size={34} fill="currentColor" strokeWidth={2} />,
                      label: 'пользователи',
                      color: '#FFFFFF',
                      alert: false,
                    },
                  ].map((it, idx) => (
                    <div
                      key={it.label}
                      style={popStyle(lt, 7.6 + idx * 0.16, 0.4, 18)}
                      className="flex flex-col items-center gap-[12px]"
                    >
                      <div
                        style={{ backgroundColor: it.bg, color: it.color }}
                        className="relative w-[84px] h-[84px] rounded-full inline-flex items-center justify-center shadow-2xl"
                      >
                        {it.icon}
                        {it.alert && (
                          <span className="absolute -top-[4px] -right-[4px] w-[26px] h-[26px] rounded-full bg-[#EF4444] text-white text-[14px] font-bold inline-flex items-center justify-center shadow">
                            ?
                          </span>
                        )}
                      </div>
                      <span className="text-[15px] font-semibold text-white/90">{it.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </AuroraDome>
        </div>
      );
    }

    // Scene 19 (98.2–103.3s): Save bookmark -> Telegram Алексеев | ИИ-дирижер + Subscribe click
    case 19:
    default: {
      const showTg = lt >= 1.6;
      const cursorP = easeOutCubic(progressBetween(lt, 3.0, 3.6));
      const clickDown = lt >= 3.65 && lt <= 4.1;

      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="h-[46%] flex items-center justify-center px-[44px]">
            {!showTg ? (
              <LightHeadline lines={['Сохрани,', 'чтобы не', 'потерять,']} lt={lt} />
            ) : (
              <LightHeadline
                lines={[
                  'а в моём ТГК',
                  'больше про',
                  <span key="n" className="font-editorial italic font-medium text-[46px]">
                    нейросети.
                  </span>,
                ]}
                lt={lt - 1.6}
              />
            )}
          </div>

          <AuroraDome tone="blue" t={t} heightPct={54}>
            {!showTg ? (
              <div
                className="flex flex-col items-center gap-[22px]"
                style={popStyle(lt, 0.1, 0.42, 18)}
              >
                <svg width="112" height="136" viewBox="0 0 112 136" fill="none" aria-hidden="true">
                  <path
                    d="M 10 14 C 10 6.3, 16.3 0, 24 0 H 88 C 95.7 0, 102 6.3, 102 14 V 132 L 56 102 L 10 132 Z"
                    fill="white"
                  />
                  <path
                    d="M 38 56 L 51 69 L 76 42"
                    stroke="#1D63ED"
                    strokeWidth="7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="px-[34px] py-[11px] rounded-full bg-white text-[#111318] text-[22px] font-bold shadow-xl">
                  Сохранено
                </div>
              </div>
            ) : (
              <div
                className="flex flex-col items-center relative w-full"
                style={popStyle(lt, 1.65, 0.44, 18)}
              >
                <div className="relative mb-[18px]">
                  <div className="w-[126px] h-[126px] rounded-full overflow-hidden ring-4 ring-white shadow-2xl bg-slate-800">
                    <img
                      src={ALEKSEEV_AVATAR_SRC}
                      alt="Алексеев | ИИ-дирижер"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="absolute -bottom-[2px] -right-[4px] ring-4 ring-white rounded-full">
                    <TelegramPlaneIcon size={34} />
                  </div>
                </div>

                <div className="text-[24px] font-bold text-white tracking-[-0.015em]">
                  Алексеев | ИИ-дирижер
                </div>
                <div className="text-[16px] text-white/75 mt-[4px] mb-[26px]">
                  @alekseev_ai_products
                </div>

                <div
                  style={{ transform: clickDown ? 'scale(0.95)' : 'scale(1)' }}
                  className="px-[48px] py-[15px] rounded-full bg-white text-[#111318] text-[20px] font-bold shadow-2xl inline-flex items-center gap-[10px] transition-transform"
                >
                  <TelegramPlaneIcon size={22} />
                  <span>Подписаться</span>
                </div>

                {cursorP > 0 && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 136 - (1 - cursorP) * 90,
                      bottom: -14 - (1 - cursorP) * 56,
                      opacity: clamp(cursorP * 1.8, 0, 1),
                      transform: clickDown ? 'scale(0.86)' : 'scale(1)',
                    }}
                    className="pointer-events-none drop-shadow-[0_6px_12px_rgba(0,0,0,0.6)]"
                  >
                    <MouseCursorIcon size={34} />
                  </div>
                )}
              </div>
            )}
          </AuroraDome>
        </div>
      );
    }
  }
}
