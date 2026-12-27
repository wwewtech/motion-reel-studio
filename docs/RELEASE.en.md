# Release checklist

<p align="center"><strong>English</strong> · <a href="RELEASE.md">Русский</a></p>

Current version: **1.1.0** (see `package.json`, `CHANGELOG.md`).

## How to release

1. Bump the version and describe the changes:

   ```bash
   npm version minor --no-git-tag-version
   # add a ## [x.y.z] section to CHANGELOG.md
   ```

2. Run the checks and pack the archive:

   ```bash
   npm run check
   npm run format:check
   npm run smoke
   npm run release:pack
   ```

   `release:pack` refuses to run when the CHANGELOG has no section for the current
   version. The archive and `.sha256` land in `release/` (the folder is in `.gitignore`).

3. Commit, tag and push:

   ```bash
   git add -A
   git commit -m "release: x.y.z"
   git tag -a vx.y.z -m "Motion Reel Studio x.y.z"
   git push && git push --follow-tags
   ```

4. The `v*` tag starts the **Release** workflow: `format:check`, `typecheck`, tests,
   build, packaging and publishing a GitHub Release with the archive and SHA-256.
   If Actions are unavailable (see "Blockers"), attach the archive from `release/`
   manually: `gh release create vx.y.z release/*.tar.gz release/*.sha256`.

## What was verified for 1.1.0

- `tsc --noEmit` (`strict: true`) — no errors.
- Vitest — 120 tests in 30 files (including `src/release.test.ts`,
  `src/audio/soundEngine.test.ts`, `src/components/studio/TransportBar.test.tsx`,
  `src/i18n/dataEn.test.ts`, `src/i18n/localizeTree.test.tsx`,
  `src/library/componentManifest.test.ts`, `src/library/iconExport.test.ts`,
  `src/ui/pageMeta.test.ts`).
- `npm run build` — main bundle 594 KB (172 KB gzip), icon pack 1.25 MB
  (359 KB gzip), English data overlay 134 KB (46 KB gzip), CSS 107 KB (18 KB gzip).
- `npm run i18n:check` — all 1542 visible catalogue strings have an English translation.
- `npx prettier --check .` — clean.
- `npm run smoke` — 43 checks in headless Chrome against the built `dist/`: player,
  keyboard shortcuts (including `Space` on a focused button), 1:1 comparison, scenes,
  all library sections, Open UI (48 cards, webp posters, search, dialog with focus
  trap and focus return), English mode in the player and every library section,
  mobile 390px, console errors.
- `npm run smoke:en` — English mode shows no Cyrillic outside the reconstructed stage.
- `npm run render` (1 second of `dual-review`, 30 fps) — MP4 with H.264/AAC.
- `npm run demo` — MP4 1080×1920 @ 60 fps, 10.0 s; GIF of 200 frames.
- The archive was unpacked into a clean folder and checked in Chrome from a static
  server: Open UI and the player work.
- `npm audit` — 0 vulnerabilities.

## Public release blockers

- **Photos of people.** `public/assets/avatar-sachkov.png` and
  `public/assets/avatar-alekseev.png` are photos of real people, rights not confirmed.
  They are baked into reconstructed frames and into `docs/demo/`, `docs/screenshots/`.
  Before a public release, either obtain permission or replace the avatars (and
  re-capture the demo and screenshots).
- **Open UI licence.** The source repository has no LICENSE. Only the metadata index is
  vendored; media and guides load from the original hosts. Before a public release,
  obtain written permission or drop the section — details in [open-ui.md](open-ui.en.md).
- **GitHub Actions.** The private repository does not run the workflow:
  "recent account payments have failed or your spending limit needs to be increased".
  Public repositories get free standard runners, but that is not a guarantee —
  check Billing after changing visibility. `npm run release:pack` works locally and
  does not depend on Actions.

## Known limitations

- Rendering and `npm run demo` need `ffmpeg` and Chrome/Edge.
- Minimum Node is 22.12 (a Vitest 5 requirement); tested on 22.16 and 24.11.
- Google Fonts load from the network; offline mode does not guarantee their look.
- Open UI media is available only while its CDNs are alive; when they are not, the card
  shows an error rather than substituting data.
- Reel frames in `src/components/motion/**` are reconstructed from Russian-language
  source videos and stay in Russian even in English mode; the app chrome around them
  is fully translated. English search covers the localized catalogue fields while
  Russian tags remain the canonical index.
