# Color Expert

Read `SKILL.md` in your agent host, then describe the outcome, medium and constraints. The expert can start by understanding the brief, making a color choice, or judging existing work. It should take the next useful in-scope step rather than force every request through a long process.

## Start

Run from this installed folder:

```sh
npm ci --ignore-scripts --offline
npm run check
```

This checks the package manifest, reference routes and one numerical smoke-test anchor. It does not run the repository regression suite or review an image. There are no runtime dependencies; your host supplies the model, visual tools and separate reviewer.

- Making a palette: `knowledge/references/palette-craft.md`, then `brand-identity.md` or `asset-set-color.md` beside it for brand colors or sets of 3D models.
- [Getting started](guides/getting-started.md): choose a supported workflow.
- [Interface review](guides/interface-review.md): inspect self-contained HTML, states and viewports.
- [Palette study](guides/palette-study.md): limited static UI/poster exploration.
- [Media workflows](guides/media-workflows.md): print, materials, photo and video boundaries.
- [Constrained recoloring](guides/locked-color-edits.md): check protected-layer conflicts before editing.

## Numerical tools

```sh
node tools/contrast.mjs templates/palette.json
node tools/ramp.mjs templates/sequential-ramp.json
node tools/spaces.mjs templates/space-conversion.json
node tools/keying.mjs templates/keying-audit.json
node tools/keying.mjs templates/keying-set.json
```

`keying.mjs` reports which colors share a key color's ring and proposes mates at chosen hues; it is a heuristic from one studio tradition, described in `knowledge/references/derge-keying.md`. Use opaque sRGB inputs for the contrast checker. A numeric pass does not establish visual quality or full accessibility. SVG text, alpha, gradients and other unsupported paint need qualified measurement; do not report a fabricated pass.

## What belongs here

`knowledge/` contains indexed color guidance and attributed sources. `guides/` explains supported tasks. `tools/` runs checks and review workflows. `templates/` provides copyable starting inputs, not approved final designs. Required third-party texts live in `licenses/`.

Do not save artifacts inside this folder. The skill stores no user preferences. The study and interface workflows write their run files to an existing external owner-only directory that you name with `--state-dir` or as the output path.

MIT applies to original work. Preserve [third-party terms](THIRD-PARTY-NOTICES.md). Maintainer tests live in the source repository's `verification/`, not in the installed skill.
