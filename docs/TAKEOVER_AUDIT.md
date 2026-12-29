# V2 Takeover Audit — Phase 1 Baseline

**Date:** 29 December 2026  
**Repository:** Harbertino/embassey-distribution-os-v2  
**Branch:** audit/phase-1-baseline  
**Scope:** Read-only baseline review. No production data or live configuration changed.

## Executive decision

V2 is the stronger engineering source of truth, but it is not yet release-ready. Preserve the current production Worker and Supabase data while V2 is repaired on an isolated branch. Do not deploy V2 or apply schema migrations until P0 items are closed and verified.

## Verified baseline

- Static HTML/CSS/vanilla JS PWA; no root package manifest or lockfile.
- `src/app.js` is approximately 3,885 lines / 361 KB.
- Prompt library, Supabase schemas, documentation and Node test files exist.
- Tauri scaffolding exists; a completed desktop build is not evidenced.
- `src/config.js` contains a Supabase anon/publishable key. This is public by design only if RLS is correct; it is not a service-role key.
- `docs/API.md` specifies authenticated Supabase REST injection and awaiting-only drafts. No public unauthenticated webhook is specified.
- `docs/ROADMAP.md` marks daily crons and end-to-end proof incomplete.
- Cloudflare account inspection found no Pages projects. The existing Worker `embassey-distribution-os` exists, but V2 is not evidenced as deployed. Do not overwrite that Worker.

## P0 — release blockers

### 1. PWA asset integrity
- `index.html` references `public/icons/icon-192.png` and `public/icons/apple-touch-icon.png`.
- `manifest.webmanifest` references `icon-192.png`, `icon-512.png` and `maskable-512.png`.
- The recursive repository tree currently contains only `public/icons/icon.svg`.
- `sw.js` precaches the missing PNG paths with `cache.addAll(SHELL)`. A missing resource can reject the install event and prevent service-worker installation.
- `sw.js` omits `src/prompts.js` although `index.html` loads it. Offline completeness is not established.

**Required fix:** add valid icon assets or update all references; include all required shell scripts (including prompts.js) in the cache; add an asset-integrity test.

### 2. No reproducible CI/test command
- No `package.json`, lockfile, or `.github/workflows/` directory appears in the repository tree.
- Tests document individual commands such as `node tests/gates.test.mjs`, but no CI workflow proves the full suite runs on every push/PR.
- Existing tests are mainly static/pure-logic assertions; they do not prove browser journeys, live RLS behaviour or connector delivery.

**Required fix:** add a dependency-free Node test runner and GitHub Actions workflow; run every test file and add syntax/asset checks. Add browser/E2E tests separately.

### 3. Supabase production parity is unproven
- README describes this repository as a parity scaffold/spec/schema, not the complete live system.
- Multiple historical schema versions exist. Applying them sequentially or to production without a migration map is unsafe.
- The app binds directly to Supabase REST and stores session material in browser localStorage. This is an XSS threat-model consideration, not proof of compromise.
- RLS policies, helper functions and role assignments require live verification.

**Required fix:** inventory production schema, migration history, RLS, roles and row counts first. Build a non-destructive migration plan and staging project. Never use service-role credentials in browser code or ChatGPT.

## P1 — functional and architecture work

1. Verify all parity sections against route rendering and actual data hydration; a visible label is not proof of functionality.
2. Independently verify connector states. `docs/CONNECTORS.md` is a project record, not a live health receipt.
3. Reconcile channel IDs across docs, seed data and DB. Example: API docs use `fb-nerdc-lesson-planner`; seed data uses `fb-nerdc`. Confirm canonical IDs before imports.
4. Verify injection contract: authorised owner/operator token, RLS, stable `external_ref`, idempotency, batch cap 25 and `status=awaiting` only.
5. If unattended integration is introduced, use server-side validation, rate limits and scoped credentials. No unauthenticated webhook.
6. Test auth callback parsing, refresh-token lifecycle, logout cleanup and redirect allowlists with test accounts.
7. Add monitoring, backup/restore evidence and connector receipts before claiming operational readiness.

## Governance locks

- Exact-text AND exact-visual approval before publish/send/schedule.
- Auto-send OFF; no timeout approval.
- Imported items enter `awaiting`; never auto-approve, schedule, publish or send.
- Batch maximum 25.
- Month-1 authority-building mode remains in force until owner changes phase.
- Drive access restricted to the nine allowlisted shared folders.
- No service-role key in browser, repository, chat, issue or logs.
- No destructive schema migration or production deployment without staging evidence and release approval.

## Deployment footprint

- Cloudflare Pages project list returned empty.
- Worker `embassey-distribution-os` exists; this is the prior production Worker, not proof V2 is deployed.
- No V2 Pages or Worker deployment was identified in the inspected account footprint.
- Keep the prior Worker untouched. V2 needs its own Pages project or separately named Worker after the static and integration gates pass.

## Execution sequence

1. Close P0 asset integrity and CI reproducibility on this branch.
2. Run the full Node test suite and record exact results.
3. Complete route-by-route functionality and auth/RLS review.
4. Compare V2 schema with actual Supabase production schema without writing to production.
5. Stand up isolated staging and validate owner/operator login, injection, approval-only behaviour and rollback.
6. Open a reviewed PR; deploy V2 separately only after evidence is complete.

**Current status:** Audit baseline recorded. No production deployment, database mutation, publishing, scheduling or outbound messaging performed.
