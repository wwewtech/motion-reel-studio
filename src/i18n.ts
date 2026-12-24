/**
 * Interface language.
 *
 * The studio's chrome (view tabs, transport, header) is translated; the
 * catalogue data and the motion scenes themselves are not. The choice is
 * persisted in localStorage and applied to `<html lang>`.
 */
export type Locale = 'ru' | 'en';

export const LOCALES: Locale[] = ['ru', 'en'];

const STRINGS = {
  ru: {
    player: 'Плеер',
    compare: 'Сравнение',
    scenes: 'Сцены',
    library: 'Библиотека',
    studioModes: 'Режимы студии',
    reelPicker: 'Выбор ролика',
    play: 'Воспроизвести',
    pause: 'Пауза',
    previousScene: 'Предыдущая сцена',
    nextScene: 'Следующая сцена',
    restart: 'Сначала',
    timeline: 'Таймлайн воспроизведения',
    volume: 'Громкость саунд-дизайна',
    mute: 'Выключить звук',
    unmute: 'Включить саунд-дизайн',
    libraryLoading: 'Загружаем библиотеку…',
    language: 'Язык интерфейса',
    shotCount: 'сцен',
    reconstruction: 'Реконструкция',
    original: 'Оригинал',
    stepBack: 'Назад на 1 кадр',
    stepForward: 'Вперёд на 1 кадр',
    fpsGroup: 'Частота кадров',
    rateGroup: 'Скорость воспроизведения',
    onScreenHz: 'экран',
  },
  en: {
    player: 'Player',
    compare: 'Compare',
    scenes: 'Scenes',
    library: 'Library',
    studioModes: 'Studio modes',
    reelPicker: 'Reel',
    play: 'Play',
    pause: 'Pause',
    previousScene: 'Previous scene',
    nextScene: 'Next scene',
    restart: 'Restart',
    timeline: 'Playback timeline',
    volume: 'Sound design volume',
    mute: 'Mute sound',
    unmute: 'Unmute sound',
    libraryLoading: 'Loading the library…',
    language: 'Interface language',
    shotCount: 'scenes',
    reconstruction: 'Reconstruction',
    original: 'Original',
    stepBack: 'Back 1 frame',
    stepForward: 'Forward 1 frame',
    fpsGroup: 'Frame rate',
    rateGroup: 'Playback speed',
    onScreenHz: 'screen',
  },
} as const;

export type StringKey = keyof (typeof STRINGS)['ru'];

export function translate(locale: Locale, key: StringKey): string {
  return STRINGS[locale][key];
}

const STORAGE_KEY = 'motion-reel-studio.locale';

/** Reads the saved language; the studio defaults to Russian. */
export function initialLocale(): Locale {
  if (typeof window === 'undefined') return 'ru';
  const saved = window.localStorage.getItem(STORAGE_KEY);
  return saved === 'en' ? 'en' : 'ru';
}

export function saveLocale(locale: Locale): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, locale);
}
