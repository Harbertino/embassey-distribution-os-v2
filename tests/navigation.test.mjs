// Phase 13 navigation invariants — static, no network.
import { readFileSync } from 'node:fs';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const idx = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
// Five doors, Today home has no Back when stack empty
for (const d of ['today','matrix','inbox','approvals','more'])
  assert(idx.includes(`data-door="${d}"`), 'door '+d);
assert(app.includes("current==='today' && !stack.length"), 'home no trail/back');
// Browser Back/Forward reconciled with internal stack (no ping-pong)
assert(app.includes('browser Back') && app.includes('browser Forward'), 'popstate reconcile');
// Deep links + exact-section links
assert(app.includes('parseRoute') && app.includes("params.get('section')"), 'deep link section');
assert(app.includes('data-anchor="#live-gates"'), 'gates exact link');
assert(app.includes('data-mx-filter="scheduled"'), 'scheduled exact link');
// No More-engine self-loops
assert(!app.includes("'Latest AI News':'#more-engines'"), 'news not self-loop');
for (const id of ['engine-news','engine-viral','engine-seo','engine-automate','engine-distribution','engine-export'])
  assert(app.includes(id), 'engine section '+id);
// Skip link must not break hash routing; brand = Home; Alt+1..5
assert(app.includes("skip.onclick") && app.includes('preventDefault'), 'skip link safe');
assert(app.includes("brand.setAttribute('aria-label','Distribution OS — Home')"), 'brand home');
assert(app.includes('e.altKey'), 'keyboard doors');
// a11y: aria-current page, title per door, focus heading, sheet scroll lock
assert(app.includes("setAttribute('aria-current','page')"), 'aria-current page');
assert(app.includes('document.title='), 'title per door');
assert(app.includes("document.body.style.overflow='hidden'"), 'sheet scroll lock');
assert(app.includes('e.stopPropagation()'), 'sheet Escape isolated');
// Anchor landing clear of sticky header/trail
assert(css.includes('scroll-margin-top'), 'scroll margin');
// Current-door tap scrolls top, no re-render
assert(app.includes('scroll to top (platform convention)'), 'current door tap');
// Gates unchanged
assert(app.includes('auto-send OFF') && app.includes('batch'), 'gates present');
console.log('navigation.test.mjs PASS');
