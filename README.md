# itme.day

> **Source of truth:** `daylennguyen/daylen-net` is the canonical codebase for itme.day. Do not develop here. Vercel project `daylen-net` deploys its `main` to itme.day and daylen.net. This repo (`itme-day`) is a legacy mirror and takes no new work. The previous Next.js site lives on branch `backup/old-site`.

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

## Hero

Every page's background is a WebGL cloud shader (`app/components/ui/cloud-shader.tsx`, based on Aceternity UI's cloud-shader). Scroll progress drives the clouds, so nothing moves unless the reader scrolls; day (light theme) and starry night (dark theme) colours are set in `app/components/SkyBackground.tsx`.

## Deploy (Vercel)

`vercel.json` builds with `npm run build` and serves `build/client`; `api/subscribe.ts` is the only function.

Environment variables: `RESEND_API_KEY`, `RESEND_FROM`, `STEAM_WEB_API_KEY`, `STEAM_ID`, and optionally `VITE_SITE_URL`.

Steam stats are fetched at build time. `.github/workflows/daily-rebuild.yml` calls a Vercel deploy hook once a day; add the hook URL as the repo secret `VERCEL_DEPLOY_HOOK_URL`.

See `AGENTS.md` for the content pipeline and project rules.
