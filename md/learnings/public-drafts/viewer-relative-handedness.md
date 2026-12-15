# Public draft: Viewer-relative handedness

- **Slug:** `viewer-relative-handedness`
- **Case study:** `CS-2026-11-04-viewer-relative-handedness`
- **Status:** ported to MDX

## Title

Say left twice: viewer-relative handedness in AI image prompts

## Lede

When a jacket is missing a sleeve, or a tattoo must sit on one side of the neck, “his right” is not enough. On a front view, his right is the viewer’s left, and a back view swaps that mapping.

## Outline

1. Hook: the reference came back mirrored, including between panels of one sheet.
2. What failed: anatomical-only language. “Right” often means the right side of the picture.
3. Figure: frontal dress form, missing sleeve and tattoo on the wrong side, then the correct side.
4. What worked: name both coordinates and name the view. Quote the prompt sentence.
5. Rear view: viewer’s left is his left. Say which view.
6. Garment-only dress form as the reference once the jacket is the thing that must hold.
7. Close: pretty pixels do not fix a mirrored sleeve.

The two-pass grounding diagram belongs to `CS-2026-11-03-staging-divergence`. Leave it out of this article.

## Figure

The published figure is `app/components/HandednessFigure.tsx`. The archive drawing is `md/learnings/media/CS-2026-11-04-viewer-relative-handedness/fig01_handedness_diagram.svg`.

Caption: Front view of the dress form. His right is the viewer’s left. Anatomical-only wording put the missing sleeve and the tattoo on the viewer’s right.

## Pull quotes

- “Say the side twice, and say which view.”
- “Pretty pixels do not fix a mirrored sleeve.”

## Voice notes

First person, same register as the Gobby article. Plain words: reference image, front view, back view. Technique-first; no unreleased story-beat spoilers. Do not publish the production jacket plates.
