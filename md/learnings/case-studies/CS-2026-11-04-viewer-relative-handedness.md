---
id: CS-2026-11-04-viewer-relative-handedness
date: 2026-11-04
tools: [flow]
models: [nano-banana-pro, gem_pix_2]
tags: [conditioning, handedness, reference-sheets, prompting]
generation_log_row: CH24-JACKET-ANCHOR
status: published
public_slug: viewer-relative-handedness
---

# CS-2026-11-04: Viewer-relative handedness in conditioning prompts

## Question

Why do image models flip tattoos, missing sleeves, and other left/right garment details even when the anatomical wording in the prompt is correct?

## Setup

- Built a garment-only dress-form reference (front/rear panels) for a jacket with asymmetric damage: missing sleeve on one side, brand/patch on the other.
- Earlier full-body turnarounds described handed details anatomically only (“tattoo on his right neck”, “right sleeve dissolved”).
- Regenerated with dual wording: anatomical **and** viewer-relative (“on the VIEWER'S LEFT there is no sleeve”; “his right, which is the viewer's left in a frontal panel”).
- Tooling: Google Flow / Nano Banana Pro (`gem_pix_2`) via Flow CLI.

## Extraction

- Production plates (DCC when available): jacket anchor under prop references; turnaround candidates under character candidates.
- Publication figure: `md/learnings/media/CS-2026-11-04-viewer-relative-handedness/`
  - `fig01_handedness_diagram.svg` — frontal dress form, anatomical-only vs viewer-relative. Same comparison as `app/components/HandednessFigure.tsx`
  - Provenance: `md/learnings/media/CS-2026-11-04-viewer-relative-handedness/PROVENANCE.md`

## Outcome

- **Verdict:** keep (technique confirmed)
- Anatomical-only prompts repeatedly mirrored handed details across frontal panels and even contradicted themselves between a diptych’s two panels.
- Adding viewer-relative language, tied to the panel, corrected tattoo side and sleeve side on the first successful jacket plate.
- On a rear panel the mapping swaps: the viewer’s left is the body’s left. A diptych that says “viewer’s left” once contradicts itself.
- Downstream images conditioned on the corrected garment anchor stopped reproducing the flipped-side defects.

## Transferable lesson

Image models do not reliably share your mental model of “left” and “right” on a facing figure. For any asymmetric detail, say it twice: once in body terms, once in camera/viewer terms, and name the view. On a frontal panel the viewer’s left is the body’s right. On a rear panel the viewer’s left is the body’s left. Treat garment anchors as first-class references when wardrobe asymmetry matters more than full-body likeness.

## Figures

1. `fig01_handedness_diagram.svg` — Frontal dress form: anatomical-only lands on the viewer’s right; dual wording lands on the viewer’s left. Published rendering: `app/components/HandednessFigure.tsx`

## Related

- Topic: `md/learnings/topics/flow-conditioning.md`
- Sibling lesson (do not merge into this article): `md/learnings/case-studies/CS-2026-11-03-staging-divergence.md`
- Generation-log: `CH24-JACKET-ANCHOR`, stress rounds that failed on flipped tattoo/sleeve
- Public draft: `md/learnings/public-drafts/viewer-relative-handedness.md`
- Article: `content/articles/viewer-relative-handedness/index.mdx`
