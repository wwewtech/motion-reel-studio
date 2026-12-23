# Vendored source

This directory is a vendored copy of **Taste Skill** by Leonxlnx.

|                  |                                            |
| ---------------- | ------------------------------------------ |
| Upstream         | https://github.com/Leonxlnx/taste-skill    |
| Commit           | `bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb` |
| Upstream version | Taste Skill 2.6                            |
| License          | MIT — see [LICENSE](LICENSE)               |
| Vendored on      | 2026-12-22                                 |

## What is vendored

The operative part of the skill, so the repository is self-sufficient for design work:

| Path                                                           | What it is                                                                  |
| -------------------------------------------------------------- | --------------------------------------------------------------------------- |
| `SKILL.md`                                                     | the entry point — direction, build and finish rules                         |
| `references/`                                                  | the design system: type, colour, layout, motion, craft, gates               |
| `library/`                                                     | measured norms, palettes, type scales, patterns, styles                     |
| `scripts/`                                                     | the checkers: `gate.mjs`, `consistency.mjs`, `look.mjs`, `craft-checks.mjs` |
| `subskills/`                                                   | focused sub-skills (type, space, mascot, signal, …)                         |
| `tools/`                                                       | palette, typescale, draw and inspection helpers                             |
| `assets/system.css`, `assets/system.js`, `assets/starter.html` | the reference CSS system                                                    |
| `assets/{components,ui,craft,type,motion,layout}`              | the UI craft library and the layout checker                                 |

## What is NOT vendored

The heavy reference material for **marketing pages** — photographs, exemplars,
drawn objects, scene kits — is omitted to keep the repository lean:

```
assets/photos       assets/exemplars    assets/objects     assets/icons
assets/scenes       assets/moments      assets/moves       assets/sections
assets/layout-extra assets/own          assets/openings    assets/parts
assets/three        assets/architecture assets/backgrounds assets/diagrams
assets/effects      assets/expressive   assets/fan        assets/grounds
assets/lettering    assets/paper        assets/poster      assets/scene
assets/pages
```

Fetch any of them on demand:

```bash
npm run taste:fetch            # clone the upstream repo into .taste-skill-cache
npm run taste:fetch -- photos  # copy only one folder
```

The script lives in `tools/fetch-taste-kit.mjs` and never overwrites the vendored copy.

## License

The vendored files stay under the upstream MIT license. Our own code and the
design decisions in `docs/DESIGN-SYSTEM.md` are MIT as well (see the root
[LICENSE](../../LICENSE)).
