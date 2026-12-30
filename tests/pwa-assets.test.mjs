// PWA shell integrity: every declared local asset must exist and be precached.
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const html = readFileSync(resolve(root, 'index.html'), 'utf8');
const manifest = JSON.parse(readFileSync(resolve(root, 'manifest.webmanifest'), 'utf8'));
const sw = readFileSync(resolve(root, 'sw.js'), 'utf8');
const css = readFileSync(resolve(root, 'src/styles.css'), 'utf8');
const local = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m => m[1])
  .filter(p => !/^(?:https?:|#|data:)/i.test(p) && !p.startsWith('mailto:'));
for (const path of local) assert.ok(existsSync(resolve(root, path)), `index asset exists: ${path}`);
for (const icon of manifest.icons || []) assert.ok(existsSync(resolve(root, icon.src)), `manifest icon exists: ${icon.src}`);
for (const shortcut of manifest.shortcuts || []) {
  assert.ok(shortcut.url.startsWith('./#/'), `shortcut route is local: ${shortcut.url}`);
  for (const icon of shortcut.icons || []) assert.ok(existsSync(resolve(root, icon.src)), `shortcut icon exists: ${icon.src}`);
}
const shellBlock = sw.match(/const SHELL = \[([\s\S]*?)\];/);
assert.ok(shellBlock, 'service worker declares shell assets');
for (const [, path] of shellBlock[1].matchAll(/'([^']+)'/g)) {
  const clean = path.replace(/^\.\//, '');
  assert.ok(existsSync(resolve(root, clean)), `precache asset exists: ${path}`);
}
assert.ok(shellBlock[1].includes('src/prompts.js'), 'prompt library is available offline');
const app = readFileSync(resolve(root, 'src/app.js'), 'utf8');
assert.ok(app.includes('public/icons/icon.svg'), 'app uses the existing local icon for preview avatars');
assert.ok(existsSync(resolve(root, 'public/icons/icon.svg')), 'app preview avatar asset exists');
assert.ok(!app.includes('device-file:'), 'local files are never represented as fake storage paths');
assert.match(app, /id="cmp-file"/, 'composer exposes local media selection for preview');
assert.match(app, /id="sh-file"[^>]*disabled/, 'post-sheet local file upload is disabled until Storage is configured');
assert.ok(app.includes('storage_path:link,'), 'media metadata stores only an HTTPS hosted media reference');
assert.match(app, /async function stableExternalRef\(channel,title,body\)/, 'UI imports derive deterministic references from canonical content');
assert.match(app, /external_ref:await stableExternalRef\(channel,f.title,f.body\)/, 'composer writes a stable idempotency reference');
assert.match(app, /external_ref:x.external_ref/, 'Feed In writes a stable idempotency reference');
assert.match(app, /crypto\.subtle\.digest\('SHA-256'/, 'idempotency references use SHA-256');
assert.match(app, /let renderGeneration = 0/, 'navigation renders have a monotonic generation');
assert.match(app, /async function hydrateLive\(door,generation=renderGeneration\)/, 'live hydration is bound to its originating render');
assert.match(app, /if\(!isCurrent\(\)\) return;/, 'stale live hydration exits before writing into a newer screen');
assert.match(app, /generation!==renderGeneration \|\| current!==door/, 'late hydration completion cannot update the active navigation dock');

assert.ok(!/icon-(?:192|512)|apple-touch-icon|maskable-512/.test(html + JSON.stringify(manifest) + sw),
  'no references to removed/missing raster icon assets');
console.log('pwa-assets.test.mjs PASS');
assert.match(app, /id="cmp-drop"/, 'composer exposes an interactive drag-and-drop media zone');
assert.match(app, /chooseLocalMedia\(file\)/, 'composer validates and previews selected local media');
assert.match(app, /cmp-media-zoom/, 'composer exposes crop zoom controls');
assert.match(app, /cmp-media-remove/, 'composer allows removing a selected local preview');
assert.match(app, /Secure staging media upload is disabled pending authenticated end-to-end verification/, 'local preview cannot be mistaken for durable uploaded media');
assert.match(css, /\.media-drop\.is-dragover/, 'drop zone has an accessible visual drag state');
assert.match(css, /\.media-live-preview/, 'live media preview has dedicated responsive styling');

assert.match(app, /creative-live-slot/, 'selected media is inserted into the destination preview');
assert.match(app, /Selected image · destination preview/, 'image preview is explicitly identified');
assert.match(app, /Selected video · local preview/, 'video preview is explicitly identified');
assert.match(css, /\.creative-live-media/, 'destination media preview is styled responsively');

assert.match(app, /window\.EDOS_MEDIA_ASSETS\?\.validateFile/, 'composer uses shared media validation');
assert.match(sw, /src\/media-assets\.js/, 'service worker precaches secure media module');
assert.match(sw, /v32-media-derivatives/, 'Creative Studio assets use a new PWA cache version');

assert.match(app, /const mediaOn=\(\)=>!!\(selectedMedia/, 'drag-dropped media participates in composer state');
assert.match(app, /const link=val\('cmp-link'\), file=selectedMedia/, 'local drag/drop media is blocked from approval insertion until upload');
assert.match(app, /cmp-media-x/, 'manual crop positioning is exposed');

assert.match(app, /FORMAT_TAGS\.filter\(f=>\['thread','long-authority','single-image-hook','carousel','reel-20s','question','post'\]\.includes\(f\.id\)\)/,
  'Facebook composer exposes only Facebook-native format options');
assert.match(app, /creativeContract=globalThis\.EDOS_CREATIVE_REGISTRY\?\.resolve\(contractPlatform,contractFormat\)/,
  'approval insertion resolves an explicit platform/format contract');
assert.match(app, /Unsupported creative format — blocked/,
  'unsupported platform/format combinations fail closed before approval insertion');

assert.match(app, /aria-label="Platform format preview contract"/,
  'live preview exposes the resolved destination and format contract');
assert.match(app, /Editor: <code>/,
  'preview identifies the intended editor contract');
assert.match(app, /Format checks:/,
  'preview exposes the applicable format-specific checklist');
assert.match(css, /\.creative-contract\{/,
  'platform-format contract has dedicated responsive styling');

assert.match(app, /Carousel slide-by-slide editor/, 'Facebook carousel exposes independent slide copy fields');
assert.match(app, /data-carousel-slide=/, 'carousel slide content is independently addressable');
assert.match(app, /carouselOk:fmt!=='carousel'\|\|carouselSlides.length===3/, 'carousel submission requires three non-empty slide cards');
assert.match(app, /Carousel blocked/, 'incomplete carousel is blocked before approval insertion');
assert.match(app, /Carousel preview · 3 slides/, 'carousel preview renders the slide sequence');
assert.match(css, /\.carousel-preview-track\{/, 'carousel preview uses a dedicated horizontal slide strip');
assert.match(css, /@media\(max-width:560px\)/, 'carousel preview has a mobile layout');
console.log('creative-studio carousel assertions PASS');
