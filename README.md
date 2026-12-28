<p align="center">
  <img src="docs/logo.svg" width="96" alt="Motion Reel Studio" />
</p>

<h1 align="center">Motion Reel Studio</h1>

<p align="center">
  <strong>Покадровая motion-графика прямо в браузере.</strong><br />
  Детерминированный таймлайн, рендер в 1080×1920 MP4, сверка 1:1 с оригиналом и библиотека ассетов для motion-дизайна.
</p>

<p align="center">
  <strong>Русский</strong> · <a href="README.en.md">English</a>
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-ED8839.svg" alt="MIT license" /></a>
  <img src="https://img.shields.io/badge/node-%3E%3D22.12-3C873A.svg" alt="Node ≥ 22.12" />
  <img src="https://img.shields.io/badge/TypeScript-7-3178C6.svg" alt="TypeScript 7" />
  <img src="https://img.shields.io/badge/React-19-149ECA.svg" alt="React 19" />
  <img src="https://img.shields.io/badge/tests-122%20passing-2E7D32.svg" alt="122 tests" />
  <a href="docs/open-ui.md"><img src="https://img.shields.io/badge/Open%20UI-2%20475%20references-111827.svg" alt="Open UI: 2475 references" /></a>
  <a href="https://wwewtech.github.io/motion-reel-studio/"><img src="https://img.shields.io/badge/live%20site-open-2E7D32.svg" alt="Live site" /></a>
  <a href="https://github.com/wwewtech/motion-reel-studio/actions/workflows/ci.yml"><img src="https://github.com/wwewtech/motion-reel-studio/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <a href="https://github.com/wwewtech/motion-reel-studio/releases/latest"><img src="https://img.shields.io/github/v/release/wwewtech/motion-reel-studio" alt="Latest release" /></a>
</p>

![Плеер Motion Reel Studio: кадр ролика, таймлайн со сценами и звуковыми метками, рельс сцен](docs/screenshots/hero.png)

<p align="center">
  <img src="docs/demo/demo-preview.gif" width="360" alt="10 секунд ролика Neon аудит, отрендеренных в 1080×1920 @ 60 fps" />
</p>

<p align="center">
  <sub>10 секунд из <code>neon-audit</code>, отрендеренных <code>npm run render -- --reel neon-audit --fps 60</code> · <a href="docs/demo/neon-audit-60fps.mp4">MP4 1080×1920</a></sub>
</p>

## Что это

Motion Reel Studio — не видеоредактор, а **конструктор и плеер детерминированной motion-графики**.
Каждый ролик описан данными: сцены с точными границами, easing, переходы и звуковые cues.
Из этого описания студия строит кадр, который можно остановить на любом моменте и сравнить
с оригинальным MP4, а `npm run render` собирает тот же ролик в MP4 покадрово.

**Живая версия:** [wwewtech.github.io/motion-reel-studio](https://wwewtech.github.io/motion-reel-studio/).

| Плеер                            | Рендер                                |
| -------------------------------- | ------------------------------------- |
| 30 / 60 / 120 fps, шаг на 1 кадр | 1080×1920 H.264, звук из Web Audio    |
| Сравнение 1:1 с оригиналом       | Детерминированные кадры ×2 (540×960)  |
| URL на конкретный кадр и сцену   | `npm run render -- --reel neon-audit` |

## Возможности

- **4 ролика, 68 сцен, 225 звуковых cues** — декларативный таймлайн, а не ручная раскадровка.
- **Покадровая точность**: шаг ±1 кадр при 30/60/120 fps, SMPTE-таймкод `MM:SS:FFF`, честный счётчик FPS браузера.
- **Транспорт**: play/pause, скорость 0.5–1.5×, громкость, mute, перемотка, переходы между сценами, рестарт.
- **Сравнение 1:1**: реконструкция и оригинальный MP4 1080×1920 играются синхронно, бок о бок.
- **Рендер в MP4**: `npm run render` — Chrome/Edge + ffmpeg, H.264/AAC, звук из `OfflineAudioContext`.
- **Процедурный звук**: 12 типов cues синтезируются на Web Audio, в репозитории нет аудиофайлов.
- **Библиотека**: 1925 иконок и брендов, 3832 SVG-варианта, 195 историй логотипов (609 эр), 101 портрет IT/ИИ, 49 motion-компонентов.
- **Два языка**: весь интерфейс, разделы библиотеки и метаданные каталога доступны на русском и английском (`EN` в шапке). Выбор сохраняется в `localStorage`.
- **Open UI**: 2475 разобранных UI-взаимодействий — галерея с постерами, видео и ссылками на гиды.
- **Экспорт**: SVG, JSX-сниппет, скачивание файла, JSON-манифест компонентов для агентов.
- **Состояние в URL**: `?reel=neon-audit&t=12.6&mode=compare&fps=120` — ссылка на конкретный кадр.

## Быстрый старт

```bash
git clone https://github.com/wwewtech/motion-reel-studio.git
cd motion-reel-studio
npm install
npm run dev
```

Откроется на `http://localhost:3000`. Нужен **Node.js ≥ 22.12** (проверено на 24.x).
Два референсных MP4 для вкладки «Сравнение 1:1» и демо-клип хранятся в Git LFS:
после клона нужен `git lfs install` (один раз на машину) и `git lfs pull`.

Проверить всё одной командой:

```bash
npm run check    # typecheck → lint → переводы → 122 теста → сборка
npm run smoke    # 43 проверки в headless Chrome по собранному dist/
```

## Рендер видео

```bash
npm run render -- --reel dual-review --fps 60
npm run render -- --reel neon-audit --from 10 --to 20 --out renders
```

Флаги: `--reel limits|neon-audit|prompt-mistakes|dual-review`, `--fps 30|60`, `--from`, `--to`,
`--out`, `--crf`, `--no-audio`, `--serve` (не пересобирать `dist/`), `--url`, `--width`, `--height`.

Нужны `ffmpeg` в PATH и Chrome или Edge (`CHROME_PATH`, если браузер в нестандартном месте).
Кадры снимаются с артборда 540×960 с масштабом 2 и потоком уходят в ffmpeg, поэтому
промежуточные PNG на диск не пишутся. В режиме рендера переходы сцен считаются от часов
ролика, а не от реального времени, — один и тот же кадр воспроизводится побайтово.
Подробнее: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md#рендер-роликов).

## Команды

| Команда                 | Что делает                                                      |
| ----------------------- | --------------------------------------------------------------- |
| `npm run dev`           | Dev-сервер на `:3000` с HMR                                     |
| `npm run build`         | Typecheck + production-сборка в `dist/`                         |
| `npm run build:pages`   | Сборка под GitHub Pages (`base=/motion-reel-studio/`)           |
| `npm run deploy:pages`  | Сборка и публикация `dist/` в ветку `gh-pages`                  |
| `npm run preview`       | Локальный просмотр собранного бандла на `:4173`                 |
| `npm run typecheck`     | `tsc --noEmit`                                                  |
| `npm run lint`          | ESLint: правила react-hooks и обычные JS-правила                |
| `npm run i18n:check`    | Проверяет, что у каждой видимой строки каталога есть перевод    |
| `npm test`              | Vitest — 122 теста                                              |
| `npm run test:coverage` | Покрытие в `coverage/`                                          |
| `npm run format`        | Prettier по репозиторию                                         |
| `npm run check`         | Typecheck → lint → тесты → сборка (как в CI)                    |
| `npm run render`        | Рендер ролика в MP4 1080×1920                                   |
| `npm run screenshots`   | Пересобрать `docs/screenshots/` из `dist/`                      |
| `npm run demo`          | Пересобрать демо `docs/demo/` (MP4 + GIF)                       |
| `npm run smoke`         | Проверить собранный `dist/` в headless Chrome (43 проверки)     |
| `npm run smoke:en`      | Проверить, что в EN-режиме нет русских надписей вне сцены       |
| `npm run smoke:render`  | Проверить рендер: 0.5 с в 270×480 через ffmpeg                  |
| `npm run release:pack`  | Собрать `release/motion-reel-studio-<version>.tar.gz` + SHA-256 |
| `npm run release:notes` | Собрать заметки к релизу из CHANGELOG                           |
| `npm run openui:fetch`  | Пересобрать индекс Open UI из закреплённого коммита             |
| `npm run taste:fetch`   | Докачать тяжёлые ассеты вендоренного Taste Skill                |

## Деплой

Сайт — статическая сборка Vite. Основной адрес — GitHub Pages:
**https://wwewtech.github.io/motion-reel-studio/** (ветка `gh-pages`, корень).

```bash
npm run build:pages   # сборка с префиксом /motion-reel-studio/
npm run deploy:pages  # сборка + публикация dist/ в gh-pages (force-push)
```

`deploy:pages` собирает проект, копирует `dist/` в отдельный временный git-репозиторий
и пушит один коммит в `gh-pages` — тяжёлые ассеты не попадают в историю `main`.
Перед публикацией Pages должен быть включён для ветки `gh-pages` (Settings → Pages →
Deploy from a branch → `gh-pages` / `/`). Для проверки сборки с префиксом:

```bash
npm run smoke:pages
npm run smoke:en:pages
```

Для Vercel/Netlify собирайте командой `npm run build` (base `/`) и укажите output `dist`.
Все локальные пути к ассетам идут через `src/library/assetUrl.ts` и следуют за `base`.

## Горячие клавиши

| Клавиша   | Действие                        |
| --------- | ------------------------------- |
| `Space`   | Play / Pause                    |
| `←` / `→` | Перемотка на 2 секунды          |
| `,` / `.` | Шаг на один кадр назад / вперёд |
| `[` / `]` | Предыдущая / следующая сцена    |
| `M`       | Mute                            |
| `C`       | Переключить режим сравнения 1:1 |

Горячие клавиши работают в «Плеере», «Сравнении» и «Сценах». В библиотеке (где `C`
увёл бы со страницы), при открытом диалоге Open UI и при фокусе в поле ввода они
не перехватывают клавиши; `Space` на сфокусированной кнопке остаётся за кнопкой.

## Скриншоты

| Сравнение 1:1 с оригиналом                         | Все сцены ролика                      |
| -------------------------------------------------- | ------------------------------------- |
| ![Сравнение 1:1](docs/screenshots/compare-1x1.png) | ![Сцены](docs/screenshots/scenes.png) |

| Пак иконок                                        | Компоненты и графика                                   |
| ------------------------------------------------- | ------------------------------------------------------ |
| ![Пак иконок](docs/screenshots/library-icons.png) | ![Компоненты](docs/screenshots/library-components.png) |

| История логотипов                                          | Open UI                                         |
| ---------------------------------------------------------- | ----------------------------------------------- |
| ![История логотипов](docs/screenshots/library-history.png) | ![Open UI](docs/screenshots/library-openui.png) |

Все скриншоты снимаются скриптом из собранного приложения: `npm run screenshots`.

## Библиотека

- **Иконки**: 1925 брендов и иконок в 14 категориях, 3832 официальных SVG-варианта.
- **История логотипов**: 609 эр в 195 историях, у каждой эры — ссылка на источник (Wikimedia Commons или бренд-файл).
- **Личности IT и ИИ**: 101 портрет из Wikimedia Commons с готовыми JSX-плашками.
- **Компоненты**: 49 motion-компонентов с превью, правилами использования и JSON-манифестом для агентов.
- **Генератор вариантов**: 12 стилей для любой иконки — SVG, PNG @2x, JSX.
- **Open UI**: 2475 взаимодействий (2177 роликов приложений, 99 сайтов, 199 motion-роликов) с поиском, фильтрами и гидами. Медиа открываются с исходных хостов; подробности и лицензия — в [docs/open-ui.md](docs/open-ui.md).
- **Экспорт**: SVG-разметка, JSX-сниппет, скачивание файла, копирование спеки агента.

## Структура

```
src/
├── App.tsx                 # оболочка: вкладки, плеер, транспорт, состояние
├── index.css               # токены и классы интерфейса (Tailwind v4)
├── motion/
│   ├── timeline.ts         # сцены, cues, easing, форматирование времени
│   ├── reels.ts            # конфигурация четырёх роликов
│   └── transitions.ts      # переходы: живые (motion) и покадровые (рендер)
├── audio/
│   ├── soundEngine.ts      # синтез на Web Audio + офлайн-рендер
│   └── wav.ts              # PCM WAV-энкодер
├── components/
│   ├── motion/             # кадры роликов — это данные, не стили
│   └── studio/             # транспорт, навигатор, библиотека, RenderStage
├── library/                # каталоги ассетов, реестр компонентов, Open UI
└── ...
tools/
├── render-reel.mjs         # рендер ролика в MP4 (Chrome + ffmpeg)
├── capture-screenshots.mjs # скриншоты README
├── fetch-open-ui.mjs       # сборка индекса Open UI
├── fetch-taste-kit.mjs     # догрузка Taste Skill
└── lib/chrome.mjs          # CDP-клиент без зависимостей
skills/taste-skill/         # вендоренный дизайн-скилл (MIT)
docs/                       # архитектура, ассеты, дизайн-система, Open UI
```

Подробнее — [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md).

## Как добавить свой ролик

Ролик — это данные. Заведите конфиг рядом с `reels.ts`:

```ts
export const MY_REEL: ReelConfig = {
  id: 'my-reel',
  shortTitle: 'Мой ролик',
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

Сцены обязаны идти без разрывов и перехлёстов — это проверяет тест `src/motion/reels.test.ts`.
Компоненты сцен кладутся в `src/components/motion/` и не должны зависеть от часов браузера:
кадр обязан быть функцией времени.

## Производительность

Библиотека (≈1.5 МБ данных) вынесена в ленивый чанк и грузится только при открытии вкладки
«Библиотека». Основной бандл — **594 КБ** (172 КБ gzip), пак иконок — 1.25 МБ (359 КБ gzip),
CSS — 107 КБ (18 КБ gzip). Индекс Open UI лежит отдельным JSON в `public/assets/open-ui/`
и в бандл не попадает.

## AI и агенты

- [AGENTS.md](AGENTS.md) — карта репозитория и границы изменений для кодинг-агентов.
- [public/assets/agent-component-manifest.json](public/assets/agent-component-manifest.json) — манифест 49 компонентов с тегами, ролями и props.
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) — токены и правила интерфейса.
- [skills/taste-skill](skills/taste-skill) — вендоренный дизайн-скилл (MIT).

## Документация

- [Архитектура](docs/ARCHITECTURE.md) — таймлайн, плеер, рендер, звук, библиотека.
- [Дизайн-система](docs/DESIGN-SYSTEM.md) — токены, правила, владение файлами.
- [Ассеты и лицензии](docs/ASSETS.md) — происхождение иконок, логотипов, видео и фото.
- [Open UI](docs/open-ui.md) — что вендорено, как пересобрать, что с лицензией.
- [Релизный чеклист](docs/RELEASE.md) — шаги выпуска и ограничения публикации.
- [CHANGELOG.md](CHANGELOG.md) — история изменений.

## Релиз

```bash
# 1. Поднять версию и описать изменения
npm version minor --no-git-tag-version
$EDITOR CHANGELOG.md

# 2. Собрать архив сайта и контрольную сумму
npm run release:pack
# → release/motion-reel-studio-1.2.1.tar.gz + .sha256

# 3. Закоммитить и поставить тег
git add -A && git commit -m "release: 1.2.1"
git tag -a v1.2.1 -m "Motion Reel Studio 1.2.1"
git push && git push --follow-tags
```

Тег `v*` запускает workflow **Release**: он пересобирает проект, проверяет формат,
типы и тесты, упаковывает тот же архив и прикладывает его вместе с SHA-256 к
GitHub Release. Упаковка не зависит от GitHub Actions — `npm run release:pack`
работает локально, если экшены недоступны.

Архив распаковывается в `motion-reel-studio-<version>/`; внутри `dist/` (готовый
статический сайт), README, LICENSE, CHANGELOG и `docs/` (архитектура, лицензии ассетов).
Сайт можно раздавать любым статическим сервером, например
`npx serve motion-reel-studio-1.2.1/dist`. Сами архивы в git не коммитятся — их
пересобирает `npm run release:pack`.

## Contributing

Присылайте PR — инструкции в [CONTRIBUTING.md](CONTRIBUTING.md), регламент в
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md). Уязвимости — по [SECURITY.md](SECURITY.md).

## Лицензии

Код — [MIT](LICENSE). Иконки, логотипы и портреты пришли из сторонних наборов со своими
лицензиями; индекс Open UI — метаданные публичного каталога без заявленной лицензии.
Полный разбор — в [docs/ASSETS.md](docs/ASSETS.md). Две фотографии реальных людей в
`public/assets/` используются как часть реконструкции роликов; права на них не
подтверждены — по запросу правообладателя файлы заменят.

## English

**Motion Reel Studio** is a browser tool for frame-accurate motion graphics.
Reels are declarative timelines (scenes, easing, sound cues) that can be scrubbed at
30/60/120 fps, compared 1:1 against the original MP4, and exported. `npm run render`
turns any reel into a 1080×1920 H.264 MP4 with its procedural soundtrack, captured
deterministically frame by frame (headless Chrome + ffmpeg). The studio also ships
1925 icons, 49 motion components, 609 logo-history eras and an index of 2475
Open UI interaction references.

The interface follows the vendored [Taste Skill](skills/taste-skill/UPSTREAM.md):
one accent, one filled button per view, real hierarchy, no AI-slop patterns.
