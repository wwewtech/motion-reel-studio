import React from 'react';
import { Check, CheckCircle2, FolderGit2, ShieldAlert, XCircle } from 'lucide-react';
import { easeOutCubic, progressBetween } from '../../motion/timeline';
import { ClaudeStarburstGlyph } from './Icons';
import { popStyle } from './Primitives';
import { AuroraDome, CaseStepper, LightHeadline, NeonSparkleIcon } from './LightPrimitives';

/**
 * Reel 4 (36.0s, Light Editorial + Aurora Dome style): "Ревью кода в 3× быстрее с двумя моделями"
 * Built in the exact visual grammar of Video 2 with authentic brand icons and 120fps fluid aurora domes.
 */
export function renderReel4Scene(id: number, lt: number, t: number): React.ReactNode {
  switch (id) {
    case 1:
      return (
        <div className="w-full h-full bg-white flex flex-col items-center justify-center px-[40px]">
          <div
            className="flex items-center gap-[14px] mb-[36px]"
            style={popStyle(lt, 0.05, 0.4, 14)}
          >
            <div className="px-[22px] py-[12px] rounded-full mg-light-card inline-flex items-center gap-[10px]">
              <ClaudeStarburstGlyph size={26} />
              <span className="text-[24px] font-bold text-[#111318]">Claude</span>
            </div>
            <span className="text-[28px] font-bold text-[#94A3B8]">+</span>
            <div className="px-[22px] py-[12px] rounded-full mg-light-card inline-flex items-center gap-[10px]">
              <NeonSparkleIcon size={26} />
              <span className="text-[24px] font-bold text-[#111318]">Neon</span>
            </div>
          </div>

          <LightHeadline
            lines={[
              'ускоряют ревью',
              <React.Fragment key="x">
                в <span className="text-[#1D63ED]">3 раза</span>
              </React.Fragment>,
            ]}
            lt={lt}
            startTimes={[0.35, 0.65]}
          />
        </div>
      );

    case 2:
      return (
        <div className="w-full h-full bg-white flex flex-col items-center justify-center px-[44px]">
          <LightHeadline
            lines={['Одна модель', 'не видит', 'свои же баги.']}
            lt={lt}
            className="mb-[44px]"
          />
          <div
            style={popStyle(lt, 0.2, 0.42, 16)}
            className="w-full rounded-[20px] bg-[#14161B] p-[22px] font-mono text-[14.5px] space-y-[12px] shadow-[0_24px_54px_rgba(15,23,42,0.26)]"
          >
            <div className="flex items-center gap-[7px] mb-[6px]">
              <span className="w-[9px] h-[9px] rounded-full bg-[#FF5F56]" />
              <span className="w-[9px] h-[9px] rounded-full bg-[#FFBD2E]" />
              <span className="w-[9px] h-[9px] rounded-full bg-[#27C93F]" />
              <span className="ml-[8px] text-white/55 text-[12px]">PR #402 · self-review</span>
            </div>
            <div className="px-[12px] py-[8px] rounded-[10px] bg-[#22C55E]/15 text-[#4ADE80] flex items-center gap-[9px]">
              <CheckCircle2 size={16} strokeWidth={2.4} className="shrink-0" />
              <span>«Всё выглядит отлично!»</span>
            </div>
            {lt >= 2.0 && (
              <div
                style={popStyle(lt, 2.0, 0.34, 8)}
                className="px-[12px] py-[8px] rounded-[10px] bg-[#EF4444]/20 text-[#F87171] flex items-center gap-[9px]"
              >
                <XCircle size={16} strokeWidth={2.4} className="shrink-0" />
                <span>N+1 SQL-запрос внутри цикла</span>
              </div>
            )}
          </div>
        </div>
      );

    case 3: {
      const scanX = progressBetween(lt, 1.0, 3.6) * 360;
      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={1} />
            <div className="mt-[54px]">
              <LightHeadline lines={['Модель А', 'пишет реализацию']} lt={lt} />
            </div>
          </div>
          <AuroraDome tone="blue" t={t} heightPct={52}>
            <div className="relative flex items-center gap-[16px]">
              {['src/api', 'src/ui', 'tests/'].map((dir, i) => (
                <div
                  key={dir}
                  style={popStyle(lt, 0.15 + i * 0.14, 0.38, 14)}
                  className="w-[118px] h-[112px] rounded-[18px] bg-white shadow-xl flex flex-col items-center justify-center gap-[10px]"
                >
                  <FolderGit2 size={32} strokeWidth={1.9} className="text-[#1D63ED]" />
                  <span className="font-mono text-[13px] font-bold text-[#14161A]">{dir}</span>
                </div>
              ))}
              <div
                style={{ left: scanX }}
                className="absolute -top-[16px] -bottom-[16px] w-[4px] bg-[#38BDF8] shadow-[0_0_20px_#38BDF8]"
              />
            </div>
          </AuroraDome>
        </div>
      );
    }

    case 4:
      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={2} />
            <div className="mt-[54px]">
              <LightHeadline lines={['Модель Б делает', 'слепой аудит']} lt={lt} />
            </div>
          </div>
          <AuroraDome tone="violet" t={t} heightPct={52}>
            <div className="w-full max-w-[392px] rounded-[24px] bg-white p-[24px] shadow-2xl space-y-[12px]">
              <div className="flex items-center gap-[10px] mb-[12px]">
                <NeonSparkleIcon size={24} />
                <span className="text-[16px] font-bold text-[#111318]">Независимый аудит</span>
              </div>
              {[
                { text: 'N+1 запрос в getOrders()', at: 0.9 },
                { text: 'Утечка подписки useEffect', at: 2.0 },
                { text: 'Нет проверки пустого токена', at: 3.1 },
              ].map((bug) =>
                lt >= bug.at ? (
                  <div
                    key={bug.text}
                    style={popStyle(lt, bug.at, 0.32, 10)}
                    className="flex items-center justify-between gap-[10px] px-[14px] py-[12px] rounded-[13px] bg-[#FEF2F0]"
                  >
                    <div className="flex items-center gap-[9px] min-w-0">
                      <ShieldAlert
                        size={17}
                        strokeWidth={2.3}
                        className="text-[#F04438] shrink-0"
                      />
                      <span className="text-[14.5px] font-bold text-[#111318] truncate">
                        {bug.text}
                      </span>
                    </div>
                    <span className="w-[24px] h-[24px] rounded-full bg-[#F04438] text-white text-[13px] font-extrabold inline-flex items-center justify-center shrink-0 shadow-[0_3px_8px_rgba(240,68,56,0.32)]">
                      !
                    </span>
                  </div>
                ) : null,
              )}
            </div>
          </AuroraDome>
        </div>
      );

    case 5: {
      const done = lt >= 2.2;
      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={3} />
            <div className="mt-[54px]">
              <LightHeadline lines={['Авто-фикс', 'и прогон CI']} lt={lt} />
            </div>
          </div>
          <AuroraDome tone="teal" t={t} heightPct={52}>
            <div className="w-full max-w-[388px] flex flex-col items-center gap-[22px]">
              <div className="w-full h-[84px] rounded-[16px] bg-white/12 border border-white/20 p-[12px]">
                <svg viewBox="0 0 360 60" className="w-full h-full" fill="none">
                  <path
                    d="M 0 46 H 60 L 82 14 L 106 46 H 150 L 174 12 L 200 46 H 254 L 274 16 L 298 46 H 360"
                    stroke="#4ADE80"
                    strokeWidth="3"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              {done && (
                <div
                  style={popStyle(lt, 2.2, 0.36, 12)}
                  className="px-[28px] py-[12px] rounded-full bg-white text-[#15803D] text-[18px] font-bold shadow-xl inline-flex items-center gap-[9px]"
                >
                  <Check size={20} strokeWidth={3} />
                  <span>100% тестов пройдено</span>
                </div>
              )}
            </div>
          </AuroraDome>
        </div>
      );
    }

    case 6: {
      const p = easeOutCubic(progressBetween(lt, 1.2, 2.8));
      const speed = (1.0 + 2.0 * p).toFixed(1);
      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="pt-[104px] flex flex-col items-center px-[40px]">
            <CaseStepper activeCase={4} />
            <div className="mt-[56px]">
              <LightHeadline
                lines={[
                  'Время ревью',
                  <React.Fragment key="s">
                    сократилось в <span className="text-[#1D63ED]">3×</span>
                  </React.Fragment>,
                ]}
                lt={lt}
              />
            </div>
          </div>
          <AuroraDome tone="violet" t={t} heightPct={52}>
            <div className="w-full max-w-[392px] text-white space-y-[22px]">
              <div>
                <div className="flex justify-between text-[17px] mb-[8px]">
                  <span>вручную</span>
                  <span className="font-mono">45 мин</span>
                </div>
                <div className="h-[24px] rounded-full bg-white/18 overflow-hidden">
                  <div className="h-full w-[92%] rounded-full bg-white/85" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[17px] mb-[8px]">
                  <span>2 модели + дифф</span>
                  <span className="font-mono text-[#4ADE80]">15 мин ({speed}×)</span>
                </div>
                <div className="h-[24px] rounded-full bg-white/18 overflow-hidden">
                  <div
                    style={{ width: `${(30 + 62 * (1 - p * 0.68)).toFixed(1)}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#22C55E] to-[#4ADE80]"
                  />
                </div>
              </div>
            </div>
          </AuroraDome>
        </div>
      );
    }

    case 7:
      return (
        <div className="relative w-full h-full overflow-hidden">
          <AuroraDome tone="blue" t={t} fullBleed>
            <LightHeadline
              darkBg
              lines={['PR #402 готов', 'к мёрджу']}
              lt={lt}
              className="mb-[40px]"
            />
            <div className="w-full max-w-[404px] rounded-[20px] bg-[#14161B] border border-white/15 p-[22px] font-mono text-[14.5px] space-y-[10px] shadow-2xl">
              <div className="flex items-center gap-[7px] mb-[6px]">
                <span className="w-[9px] h-[9px] rounded-full bg-[#FF5F56]" />
                <span className="w-[9px] h-[9px] rounded-full bg-[#FFBD2E]" />
                <span className="w-[9px] h-[9px] rounded-full bg-[#27C93F]" />
                <span className="ml-[8px] text-white/55 text-[12px]">PR #402 · verified diff</span>
              </div>
              <div className="px-[10px] py-[6px] rounded bg-[#22C55E]/15 text-[#4ADE80]">
                + batch query with WHERE IN
              </div>
              <div className="px-[10px] py-[6px] rounded bg-[#22C55E]/15 text-[#4ADE80]">
                + cleanup AbortController
              </div>
              <div className="px-[10px] py-[6px] rounded bg-[#22C55E]/15 text-[#4ADE80]">
                + guard empty auth token
              </div>
            </div>
            {lt >= 1.6 && (
              <div
                style={popStyle(lt, 1.6, 0.36, 12)}
                className="mt-[24px] px-[26px] py-[10px] rounded-full bg-white text-[#15803D] text-[17px] font-bold shadow-xl inline-flex items-center gap-[8px]"
              >
                <Check size={19} strokeWidth={3} />
                <span>Ревью пройдено</span>
              </div>
            )}
          </AuroraDome>
        </div>
      );

    case 8:
      return (
        <div className="relative w-full h-full overflow-hidden">
          <AuroraDome tone="blue" t={t} fullBleed>
            <LightHeadline
              darkBg
              lines={[
                'Две независимые',
                'модели + проверка',
                <span key="r" className="font-editorial italic font-medium text-[46px]">
                  руками.
                </span>,
              ]}
              lt={lt}
            />
          </AuroraDome>
        </div>
      );

    case 9:
    default:
      return (
        <div className="relative w-full h-full bg-white overflow-hidden">
          <div className="h-[46%] flex items-center justify-center px-[44px]">
            <LightHeadline lines={['Сохрани', 'пайплайн ревью']} lt={lt} />
          </div>
          <AuroraDome tone="blue" t={t} heightPct={54}>
            <div
              className="flex flex-col items-center gap-[22px]"
              style={popStyle(lt, 0.15, 0.42, 16)}
            >
              <svg width="108" height="132" viewBox="0 0 112 136" fill="none" aria-hidden="true">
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
          </AuroraDome>
        </div>
      );
  }
}
