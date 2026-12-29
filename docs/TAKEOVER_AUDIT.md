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

## Live Supabase verification — read-only, 29 Dec 2026

Project `hpyxxiwhcxjtbgojsiqt` (`embassey-distribution-os`) is `ACTIVE_HEALTHY`, PostgreSQL 17.12, eu-west-1. The live inventory returned 15 public tables; RLS is enabled on every listed table. Observed row counts include:

- `pipeline_posts`: 248; `queue_posts`: 69; `media_assets`: 37.
- `mailbox_envelopes`: 374; `drive_assets`: 1,264; `channels`: 23.
- `inbox_threads`: 25; `connector_health`: 16; `cron_registry`: 15.
- `prompt_library`: 100; `profiles`: 1; `governance_settings`: 3; `launch_gates`: 8; `audit_log`: 1.
- Supabase migration-history API returned **zero recorded migrations**. This is a significant provenance/drift gap: live tables exist, but the project's applied migration history is not represented. Do not infer that the database is empty or rebuild it from the repo schemas.

### Live policy and function findings

- Public tables have RLS enabled.
- Most tables grant authenticated users a permissive `SELECT USING (true)` policy. This means any authenticated account can read the rows exposed by those policies; the operator/owner predicate separately governs writes. Confirm that broad authenticated read access is intended, especially for `audit_log`, `mailbox_envelopes`, and operational metadata.
- Write policies use `private.is_owner_or_operator()`. The function is `SECURITY DEFINER`, has a pinned search path, and its execute ACL is limited to `authenticated` and `postgres`; its role check reads `profiles.role`.
- `bootstrap_owner_profile()` is `SECURITY DEFINER` and is executable by `service_role`/postgres only; it assigns owner only to two hard-coded email addresses. No change made.
- Database triggers include `approval_gate` on `pipeline_posts` and `auto_send_lock` on `governance_settings`. These are important existing safeguards and were not changed.
- Security advisor: leaked-password protection is disabled (WARN). Remediation: enable Supabase Auth leaked-password protection.
- Performance advisor: four foreign keys lack covering indexes (`inbox_threads.channel_id`, `pipeline_posts.media_id`, `pipeline_posts.approved_by`, `queue_posts.channel_id`); two indexes were reported unused; 13 tables have overlapping permissive SELECT policies. These are tuning/least-privilege follow-ups, not permission to change production immediately.
- Health advisor returned no lints.

**Next DB gate:** review the intended read-access model with the owner, reconstruct migration provenance from repository SQL and live catalog state, and create a staging validation plan. No SQL writes were run.

## CI verification — audit branch

- GitHub Actions workflow `.github/workflows/validate.yml` is now present and has executed.
- Initial runs failed because four existing regression tests hard-coded the previous service-worker cache version. Those test expectations were updated to `v30-pwa-assets`.
- Latest full run for the current audit-branch head **ae8b6040af225009c0c4aed4f7a8b278f9330403** completed successfully: [GitHub Actions run 52624010471](https://github.com/Harbertino/embassey-distribution-os-v2/actions/runs/52624010471).
- This proves syntax checks and the dependency-free Node test suite pass in GitHub Actions; it does not yet prove browser E2E, real auth, RLS denial cases or third-party connector flows.

## Repository exposure review

- GitHub API currently reports the repository visibility as **public**. This is verified account state, not inferred from the URL.
- `src/config.js` contains the Supabase project URL and publishable/anon key only; the inspected file did not contain a service-role/secret key. Publishable keys are intended for client use only when RLS and grants are correct.
- Public visibility exposes the full source, operational architecture, project identifiers and documentation. This may be intentional, but the user has not explicitly confirmed that public source visibility is desired.
- No visibility change was made. Owner decision required before changing the repository to private. Independently, run secret scanning and review historical commits, since current-file inspection cannot establish that no secret was ever committed.

## P0 — release blockers

### 1. PWA asset integrity — FIXED ON AUDIT BRANCH
- The missing PNG references were replaced with the existing SVG icon.
- The service worker now precaches `src/prompts.js` and the SVG icon; cache version is `v30-pwa-assets`.
- Added `tests/pwa-assets.test.mjs` to check local references and precache assets.
- Updated regression assertions to track the new cache version.

### 2. Reproducible CI — IMPLEMENTED AND PASSING ON AUDIT BRANCH
- Added `.github/workflows/validate.yml` with Node 22 syntax checks and all `tests/*.test.mjs` files.
- Latest full run for current commit `ae8b6040af225009c0c4aed4f7a8b278f9330403` passed (run 52624010471).
- Existing tests remain primarily static/pure-logic assertions; browser journeys, live RLS behaviour and connector delivery still need separate E2E coverage.

### 3. Supabase provenance, RLS and auth — STILL OPEN
- Live database is active and populated; RLS is enabled on all 15 public tables inspected.
- Migration history returned zero records despite the live schema and data. Reconstructing provenance is mandatory before any migration.
- Authenticated SELECT policies currently permit broad reads. Confirm least-privilege intent for all operational tables.
- The app stores access/refresh session material in browser localStorage. This is an XSS threat-model concern, not evidence of compromise.
- Security advisor reports leaked-password protection disabled. Enable after owner review.
- Do not modify production policies, indexes, triggers or schema until staging and access-model review are complete.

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

1. PWA asset integrity and CI suite: closed on audit branch; latest Actions run 52624010471 passed.
2. Complete route-by-route functionality and browser E2E review.
3. Review broad authenticated read policies and enable leaked-password protection through a controlled owner-approved change.
4. Reconstruct migration provenance and compare V2 SQL with live catalog; do not write to production.
5. Stand up isolated staging and validate owner/operator login, injection, approval-only behaviour and rollback.
6. Open a reviewed PR; deploy V2 separately only after evidence is complete.

**Current status:** Audit baseline recorded. No production deployment, database mutation, publishing, scheduling or outbound messaging performed.
