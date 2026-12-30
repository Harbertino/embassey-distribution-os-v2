# Security Register — Embassey Distribution OS (staging)

## SR-001 Operator metadata access (preserved finding, 30 Dec 2026)
`media_assets` SELECT policy `media_owner_operator_read`:
`(owner_id = auth.uid()) OR private.is_owner_or_operator()`.
Any operator can read ALL media metadata cross-user by design.
Mitigations: preview Edge Function applies explicit owner filter, so an
operator cannot mint another user's signed Storage URL; Storage object
policies are owner-folder scoped with no operator exception.
Decision pending: tighten metadata policy only on Product Owner direction.

## SR-002 Twin score 0/100 meaning
AI CHIEF Approver twin score is a checklist-compliance score, not a quality
grade of the person. 0/100 on the staging test draft means hard defects
(visual/relevance/footer-tag evidence missing for a bare test image) park it
before Approvals. Parked items cannot be batch-approved; exact text preserved.

## SR-003 Approval media binding
Approval records `approved_media_id` + `approved_media_sha256` + approver +
timestamp. Replace/delete of referenced approved/scheduled media is blocked;
undo clears binding and returns post to awaiting.
