# Architecture

<p align="center"><strong>English</strong> · <a href="ARCHITECTURE.md">Русский</a></p>

## Overview

```
                    ┌──────────────────────────────┐
   URL params    →  │  App.tsx                     │
                    │  • tabs                      │
                    │  • playback clock (rAF)      │
                    │  • reference sync            │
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

## Key decisions

### The timeline is the source of truth

The whole schedule lives in `src/motion/timeline.ts` and `src/motion/reels.ts` as data:
scenes with exact `start`/`end`, sound cues with `time`, transitions and easing.
There is no "drawn" state — a scene is computed from time:

```ts
getSceneAtTime(time); // which scene is on screen at this moment
getTriggeredCues(prev, next); // which sounds fired between frames
stepByFrames(t, delta, fps); // step exactly one frame
```

Invariants (no gaps, no overlaps, cues in ascending order) are checked by tests —
`src/motion/timeline.test.ts` and `src/motion/reels.test.ts`.

### Frame accuracy

The player keeps its own clock on `requestAnimationFrame` and does not depend on
`<video>` precision. Time is computed as `prev + min(0.1, dt) * playbackRate` — when
the tab is switched, dt is clamped so playback does not jump ahead.

A frame is committed to React either on every rAF (120 fps mode, uncapped) or
throttled to 30/60 fps. The reference MP4 adjusts `playbackRate` and catches up via
`currentTime` with a 0.12 s tolerance.

### Sound

`src/audio/soundEngine.ts` is procedural Web Audio synthesis: oscillators, filters and
envelopes are assembled at runtime. That is why the repository contains no audio files
and the sound always matches the picture.

A cue fires only when time moves forward and the jump is no more than 0.45 s —
otherwise scrubbing would "fire" every sound at once.

### The library is data, not components

The catalogue is built from static extracts (`src/library/*Data.ts`) plus files under
`public/assets/`. Together they form a single `ICON_CATALOG`, from which the UI gets the
`CatalogIconRenderer`, a ready JSX snippet and SVG markup.

It weighs ~1.5 MB, so `DesignSystemView` is loaded through `React.lazy`: the main bundle
is ~594 KB (172 KB gzip) and the library arrives on demand.

### Data and registry are separate

`componentRegistry.ts` (descriptions, tags, roles) and `StandardComponentsKit.tsx`
(render functions) are different modules. A static
`public/assets/agent-component-manifest.json` is built from the registry and handed to
agents. A test makes sure the manifest and the registry have not drifted apart.
`src/library/componentManifest.ts` builds the localized copy that the library copies or
downloads for the language currently selected.

### Open UI — an external catalogue, not a copy

`public/assets/open-ui/catalog.json` is a compact index of 2 475 records
(2 177 app reels, 99 sites, 199 motion reels) built from
`library/index/{shots,appsites,motion}.json` at commit `e12565d5`. The index holds only
factual fields: `ref`, `section`, `title`, `app`, `category`, `tags`, `poster`,
`video`, `duration`, `size`. Descriptions and ready prompts live in a separate
`public/assets/open-ui/details.json` (2.8 MB) fetched only when a card opens, not
together with the gallery. Media and guides are not vendored: posters and MP4s load
from the Open UI CDNs via links in the index, and the `DESIGN.md` text comes from
raw.githubusercontent.com at the pinned commit and is shown in the dialog on expansion.

`src/library/openUiCatalog.ts` contains pure functions: `parseOpenUiCatalog`,
`filterOpenUi` (AND over words, filters by section/category/tag), `countOpenUiFacet`,
`openUiGuideUrl`, `openUiPosterUrl` (the grid asks Gumlet for `format=webp&width=…`
thumbnails — 10–15 KB instead of 90–120 KB PNGs). `OpenUiView` memoizes loading, shows
an error with a retry button, paginates by 48 and opens a dialog with video,
description, prompt and guide. The dialog is modal: Escape closes it, Tab does not
leave it, focus returns to the card. A link like `?mode=library&sub=openui&ref=…` opens
a specific card, and closing removes `ref` from the address. `openUiCatalog.test.ts`
checks the pinned commit, index completeness, the separate details file and poster
transformation. Failure messages are code-based (`OpenUiError`), so the UI localizes
them by code rather than by matching Russian exception text.

The upstream licence is not declared — see [open-ui.md](open-ui.en.md) and
[ASSETS.md](ASSETS.en.md).

## Internationalization

Interface strings live in `src/i18n/strings.ts` as `{ ru, en }` pairs; a missing
translation is a compile-time error. The selected language is persisted in
`localStorage` (`motion-reel-studio.locale`), applied to `<html lang>`, the tab title,
the sharing metadata and the web app manifest (`src/ui/pageMeta.ts`).

Catalogue text (scene titles, cue labels, component metadata, logo-history labels, icon
variant labels) stays authored in Russian. Its English overlay is
`src/i18n/dataEn.ts`, keyed by the exact Russian string and loaded as its own chunk the
first time English is selected (`ensureDataEn`). `localize()` is synchronous — Russian
copy is shown until the chunk arrives, then React re-renders. Composed icon variant
labels (`"2026 Icon"`, `"1972–present · New mark"`) are translated part by part.
Component preview artboards are localized at render time by `localizeTree`.

`npm run i18n:check` (`tools/i18n-coverage.mjs`) fails when a visible catalogue string
has no English entry; `npm run smoke:en` (`tools/check-en.mjs`) walks the built studio in
English and fails on any visible Cyrillic outside the reconstructed motion stage.
`src/components/motion/**` is deliberately not translated: those frames are
reconstructions of Russian-language source videos, so their copy is data.

## Stack

| Layer      | Technology                                        |
| ---------- | ------------------------------------------------- |
| UI         | React 19, TypeScript 7                            |
| Animation  | `motion` (Framer Motion)                          |
| Styling    | Tailwind CSS 4 + CSS variables in `src/index.css` |
| Build      | Vite 8 (rolldown)                                 |
| Tests      | Vitest 5 + Testing Library (jsdom)                |
| Formatting | Prettier 3                                        |
| Linter     | ESLint 10 (Babel parser, hooks rules)             |
| Sound      | Web Audio API                                     |
| UI icons   | lucide-react                                      |

There are exactly four runtime dependencies: `react`, `react-dom`, `motion`,
`lucide-react`. Everything else is a devDependency.

## Performance

| Metric               | Value                 |
| -------------------- | --------------------- |
| Main bundle          | 594 KB (172 KB gzip)  |
| Library shell        | 5.8 KB (2.2 KB gzip)  |
| Icon pack (lazy)     | 1.25 MB (359 KB gzip) |
| English data overlay | 134 KB (46 KB gzip)   |
| Other sections       | 10–157 KB each        |
| CSS                  | 107 KB (18 KB gzip)   |

### README demo

`npm run demo` (`tools/render-demo.mjs`) re-renders `docs/demo/neon-audit-60fps.mp4`
(10 seconds of the `neon-audit` reel, 1080×1920 @ 60 fps) through the same renderer and
turns it into `docs/demo/demo-preview.gif` (480×853, 20 fps, 96 colours) for the README.
Both files are committed: the GIF shows motion right in the README, the MP4 lets you
download the full-size result.

## Rendering reels

`npm run render -- --reel <id>` is a separate path, not connected to the live player:

```
tools/render-reel.mjs
   ├─ vite build → dist/
   ├─ local HTTP server on 127.0.0.1
   ├─ headless Chrome/Edge → /?mode=render&reel=…&fps=…
   │     RenderStage (540×960, frameMode)
   │       window.__reelRender.setTime(t)  — step along the timeline
   │       window.__reelRender.renderAudio() — OfflineAudioContext → WAV
   ├─ PNG frames ×2 (1080×1920) streamed into ffmpeg (image2pipe)
   └─ ffmpeg: libx264 + AAC, +faststart → renders/<id>-<fps>fps.mp4
```

In `frameMode`, scene transitions are computed from the reel clock
(`frameTransitionStyle`) and `motion/react` is not used — so the same moment in time
always produces the same frame. In the normal app `frameMode` is off and transitions
stay live animations.

The render audio is assembled by `soundEngine.renderOffline(cues, duration)`: the engine
temporarily swaps its nodes for an `OfflineAudioContext`, schedules all cues and returns
an `AudioBuffer`; `src/audio/wav.ts` encodes it into PCM WAV. Live synthesis and the
offline render use the same node set.

## Release and packaging

The version lives in `package.json`, `package-lock.json` and the CHANGELOG —
`src/release.test.ts` keeps them in sync. `npm run release:pack`
(`tools/pack-release.mjs`) builds the project and writes
`release/motion-reel-studio-<version>.tar.gz` (the site `dist/`, README, LICENSE,
CHANGELOG and `docs/`) plus a `.sha256` into `release/`. The script refuses to run if the
CHANGELOG has no section for the current version. The `Release` workflow runs on a `v*`
tag and attaches the same archive to the GitHub Release.

## Extending

- **A new reel** — `src/motion/reels.ts` + scene components. The format is described in the README.
- **A new icon** — `src/library/iconCatalog.ts` + a file under `public/assets/`.
- **A new component** — `src/components/studio/StandardComponentsKit.tsx` + a registry entry.
- **A new UI string** — add both `ru` and `en` to `src/i18n/strings.ts`; for catalogue data,
  add the English entry to `src/i18n/dataEn.ts` and run `npm run i18n:check`.
