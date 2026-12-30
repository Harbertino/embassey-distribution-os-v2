// Independent per-item approval routing. This module never mutates posts or approves/publishes.
(function (root) {
  'use strict';
  const MAX_AUTOMATED_CORRECTIONS = 3;
  const OWNER_GATED = new Set(['claims', 'money', 'mentor', 'personal', 'reputation', 'legal', 'sensitive', 'policy']);

  function normaliseReasons(value) {
    const values = Array.isArray(value) ? value : [value];
    return values.map(x => String(x || '').trim().toLowerCase()).filter(Boolean);
  }

  function routeAssessment(assessment, correctionAttempts = 0) {
    const lane = String(assessment?.lane || '').toLowerCase();
    const triage = normaliseReasons(assessment?.triage);
    const defects = normaliseReasons(assessment?.defects);
    const reasons = [...new Set([...triage, ...defects])];
    const attempts = Math.max(0, Number.isFinite(Number(correctionAttempts)) ? Math.floor(Number(correctionAttempts)) : 0);
    const ownerGate = reasons.some(reason => [...OWNER_GATED].some(tag => reason.includes(tag)));

    if (lane === 'safe') {
      return {
        outcome: 'owner_approval_ready',
        attempts,
        ownerGate: false,
        mayApprove: false,
        mayPublish: false,
        reasons: [],
        instruction: 'Checklist passed. Present the exact text and exact visual to the authorised owner for final approval.'
      };
    }
    if (ownerGate || lane === 'review' && reasons.length === 0) {
      return {
        outcome: 'manual_review',
        attempts,
        ownerGate: true,
        mayApprove: false,
        mayPublish: false,
        reasons,
        instruction: 'Escalate to an authorised owner. Do not let automated correction rewrite or clear this risk.'
      };
    }
    if (attempts >= MAX_AUTOMATED_CORRECTIONS) {
      return {
        outcome: 'manual_review',
        attempts,
        ownerGate: false,
        mayApprove: false,
        mayPublish: false,
        reasons,
        instruction: 'Automated correction limit reached. Send to manual review with the complete defect history.'
      };
    }
    return {
      outcome: 'correction_required',
      attempts,
      nextAttempt: attempts + 1,
      ownerGate: false,
      mayApprove: false,
      mayPublish: false,
      reasons,
      instruction: 'Correct only the listed objective defects using the destination and format-specific template. Preserve verified facts and provenance, then resubmit for a fresh assessment.'
    };
  }

  root.EDOS_APPROVAL_ROUTING = Object.freeze({
    MAX_AUTOMATED_CORRECTIONS,
    routeAssessment
  });
})(typeof window !== 'undefined' ? window : globalThis);
