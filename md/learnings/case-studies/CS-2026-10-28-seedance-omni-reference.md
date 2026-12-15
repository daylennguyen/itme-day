---
id: CS-2026-10-28-seedance-omni-reference
date: 2026-10-28
tools: [higgsfield]
models: [seedance_2_5]
tags: [video, omni-reference, qa, execution-runbook]
generation_log_row: null
status: published
public_slug: prove-the-clip
---

# CS-2026-10-28: Seedance 2.5 omni-reference execution

## Question

What is the reliable end-to-end path to run Seedance 2.5 with multiple image references on Higgsfield, then prove the clip is usable?

## Setup

- Model: `seedance_2_5`, mode `omni_reference`
- Typical draft settings: ~10s, `480p`, `aspect_ratio: 16:9`, `generate_audio: true`
- References: character / location plates uploaded via Higgsfield media pipeline
- Authorization rule: only when the user explicitly names Higgsfield (default remains Google Flow)

## Extraction

Pulled from the live Higgsfield account during learnings backfill:

| Artifact                | Source                                                      |
| ----------------------- | ----------------------------------------------------------- |
| `ref_upload_sample.jpg` | Uploaded media `0985ca2b-28dd-4891-81ab-9180e1ea8f1b`       |
| `fig02_frame_01s.jpg`   | ffmpeg @ 1s from job `208692fb-1b52-4329-a4f8-2208f48f16c4` |
| `fig03_frame_02_5s.jpg` | ffmpeg @ 2.5s                                               |
| `fig04_frame_04_5s.jpg` | ffmpeg @ 4.5s                                               |

Paths: `md/learnings/media/CS-2026-10-28-seedance-omni-reference/`

**QA:** `ffprobe` → `854,480` landscape, AAC stereo, duration ~9.0s.

## Outcome

- **Verdict:** keep (runbook)
- Upload → confirm → `get_cost: true` preflight → generate → `jobs_wait` → download → `ffprobe`/`ffmpeg` is a complete loop.
- Draft 480p landscape clips are good enough for motion QA frames without committing finals.
- Optional Higgsfield generation ledger holds hit-rate stats; this case study holds the readable lesson.

## Transferable lesson

Treat video generation as an ops pipeline, not a single prompt. Cost-preflight before spend, verify aspect ratio before you argue about performance, and extract fixed-timestamp frames so “keep vs reject” is grounded in pixels you can re-open later.

## Figures

1. `fig01_clip_checks.svg` — public checklist: cost, landscape frame, fixed timestamps. Published rendering: `app/components/ClipChecks.tsx`
2. `ref_upload_sample.jpg` — internal reference upload, not used in the article
3. `fig02_frame_01s.jpg` / `fig03_frame_02_5s.jpg` / `fig04_frame_04_5s.jpg` — internal QA stills from one Seedance take, not used in the article

## Related

- Topic: `md/learnings/topics/higgsfield-authorized-runs.md`
- Topic: `md/learnings/topics/video-qa-ffprobe.md`
- Provenance: `md/learnings/media/CS-2026-10-28-seedance-omni-reference/PROVENANCE.md`
- Public draft: `md/learnings/public-drafts/prove-the-clip.md`
- Article: `content/articles/prove-the-clip/index.mdx`
- Article: `content/articles/person-and-place/index.mdx`
