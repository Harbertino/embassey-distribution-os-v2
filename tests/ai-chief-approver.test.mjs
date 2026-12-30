// Phase 25 AI CHIEF Approver pre-approval relevance/focal gate (Phase 24 base) invariants — pure logic + static, no network.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const idx = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
// The browser application reads the compliance module from window; expose the
// same global in Node's dependency-free test harness.
globalThis.window = globalThis;
new Function(readFileSync(new URL('../src/platform-compliance.js', import.meta.url), 'utf8'))();
// This suite isolates the approver's content/creative rules. The dedicated
// platform-compliance suite exercises the real evidence validator and its
// fail-closed cases; this fixture represents a verified evidence pass only.
globalThis.EDOS_PLATFORM_COMPLIANCE = { assess: () => ({ pass: true, reasons: [], status: 'pass' }) };
const pure = app.split('/*PURE24*/')[1].split('/*/PURE24*/')[0];
const { chiefAssess, chiefShadowStats, chiefShadowEntry, CHIEF_LANES, chiefVisualAssess, chiefCreativeAssess, chiefRelevanceAssess } =
  new Function(pure + '; return {chiefAssess,chiefShadowStats,chiefShadowEntry,CHIEF_LANES,chiefVisualAssess,chiefCreativeAssess,chiefRelevanceAssess};')();
assert.deepEqual(Object.keys(CHIEF_LANES), ['safe', 'review', 'park']);
const ok = { flag: 'compliant', reason: 'ok', warnings: [] };
const clean = { id: 1, channel_id: 'fb-academy', title: 'Teachers plan faster with AI', media_id: 9, format: 'post', media_asset:{id:9,qa_score:95,qa_passed:true,hook:'Teachers plan faster',storage_path:'posters/teachers-plan.png',footer_tag:true},
  body: 'Last week in Oshodi, a teacher told me Sunday-night lesson notes steal her rest — that problem is real. Here is the step-by-step system: AI helps teachers plan faster — proof: 4,710 scheme topics built into DLPilot, from Sunday-night suffering to plan in minutes. Follow our WhatsApp Channel for daily value and comment your subject.\n'
    + 'Media spec: 4:5 Facebook poster · Division colour: Academy orange #F97316\n'
    + 'Image prompt (stored): Create a 4:5 Facebook poster. Topic-connected emotional visual storytelling scene: teachers in a classroom planning lessons with AI, neon orange glow on Embassey navy. Hook value: plan faster.\n'
    + 'Hook: Teachers plan faster\nAlt text: Teachers planning lessons with AI, Academy orange. Footer: AI CHIEF tag with cropped headshot, neon ring.' };
let a = chiefAssess(clean, { peers: [clean], validation: ok });
assert.equal(a.lane, 'safe'); assert.ok(a.score >= 95); assert.equal(a.defects.length, 0);
assert.equal(a.autoPublish, false); assert.equal(a.timeoutApproval, false);
assert.ok(a.checklist.length >= 10 && a.reasons.length);
// money / claims / mentor => Harbert gate, never Safe
const storyPain='Last week in Oshodi, a student was stuck with no skill and fear of being left behind. Here is the step system, proof from 300 attendance instances, from consumer to builder. ';
for (const body of [storyPain+'The price conversation comes in Month 2. Follow and comment.',
  storyPain+'Our best certified trainer programme. Follow and comment for value today please.',
  storyPain+'My mentor taught me this. Follow and comment for daily value and share.']) {
  a = chiefAssess({ ...clean, body }, { peers: [], validation: ok });
  assert.equal(a.lane, 'review', body); assert.equal(a.harbertGate, true);
}
// income guarantee => Park + claims triage
a = chiefAssess({ ...clean, body: 'Guaranteed income for everyone who joins. Follow and comment now please today.' }, { peers: [], validation: ok });
assert.equal(a.lane, 'park'); assert.ok(a.triage.includes('claims'));
// duplicate => Park + duplicate triage; media missing => Review + media triage
a = chiefAssess(clean, { peers: [clean, { ...clean, id: 2 }], validation: ok });
assert.equal(a.lane, 'park'); assert.ok(a.triage.includes('duplicate'));
a = chiefAssess({ ...clean, media_id: null, media_waiver: false }, { peers: [], validation: ok });
assert.equal(a.lane, 'review'); assert.ok(a.triage.includes('media'));
assert.ok(a.defects.join(' ').includes('Needs media'));
// template park + no destination park
a = chiefAssess(clean, { peers: [], validation: { flag: 'over-limit', reason: 'over', warnings: [] } });
assert.equal(a.lane, 'park');
a = chiefAssess({ ...clean, channel_id: '' }, { peers: [], validation: ok });
assert.equal(a.lane, 'park');
// shadow accuracy
assert.deepEqual(chiefShadowStats([]), { total: 0, agree: 0, disagree: 0, accuracy: null });
const e1 = chiefShadowEntry(clean, { lane: 'safe', score: 100 }, 'approved');
const e2 = chiefShadowEntry(clean, { lane: 'park', score: 40 }, 'approved');
assert.equal(e1.agree, true); assert.equal(e2.agree, false);
assert.equal(chiefShadowStats([e1, e2]).accuracy, 50);
// UI wiring: lanes, approve-all-safe batch25, collapsible nav, one-screen cards, no auto/timeout
for (const t of ['AI CHIEF Approver', 'Approve all safe', 'Safe lane', 'Review lane', 'Park lane',
  'Shadow mode ON', 'no auto-publish, no timeout approval', 'Triage queue',
  'chiefShadowRecord', 'data-chief-hold', 'Twin checklist', 'media-backfill'])
  assert.ok(app.includes(t), t);
assert.ok(app.includes('.slice(0,25)'), 'batch 25 cap');
assert.ok(idx.includes('id="nav-toggle"') && idx.includes('aria-expanded'));
assert.ok(css.includes('body.nav-collapsed .doors') && css.includes('.chief-card') && css.includes('100dvh'));
assert.ok(sw.includes('v32-media-derivatives'));
assert.ok(!/setTimeout\([^)]*approv/i.test(app), 'no timeout approval');

// ---- Visual principle: alignment/template/aspect/orientation, cut = hard park
const spec = (aspect, extra='') => clean.body.replace('Media spec: 4:5', 'Media spec: ' + aspect) + extra;
a = chiefAssess({ ...clean, body: spec('16:9') }, { peers: [], validation: ok });
assert.equal(a.lane, 'park', 'landscape on FB poster parks'); assert.ok(a.triage.includes('visual'));
assert.ok(a.defects.join(' ').includes('Wrong aspect/orientation'));
a = chiefAssess({ ...clean, channel_id: 'yt-aichiefpriesttv', format: 'youtube-long', body: spec('9:16') }, { peers: [], validation: ok });
assert.equal(a.lane, 'park', 'portrait on YT thumbnail parks');
a = chiefAssess({ ...clean, channel_id: 'yt-aichiefpriesttv', format: 'youtube-shorts', body: spec('9:16') }, { peers: [], validation: ok });
assert.ok(!a.visual.hard.length, 'Shorts 9:16 suitable');
a = chiefAssess({ ...clean, channel_id: 'gbp-academy', format: 'reel-20s' }, { peers: [], validation: ok });
assert.equal(a.lane, 'park', 'reel format on Google unsuitable');
assert.ok(a.defects.join(' ').includes('Wrong channel template'));
for (const bad of [' The head is cut off at the top.', ' Visual is misaligned and off-centre.',
  ' Text clipped at the edge, outside the safe area.', ' Portrait stretched and distorted.']) {
  a = chiefAssess({ ...clean, body: clean.body + bad }, { peers: [], validation: ok });
  assert.equal(a.lane, 'park', bad); assert.ok(a.triage.includes('visual'));
}
// instruction wording is not a defect
a = chiefAssess({ ...clean, body: clean.body + ' Ensure no cut heads or text; never bare emblem.' }, { peers: [], validation: ok });
assert.equal(a.lane, 'safe', 'negated instruction stays safe');
// unverified alignment (media attached, no spec evidence) => Review, never Safe
a = chiefAssess({ ...clean, body: 'Last week in Oshodi, a teacher was stuck: Sunday-night notes steal her rest, that problem hurts. Here is the step system: AI helps teachers plan faster, proof: 4,710 scheme topics, from suffering to system. Follow our WhatsApp Channel and comment your subject today.' },
  { peers: [], validation: ok });
assert.equal(a.lane, 'review'); assert.ok(a.triage.includes('visual'));
assert.ok(a.visual.cropCheck.includes('UNVERIFIED'));
// words-only waiver: visual deferred, not Safe-blocked by unverified spec
a = chiefAssess({ ...clean, media_id: null, media_waiver: true,
  body: 'Last week in Oshodi, a teacher was stuck: Sunday-night notes steal her rest, that problem hurts. Here is the step system: AI helps teachers plan faster, proof: 4,710 scheme topics, from suffering to system. Follow our WhatsApp Channel and comment your subject today.' },
  { peers: [], validation: ok });
assert.equal(a.lane, 'safe'); assert.ok(a.visual.cropCheck.includes('Words-only waiver'));
// declared dimensions wrong ratio parks; right ratio passes visual
a = chiefAssess({ ...clean, media_width: 1920, media_height: 1080 }, { peers: [], validation: ok });
assert.equal(a.lane, 'park');
assert.ok(!chiefVisualAssess({ ...clean, media_width: 1080, media_height: 1350 }).hard.length);

// ---- Creative gate: storytelling, neon colours, topic/context/objective/value
for (const bad of [' Use a generic stock photo for this.', ' Abstract gradient background only.',
  ' Reused hero from the previous post.', ' Plain white background, dull colours.']) {
  a = chiefAssess({ ...clean, body: clean.body + bad }, { peers: [], validation: ok });
  assert.equal(a.lane, 'park', bad); assert.ok(a.triage.includes('creative'));
}
a = chiefAssess({ ...clean, body: clean.body.replace('Academy orange #F97316', 'Solar green #16A34A')
  .replace('neon orange', 'neon green').replace('Academy orange.', 'Solar green.') }, { peers: [], validation: ok });
assert.equal(a.lane, 'park', 'wrong division colour parks');
assert.ok(a.defects.join(' ').includes('wrong division colour'));
// mismatched topic: solar visual on teachers post, no topic overlap
a = chiefAssess({ ...clean, media_asset:{...clean.media_asset,hook:'Power all night'}, body: clean.body
  .replace('teachers in a classroom planning lessons with AI', 'solar panel inverter battery installation')
  .replace('Hook: Teachers plan faster', 'Hook: Power all night')
  .replace('Alt text: Teachers planning lessons with AI, Academy orange. Footer: AI CHIEF tag with cropped headshot, neon ring.', 'Alt text: Solar inverter battery, orange.') },
  { peers: [], validation: ok });
assert.equal(a.lane, 'park', 'mismatched creative parks');
assert.ok(a.defects.join(' ').includes('mismatched creative'));
// no creative evidence => Review, never Safe
a = chiefAssess({ ...clean, body: 'Last week in Oshodi, a teacher was stuck: Sunday-night notes steal her rest, that problem hurts. Here is the step system: AI helps teachers plan faster, proof: 4,710 scheme topics, from suffering to system. Follow our WhatsApp Channel and comment. Media spec: 4:5 Facebook poster' },
  { peers: [], validation: ok });
assert.equal(a.lane, 'review'); assert.ok(a.triage.includes('creative'));
assert.equal(chiefCreativeAssess(clean).hard.length, 0);
assert.ok(chiefCreativeAssess(clean).verdict.includes('PASS'));
// preview crop checks: true-aspect render + contain, never cover-crop previews
for (const t of ['CREATIVE_ASPECTS', "creativeSvg(p,bg,aspect)", "'4:3')", "'16:9')", "shorts?'9:16':'16:9'",
  'chiefVisualAssess', 'chiefCreativeAssess', 'Visual principle', 'Creative gate',
  'hard-parks misaligned/cut/wrong-aspect', 'generic/mismatched hard-park',
  'neon Embassey colours', 'topic, context, objective and value', 'preview crop check'])
  assert.ok(app.includes(t), t);
assert.ok(!/\.fb-media img\{[^}]*object-fit:cover/.test(css), 'fb preview contain');
assert.ok(!/\.g-photo img\{[^}]*object-fit:cover/.test(css), 'google preview contain');
assert.ok(!/\.a-hero img\{[^}]*object-fit:cover/.test(css), 'hero preview contain');
assert.ok(!/\.yt-thumb img\{[^}]*object-fit:cover/.test(css), 'yt preview contain');
console.log('visual principle + creative gate PASS');

// ---- Phase 25 relevance + focal gate
const dlp={id:50,channel_id:'fb-nerdc',external_ref:'dlpilot-comeback-1',format:'Long authority post',
  title:'Day 1 — We are back, and built to stay',media_id:2,
  media_asset:{id:2,qa_score:95,qa_passed:true,hook:'WE ARE BACK BUILT TO STAY',
    storage_path:'/home/hatch/workspace/dlpilot-comeback-29dec/posters-v2/01-day.png'},
  body:'DLPilot lesson plan from the scheme. Follow this page and comment DLPILOT + your subject and class.'};
a=chiefAssess(dlp,{peers:[],validation:ok});
assert.ok(!a.relevance.hard.length && !a.visual.hard.length,'V2 poster passes relevance+aspect');
assert.ok(a.relevance.verdict.includes('PASS'));
for(const bad of ['certificate presentation photo','graduation gown and cap','event banner backdrop','other logo visible']){
  a=chiefAssess({...dlp,media_asset:{...dlp.media_asset,hook:bad}},{peers:[],validation:ok});
  assert.equal(a.lane,'park',bad); assert.ok(a.triage.includes('relevance'));
  assert.ok(a.defects.join(' ').includes('Relevance defect'));
}
a=chiefAssess({...dlp,media_asset:{...dlp.media_asset,qa_score:86,qa_passed:false,
  storage_path:'/home/hatch/workspace/dlpilot-comeback-29dec/posters/01-day.png'}},{peers:[],validation:ok});
assert.equal(a.lane,'park','qa86 parks'); assert.ok(a.defects.join(' ').includes('below the 95 gate'));
a=chiefAssess({...clean,body:clean.body+' Face cut off at the edge.'},{peers:[],validation:ok});
assert.equal(a.lane,'park','focal cut parks'); assert.ok(a.defects.join(' ').includes('Focal-crop defect'));
assert.ok(chiefRelevanceAssess(dlp).isDlpilot);
for(const t of ['chiefRelevanceAssess','bone of contention','no cut faces/text','Relevance gate','posters-v2','media_assets?id=in.'])
  assert.ok(app.includes(t),t);
assert.ok(chiefRelevanceAssess(dlp).footerTag,'V2 poster footer tag recognised');
a=chiefAssess({...clean,media_asset:{...clean.media_asset,footer_tag:false},body:clean.body.replace(' Footer: AI CHIEF tag with cropped headshot, neon ring.','')},{peers:[],validation:ok});
assert.equal(a.lane,'park','missing AI CHIEF headshot footer tag parks');
assert.ok(a.defects.join(' ').includes('Footer-tag defect'));
console.log('relevance + focal gate PASS');

// Footer tag: every design (brief or attached) missing it hard-parks
a=chiefAssess({...clean,media_id:null,media_asset:null,
  body:clean.body.replace(' Footer: AI CHIEF tag with cropped headshot, neon ring.','')},{peers:[],validation:ok});
assert.equal(a.lane,'park','design brief without footer tag parks even before media attaches');
assert.ok(a.defects.join(' ').includes('every design footer must carry the AI CHIEF cropped-headshot tag'));
a=chiefAssess({...clean,media_id:null,media_asset:null},{peers:[],validation:ok});
assert.ok(!a.defects.join(' ').includes('Footer-tag defect'),'footer-tagged brief passes footer gate');
for (const t of ['footer AI CHIEF cropped-headshot tag required on every design','FOOTER TAG REQUIRED',
  'Footer: AI CHIEF tag with cropped headshot (footer right, neon ring)','footerTag=`'])
  assert.ok(app.includes(t),t);
assert.ok(!app.includes('AI CHIEF PRIEST tag where fitting'),'footer tag never optional');
console.log('footer headshot tag gate PASS');

console.log('ai-chief-approver PASS');

// Per-item approval routing is loaded before app and safe-only approval is enforced.
const routingSource = readFileSync(new URL('../src/approval-routing.js', import.meta.url), 'utf8');
assert.ok(idx.includes('src/approval-routing.js'));
assert.ok(app.includes('readyRows=rows.filter'));
assert.ok(app.includes('Independent batch:'));
assert.ok(routingSource.includes('MAX_AUTOMATED_CORRECTIONS'));

const registrySource = readFileSync(new URL('../src/creative-registry.js', import.meta.url), 'utf8');
const registryRoot = {};
new Function('window', registrySource)(registryRoot);
const registry = registryRoot.EDOS_CREATIVE_REGISTRY;
assert.equal(registry.resolve('facebook','carousel').editor,'carousel-slides');
assert.equal(registry.resolve('facebook','carousel').preview,'carousel-slides');
assert.equal(registry.resolve('facebook','thread').editor,'thread-sequence');
assert.equal(registry.resolve('facebook','thread').preview,'thread-sequence');
assert.equal(registry.resolve('facebook','reel-20s').aspect,'9:16');
assert.equal(registry.resolve('youtube','youtube-long').aspect,'16:9');
assert.equal(registry.resolve('youtube','youtube-shorts').aspect,'9:16');
assert.equal(registry.resolve('google','post').aspect,'4:3');
assert.equal(registry.resolve('website','article').editor,'article-editor');
assert.equal(registry.resolve('tiktok','tiktok-video').preview,'tiktok-vertical');
assert.equal(registry.resolve('facebook','unknown-format').supported,false);
console.log('creative-registry: destination/format-specific editor, preview and aspect contracts passed');
