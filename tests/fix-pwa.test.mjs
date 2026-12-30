// Phase 19b fixable regressions — static + pure-logic, no network.
// Run: node tests/fix-pwa.test.mjs
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
import '../src/creative-registry.js';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const sw = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

const pure = app.split('/*PURE17*/')[1].split('/*/PURE17*/')[0]
  + app.split('/*PURE18*/')[1].split('/*/PURE18*/')[0]
  + app.split('/*PURE19*/')[1].split('/*/PURE19*/')[0];
const esc = s => String(s ?? '');
const { CREATE_GROUPS, CREATE_LIMITS, buildFbPackage, parseFbPackage,
  ctaStateOf, mediaStateOf, mediaPill } =
  new Function('esc', pure + '; return {CREATE_GROUPS,CREATE_LIMITS,buildFbPackage,parseFbPackage,ctaStateOf,mediaStateOf,mediaPill};')(esc);

assert.equal(CREATE_LIMITS.facebook.fold, 477);
assert.ok(app.includes('const FB_FOLD_CHARS=477'));
assert.ok(app.includes('body.slice(0,FB_FOLD_CHARS)'));
assert.ok(!app.includes('body.slice(0,280)'));

const pkg = buildFbPackage({ destId: 'fb-academy', destName: 'Academy', main: 'Hello value', format: 'post' });
const parsed = parseFbPackage(pkg.body);
assert.ok(parsed.cta.includes('Follow Academy'));
assert.ok(!parsed.cta.includes('ACCOMPANYING MEDIA'));
assert.ok(!parsed.cta.includes('Image prompt'));
assert.equal(ctaStateOf({ body: pkg.body }), 'pinned-package');
assert.equal(ctaStateOf({ body: 'Great lesson today. Join whatsapp.com/channel/0029Va6oOwG5q08b2bDpsq0x' }), 'cta-in-body-no-package');
assert.equal(ctaStateOf({ body: 'Comment AI below and we reply.' }), 'cta-in-body-no-package');
assert.equal(ctaStateOf({ body: 'A plain legacy post with no call to action.' }), 'no-cta');
assert.ok(app.includes('CTA in body · no pinned package'));
assert.ok(app.includes('No CTA in body and no package'));
assert.equal(mediaStateOf({ media_id: 7, body: pkg.body }), 'attached');
assert.equal(mediaStateOf({ media_waiver: true, body: 'x' }), 'words-only-waiver');
assert.equal(mediaStateOf({ body: pkg.body }), 'prompt-stored-qa-pending');
assert.equal(mediaStateOf({ body: 'legacy, nothing stored' }), 'needs-media-no-prompt');
assert.ok(mediaPill({ body: pkg.body }).includes('prompt stored, QA image pending'));
assert.ok(mediaPill({ body: 'legacy' }).includes('no stored prompt yet'));
assert.ok(app.includes('needs-media (no QA image, no waiver)'));
assert.ok(app.includes('with stored image prompt — QA image pending'));

for (const t of ['PWA Supabase store (this app only)','Command Centre Space counts are a separate store/scope',
  'never force them equal or re-import','PWA Supabase store breakdown:','awaiting + ',
  'total in PWA Drive index','pictures + ','(PWA Supabase index of the 9 shared folders only',
  'separate scope/record class; a small difference is labelled, never deleted'])
  assert.ok(app.includes(t), 'scope label: ' + t);
assert.ok(css.includes('@media(max-width:560px)'));
assert.ok(css.includes('button.dest-row{flex-wrap:wrap'));
assert.ok(css.includes('.dest-row .pill{order:3'));
assert.ok(css.includes('overflow-wrap:break-word'));
assert.ok(!/\.dest-(row|head)[^{]*\{[^}]*text-overflow/.test(css));
assert.ok(!/\.dest-(row|head)[^{]*\{[^}]*white-space:nowrap/.test(css));
assert.equal(CREATE_GROUPS[0].destinations[0].id, 'fb-academy');
assert.ok(CREATE_GROUPS[0].destinations.some(d => d.name.length >= 40));
assert.ok(app.includes('EMBASSEY') && !app.includes('hero-logo'));
assert.ok(sw.includes('v32-media-derivatives'));
assert.ok(sw.includes("url.pathname === '/health'"));
assert.ok(sw.includes("startsWith('/api/')") && sw.includes("startsWith('/auth/')"));
assert.ok(sw.includes("'src/prompts.js'"));
assert.ok(sw.includes("'public/icons/icon.svg'"));
assert.ok(app.includes('auto-send OFF') && app.includes('batch 25'));
assert.ok(app.includes('9 shared folders only'));
console.log('fix-pwa.test.mjs PASS');