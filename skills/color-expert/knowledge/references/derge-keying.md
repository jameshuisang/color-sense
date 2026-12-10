# Keying: colors of equal vitality (Wana Derge)

Reviewed 2026-12-09. Sources: Wana Derge, *Color, Form and Composition* (Wana Derge Art Association, Berkeley, 1966; "designed in concept by Wana Derge 1955–1958", compiled posthumously by her students), and Peter Donahue's reading of it in Color Nerd, *I was Wrong About this Forgotten Color Theory* (Color Wheel Wednesday 36, 2026-12-02), https://www.youtube.com/watch?v=UcLTKIqHKSI .

Coverage: the complete auto-captioned video transcript, and six page photographs of the book (pp. 7, 13, 32–33, 55 and a flower page) at https://peoplesgdarchive.org/item/1891/color-form-and-composition . The scan at https://archive.org/details/bwb_W3-CDL-603 is lending-restricted and its text was **not** read. The guides below are paraphrased from the video's read-aloud; only the fourth is page-verified, and the numbering of the others is inferred. Her color chart, pigment advice and exercises were not seen.

## What she taught

Derge (1885–1964) taught from a home studio in Berkeley and studied for years with Ralph Johonnot. Her book shows no color wheel and no harmony templates. Its aim is that colors **key**: they share a "vitality" and so help one another. She declined to define vitality, and gave six guides instead:

1. Fine colors can be vivid, soft or greyed. If one looks **thin**, **thick** or **crude** beside the others, the set is not keyed and the colors are harming each other.
2. Keyed colors must **differ in hue**. A light and a dark of the same hue never share a vitality.
3. **Green-yellow** must be the lightest color used: lighter than yellow-green, lighter than orange-yellow.
4. Wherever blue is discernible, the color with **more blue is the darker**. (Page-verified: "Wherever blue is discernible, the color that has more blue in it should be the darker".)
5. Where blue is not discernible, the color with **more yellow is the lighter**.
6. Keyed colors have about the same **purity or greyness**. Equal purity alone is not enough: two equally pure colors far apart in darkness still do not key.

Her reason for wanting neighbouring hues together: each makes the other more specific. A slightly green blue alone reads as "just a blue"; beside a violet-blue it becomes "a special blue — a green blue". Chevreul called harmonies of near hues "exceedingly difficult" and solved them by subduing one color. Derge keeps both at full strength and orders their values instead.

Her advice for learning it: start with colors close in value and near each other in the circle (blue with violet, not blue with yellow).

From the composition pages, also directly useful:

- **Proportion:** with several colors, use a larger proportion of one, less of the second, still less of the others. She applies the same rule to flower types and to masses.
- **One center of interest:** the thing that keeps holding attention, not merely what is seen first. "The important thing is that there not be two."
- **Variety and rest:** one comparatively big unbroken space, plus varied sizes and shapes.
- **Balance:** values used on one side are generally repeated on the other.
- **Definite differences:** a nearly-square rectangle looks careless. Make a difference clearly, or not at all.

## Donahue's model (interpretation, not Derge's words)

If colors can have the same or different vitality, vitality is a position. The guides describe a **tilted ring**: one chroma for every member (guide 6), with lightness rising toward green-yellow and falling toward violet-blue (guides 3–5), the same slope that full-chroma hues follow naturally. Vitality is neither chroma nor lightness; it is the ring that several hues share. Her three faults are ways of falling off it: **thin** is too light for its hue, **thick** too dark, **crude** too chromatic.

## How to use it

Keying governs the **chromatic cast** of a palette: the handful of distinct hues that should feel like one family. It is a strong default for brand accent sets, illustration and prop or material families.

- Choose the key color first, the one the brief cannot do without. Derive the others to its ring instead of picking each at its own prettiest lightness.
- To shift the whole family's mood, move the ring: raise or lower every member together, or grey every member together. Do not grey one and leave the rest.
- Equal lightness across hues (a flat ring) is what makes a lemon look dirty and a blue look chalky. Let yellow be light and blue be dark.
- Tints, shades and neutrals of the same hues are **structure**: grounds, text, shadow steps, state ramps. They sit off the ring by design, and guide 2 is why they recede instead of competing. Do not "fix" them.
- A deliberate departure is a tool. One color lifted above the ring's chroma is an accent, and it reads as crude only if it has no job. A reversed value order (pale blue against deep orange) is a discord, useful for unease or artificial light.
- Keying does not give contrast. Text and state legibility still come from the value structure and measured pairs.

`tools/keying.mjs` implements the ring in OKLCH as a diagnostic and a starting-point generator:

```sh
node tools/keying.mjs templates/keying-audit.json   # which colors fall off the key's ring, and where they would sit
node tools/keying.mjs templates/keying-set.json     # mates for a key color at chosen hues
```

OKLCH, the 110° light pole, the tilt of 1 and every tolerance are project choices. Neither source specifies a space or a number. Treat the output as where to look, then judge the colors applied at real size.

## Limits

A teacher's studio rules, read through one modern interpreter, then approximated in a third color space. No study shows keyed palettes are preferred. The book's unseen parts may qualify these guides. Derge worked with pigment and flowers; screen gamut is lumpy, so a ring that fits at moderate chroma may not exist in sRGB at high chroma. The tool then offers two compromises: `nearestInGamut` keeps the key vivid and trims each mate only as far as it must, and `atSharedChroma` greys the whole family to a ring that fits. Prefer the first when the key color carries an identity.
