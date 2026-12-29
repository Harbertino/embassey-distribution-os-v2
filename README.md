# Embassey Distribution OS

GitHub-repo rebuild of the Embassey Social Command Centre as an installable PWA.
Zero-stack philosophy: free tiers only until revenue receipts justify paid tiers.

**Owner:** Harbert Izuchukwu Onyedeke (AI CHIEF PRIEST), Embassey Group of Companies, Oshodi, Lagos.
**Philosophy:** AI does not pay you; value does.
**Gate that never moves:** exact-text approval before any post/send/schedule. Auto-send OFF.

## Architecture (zero-stack)

| Layer | Choice | Why |
|---|---|---|
| Repo | GitHub (private) | Source of truth, Actions CI |
| Frontend/PWA | Static HTML/CSS/JS, no build step | Cloudflare Pages free, installable on Windows/Android/iPhone, data-light |
| Hosting | Cloudflare Pages (production) | Free, commercial use allowed; Vercel Hobby is non-commercial only — previews only |
| Backend/DB/Auth/Storage | Supabase free tier | Postgres + RLS + Auth + Storage; pause-after-inactivity trap documented |
| Edge/cron | Cloudflare Workers + Cron Triggers (free) | Sweeps, webhooks, adapter calls |
| Desktop | Tauri wrapper later (Phase 3) | Windows installer via GitHub Actions; unsigned SmartScreen trap documented |
| Payments | Bachs (existing) | No duplicate gateway; OS attributes, Bachs collects |

## Run locally
```bash
python3 -m http.server 8080 --directory .
# open http://localhost:8080
```
No build, no dependencies. Works offline after first load (service worker shell cache).

## Deploy (owner word required per step)
1. Create private GitHub repo, push this folder.
2. Supabase: create free project, run `supabase/schema.sql`, enable RLS (schema does), create owner user.
3. Copy `.env.example` values into Cloudflare Pages env vars. **Never commit secrets.** Anon key is public-by-design only with RLS on; service-role key never leaves server env.
4. Cloudflare Pages: connect repo, build command = none, output dir = `.`
5. Install PWA: browser menu → Install app (Windows/Android); iPhone Safari → Share → Add to Home Screen.
6. Wire connectors one by one (see `docs/CONNECTORS.md`), each closing only with a recorded receipt.

## Status honesty
This package is the parity scaffold + spec + schema. It is NOT yet the full live system:
data migration from the Muse Space, connector wiring, and Tauri packaging are gated steps
in `docs/PARITY.md` and `docs/ROADMAP.md`. Scores: internal daily-use readiness is earned
in the Space; commercial readiness requires paid receipts, leads, and a clean week — code cannot manufacture those.
