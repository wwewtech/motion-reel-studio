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
├── App.tsx                 # shell: navigation, reel strip, view switching
├── index.css               # design tokens + chrome classes (Tailwind v4 @theme)
├── motion/
│   ├── timeline.ts         # deterministic timeline: scenes, cues, easing
│   ├── reels.ts            # the four reels and their configuration
│   └── *.test.ts
├── audio/
│   ├── soundEngine.ts      # procedural Web Audio synthesis + offline render
│   └── wav.ts              # PCM WAV encoder used by the renderer
├── components/
│   ├── motion/             # reconstructed frames + primitives  ← DO NOT RESTYLE
│   └── studio/             # transport, scene rail, library, RenderStage
├── library/                # catalogue data extracts + tests (incl. openUiCatalog)
skills/taste-skill/         # vendored design system (MIT) — see UPSTREAM.md
tools/fetch-taste-kit.mjs   # pulls the non-vendored parts of the skill
tools/fetch-open-ui.mjs     # rebuilds public/assets/open-ui/catalog.json
tools/render-reel.mjs       # offline MP4 renderer (headless Chrome + ffmpeg)
tools/render-demo.mjs       # README demo clip (MP4 + GIF) via render-reel
tools/pack-release.mjs      # release archive + SHA-256 in release/
tools/smoke.mjs            # headless-Chrome smoke of dist/ (used by CI)
tools/capture-screenshots.mjs
tools/lib/chrome.mjs        # dependency-free CDP client
docs/DESIGN-SYSTEM.md       # our tokens and the rules we hold
docs/open-ui.md             # Open UI provenance, licence caveat, rebuild
```

## Open UI boundary

`src/components/studio/OpenUiView.tsx` renders the external Open UI catalogue.
The repository ships only a metadata index (`public/assets/open-ui/catalog.json`);
posters, MP4s and `DESIGN.md` guides are fetched from their original hosts at
runtime. Do not vendor Open UI media or guide text: upstream has no declared
licence. Changing the pinned commit means updating `OPEN_UI_COMMIT` in
`src/library/openUiCatalog.ts` (a test compares it with the shipped index) and
re-running `npm run openui:fetch`.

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
npm run check      # typecheck + tests + build (what CI runs)
npm run test       # vitest
npm run format     # prettier
npm run taste:fetch # pull the omitted upstream assets of the vendored skill
npm run render -- --reel neon-audit   # MP4 1080×1920; needs ffmpeg + Chrome
npm run screenshots # re-capture docs/screenshots from dist/ (hero is DPR 2)
npm run demo        # re-render docs/demo/ (10s clip MP4 + GIF)
npm run release:pack # build release/ archive + checksum (needs CHANGELOG entry)
npm run smoke       # browser checks against dist/ (needs npm run build)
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
