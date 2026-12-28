# AGENTS.md

Repository map for coding agents. Read this before touching anything.

## What this is

Motion Reel Studio — a browser tool that reconstructs motion graphics frame by frame.
Reels are declarative timelines (scenes, easing, sound cues) that can be scrubbed at
30/60/120 fps, compared 1:1 against the original MP4, and exported as icons, components
or code snippets.

## Layout

```
src/
├── App.tsx                 # shell: navigation, reel strip, view switching, locale
├── index.css               # design tokens + chrome classes (Tailwind v4 @theme)
├── motion/
│   ├── timeline.ts         # deterministic timeline: scenes, cues, easing
│   ├── reels.ts            # the four reels and their configuration
│   └── *.test.ts
├── audio/
│   ├── soundEngine.ts      # procedural Web Audio synthesis + offline render
│   └── wav.ts              # PCM WAV encoder used by the renderer
├── ui/                     # shortcuts, URL state, ErrorBoundary, locale context
├── i18n.ts                 # translate(locale, key, vars) over src/i18n/strings.ts
├── i18n/                   # RU/EN strings, catalogue overlay, tree localization
├── components/
│   ├── motion/             # reconstructed frames + primitives  ← DO NOT RESTYLE
│   └── studio/             # transport, scene rail, library sections (each lazy), RenderStage
├── library/                # catalogue data extracts + tests (incl. openUiCatalog)
│   └── assetUrl.ts         # base-aware /assets/ URLs for GitHub Pages deployments
skills/taste-skill/         # vendored design system (MIT) — see UPSTREAM.md
tools/fetch-taste-kit.mjs   # pulls the non-vendored parts of the skill
tools/fetch-open-ui.mjs     # rebuilds public/assets/open-ui/catalog.json
tools/render-reel.mjs       # offline MP4 renderer (headless Chrome + ffmpeg)
tools/render-demo.mjs       # README demo clip (MP4 + GIF) via render-reel
tools/pack-release.mjs      # release archive + SHA-256 in release/
tools/release-notes.mjs     # GitHub release notes from the CHANGELOG section
tools/deploy-pages.mjs      # build with base and publish dist/ to gh-pages
tools/smoke.mjs            # headless-Chrome smoke of dist/ (43 checks, used by CI)
tools/check-en.mjs         # walks the English UI, fails on visible Cyrillic
tools/i18n-coverage.mjs    # fails when a visible catalogue string has no English entry
tools/i18n-translate.mjs   # one-off overlay generator (provenance only)
tools/smoke-render.mjs     # renders 0.5 s through ffmpeg and probes the MP4
tools/lib/serve.mjs        # shared static server for dist/
tools/capture-screenshots.mjs
tools/lib/chrome.mjs        # dependency-free CDP client
docs/DESIGN-SYSTEM.md       # our tokens and the rules we hold
docs/open-ui.md             # Open UI provenance, licence caveat, rebuild
docs/*.en.md                # English mirrors of the docs (ARCHITECTURE, ASSETS, open-ui, RELEASE, DESIGN-SYSTEM)
README.en.md, CONTRIBUTING.en.md, SECURITY.en.md, CODE_OF_CONDUCT.en.md
```

## Open UI boundary

`src/components/studio/OpenUiView.tsx` renders the external Open UI catalogue.
The repository ships a metadata index (`public/assets/open-ui/catalog.json`) and a
separate `details.json` with descriptions/prompts (loaded only when a card opens).
The dialog fetches `DESIGN.md` text from raw.githubusercontent.com at runtime and
shows it on demand. Do not vendor Open UI media: upstream has no declared licence.
Changing the pinned commit means updating `OPEN_UI_COMMIT` in
`src/library/openUiCatalog.ts` (a test compares it with the shipped index) and
re-running `npm run openui:fetch`.

## Translation boundary

UI chrome lives in `src/i18n/strings.ts` as `{ ru, en }` pairs, so a missing
translation is a type error. Catalogue data (scene titles, cue labels,
component metadata, logo-history labels) stays authored in Russian; the English
overlay is `src/i18n/dataEn.ts`, keyed by the exact Russian string, loaded on
demand as its own chunk. `npm run i18n:check` fails when a visible string has no
entry, and `npm run smoke:en` walks the built studio in English and fails if any
Cyrillic text shows up outside the reconstructed motion stage.

`src/components/motion/**` is deliberately not translated: those frames are
reconstructions of Russian-language source videos, so their copy is data.
Component previews in `StandardComponentsKit` and `extraVideoAssets` are
translated at render time through `localizeTree`. Icon/logo export snippets,
the copied agent manifest, page metadata and the web manifest follow the
selected language (`iconExport.ts`, `componentManifest.ts`, `src/ui/pageMeta.ts`,
`public/site.en.webmanifest`). English search covers the translated catalogue
fields while the Russian tags stay the canonical index.

## The one hard boundary

`src/components/motion/**` renders the reconstructed video. The "Сравнение" tab puts it
side by side with the reference MP4, so **its visuals are data, not design**. Restyling
those files breaks the product's central claim. The chrome around them is free.

## Design rules

The interface follows the vendored Taste Skill (`skills/taste-skill/`).
Read `docs/DESIGN-SYSTEM.md` for the tokens and the short list of rules.

The short version:

- One accent (`--color-accent`), for the live state only. Never for panels, borders or chips.
- One filled button per view.
- Space over 1px rules; a rule only marks the edge of a region.
- No gradient buttons, no pills, no glow, no glass, no numbered "01 ·" prefixes, no uppercase labels.
- 2px accent focus ring on everything (`:focus-visible` in `src/index.css`).
- Tailwind utilities from `@theme`; raw hex in the chrome is not allowed.

## Commands

```bash
npm run dev        # dev server on :3000
npm run check      # typecheck + lint + i18n:check + tests + build (what CI runs)
npm run lint       # ESLint 10, flat config, react-hooks rules
npm run test       # vitest
npm run format     # prettier
npm run taste:fetch # pull the omitted upstream assets of the vendored skill
npm run render -- --reel neon-audit   # MP4 1080×1920; needs ffmpeg + Chrome
npm run screenshots # re-capture docs/screenshots from dist/ (hero is DPR 2)
npm run demo        # re-render docs/demo/ (10s clip MP4 + GIF)
npm run release:pack # build release/ archive + checksum (needs CHANGELOG entry)
npm run release:notes # regenerate release/RELEASE_NOTES-<version>.md from CHANGELOG
npm run smoke       # 43 browser checks against dist/ (needs npm run build)
npm run smoke:en    # scans the English UI for leftover Russian text
npm run i18n:check  # visible catalogue strings must have an English overlay entry
npm run smoke:render # 0.5 s render through real ffmpeg (needs dist/ + ffmpeg)
npm run build:pages  # build with base=/motion-reel-studio/ for GitHub Pages
npm run deploy:pages # build + force-push dist/ to gh-pages
npm run smoke:pages  # browser smoke against the prefixed build
npm run smoke:en:pages # English UI check against the prefixed build
npm run openui:fetch # rebuild the Open UI index from the pinned commit
```

## The render mode boundary

`MotionReelStage` has a `frameMode` prop used only by `?mode=render`:
transitions become a pure function of the scene clock (`frameTransitionStyle`) and
`motion/react` is bypassed, so the offline renderer captures the same frame at the
same time on every run. Do not use `frameMode` in the editor — live transitions
remain real-time animations. `RenderStage` exposes `window.__reelRender`
(`setTime`, `ready`, `renderAudio`) for `tools/render-reel.mjs`.

## Before you commit

- `npm run check` passes.
- `npm run format` has been run and the result committed.
- New logic in the timeline, catalogue or sound engine has a test.
- New assets have a checked licence (see `docs/ASSETS.md`).
