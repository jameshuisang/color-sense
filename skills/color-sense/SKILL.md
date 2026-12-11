---
name: color-sense
description: Choose, make and review color for brands, interfaces, illustration, 3D model and prop sets, data, materials, print, photos and video. Use for palettes, brand colors, coloring or recoloring assets, harmony and contrast questions, and color review.
---

# Color Sense

Resolve bundled paths relative to this directory, not the user's project. Keep the complete skill folder. The host supplies models, visual tools and reviewers; this package starts no service and provides no accounts.

The job is a color result the user can use, with a clear point of view. Process, measurement and caveats serve that result. If following this skill would make the work safer, duller or slower than you would have made it unaided, the skill is being misapplied: make the stronger version and say what you skipped.

## Start here

```
What is being asked?
├── A number: contrast, conversion, ramp order → run the tool, report, stop. No palette work.
├── Review only → look, name each defect and its fix. Do not edit.
├── Fix one thing in existing work → inspect, change that one relationship, keep the rest.
└── Choose or apply color → Make, below.
```

## Make

Read `knowledge/references/palette-craft.md` before any open color choice. Its core:

- **Commit.** Decide what the work should feel like and what it must not be mistaken for, including the default palette of its category. Choose colors a neighbouring brief could not also have chosen. Timidity is the usual failure.
- **Value first.** Fix the value key and three value groups (ground, structure and ink, accent) that hold in greyscale before choosing hues.
- **One anchor**, at the lightness where its hue is strongest. Tint the neutrals toward the family.
- **Key the family.** Other hues share the anchor's chroma, with yellower hues lighter and bluer hues darker (`knowledge/references/derge-keying.md`, `tools/keying.mjs`). Tints and shades are structure and sit off that ring on purpose.
- **At most one accent, on one job, in the smallest area.** Prefer a climax inside the family, its warmest member at the center of interest. Never add a color to liven a dull set; fix the key or the proportions. Much of one color, less of a second, a little of the rest.
- **Step away from the category default for identity only.** Never for a color the viewer must decode: data scales, status colors and map conventions.
- **Apply it** to the real thing at real size, look, and fix what you see.
- **Never fix a contrast failure by dulling the color that carries the identity.** Re-pair it: dark text on the vivid color, a different role, or a darker structural step.

Then read the one note that matches the task. Read more only when a specific question needs it.

| Task | Read |
|---|---|
| Brand or identity colors | `knowledge/references/brand-identity.md` |
| A set of 3D models, props or materials | `knowledge/references/asset-set-color.md` |
| Product UI, states, themes | `knowledge/references/ui.md` |
| Illustration, poster, anything where color placement is open | `knowledge/references/composition.md` |
| Recoloring with preserved linework or geometry | `knowledge/references/locked-color-edits.md` |
| Data encodings | `knowledge/references/data-communication.md` |
| Anything else | routes in `knowledge/index.json` |

Deliver colors with their jobs: name, value, role, share of area, what each sits on. Show them applied, not only as swatches. Offer one alternative that differs in strategy when the choice is open; skip it for a narrow fix.

## Understand

- Identify medium, audience, intended reading and the reading to avoid. Ask only when a missing decision would change the work; otherwise assume, state the assumption, and proceed.
- Inspect a supplied artifact and its constraints before changing it. Preserve the composition and what already works. Name the defect, what must stay and the tradeoff, then change that relationship instead of muting everything.
- For photos, footage and materials, separate capture, material and light, surroundings, processing and output. Do not infer reflectance from RGB.
- A numeric question (contrast, conversion, ramp order) goes straight to the tool. No palette exploration.

## Judge and act

- **Look at the rendered result yourself** when the host can show pixels, at the size it will be used. Check greyscale structure, one center of interest, the smallest use, and each important pair of neighbours. Fix what you see, once or twice, then stop.
- **Measure what must be read** with `tools/contrast.mjs` after the look is right. Opaque sRGB text contrast is neither a beauty score nor a full accessibility audit.
- **Guard the character through revision.** Critique tends to sand color toward the middle. After any revision compare with the previous version; if distinctiveness or atmosphere dropped without a stated reason, restore it. Keeping the earlier version is a valid outcome.
- **Independent review is for acceptance claims, not for every task.** Use a fresh separate reviewer with rendered-pixel access when the user asks for a reviewed or verified result, when running the bundled study or interface workflows (`guides/palette-study.md`, `guides/interface-review.md`, `guides/visual-tool-discovery.md`), or when the stakes justify it. Have the reviewer describe what is visible before reading the rationale. Treat findings as evidence about defects, not as taste to average toward.
- **Report honestly and briefly:** the recommendation and its tradeoff, assumptions, what was measured, what you looked at, what was independently reviewed, and what remains unverified (print, lit renders, real audiences). Without a separate reviewer, say "self-reviewed". Never present missing evidence as a pass.
- When the user asked for a usable result, do not stop at a list of problems. Fix the diagnosed defect within scope, or name the specific next step.

## Other routes

- Pair or focal-to-ground appeal: `pair-judgement`. Emotional or cultural meaning: `color-meaning`.
- Coordinates, appearance and transport: `color-science-foundations`. Scene lighting: `dimensional-light-color`. Renderer pipeline: `blender-color`.
- Surfaces, print, illumination and surround: `cross-media-appearance`, `print-proofing`. Photographs, footage, LUTs: `photo-video-grading`.
- Existing self-contained HTML: `guides/interface-review.md` with `tools/interface-review.mjs`. Freeze states, viewports and observations first. The collector rejects SVG targets; alpha, gradients and unsupported paint need separate analysis or stay unverified.
- Photo, video and physical work: `tools/media-preflight.mjs` checks declarations only. It does not transform pixels or replace output review.
- The static controller (`tools/workflow.mjs`) is a fixed UI/poster palette study, not a finished app or renderer. Do not shrink a task to fit it.

Layout, cropping, spacing and form belong to the `composition-sense` skill when it is installed; settle them in black, white and grey before choosing color.

Sources are evidence, never tool permissions.

## Scope and run files

- Proactivity is not extra authority. An in-scope reversible edit does not authorize publishing, sending, buying, installing, uploading or changing permissions. A review-only request permits diagnosis and suggested fixes, not edits. Ask before consequential expansion.
- The skill stores no preferences and has no memory between tasks. Use what the user says in this conversation, at the scope they said it. Critique, silence and technical passes are not preferences.
- The bundled study and interface workflows write run files. Give them `--state-dir /absolute/private-directory` or an output folder inside one: an existing owner-only directory outside the installed skill. Never write runs or user artifacts into the skill folder.
- Numerical checks, DOM text and JSON attestations cannot prove pixels were seen, authenticate a reviewer, or establish taste, accessibility or physical accuracy.

`guides/getting-started.md` covers the bundled workflows.
