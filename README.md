# itme.day

Daylen Nguyen's portfolio. Vite + React Router 8 (prerendered, no server), TypeScript, Tailwind 4, GSAP + ScrollTrigger, Lenis.

## Develop

```sh
npm install
cp .env.example .env   # optional: Steam and Resend keys
npm run dev
```

| Script              | What it does                                             |
| ------------------- | -------------------------------------------------------- |
| `npm run dev`       | Dev server                                               |
| `npm run build`     | Prerender every page into `build/client`                 |
| `npm run preview`   | Serve `build/client` the way Vercel does (404s included) |
| `npm run lint`      | Biome                                                    |
| `npm run typecheck` | Route typegen + `tsc`                                    |
| `npm test`          | Vitest                                                   |
| `npm run test:e2e`  | Playwright smoke test against the built site             |

## Hero video

The home page background is a scroll-scrubbed clip: an MP4 on desktop, a 180-frame WebP sequence on phones, and a still for reduced motion or Save-Data. It never autoplays. To replace the clip:

```sh
scripts/encode-hero.sh path/to/clip.mp4
```

## Deploy (Vercel)

`vercel.json` builds with `npm run build` and serves `build/client`; `api/subscribe.ts` is the only function.

Environment variables: `RESEND_API_KEY`, `RESEND_FROM`, `STEAM_WEB_API_KEY`, `STEAM_ID`, and optionally `VITE_SITE_URL`.

Steam stats are fetched at build time. `.github/workflows/daily-rebuild.yml` calls a Vercel deploy hook once a day; add the hook URL as the repo secret `VERCEL_DEPLOY_HOOK_URL`.

See `AGENTS.md` for the content pipeline and project rules.
