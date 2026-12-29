# Roadmap — receipt-gated, step by step, no rushing, no skipping

## Phase 0 — Repo (this package)
- [ ] Private GitHub repo created, package pushed, README read back on GitHub
- [ ] Branch protection + secret scanning on

## Phase 1 — PWA shell live (zero-stack)
- [ ] Supabase free project + schema.sql + RLS verified + owner login
- [ ] Cloudflare Pages deploy, custom domain decision, PWA install verified Windows/Android/iPhone
- [ ] Email-capture download/install link page (device-aware) — lead magnet, opt-in only

## Phase 2 — Data + connectors parity
- [x] Migrate Space data (PARTIAL 28 Dec: pipeline 155/211, Drive 1264/1265; inbox/mailbox pending Space export) (pipeline, queue, inbox, mailbox, drive index 9 folders, creative) with counts reconciled, duplicates 0
- [x] Connector health board live in Supabase (12/16 live); Publisher read → schedule → permalink receipts; GBP OAuth → reviews/posts/performance; Drive OAuth allowlist; LLM adapters; Bachs attribution
- [ ] Daily crons on Cloudflare Workers (seed/adapters/creative/Moses/gate/report, inbox sweep, viral weekly, website sweep)
- [ ] E2E test: draft → creative → batch-25 approval → schedule → live permalink → lead → Bachs receipt

## Phase 3 — Desktop + commercial
- [ ] Tauri Windows installer via GitHub Actions (signing decision; SmartScreen honesty)
- [ ] Pilot: 3–5 paying creators/coaches/schools, setup + monthly, DIY course for non-subscribers
- [ ] Commercial gates: paid cash loop, approval queue <30, App Review, Netlify owning account, backup restore test, sellable cohort, clean week, testimonial from paying system customer

## Traps named upfront
- Vercel Hobby = non-commercial → production on Cloudflare Pages free.
- Supabase free projects pause after inactivity → keep-alive cron + restore runbook.
- Unsigned Tauri = SmartScreen warning → signing cert is a paid decision for owner.
- Meta App Review for pages_messaging; personal-profile API posting impossible (copy packs).
- WhatsApp Channel has no official broadcast API → draft-paste only.
