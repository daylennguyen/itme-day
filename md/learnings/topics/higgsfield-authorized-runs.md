# Higgsfield Authorized Runs

Higgsfield is **opt-in only**. Do not call Higgsfield tools unless the user explicitly names Higgsfield. Default image/video generation stays on Google Flow.

## When authorized

1. Upload references: `media_upload` → PUT bytes to presigned URL → `media_confirm`.
2. Cost preflight: call `generate_video` / `generate_image` with `get_cost: true` before spending credits.
3. Run generation; poll with `jobs_wait` (timeout ≤ 15s per call).
4. Download the result to production drafts (DCC: `assets/mp4/drafts/` or `assets/img/Draft Reference Sheets/`).
5. Run `ffprobe` / `ffmpeg` QA per `video-qa-ffprobe.md`.
6. Log the outcome: case study if the lesson generalizes; optional Higgsfield generation ledger for hit-rate stats.

## Seedance 2.5 (omni_reference) sketch

Typical params when authorized: `model: seedance_2_5`, `mode: omni_reference`, landscape `aspect_ratio: 16:9`, draft exploration often `480p` / ~10s, `generate_audio` as needed, reference medias under `image_references`.

## Related

- Case study: `CS-2026-10-28-seedance-omni-reference`
- Extraction SOP in `md/learnings/README.md`
