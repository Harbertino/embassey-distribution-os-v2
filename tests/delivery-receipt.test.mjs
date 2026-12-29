// Phase 27 delivery receipt — pure logic + static gates, no network.
import { readFileSync } from 'node:fs';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
// Extract + run the pure block (destinationName stubbed as in app shape)
const pure = app.split('/*PURE27*/')[1].split('/*/PURE27*/')[0];
const destinationName = id => String(id).replace(/^fb-/, '') + ' · Facebook';
const { deliveryBucket, deliveryStats, deliveryError, deliveryPlatform } =
  new Function('destinationName', pure +
    ';return {deliveryBucket,deliveryStats,deliveryError,deliveryPlatform};')(destinationName);
assert(deliveryBucket('live') === 'success' && deliveryBucket('delivered') === 'success', 'success bucket');
assert(deliveryBucket('parked') === 'failed' && deliveryBucket('failed') === 'failed', 'failed bucket');
assert(deliveryBucket('scheduled') === 'pending' && deliveryBucket('awaiting') === 'pending', 'pending bucket');
const st = deliveryStats([{status:'live'},{status:'delivered'},{status:'parked'},{status:'scheduled'}]);
assert(st.success===2 && st.failed===1 && st.pending===1 && st.total===4, 'stats counts');
assert(deliveryError({status:'parked'}).includes('Held'), 'parked error honest');
assert(deliveryError({status:'live',permalink:null}).includes('missing'), 'missing permalink flagged');
assert(deliveryError({status:'scheduled',scheduled_at:'2020-01-01'}, new Date('2026-12-29')).includes('Past'), 'overdue flagged');
assert(deliveryError({status:'live',permalink:'https://x'}) === '—', 'clean success no error');
assert(deliveryPlatform('fb-academy') === 'Facebook', 'platform label');
// Template: Back, big title, ID/date/status, Refresh + Copy all URLs only
for (const t of ['receipt-back','receipt-title','receipt-refresh','receipt-copy-all',
  'Copy all URLs','Success','Failed','Pending / Processing','Deliveries',
  'Platform','Target','Scheduled','URL','Error','Action'])
  assert(app.includes(t), 'receipt has ' + t);
// NO delete / post-now controls in the receipt module
const mod = app.split('Phase 27: delivery detail')[1].split('/* ---------- sheets')[0];
assert(!/delete|post-now|post now|publish now/i.test(mod.replace(/No delete, no post-now[^\n]*/,'')
  .replace(/publishing\/deleting[^\n]*/,'')), 'no delete/post-now control');
// Real data: siblings from both real tables by exact title
assert(mod.includes("pipeline_posts?title=eq.") && mod.includes("queue_posts?title=eq."), 'real sibling fetch');
assert(mod.includes('nothing invented'), 'honest fallback');
// Entry points: Matrix, Schedule, delivered (Today + More), sheet
for (const t of ['data-receipt=','data-sched-receipt=','data-delivered-receipt=','data-more-receipt=','sh-receipt'])
  assert(app.includes(t), 'entry ' + t);
// Spacious CSS + mobile cards
for (const t of ['.receipt-stats','grid-template-columns:repeat(3,1fr)','.receipt-title',
  '.receipt-table tr{padding:14px','main:has(.receipt)'])
  assert(css.includes(t), 'css ' + t);
// Declutter proposals present, not applied
assert(app.includes('Declutter audit') && app.includes('not applied'), 'declutter proposals');
console.log('delivery-receipt.test.mjs PASS');
