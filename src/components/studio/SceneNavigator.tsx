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
    name: 'Вжух-переход',
    desc: 'Быстрый направленный свайп и blur-кат',
    pitch: 1.08,
  },
  { type: 'whoosh', name: 'Мягкий вжух', desc: 'Воздушная смена сцены', pitch: 1.0 },
  { type: 'pop', name: 'Поп карточки', desc: 'Упругое появление UI-блока', pitch: 1.05 },
  {
    type: 'keycap',
    name: 'Клавиша 1–5',
    desc: 'Стеклянный акцент для цифр советов',
    pitch: 1.1,
  },
  { type: 'sweep', name: 'Шкала / сканер', desc: 'Восходящий свайп прогресс-бара', pitch: 1.02 },
  { type: 'chime', name: 'Галочка', desc: 'Кристальный аккорд подтверждения', pitch: 1.12 },
  { type: 'click', name: 'Клик', desc: 'Тактильный механический щелчок', pitch: 1.08 },
  { type: 'alert', name: 'Статус / лимит', desc: 'Двойной статусный импульс', pitch: 0.96 },
  { type: 'error', name: 'Штамп / ошибка', desc: 'Низкий акцент предупреждения', pitch: 0.92 },
  { type: 'coin', name: 'Токен / счётчик', desc: 'Металлический звон', pitch: 1.08 },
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
    <aside aria-label="Навигация по сценам и саунд-дизайну" className="rail">
      <div className="rail__head">
        <div className="segment" role="tablist" aria-label="Раздел панели">
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'scenes'}
            onClick={() => onChangeMode('scenes')}
            className="segment__item font-sans"
          >
            Сцены
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'audio'}
            onClick={() => onChangeMode('audio')}
            className="segment__item font-sans"
          >
            Звук
          </button>
        </div>
        <span className="font-mono text-micro text-ink-faint tnum">
          {mode === 'scenes' ? reel.scenes.length : reel.cues.length}
        </span>
      </div>

      {mode === 'scenes' ? (
        <div className="rail__body studio-scroll">
          {chapters.map((ch) => (
            <div key={ch.label} className="mb-5 last:mb-0">
              <div className="rail__chapter">{ch.label}</div>
              <div className="space-y-0.5">
                {ch.scenes.map((scene) => {
                  const isActive = scene.id === activeScene.id;
                  return (
                    <button
                      key={scene.id}
                      ref={isActive ? activeItemRef : undefined}
                      type="button"
                      onClick={() => onSelectScene(scene)}
                      aria-current={isActive ? 'true' : undefined}
                      className="rail__scene"
                    >
                      <span className="rail__scene-title">{scene.title}</span>
                      <span className="rail__time">{formatShortTime(scene.start)}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rail__body studio-scroll">
          <div className="mb-6">
            <div className="rail__chapter mb-2">Кью активной сцены</div>
            <div className="text-ui text-ink-muted mb-3 truncate">{activeScene.title}</div>
            <div className="space-y-0.5">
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
                    className="rail__scene"
                  >
                    <span className="rail__scene-title">{cue.label}</span>
                    <span
                      className="rail__time"
                      style={triggered ? { color: 'var(--color-accent)' } : undefined}
                    >
                      {cue.time.toFixed(2)}s
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="rail__chapter mb-2">Синтезатор Web Audio</div>
            <div className="space-y-0.5">
              {SFX_SHOWCASE.map((item) => (
                <button
                  key={item.type}
                  type="button"
                  onClick={() => {
                    soundEngine.unlock();
                    soundEngine.play(item.type, item.pitch, 1);
                  }}
                  className="rail__scene"
                >
                  <span className="min-w-0">
                    <span className="rail__scene-title block">{item.name}</span>
                    <span className="block text-micro text-ink-faint truncate">{item.desc}</span>
                  </span>
                  <Volume2 className="w-4 h-4 text-ink-faint shrink-0" />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
