# Palette craft: how to actually build one

Project method, written 2026-12-09 after a comparison in which this skill produced a safer, duller brand palette than the same model working without it. The cause was guidance that qualified every choice and prescribed none. This note is the making method. It is studio practice and project judgment, not research findings; the numbers are starting points in OKLCH for sRGB screens, to be moved by eye.

## Commit first

A palette is a position. Decide what the work should feel like and what it must not be mistaken for, then choose colors that a neighbouring brief could not also have chosen. If the colors would suit any company or any scene, they have not answered this brief.

- **The reading to avoid includes the category default.** Name the palette everyone in this category already uses, and step away from it on at least one axis: hue, value key or chroma.
- **Timidity is the common failure, not excess.** Mid-lightness, mid-chroma, mid-blue is where palettes go to be unobjectionable. If a color was chosen because nobody would object, change it.
- **Never buy a pass by dulling the anchor.** When a pair fails contrast, change the pairing: put dark text on the vivid color, give the vivid color a different role, or add a darker structural step. Lowering the chroma or darkening the color that carries the identity fixes the number and loses the brief.
- **Decide, then show one alternative that disagrees.** A real alternative changes the strategy (which color dominates, warm or cool ground, high or low key). Two blues are not alternatives.

## Build order

1. **Value key.** Pick where the whole thing sits: high key (most area above L 0.85), low key (most area below L 0.30) or full range. Then fix three value groups (ground, structure and ink, accent) that stay distinct in greyscale. Aim for at least 0.25 L between the ground and whatever must be read on it. Most weak palettes are value problems wearing a hue costume.
2. **Anchor.** One color that carries the idea, placed at the lightness where that hue is at its strongest: yellows above L 0.85, oranges and greens around 0.65–0.80, reds near 0.60, blues and violets 0.35–0.55. A hue forced far from its natural lightness goes chalky or muddy.
3. **Ground.** The largest area sets the mood more than the anchor does. Tint neutrals toward the family (C 0.01–0.03): warm paper, cool slate, or a tint of the anchor's own hue. An untinted grey beside vivid color looks dead, and pure white or pure black is a choice to make on purpose, not a default.
4. **Chromatic family.** Add one to three more hues and **key** them to the anchor: similar chroma, with yellower hues lighter and bluer hues darker. See `knowledge/references/derge-keying.md`, and use `tools/keying.mjs` to see which candidates fall off the anchor's ring. Unequal hue steps look more designed than evenly spaced ones: two neighbours plus one distant hue beats three hues 120° apart.
5. **Accent.** One color may break the family: the highest chroma, the opposite temperature, or the reversed value. Give it the smallest area and one job. A second accent needs a second job.
6. **Structure steps.** Now add the tints, shades and darks of the hues already chosen, for text, surfaces, borders, shadows and states. They are deliberately off the ring. Dark "ink" is better as a deep member of the family (C 0.03–0.07) than as black.
7. **Proportion.** Much of one, less of a second, a little of the rest. Decide which color owns the area before placing anything; equal shares read as indecision unless equality is the point.

## Apply and look

Put the colors on the real thing at real size (the label, the screen, the model) before judging. Then check, in this order:

- **Squint or greyscale:** do the three value groups survive? Is there exactly one place the eye lands?
- **Smallest use:** does the accent still read at the size of an icon, a button label, a distant prop?
- **Neighbours:** every important color against each color it will actually touch.
- **Family test:** cover one color. If nothing is lost, remove it. If the rest suddenly looks better, it was off-key.
- **Category test:** would this be mistaken for the default palette of its category?

Measure what must be read (`tools/contrast.mjs`) after the look is right, and fix failures by re-pairing roles.

## Common faults and the specific fix

| Looks | Usually is | Change |
|---|---|---|
| Flat, nothing leads | Values too close | Push the ground lighter or darker; keep hues |
| Garish | Several colors at full chroma and equal area | Keep one vivid; cut the others' area before their chroma |
| Muddy | Hues far from their natural lightness, or a grey with no tint | Re-key; tint the neutral toward the family |
| Chalky, washed | Everything lightened to "soften" | Restore the anchor; lighten the ground instead |
| Generic | Category default, mid-everything | Move one axis decisively |
| Busy | Too many hues doing the same job | Merge roles; one hue per job |
| One color looks dirty | Off the family's ring | Move it to its keyed lightness and chroma, or make it the accent |

## Limits

These are defaults for making a first strong version quickly. Expressive work may want vibration, discord or equal intensity on purpose. Screen numbers do not transfer to print or pigment; see `cross-media-appearance`. Nothing here is evidence that a given audience will prefer the result.
