// Phase 17 Create Post picker invariants — static + pure-logic, no network.
// Run: node tests/create-post.test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
globalThis.window = globalThis;
new Function(readFileSync(new URL('../src/creative-registry.js', import.meta.url), 'utf8'))();

// Evaluate the PURE17 block exactly as shipped in app.js.
const pure = app.split('/*PURE17*/')[1].split('/*/PURE17*/')[0]
  + app.split('/*PURE18*/')[1].split('/*/PURE18*/')[0] // Phase 18 package logic
  + app.split('/*PURE19*/')[1].split('/*/PURE19*/')[0]; // Phase 19 YouTube
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const { CREATE_GROUPS, CREATE_LIMITS, accordionNext, accordionSelect, charStatus, slugify,
  platformOf, destinationOf, templateRules, validateGenerated, mosesChecklist, generationBrief } =
  new Function('esc', pure + '; return {CREATE_GROUPS,CREATE_LIMITS,accordionNext,accordionSelect,charStatus,slugify,platformOf,destinationOf,templateRules,validateGenerated,mosesChecklist,generationBrief};')(esc);

// Phase 26: 8 groups — Facebook (7 Pages + Academic Press to-create + personal manual), Google one category, Website, YouTube, TikTok, X, Telegram, WhatsApp.
assert.deepEqual(CREATE_GROUPS.map(g => g.id), ['facebook', 'google', 'website', 'youtube', 'tiktok', 'x', 'telegram', 'whatsapp']);
assert.deepEqual(CREATE_GROUPS.map(g => g.destinations.length), [9, 4, 6, 1, 2, 1, 1, 2]);
// Academy first everywhere it leads.
assert.equal(CREATE_GROUPS[0].destinations[0].name, 'Embassey Digital and Tech Academy');
assert.equal(CREATE_GROUPS[0].destinations[0].sub, '@Embasseydigital');
assert.deepEqual(CREATE_GROUPS[0].destinations.map(d => d.name), [
  'Embassey Digital and Tech Academy', 'Embassey Digital and Tech Services',
  'DLPilot by Embassey', 'AI Vibe Coding Academy',
  'Digital Literacy and Career Development Hub', 'Embassey Energy', 'Vibes Studio',
  'Embassey Academic Press', 'AI CHIEF PRIEST — personal profile']);
// Google: ONE category, verified badges + stars, unverified gated.
const g = CREATE_GROUPS[1].destinations;
assert.deepEqual(g.map(d => [d.name, d.verified]), [
  ['EMBASSEY DIGITAL AND TECH ACADEMY', true], ['EMBASSEY ENERGY', true],
  ['EMBASSEY DIGITAL AND TECH SERVICES', false], ['EMBASSEY SYNERGY', false]]);
assert.equal(g[0].stars + '/' + g[0].reviews, '5.0/8');
assert.equal(g[1].stars + '/' + g[1].reviews, '5.0/2');
assert.ok(g[2].sub.includes('publish gated') && g[3].sub.includes('draft/approval only'));
// Websites grouped inside Website; Energy Lovable never Netlify; Netlify blocked.
const w = CREATE_GROUPS[2].destinations;
const energy = w.find(d => d.url && d.url.includes('embasseyenergy'));
assert.equal(energy.url, 'https://embasseyenergy.lovable.app/');
assert.ok(!JSON.stringify(energy).toLowerCase().includes('netlify'), 'Energy never Netlify');
const net = w.find(d => d.route === 'netlify-blocked');
assert.ok(net.sub.includes('embasseydigital.netlify.app') && net.sub.includes('wrong account'));
assert.ok(w.filter(d => d.route === 'vercel').length >= 3, 'Vercel projects ready');

// Accordion: ONE open at a time — opening/selecting closes the others.
let open = 'facebook';
open = accordionNext(open, 'google'); assert.equal(open, 'google');
open = accordionNext(open, 'website'); assert.equal(open, 'website');
open = accordionNext(open, 'website'); assert.equal(open, null, 'tap open group closes it');
open = accordionSelect('google', 'facebook'); assert.equal(open, 'facebook');
for (const a of ['facebook', 'google', 'website', 'youtube', null])
  for (const b of ['facebook', 'google', 'website', 'youtube']) {
    const r = accordionNext(a, b);
    assert.ok(r === null || r === b, 'result is one group or none, never two');
    assert.equal(accordionSelect(a, b), b);
  }
assert.ok(app.includes("if(!selGroup) return"), 'platform-first step is rendered before destination selection');
assert.ok(app.includes("data-dest-group"), 'platform cards select one platform');
assert.ok(app.includes("data-back-platform"), 'destination step can return to platform selection');
assert.ok(app.includes("data-change-destination"), 'selected destination can be changed');
assert.ok(app.includes("if(!selGroup||!selId) return"), 'composer waits until destination is selected');
assert.ok(app.includes("dest-selected-summary"), 'selected destination is collapsed to a summary');

// Hard limits block; guidance warns but does not block.
assert.equal(CREATE_LIMITS.facebook.hard, 63206);
assert.equal(CREATE_LIMITS.google.hard, 1500);
assert.equal(charStatus('facebook', 63206).over, false);
assert.equal(charStatus('facebook', 63207).over, true);
assert.equal(charStatus('facebook', 478).state, 'warn');       // past ~477 See-more fold
assert.equal(charStatus('facebook', 478).over, false);
assert.equal(charStatus('google', 1500).over, false);
assert.equal(charStatus('google', 1501).over, true);
assert.equal(charStatus('google', 200).state, 'ok');           // recommended 150–300
assert.equal(charStatus('google', 301).state, 'warn');
assert.equal(charStatus('google', 149).state, 'warn');
assert.equal(charStatus('seoTitle', 61).over, false);
assert.equal(charStatus('metaDesc', 156).state, 'warn');
assert.ok(app.includes("send.disabled=true"), 'over-limit disables Save to Approvals');
assert.ok(app.includes('Over limit — blocked'), 'over-limit guard in send handler');
assert.ok(app.includes('char-count'), 'live counter wired');

// Slug auto.
assert.equal(slugify('AI Does Not Pay You: Value Does!'), 'ai-does-not-pay-you-value-does');
assert.equal(slugify(''), 'embassey-article');

// Templates + gates present; FB preview component untouched/reused.
for (const s of ['googlePreview', 'articlePreview', 'fbPackagePreview({channel_id:channelId()', // Phase 18: package preview wraps the identical fbPreview
  'Learn more', 'Sign up', 'AEO answer block', 'GEO entity facts', 'Internal links + UTM',
  'auto-send OFF', 'Month 1: no selling', 'never re-import', '9 shared folders only',
  'batch 25', 'No Facebook personal login', 'Create post'])
  assert.ok(app.includes(s), 'present: ' + s);
assert.ok(css.includes('.dest-group.is-open') && css.includes('.char-count.is-over')
  && css.includes('.g-post') && css.includes('.a-post'), 'phase17 css present');

// Generation-side enforcement: destination before generation, gate before Approvals.
assert.equal(platformOf('fb-academy'), 'facebook');
assert.equal(platformOf('gbp-energy'), 'google');
assert.equal(platformOf('web-dlpilot'), 'website');
assert.equal(platformOf('personal'), null);
assert.equal(destinationOf('fb-academy').name, 'Embassey Digital and Tech Academy');
assert.ok(templateRules('google', 'EMBASSEY ENERGY').includes('1,500'));
assert.ok(templateRules('facebook').includes('63,206') && templateRules('facebook').includes('477'));
assert.ok(templateRules('website').includes('AEO') && templateRules('website').includes('GEO'));
assert.ok(templateRules('facebook').includes('Maya') && templateRules('facebook').includes('NEVER silently truncate'));
assert.equal(validateGenerated({channel_id:'fb-academy', body:'x'.repeat(63207)}).flag, 'over-limit');
assert.equal(validateGenerated({channel_id:'gbp-academy', body:'x'.repeat(1501)}).flag, 'over-limit');
assert.equal(validateGenerated({channel_id:'gbp-academy', body:'x'.repeat(200)}).flag, 'compliant');
assert.equal(validateGenerated({channel_id:'', body:'hello'}).flag, 'needs-destination');
assert.equal(platformOf('tt-embassydigital'), 'tiktok');
assert.equal(validateGenerated({channel_id:'tt-embassydigital', body:'x'.repeat(2201)}).flag, 'over-limit');
assert.equal(validateGenerated({channel_id:'x-aichiefpriest', body:'x'.repeat(281)}).flag, 'over-limit');
assert.ok(validateGenerated({channel_id:'gbp-services', body:'x'.repeat(200)}).warnings.join(' ').includes('Unverified'));
const brief = generationBrief({destinationId:'gbp-energy', source:'test'});
assert.equal(brief.destination_platform, 'google');
assert.equal(brief.destination_name, 'EMBASSEY ENERGY');
assert.ok(brief.template_rules.includes('DESTINATION FIRST'));
assert.ok(mosesChecklist({channel_id:'fb-academy', body:'hi'})[0].includes('Platform-format compliance'));
for (const t of ['generationBrief({destinationId:destId', 'prompt-dest', 'x.parked',
  'destinationPreview({channel_id:ch', 'flagCounts(approvalRows)', 'parkedRows',
  'template gate', 'Moses QA checklist'])
  assert.ok(app.includes(t), 'generation wiring: ' + t);
console.log('create-post.test.mjs PASS');
