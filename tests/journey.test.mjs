// Phase 29 joyful journey — context, one primary, card tap, tap metrics.
import { readFileSync } from 'node:fs';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
assert(app.includes('You are here:'), 'where-you-are bar');
assert(app.includes('contextBar(door) + screens[door]()'), 'context on every screen');
assert(app.includes('tapsSinceEntry=0'), 'tap counter resets per screen');
assert(app.includes("journeyRecord('approve')") && app.includes("journeyRecord('receipt')"), 'taps measured');
assert(app.includes('target ≤3'), 'tap target shown plainly');
assert(app.includes("primary:1"), 'one primary + More');
assert(css.includes('.btn-primary') && css.includes('.context-bar'), 'gold primary + context css');
assert(app.includes("card.querySelector('[data-view-post]')?.click()"), 'whole-card tap');
assert(app.includes('Tap card to view full post'), 'plain card hint');
assert(app.includes('Hold for later') && !app.includes('Hold (shadow log)'), 'plain labels');
assert(app.includes('How the Approver works'), 'explanation folded, safe lane front');
assert(app.includes("['safe','review','park']"), 'safe lane first');
assert(!app.includes('data-sched-post="${i}" title="Open the exact destination preview"'), 'row tap replaces Preview button');
console.log('journey.test.mjs PASS');
