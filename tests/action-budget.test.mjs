// Phase 28 action budget — max 3 primary actions visible per surface.
import { readFileSync } from 'node:fs';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } };
const pure = app.split('/*PURE28*/')[1].split('/*/PURE28*/')[0];
const { splitActions, MAX_PRIMARY_ACTIONS } =
  new Function(pure + ';return {splitActions,MAX_PRIMARY_ACTIONS};')();
assert(MAX_PRIMARY_ACTIONS === 3, 'cap is 3');
for (const n of [0,1,2,3,4,5,6,8,10]) {
  const items = Array.from({length:n},(_,i)=>'b'+i);
  const {primary, overflow} = splitActions(items);
  const visible = primary.length + (overflow.length ? 1 : 0); // + More control
  assert(visible <= 3, `n=${n} visible ${visible} <= 3`);
  assert(primary.length + overflow.length === n, `n=${n} nothing lost`);
}
// Packed surfaces routed through actionBar
for (const t of ['Post tools','Matrix filter','Inbox door filter','Jump to section',
  'Prompt part filter','Drive folder filter'])
  assert(app.includes(`label:'${t}'`) || app.includes(`{label:'${t}'`), 'actionBar ' + t);
// Active filter named on More (never silently hidden)
assert(app.includes("'More · '+state.mxFilter"), 'matrix active named');
assert(app.includes('More · '), 'overflow active naming');
// Destructive/publish never in overflow: no delete/post-now buttons anywhere in toolbar module
const mod = app.split('Phase 28 action budget')[1].split('async function copyExact')[0];
assert(!/data-tool="(delete|publish|post-now)"/.test(mod), 'no destructive tool');
assert(app.includes('never rendered here'), 'gate documented');
// Overflow CSS: 44px summary, open state
assert(css.includes('.overflow>summary') && css.includes('min-height:44px'), 'overflow css');
console.log('action-budget.test.mjs PASS');
