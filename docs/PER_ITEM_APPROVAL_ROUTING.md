# Per-item approval and correction routing — Phase 3 slice

**State:** domain contract + deterministic unit tests only. Not wired to the live approval UI or database. No database migration or production write has been performed.

## Verified database constraint

The live `public.pipeline_posts_status_check` currently permits only:
`drafted`, `awaiting`, `approved`, `scheduled`, `live`, and `parked`.

Therefore, writing `correction_required`, `correcting`, or `manual_review` directly into `pipeline_posts.status` would violate the current check constraint. Do not ship those values to the live table without a reviewed migration and staging proof.

## Required per-item behaviour

Every post is assessed independently. One failed item must not roll back a different item that passes. Each individual post transition must remain atomic and auditable.

| Assessment | Routing outcome | Automated action |
|---|---|---|
| Safe | Owner approval ready | Show exact text + exact visual; authorised owner still confirms |
| Objective, correctable defect | Correction required | Record defects and precise instruction; correction engine may revise |
| Sensitive/high-risk or ambiguous review | Manual review | Escalate; do not rewrite or clear the risk automatically |
| Three failed automated correction attempts | Manual review | Stop automated retries and preserve defect history |

The correction engine must not approve. Every corrected item returns for a fresh AI CHIEF assessment. Final approval, scheduling, publishing and sending remain separate owner-governed actions.

## Correction record contract

Before implementing persistence, define a dedicated correction record with at least:
- `post_id`, `source_version`, `destination`, `format`, `template_version`, `checklist_version`
- `assessment_lane`, `reason_codes`, `defects`, `correction_instruction`
- `attempt_number`, `attempt_limit`, `status`
- `input_hash`, `output_hash`, `created_at`, `updated_at`
- `assessed_by` / engine identity and model/version metadata
- immutable links to original and corrected content versions and relevant creative assets

Use a separate correction-work table rather than expanding the constrained post status enum unless staging and migration review prove the latter is preferable. Enforce owner/operator access, row-level isolation, audit events and idempotent correction jobs. No service-role key in the browser.

## Implemented in this slice

`src/approval-routing.js` provides deterministic per-item routing:
- Safe items become owner-approval-ready, never auto-approved.
- Objective defects become correction-required.
- Owner-gated risk tags and ambiguous reviews go to manual review.
- Three automated attempts is the ceiling.
- Every outcome explicitly denies publishing.

`tests/approval-routing.test.mjs` verifies the routing contract. This is a tested domain foundation, not end-to-end workflow completion.

## Next integration gates

1. Inspect and reconcile the real platform/format registry, template selection, editor and preview wiring; current `src/data.js` is a partition/seed structure, not proof of a complete format registry.
2. Add a dedicated correction queue schema only after migration provenance is reconstructed and staging exists.
3. Implement server-side per-item transactions and immutable audit records.
4. Connect correction jobs to the appropriate generation engine and resubmission flow; never auto-approve.
5. Add browser tests for mixed batches: safe + correctable + owner-gated items in one batch, with independent outcomes.
6. Prove no publish/send/schedule side effects and verify exact-text and media gates remain intact.
