# Архитектура

<p align="center"><a href="ARCHITECTURE.en.md">English</a> · <strong>Русский</strong></p>

## Общая схема

```
                    ┌──────────────────────────────┐
   URL-параметры →  │  App.tsx                     │
                    │  • вкладки                   │
                    │  • playback clock (rAF)      │
                    │  • синхронизация референса   │
                    └──────┬───────────────┬───────┘
                           │               │
          ┌────────────────▼──┐         ┌──▼──────────────────┐
          │  components/motion │         │  components/studio  │
          │  • MotionReelStage │         │  • TransportBar     │
          │  • ScenesPart1-3   │         │  • SceneNavigator   │
          │  • Reel2/3/4       │         │  • DesignSystemView │
          │  • Primitives      │         │    (lazy)           │
          └────────────────┬──┘         └──────────┬──────────┘
                           │                       │
                    ┌──────▼────────┐     ┌────────▼─────────┐
                    │  motion/      │     │  library/        │
                    │  • timeline   │     │  • iconCatalog   │
                    │  • reels      │     │  • registry      │
                    └──────┬────────┘     │  • *Data.ts      │
                           │              └──────────────────┘
                    ┌──────▼────────┐
                    │  audio/       │
                    │ soundEngine   │
                    └───────────────┘
```

## Ключевые решения

### Таймлайн — источник истины

Всё расписание живёт в `src/motion/timeline.ts` и `src/motion/reels.ts` как данные:
сцены с точными `start`/`end`, звуковые cues с `time`, переходы и easing.
Никакого «нарисованного» состояния — сцена вычисляется из времени:

```ts
getSceneAtTime(time); // какая сцена в этот момент
getTriggeredCues(prev, next); // какие звуки сработали между кадрами
stepByFrames(t, delta, fps); // шаг ровно на 1 кадр
```

Инварианты (без разрывов, без перехлёстов, cues по возрастанию) проверяются тестами —
`src/motion/timeline.test.ts` и `src/motion/reels.test.ts`.

### Покадровая точность

Плеер держит собственные часы на `requestAnimationFrame` и не зависит от точности
`<video>`. Время считается как `prev + min(0.1, dt) * playbackRate` — при переключении
вкладки dt обрезается, чтобы не «прыгнуть» вперёд.

Коммит кадра в React — либо на каждом rAF (режим 120 fps, без ограничения),
либо с троттлингом до 30/60 fps. Референсный MP4 подстраивается `playbackRate`
и догоняется по `currentTime` с допуском 0.12 с.

### Звук

`src/audio/soundEngine.ts` — процедурный синтез на Web Audio: осцилляторы,
фильтры и огибающие собираются прямо в рантайме. Поэтому в репозитории нет
ни одного аудиофайла, а звук всегда совпадает с картинкой.

Cue срабатывает только при движении времени вперёд и при скачке не больше 0.45 с —
иначе перемотка «выстрелила» бы всеми звуками разом.

### Библиотека — данные, а не компоненты

Каталог собирается из статических выжимок (`src/library/*Data.ts`) плюс файлов
в `public/assets/`. Из них строится единый `ICON_CATALOG`, из которого UI
получает и `CatalogIconRenderer`, и готовый JSX-сниппет, и SVG-разметку.

Весит это ~1.5 МБ, поэтому `DesignSystemView` подключён через `React.lazy`:
основной бандл — 581 КБ (163 КБ gzip), библиотека догружается по требованию.

### Разделение данных и реестра

`componentRegistry.ts` (описания, теги, роли) и `StandardComponentsKit.tsx`
(рендер) — разные модули. Из реестра собирается статический
`public/assets/agent-component-manifest.json`, который отдаётся агентам.
Тест сверяет, что манифест и реестр не разошлись.

### Open UI — внешний каталог, а не копия

`public/assets/open-ui/catalog.json` — компактный индекс 2 475 записей
(2 177 роликов приложений, 99 сайтов, 199 motion-роликов), собранный из
`library/index/{shots,appsites,motion}.json` коммита `e12565d5`. В индексе только
фактические поля: `ref`, `section`, `title`, `app`, `category`, `tags`, `poster`,
`video`, `duration`, `size`. Описания и готовые промпты лежат отдельным
`public/assets/open-ui/details.json` (2,8 МБ) и запрашиваются только при открытии
карточки, а не вместе с галереей. Медиа и гиды не вендорятся: постеры и MP4 грузятся
с CDN Open UI по ссылкам из индекса, текст `DESIGN.md` — с raw.githubusercontent.com
по закреплённому коммиту и показывается в диалоге по раскрытию.

`src/library/openUiCatalog.ts` — чистые функции: `parseOpenUiCatalog`,
`filterOpenUi` (AND по словам, фильтры по разделу/категории/тегу), `countOpenUiFacet`,
`openUiGuideUrl`, `openUiPosterUrl` (сетка просит миниатюры `format=webp&width=…`
у Gumlet — 10–15 КБ вместо 90–120 КБ у исходных PNG). Компонент `OpenUiView`
мемоизирует загрузку, показывает ошибку с кнопкой повтора, пагинацию по 48 и диалог
с видео, описанием, промптом и гидом. Диалог модальный: Escape закрывает, Tab не
выходит за пределы диалога, фокус возвращается на карточку. Ссылка вида
`?mode=library&sub=openui&ref=…` открывает конкретную карточку, а закрытие убирает
`ref` из адреса. Тест `openUiCatalog.test.ts` сверяет закреплённый коммит, полноту
индекса, отдельный файл описаний и преобразование постеров.
Лицензия upstream не заявлена — см. [open-ui.md](open-ui.md) и [ASSETS.md](ASSETS.md).

## Стек

| Слой              | Технология                                        |
| ----------------- | ------------------------------------------------- |
| UI                | React 19, TypeScript 7                            |
| Анимация          | `motion` (Framer Motion)                          |
| Стили             | Tailwind CSS 4 + CSS-переменные в `src/index.css` |
| Сборка            | Vite 8 (rolldown)                                 |
| Тесты             | Vitest 5 + Testing Library (jsdom)                |
| Форматирование    | Prettier 3                                        |
| Линтер            | ESLint 10 (Babel-парсер, правила hooks)           |
| Звук              | Web Audio API                                     |
| Иконки интерфейса | lucide-react                                      |

Рантайм-зависимостей ровно четыре: `react`, `react-dom`, `motion`, `lucide-react`.
Всё остальное — devDependencies.

## Производительность

| Метрика             | Значение              |
| ------------------- | --------------------- |
| Основной бандл      | 560 КБ (162 КБ gzip)  |
| Оболочка библиотеки | 5.8 КБ (2.2 КБ gzip)  |
| Пак иконок (lazy)   | 1.25 МБ (359 КБ gzip) |
| Остальные разделы   | 10–157 КБ каждый      |
| CSS                 | 107 КБ (18 КБ gzip)   |

### Демо для README

`npm run demo` (`tools/render-demo.mjs`) пересобирает `docs/demo/neon-audit-60fps.mp4`
(10 секунд ролика `neon-audit`, 1080×1920 @ 60 fps) через тот же рендерер и
превращает его в `docs/demo/demo-preview.gif` (480×853, 20 fps, 96 цветов) для README.
Оба файла лежат в репозитории: GIF — чтобы README сразу показывал движение, MP4 — чтобы
можно было скачать полноразмерный результат.

## Рендер роликов

`npm run render -- --reel <id>` — это отдельный путь, не связанный с живым плеером:

```
tools/render-reel.mjs
   ├─ vite build → dist/
   ├─ локальный HTTP-сервер на 127.0.0.1
   ├─ headless Chrome/Edge → /?mode=render&reel=…&fps=…
   │     RenderStage (540×960, frameMode)
   │       window.__reelRender.setTime(t)  — шаг по таймлайну
   │       window.__reelRender.renderAudio() — OfflineAudioContext → WAV
   ├─ кадры PNG ×2 (1080×1920) потоком в ffmpeg (image2pipe)
   └─ ffmpeg: libx264 + AAC, +faststart → renders/<id>-<fps>fps.mp4
```

В `frameMode` переходы сцен считаются от часов ролика (`frameTransitionStyle`),
а `motion/react` не используется — так один и тот же момент времени всегда даёт
один и тот же кадр. В обычном приложении `frameMode` выключен, и переходы
остаются живыми анимациями.

Звук для рендера собирается `soundEngine.renderOffline(cues, duration)`: движок
временно подменяет свои узлы на `OfflineAudioContext`, планирует все cues и
возвращает `AudioBuffer`; `src/audio/wav.ts` кодирует его в PCM WAV. Живой
синтез и офлайн-рендер используют один и тот же набор узлов.

## Релиз и упаковка

Версия живёт в `package.json`, `package-lock.json` и CHANGELOG — тест
`src/release.test.ts` не даёт им разойтись. `npm run release:pack`
(`tools/pack-release.mjs`) собирает проект и кладёт в `release/` архив
`motion-reel-studio-<version>.tar.gz` (сайт `dist/`, README, LICENSE, CHANGELOG и
`docs/`) вместе с `.sha256`. Скрипт отказывается работать, если в CHANGELOG нет
раздела для текущей версии. Workflow `Release` запускается по тегу `v*` и
прикладывает тот же архив к GitHub Release.

## Расширение

- **Новый ролик** — `src/motion/reels.ts` + компоненты сцен. Формат описан в README.
- **Новая иконка** — `src/library/iconCatalog.ts` + файл в `public/assets/`.
- **Новый компонент** — `src/components/studio/StandardComponentsKit.tsx` + запись в реестр.
