import React, { useEffect, useRef } from 'react';
import { Volume2 } from 'lucide-react';
import { formatShortTime, type SceneDef, type SfxType } from '../../motion/timeline';
import type { ReelConfig } from '../../motion/reels';
import { soundEngine } from '../../audio/soundEngine';

interface SceneNavigatorProps {
  reel: ReelConfig;
  activeScene: SceneDef;
  currentTime: number;
  onSelectScene: (scene: SceneDef) => void;
  mode: 'scenes' | 'audio';
  onChangeMode: (m: 'scenes' | 'audio') => void;
}

const SFX_SHOWCASE: { type: SfxType; name: string; desc: string; pitch: number }[] = [
  {
    type: 'whip',
    name: 'Вжух-переход (Whip)',
    desc: 'Быстрый направленный свайп и blur-кат',
    pitch: 1.08,
  },
  { type: 'whoosh', name: 'Мягкий вжух (Whoosh)', desc: 'Воздушная смена сцен', pitch: 1.0 },
  { type: 'pop', name: 'Поп карточки (Pop)', desc: 'Упругое появление UI-блоков', pitch: 1.05 },
  {
    type: 'keycap',
    name: 'Клавиша 1–5 (Keycap)',
    desc: 'Стеклянный акцент для цифр советов',
    pitch: 1.1,
  },
  { type: 'sweep', name: 'Шкала / сканер', desc: 'Восходящий свайп прогресс-бара', pitch: 1.02 },
  { type: 'chime', name: 'Галочка (Chime)', desc: 'Кристальный аккорд подтверждения', pitch: 1.12 },
  { type: 'click', name: 'Клик ESC / кнопка', desc: 'Тактильный механический щелчок', pitch: 1.08 },
  { type: 'alert', name: 'Статус / лимит', desc: 'Двойной статусный импульс', pitch: 0.96 },
  { type: 'error', name: 'Штамп / ошибка', desc: 'Низкий акцент предупреждения', pitch: 0.92 },
  { type: 'coin', name: 'Токен / $ счётчик', desc: 'Металлический звон', pitch: 1.08 },
];

export const SceneNavigator: React.FC<SceneNavigatorProps> = ({
  reel,
  activeScene,
  currentTime,
  onSelectScene,
  mode,
  onChangeMode,
}) => {
  const activeItemRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (mode === 'scenes' && activeItemRef.current) {
      activeItemRef.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
  }, [activeScene.id, reel.id, mode]);

  const chapters: { label: string; scenes: SceneDef[] }[] = [];
  for (const s of reel.scenes) {
    const last = chapters[chapters.length - 1];
    if (!last || last.label !== s.chapterLabel) {
      chapters.push({ label: s.chapterLabel, scenes: [s] });
    } else {
      last.scenes.push(s);
    }
  }

  const sceneCues = reel.cues.filter(
    (c) => c.time >= activeScene.start && c.time < activeScene.end,
  );

  return (
    <aside
      aria-label="Навигация по сценам и саунд-дизайну"
      className="flex flex-col h-full bg-[#111317] border border-white/[0.08] rounded-2xl overflow-hidden"
    >
      <div className="px-4 py-3 border-b border-white/[0.08] flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-1 p-1 bg-[#181b21] rounded-lg w-full">
          <button
            type="button"
            onClick={() => onChangeMode('scenes')}
            className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'scenes'
                ? 'bg-[#262b34] text-[#F5F7FA]'
                : 'text-[#8C94A3] hover:text-[#D5DBE5]'
            }`}
          >
            Сцены ({reel.scenes.length})
          </button>
          <button
            type="button"
            onClick={() => onChangeMode('audio')}
            className={`flex-1 py-1.5 px-3 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              mode === 'audio'
                ? 'bg-[#262b34] text-[#F5F7FA]'
                : 'text-[#8C94A3] hover:text-[#D5DBE5]'
            }`}
          >
            Саунд-дизайн ({reel.cues.length})
          </button>
        </div>
      </div>

      {mode === 'scenes' ? (
        <div className="flex-1 overflow-y-auto studio-scroll px-3 py-3 space-y-5">
          {chapters.map((ch) => (
            <div key={ch.label}>
              <div className="px-2 pb-1.5 text-[11px] font-semibold tracking-wide text-[#7E8696]">
                {ch.label}
              </div>
              <div className="space-y-1">
                {ch.scenes.map((scene) => {
                  const isActive = scene.id === activeScene.id;
                  const pct = isActive
                    ? Math.min(
                        100,
                        Math.max(
                          0,
                          ((currentTime - scene.start) / (scene.end - scene.start)) * 100,
                        ),
                      )
                    : 0;
                  return (
                    <button
                      key={scene.id}
                      ref={isActive ? activeItemRef : undefined}
                      type="button"
                      onClick={() => onSelectScene(scene)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors relative overflow-hidden cursor-pointer ${
                        isActive
                          ? 'bg-[#1e232c] text-[#F5F7FA]'
                          : 'text-[#A2AAB8] hover:bg-white/[0.04] hover:text-[#E5E9F0]'
                      }`}
                    >
                      {isActive && (
                        <div
                          style={{ width: `${pct.toFixed(1)}%` }}
                          className="absolute bottom-0 left-0 h-[2px] bg-[#ED8839]"
                        />
                      )}
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-[13px] font-medium truncate">
                          <span className="font-mono text-[11px] text-[#737B8B] mr-2 tabular-nums">
                            {String(scene.id).padStart(2, '0')}
                          </span>
                          {scene.title}
                        </span>
                        <span className="font-mono text-[11px] text-[#7D8594] tabular-nums shrink-0">
                          {formatShortTime(scene.start)}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto studio-scroll px-4 py-4 space-y-5">
          <div>
            <div className="text-xs font-semibold text-[#A0A8B7] mb-2">
              Аудио-кью сцены · {activeScene.title}
            </div>
            <div className="space-y-1.5">
              {sceneCues.map((cue) => {
                const triggered = currentTime >= cue.time;
                return (
                  <button
                    key={cue.id}
                    type="button"
                    onClick={() => {
                      soundEngine.unlock();
                      soundEngine.play(cue.type, cue.pitch ?? 1, cue.volume ?? 1);
                    }}
                    className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                      triggered
                        ? 'bg-[#1f252f] text-[#F2F5F9]'
                        : 'bg-white/[0.02] text-[#8E95A3] hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className="truncate pr-2">{cue.label}</span>
                    <span className="font-mono text-[11px] text-[#ED8839] tabular-nums shrink-0">
                      {cue.time.toFixed(2)}s
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="border-t border-white/[0.08] pt-4">
            <div className="text-xs font-semibold text-[#A0A8B7] mb-2.5">Синтезатор Web Audio</div>
            <div className="space-y-1.5">
              {SFX_SHOWCASE.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.play(item.type, item.pitch, 1);
                  }}
                  className="w-full flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.07] transition-colors text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-[13px] font-medium text-[#EDF0F6] truncate">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-[#828A98] truncate">{item.desc}</div>
                  </div>
                  <Volume2 className="w-4 h-4 text-[#ED8839] shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
