# <div align="center">

# Motion Reel Studio

**Покадровая motion-графика прямо в браузере.** Детерминированный таймлайн роликов,
воспроизведение до 120 fps, процедурный саунд-дизайн на Web Audio и библиотека
из 1925 иконок, 49 готовых компонентов и 609 эр логотипов.

[![CI](https://github.com/wwewtech/motion-reel-studio/actions/workflows/ci.yml/badge.svg)](https://github.com/wwewtech/motion-reel-studio/actions/workflows/ci.yml)
[![license](https://img.shields.io/badge/license-MIT-orange.svg)](LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D20.19-green.svg)](https://nodejs.org)
[![typescript](https://img.shields.io/badge/typescript-7-blue.svg)](https://www.typescriptlang.org)

</div>

---

## Скриншоты

| Плеер с покадровым таймлайном | Сравнение 1:1 с оригиналом |
| --- | --- |
| ![Плеер](docs/screenshots/player.png) | ![Сравнение 1:1](docs/screenshots/compare-1x1.png) |

| Все сцены ролика | Библиотека компонентов |
| --- | --- |
| ![Сцены](docs/screenshots/scenes.png) | ![Компоненты](docs/screenshots/library-components.png) |

Пак иконок: 1925 брендов и иконок, 3832 SVG-варианта, 609 эр логотипов в 195 историях.

![Пак иконок](docs/screenshots/library-icons.png)

---

## Что это

Motion Reel Studio — не видеоредактор, а **инструмент для реконструкции motion-графики
покадрово**. Каждый ролик описан как детерминированный таймлайн: сцены с точными
границами, звуковые cues с привязкой к времени, easing-функции и переходы. Студия
умеет крутить этот таймлайн в браузере, показывать результат рядом с оригинальным
MP4 для сверки 1:1 и выдавать готовые ассеты — иконки, компоненты, снипеты кода.

Проект вырос из AI Studio-прототипа и пересобран в самостоятельный open-source
инструмент: без артефактов генератора, без мёртвых зависимостей, с тестами, CI и
документацией.

## Возможности

### Плеер и таймлайн

- **4 ролика, 68 сцен, 225 звуковых cues** — всё описано декларативно, а не «нарисовано вручную».
- **Покадровая точность**: шаг вперёд/назад на 1 кадр при 30/60/120 fps, SMPTE-таймкод `MM:SS:FFF`.
- **Транспорт**: play/pause, скорость 0.25–2×, громкость, mute, перемотка, переход между сценами.
- **Честный FPS-счётчик** — реальная частота кадров браузера, а не заявленная.
- **Состояние в URL**: `?reel=neon-audit&t=12.6&mode=compare&fps=120` — можно скинуть ссылкой на конкретный кадр.

### Сравнение 1:1

- Реконструкция и оригинальный MP4 1080×1920 играются синхронно, бок о бок.
- Референсные видео лежат в репозитории — после клона всё работает сразу, без скачивания ассетов.

### Саунд-дизайн

- **Процедурный Web Audio**: звуки синтезируются в рантайме, без единого аудиофайла в репозитории.
- 8 типов cues (whoosh, whip, alert, pop, sweep, expand, coin, keycap) с индивидуальным pitch.
- Cue не срабатывает при перемотке и при обратном ходе — только при реальном проигрывании.

### Библиотека

- **1925 иконок** в 14 категориях, **3832 SVG-варианта** (цветные, моно, тёмные).
- **609 эр логотипов в 195 историях брендов** — от первого логотипа до сегодняшнего.
- **49 готовых компонентов** (карточки, рейтинги, орбитальные бейджи, таймлайны) — с готовым JSON-манифестом для агентов.
- **Галерея 101 лидера индустрии** и **forge** для генерации вариаций.
- Экспорт: SVG-разметка, готовый JSX-сниппет или прямая ссылка на файл.

## Быстрый старт

```bash
git clone https://github.com/wwewtech/motion-reel-studio.git
cd motion-reel-studio
npm install
npm run dev
```

Откроется на `http://localhost:3000`. Нужен **Node.js ≥ 20.19** (проверено на 24.x).

## Команды

| Команда                 | Что делает                                       |
| ----------------------- | ------------------------------------------------ |
| `npm run dev`           | Dev-сервер на `:3000` с HMR                      |
| `npm run build`         | Typecheck + production-сборка в `dist/`          |
| `npm run preview`       | Локальный просмотр собранного бандла на `:4173`  |
| `npm run typecheck`     | `tsc --noEmit` по всему проекту                  |
| `npm test`              | Vitest — 22 теста на таймлайн, ролики и каталоги |
| `npm run test:coverage` | Покрытие в `coverage/`                           |
| `npm run format`        | Prettier по всему репозиторию                    |
| `npm run check`         | Typecheck → тесты → сборка (то же, что в CI)     |

## Горячие клавиши

| Клавиша   | Действие                        |
| --------- | ------------------------------- |
| `Space`   | Play / Pause                    |
| `←` / `→` | Перемотка на 2 секунды          |
| `,` / `.` | Шаг на один кадр назад / вперёд |
| `[` / `]` | Предыдущая / следующая сцена    |
| `M`       | Mute                            |
| `C`       | Переключить режим сравнения 1:1 |

## Структура

```
src/
├── App.tsx                    # корень студии: вкладки, плеер, состояние
├── motion/
│   ├── timeline.ts             # детерминированный таймлайн: сцены, cues, easing
│   ├── reels.ts                # конфигурация четырёх роликов
│   └── *.test.ts               # тесты таймлайна
├── audio/
│   └── soundEngine.ts          # процедурный синтез звука на Web Audio
├── components/
│   ├── motion/                 # сцены роликов, примитивы, иконки, маскот
│   └── studio/                 # плеер, транспорт, навигатор, библиотека
└── library/                    # выжимка данных каталогов + тесты
```

Подробнее — в [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Как добавить свой ролик

Ролик — это обычные данные. Добавьте файл в `src/motion/` и заведите конфиг:

```ts
import type { ReelConfig } from './reels';

export const MY_REEL: ReelConfig = {
  id: 'my-reel',
  shortTitle: '05 · Мой ролик',
  title: 'Заголовок ролика',
  subtitle: 'Тёмный стиль · 1:1 по видео №3',
  theme: 'dark',
  duration: 42.5,
  defaultPreviewTime: 1.9,
  referenceVideoSrc: '/assets/reference/my-reel.mp4',
  scenes: [/* { id, chapter, title, start, end, transition } */],
  cues: [/* { id, time, type, pitch, label } */],
};
```

Сцены должны идти **без разрывов и перехлёстов** — это проверяет тест
`src/motion/reels.test.ts` и не даст сломанный таймлайн уехать в репозиторий.

## Производительность

Библиотека весит ~1.5 МБ, поэтому она вынесена в ленивый чанк и грузится только
при открытии вкладки «Компоненты и иконки». Основной бандл — **581 КБ** (163 КБ gzip)
вместо 2.1 МБ.

## Contributing

Присылайте PR — инструкции в [CONTRIBUTING.md](CONTRIBUTING.md), регламент в
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md).

## Лицензии ассетов

Код — MIT. Иконки и логотипы пришли из сторонних открытых наборов со своими
лицензиями — подробности в [docs/ASSETS.md](docs/ASSETS.md).

## English summary

**Motion Reel Studio** is a browser-based, frame-accurate motion graphics tool.
Reels are declarative timelines (scenes, easing, sound cues) that can be scrubbed
frame-by-frame at 30/60/120 fps, compared 1:1 against the original MP4, and
exported as icons, components or snippets. It ships 1925 icons, 49 ready-made
components, a 609-era brand logo history, procedural Web Audio sound design —
and zero runtime dependencies beyond React, Motion and Lucide.

## License

[MIT](LICENSE) © 2026 Pavel Lebedev
