# Contributing

<p align="center"><strong>English</strong> · <a href="CONTRIBUTING.md">Русский</a></p>

Thanks for your interest. Here is a short guide to how the project is built.

## Quick start

```bash
git clone https://github.com/wwewtech/motion-reel-studio.git
cd motion-reel-studio
npm install
npm run dev
```

Before committing, always run:

```bash
npm run check      # typecheck + lint + translation coverage + tests + build
npm run format     # prettier
```

If you change how the studio looks, refresh the README screenshots: `npm run build && npm run screenshots`.
If you add or change a scene, check a short render: `npm run render -- --reel <id> --from 0 --to 3`
(needs `ffmpeg` and Chrome/Edge).

## Rules

- **One task — one PR.** Do not mix refactoring with features.
- **Strict typing.** `strict` runs through `tsc --noEmit`; no unexplained `any`.
- **Tests are required.** New timeline, catalogue or sound logic comes with a test in `src/**/*.test.ts`.
- **Formatting is automatic.** Do not argue with Prettier — run `npm run format` and commit the result.
- **Commits are meaningful, in Russian or English.** `fix(timeline): don't fire cues when scrubbing back` is good. `fix` is not.
- **No binary files** beyond approved assets under `public/assets`.
- **Both languages.** Any new UI or catalogue string needs an English entry; `npm run i18n:check`
  fails when a visible Russian string has no translation.

## PR shape

```
What changed
Why
How to verify
```

## Where to add content

| What        | Where                                                                         |
| ----------- | ----------------------------------------------------------------------------- |
| A new reel  | `src/motion/reels.ts` + scene components in `src/components/motion/`          |
| An icon     | `src/library/*Data.ts` + SVG under `public/assets/`                           |
| A component | `src/components/studio/StandardComponentsKit.tsx` + the registry              |
| A logo era  | `src/library/logoHistoryData.ts` + a file under `public/assets/logo-history/` |
| A UI string | `src/i18n/strings.ts` (both `ru` and `en`)                                    |

Before adding anything, check the licence and source of the asset — see [docs/ASSETS.en.md](docs/ASSETS.en.md).

## Reporting a bug

Open an issue using the template: what you expected, what happened, steps, browser and Node version.
Bugs with reproduction steps get fixed fastest when the steps are included.
