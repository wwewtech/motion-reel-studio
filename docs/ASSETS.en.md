# Assets and their licences

<p align="center"><strong>English</strong> · <a href="ASSETS.md">Русский</a></p>

The project code is MIT ([LICENSE](../LICENSE)). Everything under `public/assets/`
comes from third-party open sets and **retains the licences of its sources**.

## Icons and logos

| Set          | Files                                   | Source                                                                                                                                                                                    | Licence                       |
| ------------ | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Lobe Icons   | `public/assets/lobe-icons/` (1030)      | [@lobehub/icons-static-svg](https://github.com/lobehub/lobe-icons) v1.107.0                                                                                                               | MIT                           |
| Simple Icons | `src/library/brandIconsData.ts`         | [simple-icons](https://simpleicons.org) v16.39.0                                                                                                                                          | CC0-1.0                       |
| Lucide       | `src/library/lucideIconsData.ts`        | [lucide-react](https://lucide.dev) v0.546.0                                                                                                                                               | ISC                           |
| Modern AI    | `public/assets/modern-ai/` (184)        | official domains ([MiniMax](https://github.com/MiniMax-AI/minimax-code), [DeepSeek](https://github.com/deepseek-ai/deepseek-harness), [svgl](https://github.com/pheralb/svgl) and others) | MIT / CC0-1.0                 |
| Ecosystem    | `public/assets/ecosystem-icons/` (217)  | [homarr-labs/dashboard-icons](https://github.com/homarr-labs/dashboard-icons), [Iconify](https://iconify.design), Devicon, Wikimedia Commons                                              | CC0-1.0 / MIT / Public Domain |
| Social (RU)  | `public/assets/social-icons/` (252)     | [russian-brand-logos](https://github.com/arturablyazov5-glitch/russian-brand-logos), [VKCOM/icons](https://github.com/VKCOM/icons), Wikimedia Commons                                     | MIT / Public Domain           |
| Logo history | `public/assets/logo-history/` (604)     | Wikimedia Commons and official brand sites — every era has a source link in `logoHistoryData.ts`                                                                                          | Public Domain / trademarks    |
| Portraits    | `public/assets/leaders/` (101)          | Wikimedia Commons via the Wikipedia REST API                                                                                                                                              | Public Domain / CC BY-SA      |
| Mascot       | `src/components/motion/PixelMascot.tsx` | drawn in this project                                                                                                                                                                     | MIT                           |

Logos and trademarks remain the property of their owners. The project claims no
rights to the brands — the sets are collected to make motion-graphics reconstruction
easier.

## ⚠️ Photos inside the reels

Two files are used as avatars in reel scenes:

- `public/assets/avatar-sachkov.png`
- `public/assets/avatar-alekseev.png`

These are photographs of real people. The rights to them are **not confirmed**;
they are used as part of the reconstructed reels, the demo and the screenshots.
If you are a rights holder and want a photo removed, open an issue or contact
the maintainer — the file will be replaced.

## Video

| File                                              | What it is                       | Size  |
| ------------------------------------------------- | -------------------------------- | ----- |
| `public/assets/reference/reel-1-agent-limits.mp4` | reference for reel #1, 1080×1920 | 28 MB |
| `public/assets/reference/reel-2-neon-audit.mp4`   | reference for reel #2, 1080×1920 | 36 MB |

The videos live in the repository so everything works right after a clone. They power
the "Compare 1:1" tab.

## Open UI

The public index `public/assets/open-ui/catalog.json` (2 475 records) is built from
[21ar/open-ui](https://github.com/21ar/open-ui), commit `e12565d5`. The repository ships
metadata only; posters, MP4s and guides load from the original hosts via links. **The
upstream licence is not declared** — details and rebuild conditions are in
[docs/open-ui.md](open-ui.en.md).

## How to add an asset

1. Check the licence of the source — it must allow redistribution.
2. Put the file into the right folder under `public/assets/<set>/`.
3. Add an entry to the matching `src/library/*Data.ts`, **with the source and licence in a comment**.
4. Update `src/library/componentRegistry.ts` / `iconCatalog.ts` if the asset joins the catalogue.
5. Run `npm test` — there is a test that keeps the static manifest in sync with the registry.

## Fonts

Manrope, JetBrains Mono and Playfair Display load from Google Fonts
(SIL Open Font License 1.1) and are not redistributed from the repository.
