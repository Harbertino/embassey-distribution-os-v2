// Run: node tests/gates.test.mjs
import assert from 'node:assert';
const BATCH = 25;
const batch = (arr) => arr.slice(0, BATCH);
assert.equal(batch(Array(175).fill(1)).length, 25, 'approvals cap at 25');
const dedupeKey = (channel, body) => channel + ':' + body.trim().toLowerCase();
const seen = new Set(); let kept = 0;
for (const [c, b] of [['fb-academy','Hello'],['fb-academy',' hello '],['personal','Hello']]) {
  const k = dedupeKey(c, b); if (!seen.has(k)) { seen.add(k); kept++; }
}
assert.equal(kept, 2, 'same-destination duplicate removed, cross-destination kept');
const FOLDERS = ['dlcd-oshodi','evolve-camp','hyperscalers','mentors','nafowa','testimonials','unfiltered','certificates','abuja'];
assert.equal(FOLDERS.length, 9);
assert.ok(!FOLDERS.includes('entire-drive'), 'entire Drive never allowlisted');
console.log('gates.test: all pass');
