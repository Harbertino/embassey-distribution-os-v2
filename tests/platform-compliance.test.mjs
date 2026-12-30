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

const complianceSource = readFileSync(new URL('../src/platform-compliance.js', import.meta.url), 'utf8');
const complianceRoot = { URL, Date };
new Function('window', complianceSource)(complianceRoot);
const compliance = complianceRoot.EDOS_PLATFORM_COMPLIANCE;
const post = { channel_id: 'fb-embassey-academy', format: 'post', contentHash: 'text-hash', visualHash: 'visual-hash' };
const evidence = { platform: 'facebook', destinationId: post.channel_id, format: 'post',
  sourceUrl: 'https://www.facebook.com/business/help', policyVersion: 'checked-2026-12-29',
  verifiedAt: new Date().toISOString(), contentHash: 'text-hash', visualHash: 'visual-hash',
  checks: [{ mandatory: true, result: 'pass', evidence: 'Official policy reviewed; no prohibited claims.' }] };
let c = compliance.assess(post, evidence);
assert.equal(c.status, 'pass');
assert.equal(c.evidenceBound, true);
assert.equal(compliance.assess(post, null).status, 'manual_review');
assert.equal(compliance.assess(post, { ...evidence, destinationId: 'fb-other-page' }).pass, false);
assert.equal(compliance.assess(post, { ...evidence, sourceUrl: 'https://policy-example.invalid' }).pass, false);
assert.equal(compliance.assess(post, { ...evidence, verifiedAt: '2020-01-01T00:00:00Z' }).pass, false);
assert.equal(compliance.assess(post, { ...evidence, visualHash: 'stale-visual' }).pass, false);
assert.equal(compliance.assess(post, { ...evidence, checks: [{ mandatory: true, result: 'fail', evidence: 'Restricted content.' }] }).pass, false);
console.log('platform-compliance: exact-destination, freshness, official-source, content/visual binding and fail-closed checks passed');
