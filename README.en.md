<p align="center">
  <img src="docs/logo.svg" width="96" alt="Motion Reel Studio" />
</p>

<h1 align="center">Motion Reel Studio</h1>

<p align="center">
  <strong>Frame-accurate motion graphics right in the browser.</strong><br />
  A deterministic timeline, 1080×1920 MP4 rendering, a 1:1 comparison with the original and an asset library for motion design.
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

<p align="center">
  <a href="README.md">Русский</a> · <strong>English</strong>
</p>

![Motion Reel Studio player: a reel frame, a timeline with scenes and sound cues, and the scene rail](docs/screenshots/hero.png)

<p align="center">
  <img src="docs/demo/demo-preview.gif" width="360" alt="10 seconds of the Neon Audit reel rendered at 1080×1920 @ 60 fps" />
</p>

<p align="center">
  <sub>10 seconds of <code>neon-audit</code> rendered with <code>npm run render -- --reel neon-audit --fps 60</code> · <a href="docs/demo/neon-audit-60fps.mp4">1080×1920 MP4</a></sub>
</p>

## What it is

Motion Reel Studio is not a video editor — it is a **builder and player for deterministic motion graphics**.
Every reel is described by data: scenes with exact boundaries, easing, transitions and sound cues.
The studio computes the frame from that description, so you can stop at any moment and compare it
with the original MP4, while `npm run render` assembles the same reel into an MP4 frame by frame.

**Live version:** [wwewtech.github.io/motion-reel-studio](https://wwewtech.github.io/motion-reel-studio/).

| Player                                 | Render                                |
| -------------------------------------- | ------------------------------------- |
| 30 / 60 / 120 fps, one-frame stepping  | 1080×1920 H.264, audio from Web Audio |
| 1:1 comparison with the original       | Deterministic frames ×2 (540×960)     |
| A URL that points to a frame and scene | `npm run render -- --reel neon-audit` |

## Features

- **4 reels, 68 scenes, 225 sound cues** — a declarative timeline instead of manual storyboarding.
- **Frame accuracy**: ±1 frame stepping at 30/60/120 fps, SMPTE timecode `MM:SS:FFF`, an honest browser FPS counter.
- **Transport**: play/pause, 0.5–1.5× speed, volume, mute, scrubbing, scene jumping and restart.
- **1:1 comparison**: the reconstruction and the original 1080×1920 MP4 play in sync, side by side.
- **MP4 rendering**: `npm run render` — Chrome/Edge + ffmpeg, H.264/AAC, audio from `OfflineAudioContext`.
- **Procedural sound**: 12 cue types synthesised on Web Audio; the repository contains no audio files.
- **Library**: 1925 icons and brands, 3832 SVG variants, 195 logo histories (609 eras), 101 IT/AI portraits, 49 motion components.
- **Open UI**: 2475 analysed UI interactions — a gallery with posters, videos and guide links.
- **Export**: SVG, JSX snippets, file downloads and a JSON component manifest for agents.
- **URL state**: `?reel=neon-audit&t=12.6&mode=compare&fps=120` — a link to a specific frame.
- **Two languages**: the entire chrome, the library sections, catalogue metadata, the tab title and sharing metadata, and copied agent manifests are available in Russian and English (`EN` in the header). The choice is saved in `localStorage`; the English overlay loads on demand.

## Quick start

```bash
git clone https://github.com/wwewtech/motion-reel-studio.git
cd motion-reel-studio
npm install
npm run dev
```

It opens on `http://localhost:3000`. You need **Node.js ≥ 22.12** (tested on 24.x).
The two reference MP4s behind the 1:1 comparison tab and the demo clip are stored in Git LFS:
after cloning run `git lfs install` (once per machine) and `git lfs pull`.

Verify everything with one command:

```bash
npm run check    # typecheck → lint → translation coverage → 122 tests → build
npm run smoke    # 43 checks in headless Chrome against the built dist/
npm run smoke:en # scans the English UI for leftover Russian text
```

## Rendering video

```bash
npm run render -- --reel dual-review --fps 60
npm run render -- --reel neon-audit --from 10 --to 20 --out renders
```

Flags: `--reel limits|neon-audit|prompt-mistakes|dual-review`, `--fps 30|60`, `--from`, `--to`,
`--out`, `--crf`, `--no-audio`, `--serve` (reuse `dist/`), `--url`, `--width`, `--height`.

You need `ffmpeg` on `PATH` and Chrome or Edge (`CHROME_PATH` if the browser lives elsewhere).
Frames are captured from a 540×960 artboard at 2× and streamed to ffmpeg, so no intermediate
PNG files hit the disk. In render mode, scene transitions are computed from the reel clock,
not wall time, so the same moment always produces the same frame.
More: [docs/ARCHITECTURE.en.md](docs/ARCHITECTURE.en.md#rendering-reels).

## Commands

| Command                 | What it does                                                   |
| ----------------------- | -------------------------------------------------------------- |
| `npm run dev`           | Dev server on `:3000` with HMR                                 |
| `npm run build`         | Typecheck + production build into `dist/`                      |
| `npm run build:pages`   | Build for GitHub Pages (`base=/motion-reel-studio/`)           |
| `npm run deploy:pages`  | Build and publish `dist/` to the `gh-pages` branch             |
| `npm run preview`       | Preview the built bundle locally on `:4173`                    |
| `npm run typecheck`     | `tsc --noEmit`                                                 |
| `npm run lint`          | ESLint: React hooks rules and general JS rules                 |
| `npm run i18n:check`    | Fails if a visible catalogue string has no English translation |
| `npm test`              | Vitest — 122 tests                                             |
| `npm run test:coverage` | Coverage report in `coverage/`                                 |
| `npm run format`        | Prettier across the repository                                 |
| `npm run check`         | Typecheck → lint → translation coverage → tests → build (CI)   |
| `npm run render`        | Render a reel into a 1080×1920 MP4                             |
| `npm run screenshots`   | Rebuild `docs/screenshots/` from `dist/`                       |
| `npm run demo`          | Rebuild `docs/demo/` (MP4 + GIF)                               |
| `npm run smoke`         | Check the built `dist/` in headless Chrome (43 checks)         |
| `npm run smoke:en`      | Confirm that English mode shows no Russian outside the stage   |
| `npm run smoke:render`  | Render smoke test: 0.5 s at 270×480 through ffmpeg             |
| `npm run release:pack`  | Build `release/motion-reel-studio-<version>.tar.gz` + SHA-256  |
| `npm run release:notes` | Build release notes from the CHANGELOG                         |
| `npm run openui:fetch`  | Rebuild the Open UI index from the pinned commit               |
| `npm run taste:fetch`   | Fetch the heavy assets of the vendored Taste Skill             |

## Deployment

The site is a static Vite build. The primary URL is GitHub Pages:
**https://wwewtech.github.io/motion-reel-studio/** (branch `gh-pages`, root).

```bash
npm run build:pages   # build with the /motion-reel-studio/ prefix
npm run deploy:pages  # build + publish dist/ to gh-pages (force-push)
```

`deploy:pages` builds the project, copies `dist/` into a separate temporary git repo and pushes
a single commit to `gh-pages` — the heavy assets never enter the history of `main`. Before publishing,
Pages must be enabled for the `gh-pages` branch (Settings → Pages → Deploy from a branch →
`gh-pages` / `/`). To verify a prefixed build:

```bash
npm run smoke:pages
npm run smoke:en:pages
```

For Vercel/Netlify use `npm run build` (base `/`) and set the output directory to `dist`.
Every local asset path goes through `src/library/assetUrl.ts` and follows `base`.

## Keyboard shortcuts

| Key       | Action                         |
| --------- | ------------------------------ |
| `Space`   | Play / Pause                   |
| `←` / `→` | Scrub 2 seconds                |
| `,` / `.` | Step one frame back / forward  |
| `[` / `]` | Previous / next scene          |
| `M`       | Mute                           |
| `C`       | Toggle the 1:1 comparison view |

Shortcuts work in Player, Compare and Scenes. In the library (where `C` would navigate away),
with an Open UI dialog open, and while focus sits in an input, they do not steal keys; `Space`
on a focused button stays with the button.

## Screenshots

| 1:1 comparison with the original                    | All scenes of the reel                 |
| --------------------------------------------------- | -------------------------------------- |
| ![1:1 comparison](docs/screenshots/compare-1x1.png) | ![Scenes](docs/screenshots/scenes.png) |

| Icon pack                                        | Components and graphics                                |
| ------------------------------------------------ | ------------------------------------------------------ |
| ![Icon pack](docs/screenshots/library-icons.png) | ![Components](docs/screenshots/library-components.png) |

| Logo history                                          | IT and AI leaders                               |
| ----------------------------------------------------- | ----------------------------------------------- |
| ![Logo history](docs/screenshots/library-history.png) | ![Open UI](docs/screenshots/library-openui.png) |

## Structure

```
src/
├── App.tsx                 # shell: tabs, player, transport, state
├── index.css               # design tokens and chrome classes (Tailwind v4)
├── i18n.ts                 # locates a string from src/i18n/strings.ts
├── i18n/
│   ├── strings.ts          # RU/EN UI dictionary, both locales side by side
│   ├── dataEn.ts           # English overlay for catalogue metadata (lazy)
│   ├── localize.ts         # synchronous lookup with a Russian fallback
│   └── localizeTree.tsx    # translates component preview trees
├── motion/
│   ├── timeline.ts         # scenes, cues, easing, time formatting
│   ├── reels.ts            # configuration of the four reels
│   └── transitions.ts      # transitions: live (motion) and frame-accurate (render)
├── audio/
│   ├── soundEngine.ts      # Web Audio synthesis + offline render
│   └── wav.ts              # PCM WAV encoder
├── components/
│   ├── motion/             # reel frames — data, not styling
│   └── studio/             # transport, navigator, library sections, RenderStage
├── library/                # asset catalogues, component registry, Open UI
└── ...
tools/
├── render-reel.mjs         # render a reel to MP4 (Chrome + ffmpeg)
├── capture-screenshots.mjs # README screenshots
├── fetch-open-ui.mjs       # build the Open UI index
├── fetch-taste-kit.mjs     # fetch the Taste Skill
├── i18n-coverage.mjs       # report visible catalogue strings without English
├── i18n-translate.mjs      # one-off overlay generator (provenance)
├── check-en.mjs            # browser scan of the English UI
└── lib/chrome.mjs          # dependency-free CDP client
skills/taste-skill/         # vendored design skill (MIT)
docs/                       # architecture, assets, design system, Open UI
```

More: [docs/ARCHITECTURE.en.md](docs/ARCHITECTURE.en.md).

## Adding a reel

A reel is data. Create a config next to `reels.ts`:

```ts
export const MY_REEL: ReelConfig = {
  id: 'my-reel',
  shortTitle: 'My reel',
  title: 'Reel title',
  subtitle: 'Dark style · 1:1 with video #3',
  theme: 'dark',
  duration: 42.5,
  defaultPreviewTime: 1.9,
  referenceVideoSrc: '/assets/reference/my-reel.mp4',
  scenes: [/* { id, chapter, title, start, end, transition } */],
  cues: [/* { id, time, type, pitch, label } */],
};
```

Scenes must be contiguous and mutually consistent — `src/motion/reels.test.ts` checks that.
Scene components go into `src/components/motion/` and must not depend on the browser clock:
a frame has to be a function of time.

New titles and cue labels are authored in Russian like the rest of the catalogue; `npm run i18n:check`
tells you which English entry is missing from `src/i18n/dataEn.ts`.

## Performance

The library (≈1.5 MB of data) lives in a lazy chunk and loads only when the Library tab opens.
The main bundle is **~590 KB** (172 KB gzip), the icon pack is 1.25 MB (359 KB gzip), the English
catalogue overlay is 134 KB (46 KB gzip) and is fetched only after EN is selected, CSS is 107 KB
(18 KB gzip). The Open UI index is a separate JSON file under `public/assets/open-ui/` and never
enters the bundle.

## AI and agents

- [AGENTS.md](AGENTS.md) — repository map and change boundaries for coding agents.
- [public/assets/agent-component-manifest.json](public/assets/agent-component-manifest.json) — manifest of the 49 components with tags, roles and props.
- [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.en.md) — tokens and interface rules.
- [skills/taste-skill](skills/taste-skill) — vendored design skill (MIT).

## Documentation

- [Architecture](docs/ARCHITECTURE.en.md) — timeline, player, renderer, sound, library.
- [Design system](docs/DESIGN-SYSTEM.en.md) — tokens, rules, file ownership.
- [Assets and licences](docs/ASSETS.en.md) — provenance of icons, logos, videos and photos.
- [Open UI](docs/open-ui.en.md) — what is vendored, how to rebuild it, licence caveats.
- [Release checklist](docs/RELEASE.en.md) — release steps and publication caveats.
- [CHANGELOG.md](CHANGELOG.md) — history of changes.

## Release

```bash
# 1. Bump the version and describe the changes
npm version minor --no-git-tag-version
$EDITOR CHANGELOG.md

# 2. Build the site archive and its checksum
npm run release:pack
# → release/motion-reel-studio-1.2.1.tar.gz + .sha256

# 3. Commit and tag
git add -A && git commit -m "release: 1.2.1"
git tag -a v1.2.1 -m "Motion Reel Studio 1.2.1"
git push && git push --follow-tags
```

The `v*` tag starts the **Release** workflow, which rebuilds the project, checks formatting, types
and tests, packs the same archive and attaches it with its SHA-256 to the GitHub Release.
Packing does not depend on GitHub Actions — `npm run release:pack` works locally when Actions are
unavailable.

The archive unpacks into `motion-reel-studio-<version>/` and contains `dist/` (the static site),
README, LICENSE, CHANGELOG and `docs/` (architecture, asset licences). Serve the site with any
static server, for example `npx serve motion-reel-studio-1.2.1/dist`. The archives themselves are not
committed — `npm run release:pack` rebuilds them.

## Contributing

Send a PR — see [CONTRIBUTING.md](CONTRIBUTING.en.md); the rules are in
[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.en.md). Report vulnerabilities via [SECURITY.md](SECURITY.en.md).

## Licences

The code is [MIT](LICENSE). Icons, logos and portraits come from third-party sets under their own
licences; the Open UI index is metadata of a public catalogue with no declared licence. The full
breakdown is in [docs/ASSETS.md](docs/ASSETS.en.md). Two photos of real people under `public/assets/`
are part of the reconstructed reels; their rights are not confirmed and they will be replaced
on a rights holder’s request.
