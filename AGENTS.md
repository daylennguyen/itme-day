# AGENTS.md — itme.day

Agent notes for the personal site (itme.day). Vite + React Router 8 (framework mode, `ssr: false` + prerender), TypeScript (strict), Tailwind 4, GSAP + ScrollTrigger, Lenis.

## Layout

| Path                                                    | Role                                                                                |
| ------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `app/routes.ts`                                         | Route table; every route is prerendered (see `react-router.config.ts`)              |
| `app/routes/`                                           | Route modules (`loader` runs at build time, `meta` sets SEO)                        |
| `app/components/`                                       | UI components                                                                       |
| `app/motion/`                                           | `MotionProvider` (Lenis driven by `gsap.ticker`), presets, `Reveal`, `SplitHeading` |
| `app/components/SkyBackground.tsx`                      | Site background on every page: scroll-driven cloud sky, day/night by theme          |
| `app/components/ui/background-beams-with-collision.tsx` | Scroll-driven light beams that fall to the page bottom and burst                    |
| `content/articles/<slug>/index.mdx`                     | Published MDX articles                                                              |
| `api/subscribe.ts`                                      | Vercel Function for the newsletter (Resend)                                         |

## Rules

- No autoplaying video anywhere. The sky background only moves with scroll, so it stays on under reduced motion (Windows with animations off reports reduced motion).
- Lenis smooth scrolling also stays on under reduced motion (`respectReducedMotion: false`); it only follows the reader's input.
- Every animation needs a reduced-motion version (`gsap.matchMedia` with `REDUCED_MOTION_QUERY`).
- Pages must render fully in the prerendered HTML; read browser-only state (search params, media queries) after hydration.
- No analytics.
- Keep the purple + glass look.
- `npm run lint`, `npm run typecheck`, `npm test` and `npm run build` must pass before a PR.

## Learnings → articles

Canonical capture for AI image/video generation learnings lives under [`md/learnings/`](md/learnings/README.md).

| Path                           | Role                                 |
| ------------------------------ | ------------------------------------ |
| `md/learnings/case-studies/`   | One experiment or insight            |
| `md/learnings/topics/`         | Evergreen notes                      |
| `md/learnings/public-drafts/`  | Article outline before MDX           |
| `md/learnings/media/`          | Publication-safe stills and diagrams |
| `content/articles/*/index.mdx` | Published MDX articles               |

### Rituals

1. After a noteworthy Flow or Higgsfield generation: extract → case study if the lesson generalizes.
2. Before drafting publicly: check `md/learnings/topics/` for duplicates.
3. Promote with: case study `status: ready` → `public-drafts/<slug>.md` → `content/articles/<slug>/index.mdx`.
4. Extraction SOP (Flow + Higgsfield, ffprobe/ffmpeg): see [`md/learnings/README.md`](md/learnings/README.md).
5. `app/lib/learnings.test.ts` checks the index: a `published` case study points at a real article and public draft, and figure files named in the study exist.

Production shot logs and locked plates may also exist in the separate DCC workspace; do not invent DCC paths here. Cross-link by generation-log row ID in case study frontmatter when known.

## Articles

Articles are MDX under `content/articles/*/index.mdx`, discovered by `app/lib/articles.ts` and added to the prerender list automatically. Each exports `article` (`title`, `description`, `author`, `date`, optional `tags` and `thumbnail`) and wraps its body in `ArticleLayout`.
