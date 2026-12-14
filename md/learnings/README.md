# AI Image & Video Generation Learnings

Cross-cutting learnings from Google Flow and Higgsfield, optimized for transferable knowledge and public writing on [daylen.net](https://daylen.net).

> **Homes:** Production assets and shot logs live in the DCC workspace when available. This tree in `itme-day` is the **publish pipeline home**: case studies, topic notes, public drafts, and publication-safe stills that feed MDX articles under `content/articles/`.

```text
md/learnings/
├── README.md                 # this index + extraction SOP
├── templates/case-study.md   # copy for new case studies
├── case-studies/             # CS-YYYY-MM-DD-<slug>.md
├── topics/                   # evergreen notes
├── public-drafts/            # article outlines before MDX
└── media/<case-id>/          # publication-safe stills only
```

## Index

### Case studies

| ID                                                                                                   | Title                                              | Tools      | Status    |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------- | ---------- | --------- |
| [CS-2026-11-04-viewer-relative-handedness](case-studies/CS-2026-11-04-viewer-relative-handedness.md) | Viewer-relative handedness in conditioning prompts | flow       | published |
| [CS-2026-11-03-staging-divergence](case-studies/CS-2026-11-03-staging-divergence.md)                 | When the model ignores staging                     | flow       | published |
| [CS-2026-10-28-seedance-omni-reference](case-studies/CS-2026-10-28-seedance-omni-reference.md)       | Seedance 2.5 omni-reference execution              | higgsfield | published |

### Topics

- [Flow reference conditioning](topics/flow-conditioning.md)
- [Video QA with ffprobe / ffmpeg](topics/video-qa-ffprobe.md)
- [Higgsfield authorized runs](topics/higgsfield-authorized-runs.md)

### Public drafts / articles

| Draft                                                                     | Article slug                 | Case study        |
| ------------------------------------------------------------------------- | ---------------------------- | ----------------- |
| [viewer-relative-handedness](public-drafts/viewer-relative-handedness.md) | `viewer-relative-handedness` | CS-2026-11-04     |
| [check-the-blocking](public-drafts/check-the-blocking.md)                 | `check-the-blocking`         | CS-2026-11-03     |
| [prove-the-clip](public-drafts/prove-the-clip.md)                         | `prove-the-clip`             | CS-2026-10-28     |
| [person-and-place](public-drafts/person-and-place.md)                     | `person-and-place`           | CS-2026-10-28     |
| [reference-roles](public-drafts/reference-roles.md)                       | `reference-roles`            | flow conditioning |
| [two-plates-for-a-face](public-drafts/two-plates-for-a-face.md)           | `two-plates-for-a-face`      | flow conditioning |

---

## Extraction SOP (Flow + Higgsfield)

Cross-reference DCC `dcc-media-ops` for production routing when working in that repo. Never dump loose files at a workspace root.

### Google Flow

1. **Download** with Flow tooling (`flow-windows.exe` / flow-agent session) into semantic paths (`assets/img/...` or `assets/mp4/drafts/...` in DCC).
2. **QA stills for articles:** extract 2–4 frames with `ffmpeg` into `md/learnings/media/<case-id>/`.
3. **Verify video:** `ffprobe` landscape check (`width > height`) before citing publicly — see [video-qa-ffprobe](topics/video-qa-ffprobe.md).
4. **Provenance:** record Flow project ID and display title in case study metadata when available.

### Higgsfield (explicit authorization only)

1. Upload references: `media_upload` → PUT → `media_confirm`.
2. Preflight with `get_cost: true`.
3. Generate; wait with `jobs_wait`.
4. Download to drafts; run `ffprobe` / `ffmpeg` QA.
5. Optional: append to the Higgsfield generation ledger for hit-rate stats. The **case study** holds the human-readable lesson.

Browse existing account media when backfilling:

```text
Higgsfield MCP: show_generations (image|video) · show_medias (image|video)
```

### Publication hygiene

- Prefer cropped keyframes and side-by-side technique diagrams in git.
- Public posts should teach **technique**, not dump unreleased story beats or copyrighted source-adaptation masters, unless intentionally published.
- Strip generator watermarks in figures only when a clean export is already documented.

---

## Rituals

- **After a noteworthy gen** (pass or instructive fail): extract assets → optional production generation-log row → **case study if the lesson generalizes**.
- **Before a public draft:** check `topics/` for duplicates; merge incremental insights into the topic note.
- **Skills:** update procedural skills only when the learning changes the runbook; case studies hold narrative and evidence.
- **Promote:** tag case studies `ready` → draft in `public-drafts/` → port to `content/articles/<slug>/index.mdx`.
- **Check:** `npm test` runs `app/lib/learnings.test.ts`. A `published` study must name a slug whose article and public draft exist, and every figure file named in the study must sit in that study’s media folder.

## Case study template

Copy [`templates/case-study.md`](templates/case-study.md). Required sections: Question, Setup, Extraction, Outcome, Transferable lesson, Figures, Related.
