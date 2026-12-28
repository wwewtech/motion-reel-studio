# Open UI — vendored index

<p align="center"><strong>English</strong> · <a href="open-ui.md">Русский</a></p>

The project uses [Open UI](https://github.com/21ar/open-ui) as a reference for real
UI interactions: a gallery of 2 475 records (2 177 app reels, 99 sites, 199 motion
reels) with posters, videos and breakdowns.

|             |                                                  |
| ----------- | ------------------------------------------------ |
| Upstream    | https://github.com/21ar/open-ui                  |
| Commit      | `e12565d59c7d980fa5bb6c4682a8d550dbc22db5`       |
| Licence     | **not declared** (the repository has no LICENSE) |
| Index built | 2026-12-24, `node tools/fetch-open-ui.mjs`       |

## What is in the repository

Only the **factual index** — `public/assets/open-ui/catalog.json` (1.2 MB): ids,
titles, apps, categories, tags, poster and video links, duration and size. A separate
`details.json` (2.8 MB) holds short and full descriptions, slugs and ready prompts from
upstream — it loads only when a card opens. Media and guide texts are not copied.

The gallery itself (`src/components/studio/OpenUiView.tsx`, the "Open UI" section in the
library) loads:

- posters and MP4s from the original Open UI CDNs (Gumlet, Framer) via links in the index;
- the `DESIGN.md` guide from raw.githubusercontent.com at the pinned commit — the text
  is read inside the dialog on expansion, without leaving for GitHub.

Links may be unavailable or changed by the author at any time; when they are
unavailable, the card shows a load error rather than substituting data.

## Rebuilding the index

```bash
node tools/fetch-open-ui.mjs
```

The script reads `library/index/{shots,appsites,motion}.json` from GitHub at the pinned
commit and checks invariants (unique `ref`, non-empty title/app, HTTPS poster and
video). If you bump `COMMIT` in the script, update `OPEN_UI_COMMIT` in
`src/library/openUiCatalog.ts` as well — a test compares them and fails on a mismatch.

## Licence and publishing

Upstream **has no licence file**, therefore:

- the vendored script's code and our integration are under this repository's MIT licence;
- Open UI metadata and media belong to their authors; media is not vendored and
  loads from the original hosts, while the repository carries only the metadata
  index; the index will be corrected or removed on a rights holder’s request;
- the UI always names the source and links to the original.

If the Open UI author adds a licence, update this file and `docs/ASSETS.md`.
