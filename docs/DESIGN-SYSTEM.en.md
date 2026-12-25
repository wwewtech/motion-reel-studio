# Design system

<p align="center"><strong>English</strong> · <a href="DESIGN-SYSTEM.md">Русский</a></p>

The studio's interface follows the **Taste Skill** rules vendored in
`skills/taste-skill/` (see [skills/taste-skill/UPSTREAM.md](../skills/taste-skill/UPSTREAM.md)).
This file records what that means for this project and which files own what.

## Read

```bash
node skills/taste-skill/scripts/gate.mjs --help
node skills/taste-skill/scripts/look.mjs --help
```

The vendored skill's `references/system.md` is the source of truth for type, colour,
radius and motion. The rules below are how we applied it to a **working tool**
(the skill's "dashboard" kind), not a marketing page.

## Tokens

All values live in `src/index.css` inside a Tailwind v4 `@theme` block. Components use
the utilities; raw hex values are not allowed in the chrome.

| Token                 | Value     | Role                                            |
| --------------------- | --------- | ----------------------------------------------- |
| `--color-ground`      | `#0d0e11` | the page ground                                 |
| `--color-surface`     | `#131519` | panels, the sidebar rail                        |
| `--color-raised`      | `#1a1d23` | hover and selected fills                        |
| `--color-line`        | `#242830` | one hairline at the edge of a region            |
| `--color-line-strong` | `#333946` | scrollbar thumbs, inactive markers              |
| `--color-ink`         | `#e9ebef` | primary text                                    |
| `--color-ink-muted`   | `#a3abb8` | secondary text, inactive controls               |
| `--color-ink-faint`   | `#828c9c` | labels, timecodes, metadata (≥ 4.5:1 on ground) |
| `--color-accent`      | `#ed8839` | the one accent — live state only                |
| `--color-accent-soft` | `#f4a668` | accent hover                                    |
| `--color-on-accent`   | `#14171c` | text on the accent                              |

Type: `--text-micro` 11px, `--text-ui` 13px, `--text-body` 14px, `--text-title` 17px.
Two families: Manrope for everything, JetBrains Mono for numbers, ids and timecodes.
Playfair Display stays only inside the reconstructed frames — it belongs to the video,
not to the interface.

## Rules we hold

1. **One accent.** Orange marks the live state: the active navigation bar, the timeline
   playhead, the active scene, a triggered sound cue. It never fills a panel, a border, a
   chip or an icon.
2. **One filled button per view.** The transport's play button is the only filled accent
   control on screen. Everything else is ghost.
3. **Space over rules.** Rows are separated by space or a quiet fill. A 1px line only
   marks the edge of a region — never between every row.
4. **No slop patterns.** No gradient buttons, no pills, no glow, no glass, no numbered
   "01 ·" prefixes, no uppercase letter-spaced labels, no mono outside numbers. The
   previous version of this interface had all of them.
5. **One focus treatment.** A 2px accent ring, shown at once, never animated (global
   `:focus-visible` in `src/index.css`).
6. **Real hierarchy.** 17px for a view title, 13px for controls, 11px for metadata.
   Nothing sits at 12px with a weight that says nothing.
7. **Reduced motion.** Interface transitions collapse to 1ms under
   `prefers-reduced-motion`; the reel stage still cuts between scenes.
8. **Two languages, one layout.** English and Russian strings share the same layout;
   translated copy lives in `src/i18n/strings.ts` and the catalogue overlay rather than
   in components.

## Which files own what

| Surface                                         | Files                                                     |
| ----------------------------------------------- | --------------------------------------------------------- |
| App shell, navigation, reel strip, views        | `src/App.tsx`                                             |
| Design tokens and chrome classes                | `src/index.css`                                           |
| Transport: timeline, timecode, FPS, rate, audio | `src/components/studio/TransportBar.tsx`                  |
| Scene and sound rail                            | `src/components/studio/SceneNavigator.tsx`                |
| Icon and component library                      | `src/components/studio/DesignSystemView.tsx` and siblings |
| UI dictionary (RU + EN)                         | `src/i18n/strings.ts`                                     |
| Catalogue English overlay                       | `src/i18n/dataEn.ts`, `src/i18n/localize.ts`              |
| Reconstructed frames                            | `src/components/motion/**` — **do not restyle**           |

## The one hard boundary

`src/components/motion/**` renders the reconstructed video. It is compared frame by
frame against the reference MP4 in the "Compare" tab, so its colours, type and geometry
are data, not design: **changing it breaks the product's central claim.** The studio
chrome around it is free to change; the frames are not.
