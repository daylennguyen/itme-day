---
id: CS-2026-11-03-staging-divergence
date: 2026-11-03
tools: [flow]
models: [veo, seedance-family]
tags: [staging, continuity, qc, video]
generation_log_row: SC03-VID-JUICER-SPOT-QC
status: published
public_slug: check-the-blocking
---

# CS-2026-11-03: When the model ignores staging

## Question

How do you catch a clip that looks “finished” but cannot carry the written beat?

## Setup

- Shooting script required a boss **standing** at a floor-to-ceiling mirror with a heavy weight in **each** hand, catching the hero in the reflection, then turning and dropping both weights.
- Generated exports instead staged the boss **seated** on a bench press curling a **single** dumbbell.
- Continuity pass compared script + scene extraction against locked passports and renders (authority order: script/extraction > locked passport > draft render).

## Extraction

- Production video exports lived under scene video folders (DCC juicer asset tree when available).
- Publication stills: `md/learnings/media/CS-2026-11-03-staging-divergence/`
  - `fig01_staging_divergence.jpg` — script staging vs model output teaching diagram
  - `fig02_two_pass_flow.jpg` — preventive pattern: environment + blocking plates before generative video
  - Provenance: `md/learnings/media/CS-2026-11-03-staging-divergence/PROVENANCE.md`

## Outcome

- **Verdict:** reject (staging miss) — clip superseded
- High resolution and clean encoding do not rescue a wrong pose graph.
- The seated single-dumbbell take cannot deliver the mirror-lock or dual-drop beat as cut.
- Logged as QC finding rather than a “pretty but keep” select.

## Transferable lesson

Before you polish, check **blocking against the script beat**: standing vs seated, prop count, eyeline, and the action that unlocks the next cut. Pair generative video with a spatial ground truth (previs / blocking plate / two-pass environment) when the cut depends on geography.

## Figures

1. `fig01_staging_divergence.jpg` — Script vs model staging miss
2. `fig02_two_pass_flow.jpg` — Two-pass grounding before generation

## Related

- Topic: `md/learnings/topics/flow-conditioning.md`
- Topic: `md/learnings/topics/video-qa-ffprobe.md`
- Generation-log: `SC03-VID-JUICER-SPOT-QC`, two-pass grounded entries `SC00-SH01` / `SC00-SH02` v3
- Public draft: `md/learnings/public-drafts/check-the-blocking.md`
- Article: `content/articles/check-the-blocking/index.mdx`
