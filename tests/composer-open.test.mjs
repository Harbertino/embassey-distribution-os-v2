// Regression: composer must open before any destination is selected.
// 258b7a9 templateHTML dereferenced g.destinations with selGroup=null,
// so Create post silently no-opped in a real browser while static tests passed.
import { readFileSync } from 'node:fs';
import assert from 'node:assert';
const app = readFileSync(new URL('../src/app.js', import.meta.url), 'utf8');
const index = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

const tpl = app.slice(app.indexOf('const templateHTML=()=>{'), app.indexOf("if(selGroup==='facebook')"));
assert.ok(tpl.includes('if(!selGroup||!selId||!g) return'),
  'templateHTML guards missing platform/destination before dereferencing destinations');
assert.ok(tpl.indexOf('if(!selGroup||!selId||!g) return') < tpl.indexOf('g.destinations.find'),
  'templateHTML guard runs before dereferencing destinations');
assert.ok(app.includes('function draw(){\n      if(!selGroup||!selId) return;'),
  'draw() guards missing destination');
assert.ok(!app.includes("supabaseUrl || 'https://hpyxxiwhcxjtbgojsiqt.supabase.co'"),
  'no production Supabase fallback in staging build');
assert.ok(app.includes('id="cmp-upload-test"'),
  'controlled staging upload test button exists (no post created)');
assert.ok(app.includes("cfg.supabaseUrl!=='https://qfwicxhrqrenuxfquxbj.supabase.co'"),
  'upload test is bound to isolated staging project only');
const send = app.slice(app.indexOf("$c('cmp-send').onclick"));
assert.ok(send.indexOf('EDOS_MEDIA_ASSETS.upload') < send.indexOf("sbFetch('/rest/v1/pipeline_posts',{method:'POST'"),
  'media uploads before pipeline insert, never post-first');
assert.ok(!index.includes('\\n<script'), 'index.html has no literal \\n between script tags');
console.log('composer-open regression PASS');
