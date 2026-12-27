import { assetUrl } from '../library/assetUrl';

export const TOTAL_DURATION = 157.87;
export const ORIGINAL_VIDEO_SRC = assetUrl('/assets/reference/reel-1-agent-limits.mp4');
export const AVATAR_SRC = assetUrl('/assets/avatar-sachkov.png');

export type TransitionStyle = 'fadeBlur' | 'whipLeft' | 'whipRight' | 'zoomBlur';

export type ChapterId = 'intro' | 'tip1' | 'tip2' | 'tip3' | 'tip4' | 'tip5' | 'outro';

export interface SceneDef {
  id: number;
  chapter: ChapterId;
  chapterLabel: string;
  title: string;
  start: number;
  end: number;
  transition: TransitionStyle;
}

export type SfxType =
  | 'whoosh'
  | 'whip'
  | 'pop'
  | 'keycap'
  | 'sweep'
  | 'chime'
  | 'click'
  | 'alert'
  | 'error'
  | 'coin'
  | 'blip'
  | 'expand';

export interface SoundCue {
  id: string;
  time: number;
  type: SfxType;
  pitch?: number;
  volume?: number;
  label: string;
}

export const SCENES: SceneDef[] = [
  {
    id: 1,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: 'Почему лимиты улетают',
    start: 0.0,
    end: 2.8,
    transition: 'fadeBlur',
  },
  {
    id: 2,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: 'Тратить впустую',
    start: 2.8,
    end: 6.0,
    transition: 'zoomBlur',
  },
  {
    id: 3,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: 'Пять советов',
    start: 6.0,
    end: 8.1,
    transition: 'fadeBlur',
  },

  {
    id: 4,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'Первое — планируй работу',
    start: 8.1,
    end: 11.0,
    transition: 'zoomBlur',
  },
  {
    id: 5,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'Агент написал половину проекта',
    start: 11.0,
    end: 15.8,
    transition: 'fadeBlur',
  },
  {
    id: 6,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'Цикл переписывания и ошибок',
    start: 15.8,
    end: 19.2,
    transition: 'zoomBlur',
  },
  {
    id: 7,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'Сначала разбери задачу',
    start: 19.2,
    end: 24.2,
    transition: 'fadeBlur',
  },
  {
    id: 8,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'Принять решения заранее',
    start: 24.2,
    end: 30.8,
    transition: 'whipLeft',
  },
  {
    id: 9,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'Чтобы агент не додумывал',
    start: 30.8,
    end: 34.8,
    transition: 'fadeBlur',
  },
  {
    id: 10,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'Сразу его останавливай (ESC)',
    start: 34.8,
    end: 38.4,
    transition: 'zoomBlur',
  },
  {
    id: 11,
    chapter: 'tip1',
    chapterLabel: 'Совет 1 · План',
    title: 'В своём Telegram-канале',
    start: 38.4,
    end: 43.8,
    transition: 'whipLeft',
  },

  {
    id: 12,
    chapter: 'tip2',
    chapterLabel: 'Совет 2 · Мышление',
    title: 'Второе — не выкручивай максимум',
    start: 43.8,
    end: 47.6,
    transition: 'whipLeft',
  },
  {
    id: 13,
    chapter: 'tip2',
    chapterLabel: 'Совет 2 · Мышление',
    title: 'Дополнительные рассуждения',
    start: 47.6,
    end: 53.8,
    transition: 'fadeBlur',
  },
  {
    id: 14,
    chapter: 'tip2',
    chapterLabel: 'Совет 2 · Мышление',
    title: 'Всё уже спланировали',
    start: 53.8,
    end: 58.4,
    transition: 'zoomBlur',
  },
  {
    id: 15,
    chapter: 'tip2',
    chapterLabel: 'Совет 2 · Мышление',
    title: 'Обдумывает заново',
    start: 58.4,
    end: 63.0,
    transition: 'zoomBlur',
  },
  {
    id: 16,
    chapter: 'tip2',
    chapterLabel: 'Совет 2 · Мышление',
    title: 'Чаще всего использую medium',
    start: 63.0,
    end: 67.6,
    transition: 'fadeBlur',
  },
  {
    id: 17,
    chapter: 'tip2',
    chapterLabel: 'Совет 2 · Мышление',
    title: 'Повышаю только тогда (/effort high)',
    start: 67.6,
    end: 73.0,
    transition: 'fadeBlur',
  },

  {
    id: 18,
    chapter: 'tip3',
    chapterLabel: 'Совет 3 · Сессия',
    title: 'Третье — не держи одну сессию',
    start: 73.0,
    end: 76.4,
    transition: 'zoomBlur',
  },
  {
    id: 19,
    chapter: 'tip3',
    chapterLabel: 'Совет 3 · Сессия',
    title: 'Контекст забивается',
    start: 76.4,
    end: 83.6,
    transition: 'whipRight',
  },
  {
    id: 20,
    chapter: 'tip3',
    chapterLabel: 'Совет 3 · Сессия',
    title: 'Фиксируй в харнессе',
    start: 83.6,
    end: 88.4,
    transition: 'zoomBlur',
  },
  {
    id: 21,
    chapter: 'tip3',
    chapterLabel: 'Совет 3 · Сессия',
    title: 'Начать с чистого контекста',
    start: 88.4,
    end: 93.2,
    transition: 'whipLeft',
  },

  {
    id: 22,
    chapter: 'tip4',
    chapterLabel: 'Совет 4 · Оркестрация',
    title: 'Не усложняй оркестрацию',
    start: 93.2,
    end: 96.2,
    transition: 'zoomBlur',
  },
  {
    id: 23,
    chapter: 'tip4',
    chapterLabel: 'Совет 4 · Оркестрация',
    title: 'Целая команда агентов',
    start: 96.2,
    end: 103.6,
    transition: 'fadeBlur',
  },
  {
    id: 24,
    chapter: 'tip4',
    chapterLabel: 'Совет 4 · Оркестрация',
    title: 'Каждый расходует токены',
    start: 103.6,
    end: 109.8,
    transition: 'fadeBlur',
  },
  {
    id: 25,
    chapter: 'tip4',
    chapterLabel: 'Совет 4 · Оркестрация',
    title: 'Не всегда дают преимущество',
    start: 109.8,
    end: 116.0,
    transition: 'zoomBlur',
  },
  {
    id: 26,
    chapter: 'tip4',
    chapterLabel: 'Совет 4 · Оркестрация',
    title: 'Когда субагенты полезны',
    start: 116.0,
    end: 125.0,
    transition: 'fadeBlur',
  },
  {
    id: 27,
    chapter: 'tip4',
    chapterLabel: 'Совет 4 · Оркестрация',
    title: 'Чаще всего не нужна',
    start: 125.0,
    end: 130.8,
    transition: 'fadeBlur',
  },

  {
    id: 28,
    chapter: 'tip5',
    chapterLabel: 'Совет 5 · AGENTS.md',
    title: 'Следи за AGENTS.md',
    start: 130.8,
    end: 133.4,
    transition: 'zoomBlur',
  },
  {
    id: 29,
    chapter: 'tip5',
    chapterLabel: 'Совет 5 · AGENTS.md',
    title: 'Не нужна огромная инструкция',
    start: 133.4,
    end: 141.8,
    transition: 'zoomBlur',
  },
  {
    id: 30,
    chapter: 'tip5',
    chapterLabel: 'Совет 5 · AGENTS.md',
    title: 'Вынеси в скиллы',
    start: 141.8,
    end: 149.6,
    transition: 'fadeBlur',
  },

  {
    id: 31,
    chapter: 'outro',
    chapterLabel: 'Финал',
    title: 'Начни там, где лишняя работа',
    start: 149.6,
    end: TOTAL_DURATION,
    transition: 'zoomBlur',
  },
];

export const SOUND_CUES: SoundCue[] = [
  // Scene 1
  { id: 's1-in', time: 0.05, type: 'whoosh', pitch: 1.0, label: 'Переход: Вступление' },
  { id: 's1-bar1', time: 0.25, type: 'sweep', pitch: 0.95, label: 'Шкала Claude Code' },
  { id: 's1-bar2', time: 0.48, type: 'sweep', pitch: 1.08, label: 'Шкала Codex' },
  { id: 's1-ex1', time: 1.6, type: 'alert', pitch: 1.0, label: 'Исчерпан (Claude)' },
  { id: 's1-ex2', time: 1.76, type: 'alert', pitch: 0.92, label: 'Исчерпан (Codex)' },

  // Scene 2
  { id: 's2-in', time: 2.8, type: 'whip', pitch: 1.05, label: 'Вжух: Тратить впустую' },
  { id: 's2-wallet', time: 3.05, type: 'pop', pitch: 1.15, label: 'Кошелёк с крыльями' },
  { id: 's2-sub', time: 3.6, type: 'blip', pitch: 0.9, label: 'Подпись' },

  // Scene 3
  { id: 's3-in', time: 6.0, type: 'whoosh', pitch: 1.1, label: 'Вжух: 5 советов' },
  { id: 's3-k1', time: 6.08, type: 'keycap', pitch: 0.85, label: 'Кнопка 1' },
  { id: 's3-k2', time: 6.18, type: 'keycap', pitch: 0.95, label: 'Кнопка 2' },
  { id: 's3-k3', time: 6.28, type: 'keycap', pitch: 1.06, label: 'Кнопка 3' },
  { id: 's3-k4', time: 6.38, type: 'keycap', pitch: 1.18, label: 'Кнопка 4' },
  { id: 's3-k5', time: 6.48, type: 'keycap', pitch: 1.32, label: 'Кнопка 5' },

  // Scene 4
  { id: 's4-in', time: 8.1, type: 'whip', pitch: 1.0, label: 'Вжух: Совет 1' },
  { id: 's4-plan', time: 8.35, type: 'pop', pitch: 1.0, label: 'Карточка: План' },
  { id: 's4-arc', time: 9.45, type: 'sweep', pitch: 1.15, label: 'Пунктир: потом' },
  { id: 's4-impl', time: 9.7, type: 'pop', pitch: 1.18, label: 'Карточка: Реализация' },

  // Scene 5
  { id: 's5-in', time: 11.0, type: 'whoosh', pitch: 0.95, label: 'Вжух: Половина проекта' },
  { id: 's5-prog', time: 11.65, type: 'sweep', pitch: 1.0, label: 'Прогресс 50%' },
  { id: 's5-err', time: 14.6, type: 'error', pitch: 0.9, label: 'Вообще не то' },

  // Scene 6
  { id: 's6-in', time: 15.8, type: 'whoosh', pitch: 1.05, label: 'Вжух: Цикл' },
  { id: 's6-c1', time: 15.95, type: 'pop', pitch: 1.0, label: 'Переписывание' },
  { id: 's6-c2', time: 16.85, type: 'pop', pitch: 0.9, label: 'Новые ошибки' },
  { id: 's6-c3', time: 17.85, type: 'pop', pitch: 1.12, label: 'Ещё правки' },

  // Scene 7
  { id: 's7-in', time: 19.2, type: 'whoosh', pitch: 1.0, label: 'Вжух: Разбери задачу' },
  { id: 's7-c1', time: 19.4, type: 'pop', pitch: 1.05, label: 'Гриллинг' },
  { id: 's7-c2', time: 22.65, type: 'pop', pitch: 1.18, label: 'Спецификация' },
  { id: 's7-c3', time: 23.25, type: 'blip', pitch: 1.0, label: 'Третья карточка' },

  // Scene 8
  { id: 's8-in', time: 24.2, type: 'whip', pitch: 1.12, label: 'Вжух: Принять решения' },
  { id: 's8-ok1', time: 27.6, type: 'chime', pitch: 0.95, label: 'Галочка 1' },
  { id: 's8-ok2', time: 28.6, type: 'chime', pitch: 1.12, label: 'Галочка 2' },
  { id: 's8-ok3', time: 29.6, type: 'chime', pitch: 1.32, label: 'Галочка 3' },

  // Scene 9
  { id: 's9-in', time: 30.8, type: 'whoosh', pitch: 0.98, label: 'Вжух: Не додумывал' },
  { id: 's9-b1', time: 31.3, type: 'blip', pitch: 1.1, label: 'Мысль 1' },
  { id: 's9-b2', time: 32.1, type: 'blip', pitch: 1.25, label: 'Мысль 2' },
  { id: 's9-100', time: 33.6, type: 'pop', pitch: 0.86, label: '100 раз переделать' },

  // Scene 10
  { id: 's10-in', time: 34.8, type: 'whip', pitch: 1.08, label: 'Вжух: Останавливай' },
  { id: 's10-esc', time: 36.2, type: 'click', pitch: 1.05, label: 'Клик ESC' },
  { id: 's10-stop', time: 36.5, type: 'alert', pitch: 0.88, label: 'Interrupted by user' },
  { id: 's10-out', time: 38.05, type: 'whip', pitch: 1.2, label: 'Свайп влево' },

  // Scene 11
  { id: 's11-in', time: 38.45, type: 'whoosh', pitch: 1.05, label: 'Telegram-канал' },
  { id: 's11-exp', time: 41.6, type: 'expand', pitch: 1.05, label: 'Раскрытие подписки' },
  { id: 's11-click', time: 42.65, type: 'click', pitch: 1.2, label: 'Клик: Подписаться' },

  // Scene 12
  { id: 's12-in', time: 43.8, type: 'whip', pitch: 1.1, label: 'Вжух: Совет 2' },
  { id: 's12-k2', time: 44.0, type: 'keycap', pitch: 1.1, label: 'Кнопка 2' },
  { id: 's12-max', time: 44.3, type: 'sweep', pitch: 1.25, label: 'Тумблер max' },

  // Scene 13
  { id: 's13-in', time: 47.6, type: 'whoosh', pitch: 0.96, label: 'Вжух: Рассуждения' },
  { id: 's13-tok', time: 49.6, type: 'expand', pitch: 0.95, label: 'Раскрытие: токены' },
  { id: 's13-bar', time: 49.8, type: 'sweep', pitch: 0.9, label: 'Шкала токенов' },
  { id: 's13-warn', time: 52.6, type: 'error', pitch: 1.0, label: 'Иногда мешает' },

  // Scene 14
  { id: 's14-in', time: 53.8, type: 'whoosh', pitch: 1.08, label: 'Вжух: Спланировали' },
  { id: 's14-c1', time: 54.05, type: 'chime', pitch: 1.0, label: 'План готов' },
  { id: 's14-c2', time: 55.6, type: 'chime', pitch: 1.18, label: 'Решения готовы' },
  { id: 's14-cta', time: 56.6, type: 'pop', pitch: 1.25, label: 'Кнопка: реализовать' },

  // Scene 15
  { id: 's15-in', time: 58.4, type: 'whip', pitch: 0.95, label: 'Вжух: Обдумывает' },
  { id: 's15-p1', time: 58.65, type: 'pop', pitch: 0.95, label: 'Обдумывает заново' },
  { id: 's15-p2', time: 60.6, type: 'pop', pitch: 0.88, label: 'Придумывает альтернативы' },
  { id: 's15-p3', time: 61.8, type: 'pop', pitch: 0.82, label: 'Усложняет решения' },

  // Scene 16
  { id: 's16-in', time: 63.0, type: 'whoosh', pitch: 1.04, label: 'Вжух: medium' },
  { id: 's16-tog', time: 63.35, type: 'click', pitch: 1.1, label: 'Выбор medium' },
  { id: 's16-saved', time: 64.6, type: 'chime', pitch: 1.15, label: 'Уровень сохранён' },

  // Scene 17
  { id: 's17-in', time: 67.6, type: 'whoosh', pitch: 1.08, label: 'Вжух: effort high' },
  { id: 's17-badge', time: 67.8, type: 'pop', pitch: 1.12, label: '/effort high' },
  { id: 's17-c1', time: 70.8, type: 'pop', pitch: 1.0, label: 'Сложная задача' },
  { id: 's17-c2', time: 71.6, type: 'pop', pitch: 1.16, label: 'Спроектировать' },

  // Scene 18
  { id: 's18-in', time: 73.0, type: 'whip', pitch: 1.05, label: 'Вжух: Совет 3' },
  { id: 's18-k3', time: 73.18, type: 'keycap', pitch: 1.15, label: 'Кнопка 3' },
  { id: 's18-out', time: 76.0, type: 'whip', pitch: 1.18, label: 'Свайп вправо' },

  // Scene 19
  { id: 's19-in', time: 76.4, type: 'whoosh', pitch: 0.95, label: 'Вжух: Контекст' },
  { id: 's19-r1', time: 76.8, type: 'sweep', pitch: 1.0, label: 'Обсуждения' },
  { id: 's19-r2', time: 78.8, type: 'sweep', pitch: 0.92, label: 'Ошибки' },
  { id: 's19-r3', time: 79.8, type: 'sweep', pitch: 1.08, label: 'Логи' },
  { id: 's19-r4', time: 82.4, type: 'blip', pitch: 1.35, label: 'Важно сейчас' },

  // Scene 20
  { id: 's20-in', time: 83.6, type: 'whip', pitch: 1.06, label: 'Вжух: Харнесс' },
  { id: 's20-a1', time: 85.8, type: 'pop', pitch: 0.96, label: 'Агент 1' },
  { id: 's20-a2', time: 86.1, type: 'pop', pitch: 1.06, label: 'Агент 2' },
  { id: 's20-a3', time: 86.4, type: 'pop', pitch: 1.16, label: 'Агент 3' },

  // Scene 21
  { id: 's21-in', time: 88.4, type: 'whip', pitch: 1.12, label: 'Вжух: Чистый контекст' },
  { id: 's21-ok', time: 90.6, type: 'chime', pitch: 1.22, label: 'Решения из харнесса' },

  // Scene 22
  { id: 's22-in', time: 93.2, type: 'whip', pitch: 1.02, label: 'Вжух: Совет 4' },
  { id: 's22-k4', time: 93.35, type: 'keycap', pitch: 1.2, label: 'Кнопка 4' },

  // Scene 23
  { id: 's23-in', time: 96.2, type: 'whoosh', pitch: 1.0, label: 'Вжух: Команда агентов' },
  { id: 's23-r1a', time: 96.3, type: 'pop', pitch: 0.92, label: 'Агент 1' },
  { id: 's23-r1b', time: 96.48, type: 'pop', pitch: 1.02, label: 'Агент 2' },
  { id: 's23-r1c', time: 96.66, type: 'pop', pitch: 1.12, label: 'Агент 3' },
  { id: 's23-r2a', time: 98.6, type: 'pop', pitch: 0.96, label: 'Агент 4' },
  { id: 's23-r2b', time: 98.78, type: 'pop', pitch: 1.08, label: 'Агент 5' },
  { id: 's23-r2c', time: 98.96, type: 'pop', pitch: 1.2, label: 'Агент 6' },
  { id: 's23-cap1', time: 100.8, type: 'blip', pitch: 1.05, label: 'Переговариваются' },
  { id: 's23-cap2', time: 102.6, type: 'blip', pitch: 1.22, label: 'Проверяют друг друга' },

  // Scene 24
  { id: 's24-in', time: 103.6, type: 'whoosh', pitch: 0.98, label: 'Вжух: Счёт команды' },
  { id: 's24-c1', time: 104.0, type: 'coin', pitch: 0.95, label: 'Работа всех агентов' },
  { id: 's24-c2', time: 105.8, type: 'coin', pitch: 1.05, label: 'Передать контекст' },
  { id: 's24-c3', time: 107.0, type: 'coin', pitch: 1.15, label: 'Согласовать решения' },
  { id: 's24-c4', time: 108.4, type: 'coin', pitch: 1.28, label: 'Разобраться с противоречиями' },

  // Scene 25
  { id: 's25-in', time: 109.8, type: 'whip', pitch: 1.02, label: 'Вжух: Преимущество' },
  { id: 's25-one', time: 114.6, type: 'pop', pitch: 1.18, label: 'Один агент' },

  // Scene 26
  { id: 's26-in', time: 116.0, type: 'whoosh', pitch: 1.05, label: 'Вжух: Субагенты' },
  { id: 's26-sub1', time: 119.6, type: 'pop', pitch: 1.0, label: 'Субагент 1' },
  { id: 's26-sub2', time: 119.85, type: 'pop', pitch: 1.12, label: 'Субагент 2' },
  { id: 's26-logs', time: 121.2, type: 'pop', pitch: 1.22, label: 'Логи' },
  { id: 's26-sum', time: 122.8, type: 'chime', pitch: 1.25, label: 'Короткий итог' },

  // Scene 27
  { id: 's27-in', time: 125.0, type: 'whoosh', pitch: 0.94, label: 'Вжух: Чаще всего не нужна' },
  { id: 's27-art', time: 128.2, type: 'expand', pitch: 1.05, label: 'Статья Diane Sarkis' },

  // Scene 28
  { id: 's28-in', time: 130.8, type: 'whip', pitch: 1.1, label: 'Вжух: Совет 5' },
  { id: 's28-k5', time: 130.95, type: 'keycap', pitch: 1.3, label: 'Кнопка 5' },
  { id: 's28-md', time: 131.6, type: 'pop', pitch: 1.15, label: 'AGENTS.md' },

  // Scene 29
  { id: 's29-in', time: 133.4, type: 'whip', pitch: 1.0, label: 'Вжух: Инструкция' },
  { id: 's29-swap', time: 136.6, type: 'whoosh', pitch: 1.12, label: 'Смена заголовка' },
  { id: 's29-h1', time: 137.4, type: 'sweep', pitch: 0.92, label: 'Строка 2' },
  { id: 's29-h2', time: 137.8, type: 'sweep', pitch: 1.02, label: 'Строка 4' },
  { id: 's29-h3', time: 138.2, type: 'sweep', pitch: 1.12, label: 'Строка 6' },
  { id: 's29-h4', time: 138.6, type: 'sweep', pitch: 1.22, label: 'Строка 8' },
  { id: 's29-ctx', time: 139.6, type: 'pop', pitch: 0.95, label: 'Занимают контекст' },

  // Scene 30
  { id: 's30-in', time: 141.8, type: 'whoosh', pitch: 1.08, label: 'Вжух: Вынеси в скиллы' },
  { id: 's30-r1', time: 142.05, type: 'blip', pitch: 1.0, label: 'Основные правила' },
  { id: 's30-r2', time: 142.65, type: 'blip', pitch: 1.16, label: 'Навигация' },
  { id: 's30-sk1', time: 146.4, type: 'pop', pitch: 0.98, label: 'Скилл: ревью' },
  { id: 's30-sk2', time: 146.6, type: 'pop', pitch: 1.1, label: 'Скилл: деплой' },
  { id: 's30-sk3', time: 146.8, type: 'pop', pitch: 1.22, label: 'Скилл: тесты' },
  { id: 's30-load', time: 147.2, type: 'chime', pitch: 1.28, label: 'Загружен' },

  // Scene 31
  { id: 's31-in', time: 149.6, type: 'whip', pitch: 1.05, label: 'Вжух: Финал' },
  { id: 's31-c1', time: 149.8, type: 'pop', pitch: 0.96, label: 'Переделки' },
  { id: 's31-c2', time: 153.6, type: 'pop', pitch: 1.08, label: 'Забитый контекст' },
  { id: 's31-c3', time: 154.6, type: 'pop', pitch: 1.2, label: 'Сложная оркестрация' },
  { id: 's31-bar', time: 155.6, type: 'sweep', pitch: 1.02, label: 'Финальный лимит' },
  { id: 's31-end', time: 156.7, type: 'alert', pitch: 0.95, label: 'Исчерпан (Финал)' },
];

export function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

export function progressBetween(time: number, start: number, end: number): number {
  if (end <= start) {
    return time >= start ? 1 : 0;
  }
  return clamp((time - start) / (end - start), 0, 1);
}

export function easeOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp(t, 0, 1);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeOutBack(t: number, overshoot = 1.5): number {
  const c = clamp(t, 0, 1);
  const c3 = overshoot + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + overshoot * Math.pow(c - 1, 2);
}

export function getSceneAtTime(time: number): SceneDef {
  const clamped = clamp(time, 0, TOTAL_DURATION);
  for (let i = 0; i < SCENES.length; i++) {
    const s = SCENES[i];
    if (clamped >= s.start && clamped < s.end) {
      return s;
    }
  }
  return SCENES[SCENES.length - 1];
}

export function getTriggeredCues(prevTime: number, nextTime: number): SoundCue[] {
  if (nextTime <= prevTime) return [];
  // Guard against large scrub jumps firing dozens of queued sounds at once
  if (nextTime - prevTime > 0.45) return [];
  return SOUND_CUES.filter((cue) => cue.time > prevTime && cue.time <= nextTime);
}

export function formatTimecode(seconds: number): string {
  const safe = Math.max(0, Math.min(TOTAL_DURATION, seconds));
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const tenths = Math.floor((safe - Math.floor(safe)) * 10);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export function formatShortTime(seconds: number): string {
  const safe = Math.max(0, Math.min(TOTAL_DURATION, seconds));
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
