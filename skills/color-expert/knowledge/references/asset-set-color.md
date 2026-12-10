# Coloring a set of 3D models

Project method, written 2026-12-09. Art direction for giving base colors to a group of models or props so they read as one world. Studio practice and project judgment, not research. Read `knowledge/references/palette-craft.md` first. For the renderer's color pipeline (working space, view transform, texture encoding) use `blender-color`; for why light does what it does, `dimensional-light-color`. Those explain the pipeline; this note is about choosing the colors.

## Think in materials, not in objects

A set looks like a family when the same few materials recur, not when each object is colored well on its own.

1. **Write the material list before coloring anything.** Typically 8–14 materials for a whole diorama: two or three structural (wood, metal, plaster), two or three "painted" family colors, a few naturals (foliage, food, skin), one or two lights, and the environment. Every part of every model is assigned one of these.
2. **Same material, same color, everywhere.** The stall frame and the signpost are the same wood. Allow at most a light, mid and dark step of a material, and use the steps to separate touching parts.
3. **Repeat each family color on at least three objects** in different amounts: large on one, medium on another, a detail on a third. A color that appears once looks like it wandered in from another set.

## The scene comes first

- **Set the environment's value and hue before the props.** Ground, wall and sky are the largest areas. Decide whether props are lighter than the environment (night, interiors) or darker (snow, sky), then keep every prop on its side of that line with a clear gap. Give the environment a hue of its own that the props do not use; it then separates them without needing darkness alone.
- **Keep the environment alive.** A dark backdrop still wants visible hue and a value step between ground, wall and sky. Greying it to make props "pop" flattens the atmosphere the scene is for.
- **Plan the light, because base color is not final color.** A warm key light lifts reds, oranges and yellows and dulls blues and greens. Pick cool base colors a little stronger and lighter than they should finally look, and warm ones a little calmer. Under colored light, the difference between materials matters more than their exact hue.

## Focal budget

- Rank the objects: one hero, one or two secondaries, the rest support. Only the hero gets the strongest chroma and the largest value contrast against the environment. Secondaries get one of the two.
- Support props are mid-value, lower chroma, and built mostly from the structural materials with a small touch of a family color.
- Light sources and emissives are the brightest things in the frame. Nothing merely painted should be lighter than the glow, or the glow stops reading as light.
- When two adjacent support props merge, separate them by value step or by swapping which family color they carry. Do not solve it by desaturating the hero.

## Base color values that survive rendering

- Keep base colors off the extremes: roughly sRGB 30–240 per channel for non-metals. Pure black cannot receive light; pure white cannot show a highlight or a tint.
- Leave headroom: shading will supply the darks and the light will supply the brights. Flat-shaded and low-poly work wants base colors nearer the middle, with more saturation than feels safe as a swatch, since faces turning from the light lose chroma.
- Dark objects stay readable by being dark and colored (a deep indigo tyre), not neutral black.
- Emissive parts: give the base color and the emission color separately, and say which is which.
- State the convention with the values: sRGB hex for a base-color input, which the renderer linearises. Do not hand over values without saying so.

## Readability checks

- **Thumbnail:** at the smallest size the set will be seen, can each prop be told from its neighbours and from the ground?
- **Greyscale:** three or four value groups, environment distinct from props, hero distinct from support.
- **Silhouette parts:** the part that defines the outline (awning, canopy, body) carries the object's main color. Small interior parts take the detail colors.
- **Touching parts** differ in value, not only in hue.

## Deliver

A material table (name, hex, role, where it recurs), then the per-part assignment that references it, the hero ranking, the intended light, and emissive notes. A flat 2D preview is a color study only. Say that the lit result is unverified until rendered, and if a renderer is available, render it and look.
