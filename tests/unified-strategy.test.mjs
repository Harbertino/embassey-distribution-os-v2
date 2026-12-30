// Phase 26 unified pain-story + proof-flow strategy invariants — pure logic, no network.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
globalThis.window = globalThis;
await import('../src/creative-registry.js');
await import('../src/platform-compliance.js');
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const pure = app.split('/*PURE24*/')[1].split('/*/PURE24*/')[0]
  + app.split('/*PURE17*/')[1].split('/*/PURE17*/')[0]
  + app.split('/*PURE18*/')[1].split('/*/PURE18*/')[0]
  + app.split('/*PURE19*/')[1].split('/*/PURE19*/')[0];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const F = new Function('esc', pure + `; return {CREATE_GROUPS,CREATE_LIMITS,platformOf,destinationOf,templateRules,
  validateGenerated,mosesChecklist,generationBrief,mediaSpecFor,UNIFIED_CONTENT_STRATEGY,DIVISION_PAIN_BANKS,
  DIVISION_PROOF_FLOW,painBankFor,proofFlowFor,divisionStrategyText,chiefAssess,chiefVisualAssess,chiefShadowEntry,chiefLearningStats};`)(esc);

// Every named division/page/platform is a destination inheriting the strategy.
const dests = F.CREATE_GROUPS.flatMap(g => g.destinations.map(d => ({...d, group:g.id})));
for (const id of ['fb-academy','fb-services','fb-vibes-studio','fb-energy','fb-academic-press','fb-dlcd-hub',
  'fb-nerdc-lesson-planner','fb-vibe-coding-academy','fb-personal-profile','yt-aichiefpriesttv',
  'gbp-academy','gbp-energy','gbp-services','gbp-synergy','web-dlpilot','tt-embassydigital',
  'tt-aichiefpriest001','x-aichiefpriest','tg-ai-insights','wa-channel','wa-ai-insights'])
  assert.ok(dests.some(d => d.id === id), 'destination ' + id);
for (const d of dests) {
  const rules = F.templateRules(d.group, d.name, d.id);
  for (const t of ['UNIFIED EMBASSEY CONTENT STRATEGY','story hook','pain','Communicate the need',
    'PROOF FLOW','MINDSET SHIFT','WINNERS STYLE','neon','NO cut faces','FOOTER TAG REQUIRED',
    'AI CHIEF cropped-headshot','Safe/Review/Park','batch 25','auto-send OFF','DIVISION PAIN BANK'])
    assert.ok(rules.includes(t), d.id + ' missing ' + t);
  const brief = F.generationBrief({destinationId:d.id, source:'test'});
  assert.ok(brief.unified_strategy && brief.pain_bank.pains.length >= 3 && brief.proof_flow.proof
    && brief.division_strategy.includes('PROOF FLOW'), d.id + ' brief');
  assert.equal(brief.auto_send, false);
}
// Pain banks: all nine audiences, proof anchors exact/no invented titles.
assert.deepEqual(Object.keys(F.DIVISION_PAIN_BANKS),
  ['academy','services','vibes','energy','press','dlcd','dlpilot','vibe','personal']);
assert.ok(!JSON.stringify(F.DIVISION_PROOF_FLOW).includes('Google Certified Trainer'));
assert.ok(F.DIVISION_PROOF_FLOW.personal.proof.includes('no BSc claim'));
assert.ok(F.DIVISION_PROOF_FLOW.dlcd.proof.includes('300 attendance instances'));
assert.equal(F.painBankFor('fb-energy').division.includes('Solar'), true);
assert.equal(F.painBankFor('wa-channel').division.includes('AI CHIEF'), true);

// Platform templates/limits/aspects from generation.
assert.equal(F.platformOf('x-aichiefpriest'), 'x');
assert.equal(F.validateGenerated({channel_id:'x-aichiefpriest', body:'x'.repeat(281)}).flag, 'over-limit');
assert.equal(F.validateGenerated({channel_id:'tt-embassydigital', body:'x'.repeat(2201)}).flag, 'over-limit');
assert.equal(F.validateGenerated({channel_id:'tg-ai-insights', body:'x'.repeat(4097)}).flag, 'over-limit');
assert.ok(F.validateGenerated({channel_id:'wa-channel', body:'hello'}).warnings.join(' ').includes('draft-paste'));
assert.ok(F.validateGenerated({channel_id:'fb-academic-press', body:'hello'}).warnings.join(' ').includes('Page not created'));
assert.ok(F.validateGenerated({channel_id:'fb-personal-profile', body:'hello'}).warnings.join(' ').includes('manual only'));
assert.ok(F.mediaSpecFor('tiktok','tiktok-video','tt-embassydigital').aspect.includes('9:16'));
assert.ok(F.mediaSpecFor('x','x-post','x-aichiefpriest').aspect.includes('16:9'));
assert.ok(F.mediaSpecFor('whatsapp','whatsapp-post','wa-channel').aspect.includes('4:5'));
assert.ok(F.mosesChecklist({channel_id:'tt-embassydigital', body:'hi'}).join(' ').includes('PROOF FLOW'));

// Approver: generic / no-pain / no-story park; proof+mindset required for Safe.
const ok = { flag:'compliant', reason:'ok', warnings:[] };
const policyCtx = { peers:[], validation:ok, contentHash:'copy-v1', visualHash:'visual-v1',
  complianceEvidence:{ platform:'tiktok', destinationId:'tt-embassydigital', format:'tiktok-video',
    sourceUrl:'https://www.tiktok.com/community-guidelines', verifiedAt:new Date().toISOString(),
    policyVersion:'2026-12', contentHash:'copy-v1', visualHash:'visual-v1',
    checks:[{mandatory:true,result:'pass',evidence:'Official policy checked for test fixture.'}] } };
const base = { id:1, channel_id:'tt-embassydigital', title:'Sunday night notes steal rest', media_id:9,
  format:'tiktok-video', media_asset:{id:9,qa_score:95,qa_passed:true,hook:'Notes steal rest',storage_path:'posters/x.png',footer_tag:true} };
const good = { ...base, body:'Last week in Oshodi, a teacher was stuck: Sunday-night notes steal her rest, that problem hurts. '
  + 'Here is the step system — proof: 4,710 scheme topics built in, from suffering to system. Follow and comment your subject.\\n'
  + 'Media spec: 9:16 TikTok cover · Division colour: Media purple #9333EA\\n'
  + 'Image prompt (stored): Create a 9:16 TikTok cover. Topic-connected emotional visual storytelling scene: teacher in classroom at night, neon purple glow on Embassey navy. Hook value: plan faster.\\n'
  + 'Hook: Notes steal rest\\nAlt text: Teacher planning lessons, purple. Footer: AI CHIEF tag with cropped headshot, neon ring.' };
let a = F.chiefAssess(good, policyCtx);
assert.equal(a.lane, 'safe', a.defects.join(' | '));
for (const body of ['We are excited to announce our new programme. Follow and comment today please now.',
  'In today\'s fast-paced world, unlock your potential with us. Follow and comment today please.',
  'Teachers struggle with lesson notes and it is a problem. Here is the step system, proof: 4,710 scheme topics, from suffering to system. Follow and comment.']) {
  a = F.chiefAssess({ ...good, body: body + '\\n' + good.body.split('\\n').slice(1).join('\\n') }, policyCtx);
  assert.equal(a.lane, 'park', body);
}
a = F.chiefAssess({ ...good, body: good.body.replace('proof: 4,710 scheme topics built in, from suffering to system. ', '') },
  policyCtx);
assert.notEqual(a.lane, 'safe', 'no proof beat never Safe');
assert.ok(a.defects.join(' ').includes('proof'));
// Month-1 algorithm training: selling/ads park; ledger compounds.
for (const t of ['MONTH-1 ALGORITHM-TRAINING MODE','NO marketing, NO selling, NO ads','train the Facebook/YouTube',
  'LEARNING LEDGER','more optimal, productive and precise than human managers'])
  assert.ok(F.UNIFIED_CONTENT_STRATEGY.includes(t), t);
a = F.chiefAssess({ ...good, body: good.body.replace('Follow and comment your subject.', 'Enrol now, only ₦40,000, buy now!') },
  policyCtx);
assert.equal(a.lane, 'park', 'Month-1 selling parks');
assert.ok(a.defects.join(' ').includes('Month-1'));
const brief26 = F.generationBrief({destinationId:'fb-academy', source:'test'});
assert.ok(brief26.month1_mode.includes('ALGORITHM-TRAINING') && brief26.learning_ledger.includes('shadow'));
const ledger = [1,2,3].map(i => F.chiefShadowEntry({id:i,channel_id:'fb-academy',format:'thread',title:'t'+i},
  {lane:'safe',score:98,defects:[],triage:[]}, 'approved', {saves:10,shares:2,comments:5,leads:1}));
const L = F.chiefLearningStats(ledger);
assert.equal(L.accuracy, 100); assert.equal(L.byFormat.thread.saves, 30);
assert.ok(L.lessons[0].includes('performance receipts'));
console.log('unified-strategy PASS');
