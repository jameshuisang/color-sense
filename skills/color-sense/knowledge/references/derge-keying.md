# Keying: colors that help each other (Wana Derge)

From Wana Derge, *Color, Form and Composition* (1966), read in full; `(p. N)` is the PDF page of the archive.org scan. The book's one principle: use together only colors and forms that help each other (p. 23). Colors help each other only when they are of about the same **vitality**. A group like that is a **key**. The book refuses to define vitality (p. 22) and gives six guides for seeing it.

## Check a set of hues in this order

1. **Nothing looks thin, thick or crude.** If one color does, the set is not keyed and both colors are being harmed. This holds for vivid and for greyed sets alike (p. 24).
2. **Every color differs in hue.** A slight difference is enough if each reads as bluer, redder or yellower than the others (p. 25). Why: a blue alone is "just a blue"; beside a violet blue it becomes a green blue (p. 24). A light and a dark of the *same* hue always harm each other (p. 24).
3. **Green yellow is the lightest color** (p. 24).
4. **Where blue is visible in the colors, the bluer one is darker** (p. 24).
5. **Where it is not, the yellower one is lighter** (p. 24).
6. **Purity is about equal.** Lean on this one when blueness and yellowness are hard to rank (p. 25). Equal purity alone is not enough: two equally pure colors far apart in darkness still do not key.

When 4 and 5 disagree, **4 wins** (p. 25). A green blue and a violet blue of equal blueness: the green blue is lighter (p. 25).

Judge purity per hue, not on one scale: a blue cannot be as gay as a red, so each is judged against what its hue can be (p. 25). Judge everything by comparison, and re-check earlier choices each time a color is added (p. 22). Be strictest with colors close in kind, such as two yellows or two greens: the closer they are, the more they harm each other out of key (p. 30).

## How big the value step is

- **Cool colors:** the bluer one only *slightly* darker (p. 26).
- **Warm colors** (red violet through yellow orange): make the step *obvious*. Why: they are conspicuous, and a change of light or position otherwise throws them out of key (p. 26).
- **Two colors only:** choose two close in value and in hue (p. 31). Two warm colors need affinity: violet red with orange red, not violet red with orange (p. 26).

## Same hue, lighter and darker

The book forbids it among keyed colors. When the work needs it anyway (ramps, shading, states), **add blue as the color darkens and red or yellow as it lightens** (p. 26). The one exception: lights and darks of the same grey (p. 27).

## Neutrals and grounds

- Greys are the best grounds: they have affinity with every color and hold vivid colors back from harshness (p. 27). Between two greys or a grey and a tan, bluer is darker and yellower is lighter (p. 27). Keep a grey neutral; a green grey must not slide into a grey green (p. 27).
- **White ground:** it darkens and dulls what sits on it. Choose colors more vital than seems necessary; medium keys go characterless on white (pp. 28–29).
- **Black ground:** it takes every hue but cuts its strength. Use much stronger colors than expected (p. 29).
- **Brown ground:** it absorbs vitality. Avoid it where color matters; brown belongs only to very dark greyed keys (p. 28).
- White placed among colors looks hard and breaks the sequence. Scatter it through the composition to subordinate it (p. 29).

## Arranging keyed colors

- **No accents.** "We do not accent at all. Instead, we build to a climax within the key" (p. 30). A group that needs a dash of red to liven it is out of key or badly arranged, and the red adds confusion (p. 27).
- **Bloom.** Order colors from darker and bluer to lighter and yellower, and let reds and oranges be the climax (pp. 27, 31). A jump from dark to light or warm to cool and back draws the eye to that spot; do it only on purpose (p. 31).
- **More of one, less of a second, still less of the rest** (p. 59).
- Colors with no shared red, blue or yellow stand apart. Tie them with a small amount of an in-between color (pp. 30–31). Colors that clash side by side can share a composition at a distance or with intermediates between them (p. 30).
- A small area looks darker than a large one of the same color (p. 31). A small patch darker than a dark ground reads as a hole (p. 31).

## Composition

Keying is the first composition principle: colors out of key break the structure down (p. 67). The rest are in `knowledge/references/composition.md`.

## The tool, and where this skill departs from the book

`tools/keying.mjs` implements Peter Donahue's model of the guides (Color Nerd, 2026): a tilted ring in OKLCH, equal chroma, lightness rising toward hue 110° and falling toward violet blue. The ring, the color space and every number are the project's, not Derge's.

```sh
node tools/keying.mjs templates/keying-audit.json   # which colors break the value order or leave the ring
node tools/keying.mjs templates/keying-set.json     # starting mates for one color at chosen hues
```

Trust its `inversions` output: that is guides 3–5 directly. Treat the rest as a place to look, for three reasons. The tool uses one slope everywhere, where the book wants slight steps among cool colors and obvious ones among warm. It uses one chroma, where the book judges purity per hue. It labels excess chroma "crude", where the book's plate shows crudeness coming from a reversed value order (p. 43).

This skill departs from the book in two places, both for function. Text, borders and state ramps need same-hue steps: build them with the hue shift above. A control or a status signal must separate from its surroundings, so UI may carry one out-of-key color for that job. Brand casts, illustration and prop families get no such exemption: build the climax inside the key.

The swatches in the scan are aged print; do not sample them. No study shows keyed palettes are preferred.
