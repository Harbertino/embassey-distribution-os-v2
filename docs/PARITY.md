# Parity Spec — Muse Space → GitHub PWA

Source of truth for behaviour: Embassey Social Command Centre Space (28 Dec 2026 state).
Rule: rebuild loses nothing — copy, features, journey, gates. Preview before deploy.

## Navigation
- Five doors: Today, Matrix, Inbox, Approvals, More. Home (Today) has NO Back button.
- Deeper screens: sticky trail — Back (named destination, exact previous spot incl. scroll/filter/selection), Home, breadcrumbs, Forward, History.
- Long pages: Previous-section / Back-to-top (% scrolled) / Next-section dock.
- Sequential views (posts, conversations, approval batches, Drive assets, mailbox envelopes): Previous/Next + position count. Escape closes sheets, focus returns.
- Mobile-first, full-width list rows (not squeezed cards), 44px touch targets, 0 horizontal overflow at 390px.

## Sections (all must exist)
1. **Today** — greeting, empire-at-a-glance, decisions first, partition strip (Facebook/Google/Website/Other with logos/icons, minimal text), engine doors, honest score strip.
2. **Matrix (Post Directory & Schedule)** — posts FIRST (never Website card on top); filters Generated/Scheduled/Live, search title/Page/originator; destination, cadence, originator/source, status; tap → full-post sheet (media gallery, full exact text, word count, copy, attach ≤25MB or hosted link); capped 25/destination + Show more; needs-media filter.
3. **Approvals** — batch 25 max end-to-end (list, selection, review sheet, one batched call); smart batches by date/media/division; exact text + exact visual together; media gate (QA-passed media or explicit text-only waiver); no-text never approves; duplicate sweep (same-destination exact repeats removed, cross-destination deliberate distribution kept); never re-import imported/scheduled.
4. **Inbox — three doors only** — Facebook (7 Pages DMs+comments), Google (reviews+listing updates, ONE category, verified badge per listing, never split), Website (articles/link chats/payments; comments honestly not-connected). Other platforms behind honest notice, never leaking into Website inbox. AI drafts, exact-text send, auto-send OFF, escalation locks money/complaints/personal.
5. **Channels/Sections partitions** — Facebook Pages (7), Google Business Pages (4 in one partition), Website/Blog (all 38 projects inside Website: Vercel/Netlify/Lovable grouped by host, search/filter, tap-to-open; no standalone Vercel/Netlify dashboard anywhere), Other. Central analytics brief + per-section detail/control/post/reply. Animated door-cards, every card hyperlinks in a seamless loop.
6. **Calendar** — schedule view, per-Page 14-day gap list, confirmation panels for imports.
7. **Feed In** — bulk paste `---POST---`, .txt/.md/.json upload, source tags, duplicate preview held out before import.
8. **Agent Mailbox** — shared queue (not email): 17 nodes (Agent IDAN + 12 AI Employees + Gemini/OpenRouter-free/Cloudflare/Groq adapters), topics/priority/source/evidence/gate/idempotency/TTL/dead-letter, claim/ack receipts, role allowlists, wrong-lane refusal, free-training/spend/publish/send/delete/credential parking, secrets refused, auto-send enable refused server-side. Daily rhythm 08:09 seed, 09:09 adapters, 10:09 creative, 16:09 Moses review, 20:05 gate pack, 20:09 report (Africa/Lagos).
9. **Creative Pipeline (Cleo)** — every draft auto-creates media.brief; poster 4:5 / thumbnail 1:1 / reel cover 9:16, dark-navy/gold editorial, real Harbert portrait rotation (no consecutive repeat, likeness guard, faces unaltered), hook ≤6 words, division colour, AI CHIEF PRIEST tag, emblem seated on badge (never bare, never redrawn); Moses QA ≥95 attaches, below parks; honestly labelled template-rendered.
10. **Drive Library** — ONLY the 9 owner-shared folders (allowlist enforced server-side; entire-Drive pull impossible); scroll folders, thumbnails, search/kind/division/folder filters, pagination 60/page; owner standing authorization (non-sensitive ready to use); sensitive identity/keys/bank material restricted, no preview; attach only approved+QA-passed.
11. **Latest AI News** — research AI/tech/automation/agents/LLM/future-of-work, primary sources, personal voice, platform-specific sharp-hook thumbnail (headshot crop + AI CHIEF PRIEST tag + company logo), immediate-push queue behind exact approval.
12. **Viral Winners Engine** — research viral winners ranked by observed popularity, reverse-engineer structure (never words/script/visuals/music), redevelop original in AI CHIEF PRIEST voice, plan Page/slot, Approvals batch 25, repurpose only after approval; winner researched once ever; manual link capture; weekly Mon 09:09 sweep.
13. **Intelligence / SEO-AEO-GEO** — keyword clusters → mailbox briefs → drafts → QA → approval → schedule → permalink/UTM receipts → weekly feedback. Not claimed automated until proven end-to-end.
14. **Funnel/Convert** — keyword funnel to CRM, offer ladder, cohorts/webinar, referrals; Bachs collects, OS attributes (EMB codes).
15. **Automate/Governance** — rules, 30-rule code, audit log, backups + restore test gate.
16. **Launch QA** — 19 sections scored live, evidence rubrics with hard caps, 8 launch gates closing only with written receipts, re-run + copy report.
17. **Distribution — Rule the Game** — E2E checks, expert findings, 12 connections each with one job, 30-60-90 moves with proof metrics + receipt tracker.
18. **Pro Audit** — projects scored 8 dimensions, worst-first P0/P1, next gate, evidence.
19. **Export App** — this package's plan, inventory, receipt checklist.

## Data invariants
- EMBASSEY double S. Academy never omitted from division lists. Five divisions always.
- Locked prices only; Month 1 no selling; no free training (Ada); Max ₦0.
- Exact credential titles only (Trainer Skills Assessment, never Google Certified Trainer); SkillStack 44; no invented proof/metrics/testimonials; VERIFIED/OWNER-SUPPLIED/ESTIMATE/UNVERIFIED/RESTRICTED labels.
- DLCD figures never double-counted (140 + 160 = 300 attendance instances, not unique people).
- Mentor material re-engineered without public naming; faces unaltered; mother alive, honour in life.
- Secrets: Secure Vault / server env only, never chat/repo/logs. API keys per connector in `docs/CONNECTORS.md`.

## Performance budgets
- Summary-first loading; heavy tabs load on open; server pagination/search (Drive, Mailbox 60/page); Matrix 25/destination; Approvals 25/batch; 60s top-level cache; data-light first (video ≤6MB light cut).
