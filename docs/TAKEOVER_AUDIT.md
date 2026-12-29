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


## Phase 2 — functional code audit (29 December 2026)

This is a source-level audit of the current `audit/phase-1-baseline` branch. It is not a browser E2E result and does not establish that every live connector works.

### Verified implementation strengths

- Navigation is hash-routed across the five primary doors and maintains in-memory back/forward stacks, scroll positions and focus handling.
- Supabase access is centralized through `sbFetch`; it attaches the publishable key and the current user access token, and attempts refresh on 401.
- Approval updates write the exact body snapshot and waiver state; the database trigger remains the final approval/scheduling gate.
- Inbox reply controls are explicitly draft/copy/park only; UI text correctly states that no message is sent.
- Drive UI filters restricted records out of the ready photo/video view and labels the index as the nine shared-folder scope.
- Feed In and composer inserts use `status: "awaiting"`; neither path publishes directly.

### P1 — media attachment is not a real file upload

In the composer, selecting a local file creates a `media_assets` record whose `storage_path` is the literal string `device-file:<filename>`. No Supabase Storage upload is performed in this path. The post can then receive that media row's ID and the UI reports “Media attached, QA pending.” This is a metadata placeholder, not a durable, retrievable media asset. It will not survive as a usable attachment on another device and must not be treated as an uploaded image.

**Required correction:** implement an authenticated Storage upload to a dedicated, access-controlled bucket, validate MIME type and size, persist the returned object path, then create the media row. Until that exists, disable local-file attachment or label it clearly as unsupported; do not create a fake media row. Verify signed/authorized retrieval and QA status before allowing approval.

### P1 — source idempotency is not enforced by the UI insert paths

The composer and Feed In POST bodies do not include `external_ref`. Feed In's duplicate check is a client-side read of up to 1,000 pipeline rows before insert; it is not an atomic uniqueness guarantee and can miss older records or race with another import. The documented API contract requires a stable `external_ref` on retries, but the inspected UI paths do not generate or persist one.

**Required correction:** define a canonical source identity and enforce uniqueness at the database boundary (after checking existing production data and reconciling duplicates). Add stable references to all import paths and handle conflict responses idempotently. Do not add a unique constraint to production until the live data has been audited and a migration has been tested in staging.

### P1 — approval batch is not one atomic database operation

The review confirmation loops over selected posts and issues an individual PATCH for each row. This can produce partial success, and it is not the single batched transaction described in the parity specification. The UI does surface per-item failures, which is useful, but a multi-row approval can still be split across requests.

**Required correction:** move batch approval into a server-side transactional RPC/Edge Function with owner/operator authorization, a hard cap of 25, exact-text snapshots, waiver validation and an auditable per-item result. Preserve the existing database trigger protections. Until then, describe this as sequential per-item approval, not atomic batch approval.

### P2 — browser session material is stored in localStorage

The app persists the Supabase session, including access and refresh tokens, in `localStorage`. This is an XSS exposure consideration. It is not evidence of compromise, but it raises the impact of any script injection or compromised dependency.

**Required correction:** assess a same-origin backend/BFF or another supported session architecture using secure, HttpOnly, SameSite cookies. If localStorage remains temporarily, maintain strict CSP, eliminate unsafe HTML/script injection paths, audit dependencies and avoid third-party scripts.

### P2 — large live reads are capped without visible completeness handling

Several dashboard and More-screen reads use fixed limits (for example, pipeline 400/500, mailbox 1,000, Drive 2,000, scheduled 100). These are bounded reads, not proof of complete totals. Some UI labels can be interpreted as a full index or queue even when the client has only loaded the capped result set.

**Required correction:** use server-side aggregate views for totals and cursor/range pagination for browse lists. Display “loaded” versus “total” where those differ. Test with more records than each current cap.

### P2 — route hydration can race with navigation

`render()` starts `hydrateLive(door)` asynchronously without an abort or render-generation guard. If a user navigates quickly while a prior request is pending, an older hydration can still update shared DOM targets or render content after the user has moved to another door.

**Required correction:** introduce an AbortController/render token per navigation, cancel stale requests where possible, and check the active door/render token before DOM writes. Add a deterministic test for slow response followed by rapid navigation.

### Phase 2 disposition

Do not merge or deploy on the basis of static CI alone. The next implementation slice should address media upload truthfulness and idempotency first, then transactional batch approval and stale-render protection. Authentication/session hardening and pagination follow. Browser-based tests are required before any release claim.


### Phase 2 implementation update — media safety containment (29 Dec 2026)

A read-only inspection of the linked production Supabase project confirmed that `storage.buckets` currently returns **zero buckets**, and `pg_policies` returns **zero Storage policies**. The live `media_assets` table stores metadata fields (`kind`, `storage_path`, `hook`, `qa_score`, `qa_passed`, timestamps); this is not itself a binary-object store. No production schema, bucket, policy, or data was changed.

The V2 branch now contains a containment fix:
- Local file inputs in the composer and full-post sheet are disabled while authenticated Storage is unconfigured.
- A selected local file is rejected rather than converted into a `device-file:<filename>` placeholder.
- Media metadata accepts only the HTTPS hosted-media reference path in these flows.
- The UI now states that the template preview is not an uploaded asset and that media QA remains pending.
- The PWA regression test asserts that the fake `device-file:` path is absent and both local file controls remain disabled.

This is a safety correction, **not** completion of durable media upload. Proper local upload remains blocked pending a dedicated bucket, narrowly scoped authenticated Storage policies, MIME/size validation, object retrieval verification, and a staging test. No bucket was created in production.

The audit update was committed on the active branch; CI must be checked against the latest branch HEAD before this slice is called verified.


### Phase 2 implementation update — idempotency (29 Dec 2026)

A follow-up read-only audit corrected and refined the initial idempotency finding:

- The live `pipeline_posts` table already has a partial unique index on non-null `external_ref` (`pipeline_external_ref_uq`).
- It also has a partial unique index on `dedupe_key` for active statuses (`awaiting`, `approved`, `scheduled`, `live`).
- Current live population at inspection: 248 rows; all 248 have non-null, distinct `external_ref` values and distinct `dedupe_key` values.
- No duplicate `external_ref` values or duplicate normalized body/title pairs per channel were found in the inspected dataset.
- The application composer and Feed In insert paths nevertheless omitted `external_ref`, so newly created UI records were not participating in the existing external-reference uniqueness protection. This is an application integration gap, not an absent database index.

The V2 branch now derives a deterministic `edos-v2:<SHA-256>` external reference from normalized destination, title and exact package body, and includes it in both composer and Feed In inserts. The browser's Web Crypto API is required; if unavailable, the operation fails closed instead of inserting an item without an idempotency reference. The existing database unique index remains the final concurrency guard for identical generated references.

This does not retroactively reconcile legacy rows against the new hash scheme, and the existing UI duplicate lookup remains a secondary convenience check rather than the source of truth. A duplicate-key response must be treated as a held/retry-safe result, not retried with a new reference. No production database change was made.

The previous audit wording that described the database as lacking a uniqueness constraint was inaccurate; the finding is now specifically the omission of stable references from these UI insert paths.


## Phase 3 — creative intelligence and product demonstration requirements

The following requirements were supplied by the owner during the takeover. They are accepted as target architecture and release acceptance criteria; they are **not yet claimed as implemented**. Each capability must be verified against code, integrations and test evidence before it is marked complete.

### 1. Platform- and format-aware content production

Every content item must carry destination, format, template version and applicable checklist version through generation, editing, preview, approval and distribution. Required destination families include Facebook, Google Business Profile, YouTube, websites and blogs. Formats include, as applicable, Facebook threads, long-form posts, carousels, Reels and other templates.

Editors and previews must reflect the actual output format: slide-by-slide carousel editing, sequenced thread editing, vertical-video preview, YouTube metadata/thumbnail/description preview, and article/page editing with headings, links, media and SEO fields. A generic editor or preview is not acceptable evidence of format fidelity.

### 2. Embassey creative intelligence and visual QA

Every visual must be conceptually tied to the post and communicate its message, not merely decorate it. Creative direction should be premium, distinctive and contextually accurate, with immersive Embassey brand colours. The official user-provided multicolour logo, AI Chipfish tag, founder headshot crop and branded footer may be used where they strengthen the composition; none should be forced into an unsuitable layout.

Visual QA must assess message-to-image relevance, brand fidelity, composition, typography, image quality, platform dimensions, storytelling and professional finish. Failed visuals return with actionable correction instructions. Preserve source assets and creative derivatives separately, with traceable associations to the content item.

### 3. Approved Drive asset intelligence

Use the nine allowlisted shared Drive folders as an approved asset library for authentic photos, event participation, hackathons, builderathons, workshops, certificates, testimonials and other institutional evidence. Search and rank candidate assets by content relevance, authenticity, provenance, rights/permissions, quality and destination suitability. Never fabricate or overstate evidence, alter certificate facts, invent testimonials or expose restricted material. Preserve originals; record source location and derivative lineage.

### 4. Live innovation visual intelligence

When a post discusses an Embassey innovation, product, service, pilot or tool, identify its verified official website/innovation URL and inspect the actual experience. Where access and technical capability permit, capture genuine screenshots or screen recordings and adapt/crop them into platform-specific creative assets. Never bypass authentication or access controls, capture private information, or imply features that are not present. Record source URL and capture provenance. If capture is unavailable, use an approved Drive asset or an accurate original visual and disclose the limitation internally.

### 5. Innovation walkthrough video studio

For tutorial or walkthrough content, an authorised browser agent should navigate the approved public/demo experience from homepage through dashboard, key sections, workflows and features. Use approved demo/test accounts and synthetic data only. Capture a coherent source recording when the browser/runtime supports recording; otherwise use a documented approved capture workflow and do not claim a recording was made.

The production pipeline should create suitable vertical Reels/short-form edits and standard landscape video uploads, with narration, subtitles, zooms, instructional callouts, branded transitions, thumbnail/cover artwork and matching platform-specific captions. Keep original captures, edited outputs, source URL, edit lineage and associated content item traceable. Walkthrough videos remain drafts until exact-visual and exact-text owner approval.

### 6. Winner Intelligence

Analyse high-performing creators, campaigns, distribution systems and content formats to extract transferable patterns in hooks, storytelling, positioning, packaging, visual technique, cadence, sequencing, distribution and CTA. Adapt these principles into original Embassey content. Do not copy protected text, assets, likenesses or proprietary creative expression.

### 7. Approval and safety boundary

AI agents may inspect approved sources, generate and edit content, assess quality and propose corrections. They do not grant final owner approval or publish, schedule or send content. Exact-text and exact-visual approval remain separate mandatory gates. Private data, credentials and restricted assets must never enter public creative outputs. All generated content remains in the awaiting/review state until an authorised owner acts.

### Implementation gate

Before declaring these capabilities complete, inspect current registries, prompt flows, editors, preview components, asset connectors, browser tooling and media pipeline; map each requirement to concrete code and tests; then implement in isolated slices. Browser-based recording, Drive access, image editing and video rendering must be proven with real permitted test flows. Documentation alone is not implementation evidence.


## Mandatory platform and page compliance gate — owner directive (29 Dec 2026)

**Release rule:** no generated post, caption, creative, video, article, reply draft or other distribution item may be marked owner-approval-ready until it has passed a destination-specific compliance assessment against the applicable platform's current official policies, product/page guidance, publishing specifications and content restrictions.

This gate applies to the exact destination surface and account/page, not merely to a broad platform label. For example, Facebook Page content must be checked against the relevant Facebook/Meta Page and format rules; Google Business Profile content against Google Business Profile content and representation policies; YouTube content against YouTube Community Guidelines, monetisation/advertising rules where relevant, metadata and format requirements; and website/blog content against the site's own editorial, legal, accessibility, privacy and SEO requirements. Applicable law and Embassey governance rules are additional constraints, not substitutes for platform rules.

### Required compliance record per content item

Carry and retain:
- Destination platform, exact page/account or site, format and intended distribution surface.
- Applicable policy/guidance source URLs, source owner, retrieval/verification timestamp and policy version or effective date where available.
- Format-specific technical constraints (dimensions, duration, aspect ratio, character/metadata limits, link/media requirements and other current specifications).
- A structured checklist result with evidence or rationale for each applicable requirement.
- Detected risk flags, unresolved questions, reviewer/agent identity and assessment timestamp.
- Content version/hash and associated visual/media version so the compliance result is bound to the exact text and creative reviewed.

### Decision model

- **PASS:** every applicable mandatory check has evidence and no unresolved material risk. The item may proceed to the separate owner-approval stage; compliance PASS is not owner approval.
- **CORRECTION_REQUIRED:** an objective, safely correctable violation exists. Return only that item to its correction workflow with the precise failed rule and correction instruction; reassess the corrected version from the beginning.
- **MANUAL_REVIEW / BLOCKED:** policy interpretation is ambiguous, the source cannot be verified as current, or the item raises legal, safety, privacy, regulated-content, misleading-claims, impersonation, intellectual-property, election/political, health/finance or other elevated-risk concerns. Do not pass it by assumption.
- **FAIL:** a clear non-compliant item must not proceed to owner approval or distribution until materially corrected and revalidated.

No compliance score may override a failed mandatory rule. A pass for one platform or format must not be reused for another destination or materially changed content. Any edit to text, media, metadata, destination, page or format invalidates the affected assessment and requires revalidation.

### Source-of-truth and freshness

Use the platform/provider's official policy and help documentation as the primary source. Third-party summaries may help discovery but cannot establish compliance. The policy registry must track source URL, retrieval time, applicable region/account/format and version/effective date where the provider exposes it. Recheck policies on a scheduled cadence and before release when rules are known to change or the content is high risk. If the authoritative source is unavailable or freshness cannot be established, mark the assessment unverified and block approval readiness.

### Governance boundary and truthful claims

The target is complete compliance with every applicable verified requirement. However, the system must not claim literal “100% compliance” as an absolute guarantee: platforms can change rules, enforcement can be contextual, and some policy interpretations require human judgment. The defensible operational standard is **100% of applicable mandatory checks completed, evidence-backed and passed at the time of assessment**, with all uncertainty blocked or escalated. Compliance PASS never authorises publishing, scheduling or sending. Exact-text and exact-visual owner approval remain independent gates, and auto-send remains OFF.

### Implementation status

This is an owner-mandated acceptance criterion, not a claim that the current application already performs live policy retrieval or complete automated compliance validation. Implementation requires a versioned platform/page policy registry, format-aware rules, evidence-backed validators, freshness monitoring, per-item correction/manual-review routing, regression tests and browser E2E proof. Do not mark this gate complete until those capabilities are implemented and tested against authoritative current sources for every supported destination and format.


## Launch sprint — destination compliance gate (29 Dec 2026)

A first enforceable compliance slice has been added to the V2 audit branch.

- Added `src/platform-compliance.js`, an evidence-backed, fail-closed compliance evaluator.
- A PASS requires exact platform, destination ID and format match; HTTPS source on the platform's allowlisted official provider domain; a policy version/effective-date identifier; verification within the seven-day freshness window; exact content and visual hash binding; and evidence for every mandatory checklist item.
- Missing, stale, mismatched or non-official evidence returns `manual_review`; a compliance score cannot override a failed mandatory check.
- Integrated the gate into `chiefAssess` as a mandatory checklist item. Existing approval routing treats policy uncertainty as owner/manual review, not an AI correction that can simply mark itself compliant.
- Loaded the module before the application and added it to the service-worker shell cache.
- Added regression tests for valid evidence, missing evidence, destination mismatch, non-official source, stale evidence, visual mismatch and failed mandatory checks.

**Important limitation:** this is the enforcement framework, not yet live policy retrieval. No official policy source is automatically fetched or verified by the app today, and no real platform page policy evidence is currently injected. Consequently, content without a valid evidence snapshot remains blocked from owner-approval readiness. This is deliberate fail-closed behaviour. The next slice must implement and test authoritative policy-source ingestion and exact format/page mapping for each supported destination. A successful static unit test is not proof of platform approval or legal compliance.

**Release clock:** launch target remains 1 January 2027. The date is a target, not a basis to waive staging, security, browser E2E, platform policy or owner-approval gates.


## Launch sprint — platform/format creative contracts (29 Dec 2026)

Added `src/creative-registry.js` as a canonical platform/format contract registry. It explicitly maps supported destinations and formats to editor type, preview type, media aspect ratio and required format checklist. Initial contracts cover Facebook posts, threads, carousels, Reels, image hooks, long-authority posts and questions; Google Business posts; YouTube long videos and Shorts; TikTok video; X posts; Telegram and WhatsApp channel posts; and website articles.

The existing media-spec builder now consumes the registry instead of independently guessing the aspect ratio. Unsupported combinations are explicitly marked unsupported rather than silently receiving a generic contract. Added regression tests for carousel/thread separation, vertical vs landscape formats, Google photos, website articles and unknown-format rejection.

**Scope boundary:** this is a canonical contract layer and integration into media specification. It does not yet prove that every editor/preview UI has a complete bespoke interactive implementation, nor does it create actual image/video files. Browser E2E must verify each editor/preview path and visual asset production before launch approval.


### Interactive Media Drop Zone — product and engineering contract (30 Dec 2026)

The Creative Intelligence Studio must support two equally clear workflows:

- **AUTO MODE:** the generation pipeline proposes an eligible visual and prepares a destination-specific preview.
- **MANUAL CREATIVE MODE:** an authorised user can drag a local image/video into the preview, use a file picker, or select an approved asset from the media library. The user can replace the proposed visual without regenerating the post copy.

The preview is the editing surface, not a decorative read-only mock. It must provide immediate feedback for the selected destination and format. Image controls include crop, reposition, zoom, fit/fill where safe, rotation where appropriate, and destination aspect presets. Carousel media is managed per slide with ordering and slide-level previews. Video formats show a vertical or landscape player frame, duration and thumbnail/cover controls. Unsupported media/format combinations fail closed with a useful explanation.

**Upload and trust boundary:** local files must not be represented as attached media until a real authenticated upload has completed and the server has returned a durable asset identity. Before enabling upload, establish a private Storage bucket, least-privilege authenticated RLS policies, owner/operator access rules, MIME and byte-size limits, file-signature validation, safe object naming, upload cancellation/retry, orphan cleanup, and a metadata record linked to the authenticated owner. Do not expose service-role credentials in the browser. Hosted HTTPS URLs remain a separate source type and must be validated independently.

**Approval integrity:** persist a media asset version/hash and a canonical content snapshot/hash with the approval record. The approved state binds to the exact destination, format, content and media version. Any change to text, destination, format, media bytes, crop/transform or carousel ordering invalidates prior approval and returns the item to review. A pending or failed upload cannot be approved as attached media. Text-only waiver remains a separate explicit path.

**Visual QA:** run file and metadata validation first, then actual visual inspection against relevance, brand fidelity, composition, legibility, platform dimensions, rights/provenance and safety criteria. Declared metadata or a generated placeholder is not proof of visual quality. Record assessor, checklist version, evidence, defects and score. Correctable defects may enter the bounded correction workflow; claims, rights uncertainty, sensitive content and reputational risk require human review.

**UX acceptance criteria:** keyboard-accessible upload alternative; clear drop target and focus states; progress percentage and per-file status; graceful retry; duplicate/unsupported/oversize feedback; no layout jump; responsive mobile file-picker fallback; accessible preview controls; undo/revert to AI suggestion; and no loss of post text when media is replaced. Users must be able to complete a normal replace-and-review path without leaving the preview.

**Current release status:** NOT IMPLEMENTED end-to-end. The existing local-file inputs remain disabled because live Supabase Storage has no configured application bucket or application policies. This document is a product/engineering contract, not evidence that upload, editing, visual inspection or approval-hash binding is already available. Do not enable the controls until the storage and approval-integrity prerequisites are implemented and tested in staging.


### Creative Studio implementation slice — interactive local preview (30 Dec 2026)

Implemented in V2 audit branch:

- Composer media drop zone accepts drag/drop and file-picker selection for JPEG, PNG, WebP, GIF, MP4 and WebM, with a 25 MB client-side limit.
- Selected image/video is rendered directly in the destination preview and in a larger media workbench. Image preview exposes zoom and horizontal/vertical positioning controls, reset and remove.
- Unsupported, empty and oversized files are rejected with user-facing feedback. Keyboard file-picker alternative and visible focus state are provided.
- Shared src/media-assets.js validates MIME/size, creates sanitised user-scoped object paths and defines a fail-closed authenticated Storage upload adapter.
- src/config.js explicitly declares storageEnabled:false and storageBucket:null; upload adapter refuses to send any bytes until the private bucket and RLS policies are provisioned.
- A local preview is not a stored asset. Composer blocks sending any selected local file to Approvals, including drag/drop selections. No fake device-file reference is written.
- Service worker cache and CI syntax checks include the new media module; regression tests cover validation and the fail-closed upload guard.

Not yet implemented / release blockers: no private Supabase Storage bucket or application upload policies have been provisioned; upload adapter is deliberately disabled. No server-side file-signature inspection, malware scanning, image re-encoding, video transcoding, metadata record transaction, orphan cleanup, derivative lineage or immutable content/media approval hash binding is deployed. Crop controls currently affect the local image preview only; they do not generate a durable derivative. Do not describe this slice as secure persistent upload or complete enterprise media management. Those capabilities require a staging project and reviewed schema/policy migration before enablement.
