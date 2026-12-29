import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
const source = readFileSync(new URL('../src/approval-routing.js', import.meta.url), 'utf8');
const root = {};
new Function('window', source)(root);
const { routeAssessment, MAX_AUTOMATED_CORRECTIONS } = root.EDOS_APPROVAL_ROUTING;
assert.equal(MAX_AUTOMATED_CORRECTIONS, 3);

let r = routeAssessment({ lane: 'safe', triage: [], defects: [] }, 0);
assert.equal(r.outcome, 'owner_approval_ready');
assert.equal(r.mayApprove, false);
assert.equal(r.mayPublish, false);

r = routeAssessment({ lane: 'review', triage: ['media'], defects: ['Needs QA-passed media'] }, 0);
assert.equal(r.outcome, 'correction_required');
assert.equal(r.nextAttempt, 1);
assert.equal(r.mayApprove, false);

r = routeAssessment({ lane: 'park', triage: ['visual'], defects: ['Wrong aspect ratio'] }, 2);
assert.equal(r.outcome, 'correction_required');
assert.equal(r.nextAttempt, 3);

r = routeAssessment({ lane: 'park', triage: ['visual'], defects: ['Wrong aspect ratio'] }, 3);
assert.equal(r.outcome, 'manual_review');

r = routeAssessment({ lane: 'review', triage: ['claims'], defects: ['Unsupported income claim'] }, 0);
assert.equal(r.outcome, 'manual_review');
assert.equal(r.ownerGate, true);

r = routeAssessment({ lane: 'review', triage: [], defects: [] }, 0);
assert.equal(r.outcome, 'manual_review');
assert.equal(r.mayApprove, false);

console.log('approval-routing: independent routing, owner gates and correction ceiling passed');
