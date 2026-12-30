// Phase 22 YouTube War Room invariants — static + pure-logic, no network.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const pure = app.split('/*PURE22*/')[1].split('/*/PURE22*/')[0];
const { YT_WAR_ROOM, warRoomMath } = new Function(pure + '; return {YT_WAR_ROOM,warRoomMath};')();
const m = warRoomMath(1000000, 30);
assert.equal(m.perDay, 33334, '1m/30d = 33,334/day');
assert.equal(m.viewsPerDayAt1Pct, 3333400);
assert.equal(m.viewsPerDayAt5Pct, 666680);
assert.equal(YT_WAR_ROOM.pillars.length, 5);
for (const p of ['Decode AI','Value Skills','Oshodi Builder','Teacher-School','Solar-Business'])
  assert.ok(YT_WAR_ROOM.pillars.join(' ').includes(p), p);
assert.equal(YT_WAR_ROOM.first7.length, 7);
for (const t of ['2027 No Go Wait For You','AI NO DEY PAY YOU?','ONE SKILL ONE PROJECT','TEACHER, TRY THIS','COUNT LOAD FIRST!','VIBE CODING NO BE MAGIC','OSHODI TO THE WORLD'])
  assert.ok(YT_WAR_ROOM.first7.map(f=>f.title).join(' ').includes(t), t);
assert.ok(YT_WAR_ROOM.apiAudit.includes('401') && YT_WAR_ROOM.apiAudit.includes('Do not reconnect'));
assert.ok(YT_WAR_ROOM.baseline.includes('3 views') && YT_WAR_ROOM.baseline.includes('e83ifr-2aqk'));
assert.ok(app.includes('youtubeWarRoomHTML()') && app.includes('No guarantee · no bots'));
assert.ok(app.includes('33,334') || app.includes('perDay.toLocaleString'));
assert.ok(sw.includes('v32-media-derivatives'));
assert.ok(YT_WAR_ROOM.cadence.join(' ').includes('2 Shorts/day'));
assert.ok(YT_WAR_ROOM.killScale.join(' ').includes('<40%'));
assert.ok(YT_WAR_ROOM.receipt.includes('surface=Website PWA') && YT_WAR_ROOM.receipt.includes('next gate'));
assert.ok(app.includes('30-day calendar') && app.includes('Channel alignment pack'));
assert.equal(YT_WAR_ROOM.complianceGate.length, 12);
for (const t of ['MOSES PARK 1','MOSES PARK 10','NOT restricted private','quota extension','100 videos.insert','AI use=Yes','rights ledger','2 Shorts/day max'])
  assert.ok(YT_WAR_ROOM.complianceGate.join(' ').includes(t), t);
assert.ok(app.includes('YouTube Compliance Gate — Moses park rules'));
assert.ok(!app.includes('audit/quota'));
console.log('war-room PASS');
