import React from 'react';
import { easeOutCubic, progressBetween } from '../../motion/timeline';
import {
  BlueFolderIcon,
  BlueKeycapBadge,
  ClaudeStarburstIcon,
  DocPencilIcon,
  GreenCheckIcon,
  RefreshSquareIcon,
  TargetIcon,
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

/**
 * Reel 3 (38.0s, Dark Studio style): "4 ошибки в промптах для AI-агентов"
 * Built in the exact visual grammar of Reel 1 with 120fps fluid springs.
 */
export function renderReel3Scene(id: number, lt: number, t: number): React.ReactNode {
  switch (id) {
    case 1: {
      const bar = 30 + 70 * easeOutCubic(progressBetween(lt, 0.3, 2.2));
      const exhausted = lt >= 2.3;
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <SceneHeading
            lines={['4 ошибки', 'в промптах']}
            t={lt}
            startTimes={[0, 0.25]}
            className="mb-[44px]"
          />
          <div className="flex items-center gap-[16px] mb-[44px]">
            {[1, 2, 3, 4].map((n, i) => (
              <div key={n} style={popStyle(lt, 0.35 + i * 0.12, 0.36, 22)}>
                <BlueKeycapBadge num={n} size={74} />
              </div>
            ))}
          </div>
          <GlassCard
            radius={30}
            className="w-full px-[24px] py-[22px]"
            style={revealStyle(lt, 0.55, 0.44, { y: 18 })}
          >
            <div className="flex items-center justify-between mb-[14px]">
              <div className="flex items-center gap-[12px]">
                <ClaudeStarburstIcon size={30} />
                <span className="text-[22px] font-semibold text-[#F5F7FA]">Расход токенов</span>
              </div>
              {exhausted ? (
                <StatusIndicator label="впустую" color="coral" />
              ) : (
                <span className="text-[16px] text-[#7D8594] font-medium">ЛИМИТ</span>
              )}
            </div>
            <ProgressTrack percent={bar} tone="orange" height={12} />
          </GlassCard>
        </div>
      );
    }

    case 2: {
      const fixed = lt >= 2.2;
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <div className="flex items-center gap-[12px] mb-[8px]" style={revealStyle(lt, 0, 0.36)}>
            <BlueKeycapBadge num={1} size={46} />
            <span className="text-[35px] font-bold text-[#F5F7FA]">размытая цель</span>
          </div>
          <p className="text-[20px] text-[#8E95A3] mb-[44px]" style={revealStyle(lt, 0.2, 0.38)}>
            «сделай красиво и быстро»
          </p>

          <div className="mb-[34px]">
            <PixelMascot variant={fixed ? 'laptop' : 'question'} time={t} size={132} />
          </div>

          <GlassCard radius={24} className="w-full p-[24px] space-y-[18px]">
            {[
              { text: 'чёткий вход и выход', at: 0.4 },
              { text: 'ограничения по стеку', at: 1.3 },
              { text: 'критерий готовности', at: 2.2 },
            ].map((row) => (
              <div key={row.text} className="flex items-center justify-between">
                <span className="text-[20px] font-medium text-[#E8ECF2]">{row.text}</span>
                {lt >= row.at ? (
                  <div style={popStyle(lt, row.at, 0.3, 0)}>
                    <GreenCheckIcon size={26} />
                  </div>
                ) : (
                  <span className="w-[24px] h-[24px] rounded-full border border-white/25 inline-block" />
                )}
              </div>
            ))}
          </GlassCard>
        </div>
      );
    }

    case 3: {
      const noise = 84 * easeOutCubic(progressBetween(lt, 0.6, 1.8));
      const target = 12 * easeOutCubic(progressBetween(lt, 2.2, 3.0));
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <div className="flex items-center gap-[12px] mb-[42px]" style={revealStyle(lt, 0, 0.38)}>
            <BlueKeycapBadge num={2} size={46} />
            <span className="text-[33px] font-bold text-[#F5F7FA]">весь репо в промпт</span>
          </div>
          <GlassCard radius={24} className="w-full p-[26px] space-y-[26px]">
            <div>
              <div className="flex justify-between text-[20px] mb-[10px]">
                <span className="text-[#E5E9F0]">лишние файлы</span>
                <span className="font-mono text-[#AEB5C2] tabular-nums">{Math.round(noise)}%</span>
              </div>
              <ProgressTrack percent={noise} tone="white" height={12} />
            </div>
            <div>
              <div className="flex justify-between text-[20px] mb-[10px]">
                <span className="text-[#E5E9F0]">нужные 3 файла</span>
                <span className="font-mono text-[#ED8839] tabular-nums">{Math.round(target)}%</span>
              </div>
              <ProgressTrack percent={target} tone="orange" height={12} />
            </div>
          </GlassCard>
        </div>
      );
    }

    case 4: {
      const passed = lt >= 2.4;
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <div className="flex items-center gap-[12px] mb-[48px]" style={revealStyle(lt, 0, 0.38)}>
            <BlueKeycapBadge num={3} size={46} />
            <span className="text-[34px] font-bold text-[#F5F7FA]">нет проверки</span>
          </div>
          <GlassCard radius={24} className="w-full overflow-hidden">
            <div className="px-[24px] py-[18px] border-b border-white/[0.08] font-mono text-[19px] text-[#E5E9F0]">
              $ npm test
            </div>
            <div className="px-[24px] py-[30px] flex items-center justify-between">
              {passed ? (
                <div className="flex items-center gap-[14px]" style={popStyle(lt, 2.4, 0.36, 10)}>
                  <GreenCheckIcon size={32} />
                  <span className="text-[24px] font-bold text-[#76C88C]">14 / 14 тестов OK</span>
                </div>
              ) : (
                <StatusIndicator label="0 автопроверок" color="coral" />
              )}
            </div>
          </GlassCard>
        </div>
      );
    }

    case 5: {
      const reset = lt >= 2.4;
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <div className="flex items-center gap-[12px] mb-[46px]" style={revealStyle(lt, 0, 0.38)}>
            <BlueKeycapBadge num={4} size={46} />
            <span className="text-[32px] font-bold text-[#F5F7FA]">правки поверх бага</span>
          </div>
          <div className="mb-[34px]">
            <PixelMascot variant={reset ? 'laptop' : 'wrench'} time={t} size={130} />
          </div>
          <GlassCard radius={24} className="w-full p-[24px] flex items-center justify-between">
            <div className="flex items-center gap-[16px]">
              <RefreshSquareIcon size={46} />
              <div>
                <div className="text-[21px] font-semibold text-[#F5F7FA]">
                  {reset ? 'git reset + новый план' : 'костыль → новый баг'}
                </div>
                <div className="text-[16px] text-[#8E95A3] mt-[2px]">
                  {reset ? 'чистый старт экономит лимит' : '5 итераций впустую'}
                </div>
              </div>
            </div>
            {reset && <GreenCheckIcon size={28} />}
          </GlassCard>
        </div>
      );
    }

    case 6:
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <SceneHeading
            lines={['формула', 'точного промпта']}
            t={lt}
            startTimes={[0, 0.2]}
            className="mb-[48px]"
          />
          <GlassCard radius={24} className="w-full p-[26px] space-y-[24px]">
            {[
              { label: 'Контекст: 2–3 файла', at: 1.2 },
              { label: 'Ограничения: что не трогать', at: 2.2 },
              { label: 'Тест: как проверить итог', at: 3.2 },
            ].map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-[12px]">
                <span className="text-[21px] font-medium text-[#E8ECF2]">{row.label}</span>
                {lt >= row.at ? (
                  <div style={popStyle(lt, row.at, 0.3, 0)}>
                    <GreenCheckIcon size={28} />
                  </div>
                ) : (
                  <span className="w-[26px] h-[26px] rounded-full border border-white/25 inline-block" />
                )}
              </div>
            ))}
          </GlassCard>
        </div>
      );

    case 7: {
      const saveP = easeOutCubic(progressBetween(lt, 1.4, 2.8));
      const pct = Math.round(83 * saveP);
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <SceneHeading
            lines={['экономия', 'на каждой задаче']}
            t={lt}
            startTimes={[0, 0.2]}
            className="mb-[44px]"
          />
          <GlassCard radius={24} className="w-full p-[28px] space-y-[24px]">
            <div>
              <div className="flex justify-between text-[19px] mb-[8px]">
                <span className="text-[#9EA6B4]">было</span>
                <span className="font-mono text-[#ED8839]">12 итераций</span>
              </div>
              <ProgressTrack percent={94} tone="orange" height={12} />
            </div>
            <div>
              <div className="flex justify-between text-[19px] mb-[8px]">
                <span className="text-[#F5F7FA] font-semibold">стало</span>
                <span className="font-mono text-[#76C88C]">2 итерации</span>
              </div>
              <ProgressTrack percent={18} tone="white" height={12} />
            </div>
            <div className="pt-[12px] border-t border-white/[0.08] text-center text-[34px] font-extrabold text-[#76C88C] tabular-nums">
              −{pct}% токенов
            </div>
          </GlassCard>
        </div>
      );
    }

    case 8:
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[40px]">
          <SceneHeading
            lines={['три привычки', 'до старта']}
            t={lt}
            startTimes={[0, 0.2]}
            className="mb-[48px]"
          />
          <div className="w-full grid grid-cols-3 gap-[14px]">
            {[
              { icon: <TargetIcon size={50} />, label: 'цель', at: 0.3 },
              { icon: <BlueFolderIcon size={52} />, label: 'файлы', at: 0.8 },
              { icon: <DocPencilIcon size={50} />, label: 'тест', at: 1.3 },
            ].map((c) => (
              <GlassCard
                key={c.label}
                radius={20}
                className="h-[164px] flex flex-col items-center justify-center gap-[14px]"
                style={popStyle(lt, c.at, 0.4, 18)}
              >
                {c.icon}
                <span className="text-[18px] font-semibold text-[#F2F5F9]">{c.label}</span>
              </GlassCard>
            ))}
          </div>
        </div>
      );

    case 9:
    default: {
      const ok = lt >= 1.4;
      return (
        <div className="flex flex-col items-center justify-center w-full h-full px-[44px]">
          <SceneHeading
            lines={['пиши ТЗ агенту', 'как сеньору']}
            t={lt}
            startTimes={[0, 0.2]}
            className="mb-[52px]"
          />
          <GlassCard radius={32} className="w-full px-[26px] py-[24px]">
            <div className="flex items-center justify-between mb-[16px]">
              <div className="flex items-center gap-[14px]">
                <ClaudeStarburstIcon size={32} />
                <span className="text-[23px] font-semibold text-[#F5F7FA]">Claude Code</span>
              </div>
              {ok && <StatusIndicator label="в норме" color="green" />}
            </div>
            <div className="w-full h-[12px] rounded-full bg-[#262b33] overflow-hidden">
              <div
                style={{
                  width: `${(24 + 14 * easeOutCubic(progressBetween(lt, 0.2, 1.5))).toFixed(1)}%`,
                }}
                className="h-full rounded-full bg-gradient-to-r from-[#4ADE80] to-[#76C88C]"
              />
            </div>
          </GlassCard>
        </div>
      );
    }
  }
}
