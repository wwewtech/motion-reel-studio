import {
  clamp,
  SCENES as REEL1_SCENES,
  SOUND_CUES as REEL1_CUES,
  TOTAL_DURATION as REEL1_DURATION,
  ORIGINAL_VIDEO_SRC as REEL1_VIDEO,
  type SceneDef,
  type SoundCue,
} from './timeline';
import { assetUrl } from '../library/assetUrl';

export type ReelId = 'limits' | 'neon-audit' | 'prompt-mistakes' | 'dual-review';
export type TargetFps = 30 | 60 | 120;

export const REEL2_VIDEO_SRC = assetUrl('/assets/reference/reel-2-neon-audit.mp4');
export const ALEKSEEV_AVATAR_SRC = assetUrl('/assets/avatar-alekseev.png');

export interface ReelConfig {
  id: ReelId;
  shortTitle: string;
  title: string;
  subtitle: string;
  theme: 'dark' | 'light';
  duration: number;
  defaultPreviewTime: number;
  referenceVideoSrc?: string;
  scenes: SceneDef[];
  cues: SoundCue[];
}

// ---------- REEL 2: Neon убирает за Claude Code (103.30s, 1-to-1 with attached MP4 #2) ----------
export const REEL2_DURATION = 103.3;

export const REEL2_SCENES: SceneDef[] = [
  {
    id: 1,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: 'Neon убирает за Claude Code',
    start: 0.0,
    end: 2.0,
    transition: 'fadeBlur',
  },
  {
    id: 2,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: 'Разработчики массово жалуются',
    start: 2.0,
    end: 6.0,
    transition: 'zoomBlur',
  },
  {
    id: 3,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: 'Всё началось на этой неделе',
    start: 6.0,
    end: 7.8,
    transition: 'fadeBlur',
  },
  {
    id: 4,
    chapter: 'intro',
    chapterLabel: 'Аудит команд',
    title: 'Несколько команд проверили код',
    start: 7.8,
    end: 11.0,
    transition: 'zoomBlur',
  },
  {
    id: 5,
    chapter: 'intro',
    chapterLabel: 'Аудит команд',
    title: 'Отчёт аудита: 3 проблемы',
    start: 11.0,
    end: 16.0,
    transition: 'fadeBlur',
  },
  {
    id: 6,
    chapter: 'intro',
    chapterLabel: '5 кейсов',
    title: 'Пять самых громких кейсов',
    start: 16.0,
    end: 18.0,
    transition: 'zoomBlur',
  },

  {
    id: 7,
    chapter: 'tip1',
    chapterLabel: 'Кейс 1 · Retro Diffusion',
    title: 'Первый — Retro Diffusion',
    start: 18.0,
    end: 20.8,
    transition: 'fadeBlur',
  },
  {
    id: 8,
    chapter: 'tip1',
    chapterLabel: 'Кейс 1 · Retro Diffusion',
    title: 'Пересчёт × каждый шаг',
    start: 20.8,
    end: 25.8,
    transition: 'zoomBlur',
  },
  {
    id: 9,
    chapter: 'tip1',
    chapterLabel: 'Кейс 1 · Retro Diffusion',
    title: 'Ускорение генерации в 1,6 раза',
    start: 25.8,
    end: 30.0,
    transition: 'fadeBlur',
  },

  {
    id: 10,
    chapter: 'tip2',
    chapterLabel: 'Кейс 2 · Мобильная игра',
    title: 'Второй — мобильная игра',
    start: 30.0,
    end: 33.0,
    transition: 'zoomBlur',
  },
  {
    id: 11,
    chapter: 'tip2',
    chapterLabel: 'Кейс 2 · Мобильная игра',
    title: 'Черновик правил стал законом',
    start: 33.0,
    end: 36.8,
    transition: 'fadeBlur',
  },
  {
    id: 12,
    chapter: 'tip2',
    chapterLabel: 'Кейс 2 · Мобильная игра',
    title: '60% игроков без трекинга',
    start: 36.8,
    end: 39.8,
    transition: 'fadeBlur',
  },
  {
    id: 13,
    chapter: 'tip2',
    chapterLabel: 'Кейс 2 · Мобильная игра',
    title: 'Убыток −$40 000',
    start: 39.8,
    end: 43.0,
    transition: 'zoomBlur',
  },

  {
    id: 14,
    chapter: 'tip3',
    chapterLabel: 'Кейс 3 · Keeper',
    title: 'Третий — сервис знакомств Keeper',
    start: 43.0,
    end: 56.8,
    transition: 'zoomBlur',
  },
  {
    id: 15,
    chapter: 'tip4',
    chapterLabel: 'Кейс 4 · Движок нейросетей',
    title: '142 коммита из 413 с лимитами',
    start: 56.8,
    end: 68.8,
    transition: 'zoomBlur',
  },
  {
    id: 16,
    chapter: 'tip5',
    chapterLabel: 'Кейс 5 · Простой GPU',
    title: 'Видеокарты: 74% простоя',
    start: 68.8,
    end: 76.0,
    transition: 'fadeBlur',
  },

  {
    id: 17,
    chapter: 'outro',
    chapterLabel: 'Ответ и выводы',
    title: 'Ответ Anthropic и другие аудиты',
    start: 76.0,
    end: 87.2,
    transition: 'fadeBlur',
  },
  {
    id: 18,
    chapter: 'outro',
    chapterLabel: 'Ответ и выводы',
    title: 'Ревью другой моделью и диффы',
    start: 87.2,
    end: 98.2,
    transition: 'zoomBlur',
  },
  {
    id: 19,
    chapter: 'outro',
    chapterLabel: 'Финал',
    title: 'Сохрани + ТГК Алексеева',
    start: 98.2,
    end: REEL2_DURATION,
    transition: 'fadeBlur',
  },
];

export const REEL2_CUES: SoundCue[] = [
  { id: 'r2-1', time: 0.05, type: 'whoosh', pitch: 1.08, label: 'Старт: Neon' },
  { id: 'r2-2', time: 2.02, type: 'whip', pitch: 1.05, label: 'Зум на терминал' },
  { id: 'r2-3', time: 4.5, type: 'alert', pitch: 1.02, label: 'Найдены ограничения' },
  { id: 'r2-4', time: 6.02, type: 'whoosh', pitch: 1.0, label: 'Всё началось' },
  { id: 'r2-5', time: 7.85, type: 'whip', pitch: 1.1, label: 'Купол аудита' },
  { id: 'r2-6', time: 8.8, type: 'sweep', pitch: 1.15, label: 'Сканер папок' },
  { id: 'r2-7', time: 11.05, type: 'expand', pitch: 1.0, label: 'Отчёт аудита' },
  { id: 'r2-8', time: 11.9, type: 'alert', pitch: 1.04, label: 'Самовольные ограничения' },
  { id: 'r2-9', time: 12.9, type: 'alert', pitch: 0.96, label: 'Лишняя нагрузка' },
  { id: 'r2-10', time: 14.6, type: 'error', pitch: 0.92, label: 'Тихо сломанные фичи' },
  { id: 'r2-11', time: 16.05, type: 'whoosh', pitch: 1.12, label: '5 громких кейсов' },
  { id: 'r2-12', time: 16.5, type: 'keycap', pitch: 0.9, label: 'Кейс 1' },
  { id: 'r2-13', time: 16.62, type: 'keycap', pitch: 1.0, label: 'Кейс 2' },
  { id: 'r2-14', time: 16.74, type: 'keycap', pitch: 1.1, label: 'Кейс 3' },
  { id: 'r2-15', time: 16.86, type: 'keycap', pitch: 1.2, label: 'Кейс 4' },
  { id: 'r2-16', time: 16.98, type: 'keycap', pitch: 1.32, label: 'Кейс 5' },
  { id: 'r2-17', time: 18.05, type: 'pop', pitch: 1.05, label: 'Retro Diffusion' },
  { id: 'r2-18', time: 20.85, type: 'whip', pitch: 1.05, label: 'Фиолетовый купол' },
  { id: 'r2-19', time: 23.0, type: 'alert', pitch: 1.0, label: 'Пересчёт каждый шаг' },
  { id: 'r2-20', time: 25.85, type: 'whoosh', pitch: 1.1, label: 'После чистки' },
  { id: 'r2-21', time: 28.0, type: 'sweep', pitch: 1.25, label: 'Ускорение 1.6×' },
  { id: 'r2-22', time: 30.05, type: 'whip', pitch: 1.08, label: 'Кейс 2: Игра' },
  { id: 'r2-23', time: 33.05, type: 'pop', pitch: 1.0, label: 'Черновик правил' },
  { id: 'r2-24', time: 35.8, type: 'error', pitch: 0.85, label: 'Штамп ЗАКОН' },
  { id: 'r2-25', time: 36.85, type: 'whoosh', pitch: 0.98, label: '60% игроков' },
  { id: 'r2-26', time: 38.6, type: 'alert', pitch: 0.92, label: 'Без трекинга' },
  { id: 'r2-27', time: 39.85, type: 'coin', pitch: 0.95, label: 'Счётчик −$40 000' },
  { id: 'r2-28', time: 41.8, type: 'coin', pitch: 1.18, label: 'Итог −$40 000' },
  { id: 'r2-29', time: 43.05, type: 'pop', pitch: 1.14, label: 'Кейс 3: Keeper' },
  { id: 'r2-30', time: 44.8, type: 'whip', pitch: 1.05, label: 'test_preferences.py' },
  { id: 'r2-31', time: 50.2, type: 'error', pitch: 0.94, label: 'Удалено: 2 из 2' },
  { id: 'r2-32', time: 54.6, type: 'pop', pitch: 1.04, label: 'Перенос в проект B' },
  { id: 'r2-33', time: 56.85, type: 'whip', pitch: 1.02, label: 'Кейс 4: 413 коммитов' },
  { id: 'r2-34', time: 60.0, type: 'sweep', pitch: 1.12, label: 'Сетка коммитов' },
  { id: 'r2-35', time: 62.0, type: 'alert', pitch: 0.95, label: '142 с лимитами' },
  { id: 'r2-36', time: 66.2, type: 'chime', pitch: 1.2, label: 'В 4× больше на железе' },
  { id: 'r2-37', time: 68.85, type: 'whoosh', pitch: 1.0, label: 'Кейс 5: GPU' },
  { id: 'r2-38', time: 72.0, type: 'alert', pitch: 0.9, label: '74% простоя GPU' },
  { id: 'r2-39', time: 74.2, type: 'blip', pitch: 1.2, label: 'Входящие сообщения' },
  { id: 'r2-40', time: 76.05, type: 'whoosh', pitch: 1.02, label: 'Ответ Anthropic' },
  { id: 'r2-41', time: 78.0, type: 'click', pitch: 0.95, label: 'Зачёркнут саботаж' },
  { id: 'r2-42', time: 82.0, type: 'pop', pitch: 1.08, label: 'Стикеры правил' },
  { id: 'r2-43', time: 85.8, type: 'chime', pitch: 1.18, label: 'Ничего не найдено' },
  { id: 'r2-44', time: 87.25, type: 'whip', pitch: 1.08, label: 'Вывод: PROD' },
  { id: 'r2-45', time: 89.8, type: 'error', pitch: 0.9, label: 'Запрет вслепую' },
  { id: 'r2-46', time: 91.0, type: 'expand', pitch: 1.08, label: 'PR #128 diff' },
  { id: 'r2-47', time: 93.2, type: 'chime', pitch: 1.22, label: 'Смотри глазами' },
  { id: 'r2-48', time: 95.0, type: 'pop', pitch: 1.04, label: 'Деньги, скорость, юзеры' },
  { id: 'r2-49', time: 98.25, type: 'whoosh', pitch: 1.12, label: 'Сохрани' },
  { id: 'r2-50', time: 99.0, type: 'chime', pitch: 1.28, label: 'Сохранено' },
  { id: 'r2-51', time: 101.8, type: 'click', pitch: 1.18, label: 'Клик Подписаться' },
];

// ---------- REEL 3: 4 ошибки в промптах для AI-агентов (Dark Studio · 38.0s) ----------
export const REEL3_DURATION = 38.0;

export const REEL3_SCENES: SceneDef[] = [
  {
    id: 1,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: '4 ошибки в промптах',
    start: 0.0,
    end: 4.0,
    transition: 'fadeBlur',
  },
  {
    id: 2,
    chapter: 'tip1',
    chapterLabel: 'Ошибка 1',
    title: 'Размытая цель без ТЗ',
    start: 4.0,
    end: 8.5,
    transition: 'zoomBlur',
  },
  {
    id: 3,
    chapter: 'tip2',
    chapterLabel: 'Ошибка 2',
    title: 'Весь репозиторий в промпт',
    start: 8.5,
    end: 13.0,
    transition: 'whipLeft',
  },
  {
    id: 4,
    chapter: 'tip3',
    chapterLabel: 'Ошибка 3',
    title: 'Нет критерия проверки',
    start: 13.0,
    end: 17.5,
    transition: 'fadeBlur',
  },
  {
    id: 5,
    chapter: 'tip4',
    chapterLabel: 'Ошибка 4',
    title: 'Правки поверх сломанного',
    start: 17.5,
    end: 22.0,
    transition: 'zoomBlur',
  },
  {
    id: 6,
    chapter: 'tip5',
    chapterLabel: 'Формула',
    title: 'Структура точного промпта',
    start: 22.0,
    end: 27.0,
    transition: 'whipRight',
  },
  {
    id: 7,
    chapter: 'tip5',
    chapterLabel: 'Результат',
    title: '−83% токенов на задачу',
    start: 27.0,
    end: 32.0,
    transition: 'zoomBlur',
  },
  {
    id: 8,
    chapter: 'outro',
    chapterLabel: 'Привычки',
    title: 'Три шага до старта',
    start: 32.0,
    end: 35.0,
    transition: 'fadeBlur',
  },
  {
    id: 9,
    chapter: 'outro',
    chapterLabel: 'Финал',
    title: 'Лимит в норме',
    start: 35.0,
    end: REEL3_DURATION,
    transition: 'zoomBlur',
  },
];

export const REEL3_CUES: SoundCue[] = [
  { id: 'r3-1', time: 0.05, type: 'whoosh', pitch: 1.0, label: 'Старт: 4 ошибки' },
  { id: 'r3-2', time: 0.4, type: 'keycap', pitch: 0.9, label: 'Цифра 1' },
  { id: 'r3-3', time: 0.52, type: 'keycap', pitch: 1.02, label: 'Цифра 2' },
  { id: 'r3-4', time: 0.64, type: 'keycap', pitch: 1.15, label: 'Цифра 3' },
  { id: 'r3-5', time: 0.76, type: 'keycap', pitch: 1.28, label: 'Цифра 4' },
  { id: 'r3-6', time: 2.3, type: 'alert', pitch: 0.95, label: 'Токены сгорают' },
  { id: 'r3-7', time: 4.05, type: 'whip', pitch: 1.05, label: 'Ошибка 1' },
  { id: 'r3-8', time: 6.4, type: 'chime', pitch: 1.12, label: 'Чёткий критерий' },
  { id: 'r3-9', time: 8.55, type: 'whip', pitch: 1.02, label: 'Ошибка 2' },
  { id: 'r3-10', time: 9.4, type: 'sweep', pitch: 0.9, label: 'Шум 84%' },
  { id: 'r3-11', time: 11.4, type: 'blip', pitch: 1.3, label: 'Нужные файлы 12%' },
  { id: 'r3-12', time: 13.05, type: 'whoosh', pitch: 1.05, label: 'Ошибка 3' },
  { id: 'r3-13', time: 15.6, type: 'chime', pitch: 1.24, label: '14/14 тестов' },
  { id: 'r3-14', time: 17.55, type: 'whip', pitch: 0.96, label: 'Ошибка 4' },
  { id: 'r3-15', time: 20.1, type: 'click', pitch: 1.14, label: 'git reset' },
  { id: 'r3-16', time: 22.05, type: 'whoosh', pitch: 1.08, label: 'Формула промпта' },
  { id: 'r3-17', time: 23.4, type: 'chime', pitch: 0.98, label: 'Контекст' },
  { id: 'r3-18', time: 24.4, type: 'chime', pitch: 1.12, label: 'Ограничения' },
  { id: 'r3-19', time: 25.4, type: 'chime', pitch: 1.28, label: 'Тест-критерий' },
  { id: 'r3-20', time: 27.05, type: 'whip', pitch: 1.1, label: 'Сравнение До/После' },
  { id: 'r3-21', time: 29.2, type: 'sweep', pitch: 1.22, label: '−83% токенов' },
  { id: 'r3-22', time: 32.05, type: 'whoosh', pitch: 1.06, label: '3 привычки' },
  { id: 'r3-23', time: 32.4, type: 'pop', pitch: 0.98, label: 'Цель' },
  { id: 'r3-24', time: 32.9, type: 'pop', pitch: 1.1, label: 'Дифф' },
  { id: 'r3-25', time: 33.4, type: 'pop', pitch: 1.22, label: 'Тест' },
  { id: 'r3-26', time: 35.05, type: 'whip', pitch: 1.08, label: 'Финал' },
  { id: 'r3-27', time: 36.6, type: 'chime', pitch: 1.25, label: 'Лимит в норме' },
];

// ---------- REEL 4: Ревью кода в 3× быстрее с двумя моделями (Light + Aurora · 36.0s) ----------
export const REEL4_DURATION = 36.0;

export const REEL4_SCENES: SceneDef[] = [
  {
    id: 1,
    chapter: 'intro',
    chapterLabel: 'Вступление',
    title: 'Ревью в 3× быстрее',
    start: 0.0,
    end: 4.0,
    transition: 'fadeBlur',
  },
  {
    id: 2,
    chapter: 'intro',
    chapterLabel: 'Проблема',
    title: 'Одна модель не видит свои баги',
    start: 4.0,
    end: 8.5,
    transition: 'zoomBlur',
  },
  {
    id: 3,
    chapter: 'tip1',
    chapterLabel: 'Шаг 1 · Код',
    title: 'Модель А пишет фичу',
    start: 8.5,
    end: 13.0,
    transition: 'zoomBlur',
  },
  {
    id: 4,
    chapter: 'tip2',
    chapterLabel: 'Шаг 2 · Аудит',
    title: 'Модель Б ищет скрытые баги',
    start: 13.0,
    end: 17.5,
    transition: 'fadeBlur',
  },
  {
    id: 5,
    chapter: 'tip3',
    chapterLabel: 'Шаг 3 · CI',
    title: 'Авто-фикс и прогон тестов',
    start: 17.5,
    end: 22.0,
    transition: 'zoomBlur',
  },
  {
    id: 6,
    chapter: 'tip4',
    chapterLabel: 'Метрика',
    title: 'С 45 минут до 15 минут',
    start: 22.0,
    end: 26.5,
    transition: 'fadeBlur',
  },
  {
    id: 7,
    chapter: 'tip5',
    chapterLabel: 'Дифф',
    title: 'PR #402 готов к мёрджу',
    start: 26.5,
    end: 30.5,
    transition: 'zoomBlur',
  },
  {
    id: 8,
    chapter: 'outro',
    chapterLabel: 'Правило',
    title: 'Две модели + взгляд руками',
    start: 30.5,
    end: 33.5,
    transition: 'fadeBlur',
  },
  {
    id: 9,
    chapter: 'outro',
    chapterLabel: 'Финал',
    title: 'Сохрани пайплайн ревью',
    start: 33.5,
    end: REEL4_DURATION,
    transition: 'zoomBlur',
  },
];

export const REEL4_CUES: SoundCue[] = [
  { id: 'r4-1', time: 0.05, type: 'whoosh', pitch: 1.1, label: 'Старт: 2 модели' },
  { id: 'r4-2', time: 1.2, type: 'pop', pitch: 1.15, label: '3× быстрее' },
  { id: 'r4-3', time: 4.05, type: 'whip', pitch: 1.0, label: 'Проблема слепоты' },
  { id: 'r4-4', time: 6.2, type: 'alert', pitch: 0.94, label: 'Пропущенный баг' },
  { id: 'r4-5', time: 8.55, type: 'whip', pitch: 1.08, label: 'Шаг 1: Реализация' },
  { id: 'r4-6', time: 9.8, type: 'sweep', pitch: 1.12, label: 'Скан модулей' },
  { id: 'r4-7', time: 13.05, type: 'whoosh', pitch: 1.05, label: 'Шаг 2: Слепой аудит' },
  { id: 'r4-8', time: 14.0, type: 'alert', pitch: 1.06, label: 'N+1 запрос' },
  { id: 'r4-9', time: 15.1, type: 'alert', pitch: 0.98, label: 'Утечка памяти' },
  { id: 'r4-10', time: 16.2, type: 'alert', pitch: 0.92, label: 'Крайний кейс' },
  { id: 'r4-11', time: 17.55, type: 'whip', pitch: 1.1, label: 'Шаг 3: CI прогон' },
  { id: 'r4-12', time: 20.0, type: 'chime', pitch: 1.24, label: '100% тестов пройдено' },
  { id: 'r4-13', time: 22.05, type: 'whoosh', pitch: 1.04, label: 'Время ревью' },
  { id: 'r4-14', time: 23.6, type: 'sweep', pitch: 1.26, label: '3.0× ускорение' },
  { id: 'r4-15', time: 26.55, type: 'expand', pitch: 1.08, label: 'PR #402 diff' },
  { id: 'r4-16', time: 28.4, type: 'chime', pitch: 1.22, label: 'Ревью пройдено' },
  { id: 'r4-17', time: 30.55, type: 'whoosh', pitch: 1.06, label: 'Две модели + глаза' },
  { id: 'r4-18', time: 33.55, type: 'whoosh', pitch: 1.14, label: 'Сохрани пайплайн' },
  { id: 'r4-19', time: 34.4, type: 'chime', pitch: 1.3, label: 'Сохранено' },
];

export const REELS: ReelConfig[] = [
  {
    id: 'limits',
    shortTitle: 'Лимиты Claude Code',
    title: 'Почему лимиты улетают (5 советов)',
    subtitle: 'Тёмный стиль · 1:1 по видео №1',
    theme: 'dark',
    duration: REEL1_DURATION,
    defaultPreviewTime: 1.9,
    referenceVideoSrc: REEL1_VIDEO,
    scenes: REEL1_SCENES,
    cues: REEL1_CUES,
  },
  {
    id: 'neon-audit',
    shortTitle: 'Neon аудит',
    title: 'Neon убирает за Claude Code (5 кейсов)',
    subtitle: 'Светлый + Аврора · 1:1 по видео №2',
    theme: 'light',
    duration: REEL2_DURATION,
    defaultPreviewTime: 12.6,
    referenceVideoSrc: REEL2_VIDEO_SRC,
    scenes: REEL2_SCENES,
    cues: REEL2_CUES,
  },
  {
    id: 'prompt-mistakes',
    shortTitle: '4 ошибки в промптах',
    title: '4 ошибки в промптах для AI-агентов',
    subtitle: 'Тёмный стиль · новый ролик',
    theme: 'dark',
    duration: REEL3_DURATION,
    defaultPreviewTime: 2.2,
    scenes: REEL3_SCENES,
    cues: REEL3_CUES,
  },
  {
    id: 'dual-review',
    shortTitle: 'Ревью 3× быстрее',
    title: 'Ревью кода в 3× быстрее с двумя моделями',
    subtitle: 'Светлый + Аврора · новый ролик',
    theme: 'light',
    duration: REEL4_DURATION,
    defaultPreviewTime: 15.8,
    scenes: REEL4_SCENES,
    cues: REEL4_CUES,
  },
];

export function getReelById(id: string | null | undefined): ReelConfig {
  return REELS.find((r) => r.id === id) ?? REELS[0];
}

export function getSceneInReel(reel: ReelConfig, time: number): SceneDef {
  const clamped = clamp(time, 0, reel.duration);
  for (let i = 0; i < reel.scenes.length; i++) {
    const s = reel.scenes[i];
    if (clamped >= s.start && clamped < s.end) {
      return s;
    }
  }
  return reel.scenes[reel.scenes.length - 1];
}

export function getTriggeredCuesInReel(
  reel: ReelConfig,
  prevTime: number,
  nextTime: number,
): SoundCue[] {
  if (nextTime <= prevTime) return [];
  if (nextTime - prevTime > 0.45) return [];
  return reel.cues.filter((cue) => cue.time > prevTime && cue.time <= nextTime);
}

/** Exact frame-step helper supporting 30 / 60 / 120 FPS */
export function stepByFrames(
  currentTime: number,
  frameDelta: number,
  fps: TargetFps,
  duration: number,
): number {
  const frameDuration = 1 / fps;
  const currentFrame = Math.round(currentTime * fps);
  const nextFrame = Math.max(0, Math.min(Math.floor(duration * fps), currentFrame + frameDelta));
  return clamp(Number((nextFrame * frameDuration).toFixed(5)), 0, duration);
}

/** Formats SMPTE-style MM:SS:FFF timecode matching the selected FPS (e.g. 000..119 at 120fps) */
export function formatFrameTimecode(seconds: number, duration: number, fps: TargetFps): string {
  const safe = clamp(seconds, 0, duration);
  const mins = Math.floor(safe / 60);
  const secs = Math.floor(safe % 60);
  const frame = Math.min(fps - 1, Math.floor((safe - Math.floor(safe)) * fps));
  const pad = fps >= 100 ? 3 : 2;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}:${String(frame).padStart(pad, '0')}`;
}
