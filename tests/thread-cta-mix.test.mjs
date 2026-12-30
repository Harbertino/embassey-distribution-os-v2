// Phase 18 thread packages + first-comment CTA + format mix — pure-logic
// + static wiring, sandbox/mock only, no network, nothing published.
// Run: node tests/thread-cta-mix.test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
await import('../src/creative-registry.js');
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

const esc = s => String(s ?? '').replace(/[&<>"']/g,
  c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pure17 = app.split('/*PURE17*/')[1].split('/*/PURE17*/')[0];
const pure18 = app.split('/*PURE18*/')[1].split('/*/PURE18*/')[0];
const pure19 = app.split('/*PURE19*/')[1].split('/*/PURE19*/')[0];
const P = new Function('esc', pure17 + pure18 + pure19 +
  `; return {CREATE_GROUPS,templateRules,validateGenerated,mosesChecklist,generationBrief,
    FORMAT_TAGS,MIX_FORMATS,formatLabel,CTA_KEYWORDS,pageKeyword,CTA_MONTH1,CTA_MONTH23,
    ctaRotation,embCode,ctaText,buildFbPackage,parseFbPackage,validateFbPackage,
    publishSequence,mockPublish,formatTagOf,mixRotation,formatMetrics,winnersRead,fbCommentsHTML,
    mediaSpecFor,mediaDesigner,hookOf,imagePromptFor,mediaSectionText,stripMediaSection};`)(esc);

// --- Thread package: main hook + 5-10 numbered comments, ONE item ---
const comments = ['Point one.','Point two.','Point three.','Point four.','Point five.'];
const pkg = P.buildFbPackage({main:'AI does not pay you. Value does. A thread from Oshodi.',
  comments, format:'thread', destId:'fb-academy',
  destName:'Embassey Digital and Tech Academy', ctaKind:'keyword'});
assert.ok(pkg.body.includes('approve as ONE exact-text item (counts as 1 in batch 25)'));
for (let i = 1; i <= 5; i++)
  assert.ok(pkg.body.includes(`--- THREAD COMMENT ${i}/5 ---\n${i}/5 Point`), 'numbered ' + i + '/5');
const parsed = P.parseFbPackage(pkg.body);
assert.equal(parsed.format, 'thread');
assert.equal(parsed.main, 'AI does not pay you. Value does. A thread from Oshodi.');
assert.deepEqual(parsed.comments, comments);
assert.deepEqual(parsed.commentNums, [[1,5],[2,5],[3,5],[4,5],[5,5]]);
assert.deepEqual(P.validateFbPackage(parsed), []);
assert.equal(P.validateGenerated({channel_id:'fb-academy', body:pkg.body, format:'thread'}).flag, 'compliant');
// 4 and 11 comments park; broken numbering parks; thread tag without package parks.
for (const n of [4, 11]) {
  const bad = P.buildFbPackage({main:'Hook.', comments:Array.from({length:n},(_,i)=>'c'+i),
    format:'thread', destId:'fb-academy', destName:'Academy'});
  assert.equal(P.validateGenerated({channel_id:'fb-academy', body:bad.body, format:'thread'}).flag,
    'needs-package-fix', n + ' comments parked');
}
const broken = pkg.body.replace('3/5 Point three.', '4/5 Point three.').replace('THREAD COMMENT 3/5','THREAD COMMENT 4/5');
assert.ok(P.validateFbPackage(P.parseFbPackage(broken)).join(' ').includes('numbering'));
assert.equal(P.validateGenerated({channel_id:'fb-academy', body:'plain', format:'thread'}).flag,
  'needs-package-fix');
// 10 comments is the ceiling and passes.
const ten = P.buildFbPackage({main:'Hook.', comments:Array.from({length:10},(_,i)=>'c'+(i+1)),
  format:'thread', destId:'fb-services', destName:'Services'});
assert.deepEqual(P.validateFbPackage(P.parseFbPackage(ten.body)), []);

// --- First-comment CTA: Month 1 rotation, exact locked links, no selling ---
assert.deepEqual(P.CTA_MONTH1.map(c=>c.id),
  ['follow','whatsapp-channel','ai-insights','keyword']);
assert.ok(P.ctaText('whatsapp-channel','X','AI','EMB-T')
  .includes('whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x'));
const insights = P.ctaText('ai-insights','X','AI','EMB-T');
assert.ok(insights.includes('t.me/officialaiinsights')
  && insights.includes('whatsapp.com/channel/0029VbBdKV6LtOjL3XnVro2o'));
assert.deepEqual(P.CTA_KEYWORDS, ['AI','DLPILOT','ID','SOLAR','APPLY','VIDEO']);
assert.equal(P.pageKeyword('fb-nerdc-lesson-planner'), 'DLPILOT');
assert.equal(P.pageKeyword('fb-energy'), 'SOLAR');
assert.equal(P.pageKeyword('fb-vibes-studio'), 'VIDEO');
assert.ok(P.ctaText('keyword','X','SOLAR','EMB-T').includes('Comment SOLAR below'));
assert.ok(pkg.cta.includes('Comment AI below') && pkg.body.includes('keyword AI → keyword funnel/CRM'));
// Rotation cycles all four Month 1 CTAs and offsets per Page.
const rot = [0,1,2,3].map(k=>P.ctaRotation('fb-academy',k));
assert.deepEqual([...rot].sort(), ['ai-insights','follow','keyword','whatsapp-channel']);
assert.notEqual(P.ctaRotation('fb-academy',0), P.ctaRotation('fb-services',0));
// Month 2-3 offers: locked prices, phase-gated, never active Month 1.
assert.ok(P.CTA_MONTH23.every(c=>c.active===false && c.label.includes('gated')));
assert.ok(P.CTA_MONTH23.some(c=>c.price==='₦15,000'));
assert.ok(P.CTA_MONTH23.some(c=>c.price==='₦40,000'));
assert.ok(P.CTA_MONTH23.some(c=>c.price==='₦400,000'));
const offerPkg = P.buildFbPackage({main:'Hook.', format:'post', destId:'fb-academy',
  destName:'Academy', ctaKind:'offer-session', ctaText:'Buy now ₦15,000'});
assert.ok(P.validateFbPackage(P.parseFbPackage(offerPkg.body)).join(' ')
  .includes('NOT active in Month 1'));
assert.ok(!app.includes('<optgroup label="Month 2–3 offers — phase-gated, NOT active Month 1'),
  'phase-gated offers are hidden from the Month 1 selector');
assert.ok(app.includes('Month 2–3 sales CTAs remain locked and are intentionally hidden here'),
  'composer explains the hidden phase gate');
assert.ok(app.includes("msg.innerHTML='<span class=\"pill bad\">Phase-gated</span>"),
  'send handler blocks offer CTA in Month 1');
// Trackable EMB ref + receipt fields in every package.
assert.match(pkg.emb, /^EMB-ACADEMY-THREAD-[A-Z0-9]{6}$/);
assert.equal(P.embCode('fb-academy','thread','same'), P.embCode('fb-academy','thread','same'));
for (const f of ['Permalink: pending','CTA comment ID: pending',
  'pin where Meta API allows, otherwise manual pin','Thread comment IDs: pending (5 expected',
  'Clicks (trackable ref','Leads attributed: not recorded yet',
  'comments cannot be pre-scheduled','auto-send OFF'])
  assert.ok(pkg.body.includes(f), 'receipt field: ' + f);
// Non-thread package still carries CTA, no thread comments.
const single = P.buildFbPackage({main:'One strong post.', format:'question',
  destId:'fb-energy', destName:'Embassey Energy', slot:1});
assert.equal(P.parseFbPackage(single.body).comments.length, 0);
assert.ok(single.cta.length > 0);
assert.deepEqual(P.validateFbPackage(P.parseFbPackage(single.body)), []);

// --- Publish sequence spec + sandbox mock (order + receipts, no publish) ---
const steps = P.publishSequence(parsed);
assert.equal(steps[0].action, 'Publish main hook post');
assert.ok(steps[1].action.includes('first-comment CTA'));
assert.ok(steps[1].note.includes('cannot be pre-scheduled'));
assert.ok(steps[1].note.includes('manual pin'));
assert.deepEqual(steps.slice(2,7).map(s=>s.receipt),
  [1,2,3,4,5].map(i=>`thread comment ID ${i}/5`));
assert.ok(steps.every(s=>/Publisher|receipts/.test(s.route)));
let seq = 0; const calls = [];
const receipts = await P.mockPublish(parsed, {
  postMain: async t => { calls.push(['main', t]); return {id:'mock-post', permalink:'mock://p'}; },
  postComment: async (id, t) => { calls.push(['comment', id, t]); return {id:'mock-c'+(++seq)}; },
  pinComment: async id => { calls.push(['pin', id]); return 'mock pin ok'; }});
assert.deepEqual(receipts.order,
  ['main','cta','pin','comment 1/5','comment 2/5','comment 3/5','comment 4/5','comment 5/5']);
assert.equal(receipts.permalink, 'mock://p');
assert.equal(receipts.ctaCommentId, 'mock-c1');
assert.deepEqual(receipts.threadCommentIds, ['mock-c2','mock-c3','mock-c4','mock-c5','mock-c6']);
assert.equal(calls[1][2], parsed.cta, 'CTA drops first, before thread comments');
assert.equal(calls[3][2], '1/5 Point one.');
// Mock failure stops the sequence — later comments never attempted.
let attempts = 0;
await assert.rejects(P.mockPublish(parsed, {
  postMain: async () => ({id:'m', permalink:'mock://p'}),
  postComment: async () => { attempts++; if (attempts === 3) throw new Error('mock fail');
    return {id:'c'+attempts}; },
  pinComment: async () => 'ok'}), /mock fail/);
assert.equal(attempts, 3, 'sequence halts on failure');

// --- Preview: pinned CTA first, numbered comments below, XSS escaped ---
const html = P.fbCommentsHTML(
  P.parseFbPackage(P.buildFbPackage({main:'<script>x</script>',
    comments:['<b>one</b>','two','three','four','five'], format:'thread',
    destId:'fb-academy', destName:'Academy <i>'}).body), 'Academy <i>');
assert.ok(html.indexOf('Pinned · first-comment CTA') < html.indexOf('1/5'),
  'CTA previewed first/pinned, thread below');
assert.ok(html.includes('5/5 five') && !html.includes('<b>one</b>') && html.includes('&lt;b&gt;'));
assert.ok(app.includes('fbPackagePreview') && app.includes('fbCommentsHTML(pkg'),
  'package preview wired');
assert.ok(app.includes('return fbPackagePreview(p);'), 'destinationPreview uses package preview');
assert.ok(app.includes('No first-comment CTA attached yet'), 'legacy labelled honestly');
assert.ok(css.includes('.fb-comment.is-cta') && css.includes('.fb-comment.is-thread')
  && css.includes('.mix-table'), 'phase18 css present');
assert.ok(sw.includes('v32-media-derivatives'), 'SW cache version matches current creative-studio release');

// --- Generation briefs: destination + format + thread/CTA rules travel ---
const brief = P.generationBrief({destinationId:'fb-academy', source:'test', format:'thread'});
assert.equal(brief.format_tag, 'thread');
assert.ok(brief.facebook_package.thread.includes('5-10'));
assert.ok(brief.facebook_package.first_comment_cta.includes('0029Va6oOwG5q08b2bDpsq0x'));
assert.ok(brief.facebook_package.publish_sequence.includes('cannot be pre-scheduled'));
assert.ok(brief.template_rules.includes('THREAD FORMAT')
  && brief.template_rules.includes('FIRST-COMMENT CTA REQUIRED')
  && brief.template_rules.includes('Month 1 NO selling')
  && brief.template_rules.includes('FORMAT TAG REQUIRED'));
assert.ok(P.mosesChecklist({channel_id:'fb-academy', body:pkg.body})
  .join(' ').includes('First-comment CTA attached'));
assert.ok(P.mosesChecklist({channel_id:'fb-academy', body:'legacy'})
  .join(' ').includes('First-comment CTA MISSING'));
for (const t of ['prompt-format', 'feed-format', 'cmp-format', 'cmp-cta-kind',
  'cmp-comments', '---COMMENT---', 'buildFbPackage({main:isThread',
  'formatTagOf(p)', 'packagePills(p)', 'publishSequenceHTML(p)', 'sh-mock', 'cmp-mock',
  'counts as ONE batch item', 'formatMixPlanHTML()', 'formatMetricsBoardHTML(mixRows)'])
  assert.ok(app.includes(t), 'wiring: ' + t);

// --- Format mix: rotation per Page/week, tags, receipts-only metrics ---
assert.deepEqual(P.MIX_FORMATS,
  ['thread','long-authority','single-image-hook','carousel','reel-20s','question']);
assert.equal(P.formatLabel('reel-20s'), 'Reel ≤20s');
const weekA = P.mixRotation(0), weekB = P.mixRotation(1);
assert.equal(weekA.length, 7);
assert.ok(weekA.some(d=>d.format==='thread') && weekA.some(d=>d.format==='reel-20s'));
assert.notDeepEqual(weekA.map(d=>d.format), weekB.map(d=>d.format), 'Pages offset, never clones');
assert.equal(P.formatTagOf({format:'carousel', body:'x'}), 'carousel');
assert.equal(P.formatTagOf({format:'post', body:pkg.body}), 'thread');
assert.equal(P.formatTagOf({format:'post', body:'Short question?'}), 'question');
assert.equal(P.formatTagOf({format:'post', body:'x'.repeat(600)}), 'long-authority');
const metrics = P.formatMetrics([
  {channel_id:'fb-academy', format:'thread', status:'live'},
  {channel_id:'fb-academy', format:'thread', status:'awaiting'},
  {channel_id:'fb-energy', format:'reel-20s', status:'live', reach:120, comments:4, shares:2}]);
const threadM = metrics.find(m=>m.format==='thread');
assert.deepEqual([threadM.posts, threadM.live, threadM.reach, threadM.leads], [2,1,null,null],
  'engagement null until a real receipt exists — never invented');
const empty = P.winnersRead([]);
assert.equal(empty.verdict, 'insufficient-receipts');
assert.ok(empty.note.includes('388-followers caution') && empty.note.includes('direction, not law'));
const small = P.winnersRead(metrics);
assert.equal(small.verdict, 'direction-not-law');
assert.equal(small.ranked[0].format, 'reel-20s');
assert.ok(app.includes('real receipts only') && app.includes('not recorded'),
  'metrics board honest empty/zero states');


// --- Accompanying media with EVERY package (02:43 refinement) ---
assert.ok(pkg.body.includes('ACCOMPANYING MEDIA'), 'FB package carries media section');
assert.ok(parsed.mediaPrompt && parsed.mediaPrompt.includes('4:5'));
assert.ok(parsed.mediaPrompt.includes('badge-seated, never bare/raw'));
assert.ok(parsed.altText && parsed.altText.includes('Oshodi, Lagos'));
assert.equal(P.mediaSpecFor('facebook','thread','fb-academy').aspect, '4:5');
assert.equal(P.mediaSpecFor('google','post','gbp-energy').aspect, '4:3');
assert.equal(P.mediaSpecFor('website','post','web-dlpilot').aspect, '16:9');
assert.equal(P.mediaSpecFor('facebook','reel-20s','fb-vibes-studio').aspect, '9:16');
assert.equal(P.mediaSpecFor('facebook','carousel','fb-academy').aspect, '4:5');
assert.ok(P.mediaDesigner('carousel').includes('Nina'));
assert.ok(P.mediaDesigner('reel-20s').includes('Theo'));
assert.ok(P.mediaDesigner('thread').includes('Cleo'));
const spec = P.mediaSpecFor('facebook','thread','fb-academy');
assert.ok(spec.creative_director.includes('Agent IDAN / Cleo lead'));
assert.ok(spec.route.includes('template-rendered vs AI-generated') && spec.route.includes('never fake'));
assert.ok(spec.qa.includes('Moses QA') && spec.gate.includes('words-only waiver'));
assert.ok(spec.ai_label.includes('default ON'));
assert.ok(P.hookOf('AI does not pay you value does always').split(' ').length <= 6);
const ip = P.imagePromptFor({platform:'facebook',format:'thread',destId:'fb-energy',
  destName:'Embassey Energy',main:'Solar sizing starts with your load list, not guesswork.'});
assert.ok(ip.prompt.includes('Solar green') && ip.prompt.includes('Footer: AI CHIEF tag with cropped headshot') && ip.prompt.includes('missing hard-parks'));
assert.ok(brief.accompanying_media && brief.accompanying_media.aspect === '4:5');
assert.ok(brief.template_rules.includes('ACCOMPANYING IMAGE WITH EVERY ITEM'));
assert.ok(brief.template_rules.includes('posts without images did not get desired attention'));
assert.ok(P.stripMediaSection(pkg.body).includes('MAIN POST')
  && !P.stripMediaSection(pkg.body).includes('Image prompt (stored)'));
for (const t of ['media-backfill','needs-media (no QA image, no waiver)',
  'media.backfill_batch','nothing is claimed attached until that receipt exists',
  'deterministic template render (zero-budget, honestly labelled',
  'accompanying image with EVERY item','mediaSectionText({platform:\'google\'',
  'mediaSectionText({platform:\'website\''])
  assert.ok(app.includes(t), 'media wiring: ' + t);

console.log('thread-cta-mix.test.mjs PASS');
