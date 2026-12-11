# Palette craft: how to actually build one

The making method. Numbers are starting points in OKLCH for sRGB screens; move them by eye.

## Commit first

A palette is a position. Decide what the work should feel like and what it must not be mistaken for, then choose colors that a neighbouring brief could not also have chosen. If the colors would suit any company or any scene, they have not answered this brief.

- **The reading to avoid includes the category default.** Name the palette everyone in this category already uses, and step away from it on at least one axis: hue, value key or chroma. This applies to identity and expression only. Never apply it to a color whose meaning the viewer must decode: data scales, status colors and map conventions. Why: there the convention is the message, and an unusual choice reads as a different meaning. Keep the convention and put the difference in the ground, the value key or the supporting cast.
- **Timidity is the common failure, not excess.** Mid-lightness, mid-chroma, mid-blue is where palettes go to be unobjectionable. If a color was chosen because nobody would object, change it.
- **Never buy a pass by dulling the anchor.** When a pair fails contrast, change the pairing: put dark text on the vivid color, give the vivid color a different role, or add a darker structural step. Lowering the chroma or darkening the color that carries the identity fixes the number and loses the brief.
- **Decide, then show one alternative that disagrees.** A real alternative changes the strategy (which color dominates, warm or cool ground, high or low key). Two blues are not alternatives.

## Build order

1. **Value key.** Pick where the whole thing sits: high key (most area above L 0.85), low key (most area below L 0.30) or full range. Then fix three value groups (ground, structure and ink, accent) that stay distinct in greyscale. Aim for at least 0.25 L between the ground and whatever must be read on it. Most weak palettes are value problems wearing a hue costume.
2. **Anchor.** One color that carries the idea, placed at the lightness where that hue is at its strongest: yellows above L 0.85, oranges and greens around 0.65–0.80, reds near 0.60, blues and violets 0.35–0.55. A hue forced far from its natural lightness goes chalky or muddy.
3. **Ground.** The largest area sets the mood more than the anchor does. Tint neutrals toward the family (C 0.01–0.03): warm paper, cool slate, or a tint of the anchor's own hue. An untinted grey beside vivid color looks dead. Pure white and pure black are choices, never defaults: white darkens and dulls what sits on it and black cuts its strength, so on either one raise the chroma of every color beyond what looks necessary in the swatch.
4. **Chromatic family.** Add one to three more hues and **key** them to the anchor: similar chroma, with yellower hues lighter and bluer hues darker. See `knowledge/references/derge-keying.md`, and use `tools/keying.mjs` to see which candidates fall off the anchor's ring. Unequal hue steps look more designed than evenly spaced ones: two neighbours plus one distant hue beats three hues 120° apart.
5. **Climax or accent.** At most one. First try a climax inside the family: its warmest member, at the end of a run from darker and bluer to lighter and yellower, placed at the center of interest. Use an out-of-family accent only when a color must separate from everything else to do a job (a call to action, a hero prop, a warning), and then put it on that job alone: never on supporting elements, never as decoration. Why: a color added to liven a dull set does not fix it; the set is off-key or badly proportioned, and the extra color reads as bolted on.
6. **Structure steps.** Now add the lighter and darker steps of the hues already chosen, for text, surfaces, borders, shadows and states. Shift the hue as the value moves: toward blue as a step darkens (5–15° per 0.2 L), toward yellow or red as it lightens. Why: a light and a dark of exactly one hue deaden each other; the shift keeps a ramp alive. Dark "ink" is better as a deep member of the family (C 0.03–0.07) than as black.
7. **Proportion.** Much of one, less of a second, a little of the rest. Decide which color owns the area before placing anything; equal shares read as indecision unless equality is the point.

## Apply and look

Put the colors on the real thing at real size (the label, the screen, the model) before judging. Then check, in this order:

- **Squint or greyscale:** do the three value groups survive? Is there exactly one place the eye stays? Does each side repeat a value from the other?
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
| Accent looks bolted on | A color added to liven the set, or an accent spread over several jobs | Remove it and fix the key or the proportions; or confine it to one job |
| One color looks dirty | Off the family's ring | Move it to its keyed lightness and chroma, or make it the accent |

## Limits

Expressive work may break any of this on purpose; say which rule and why. Screen numbers do not transfer to print or pigment; see `cross-media-appearance`. Placement, area and balance are in `knowledge/references/composition.md`.
