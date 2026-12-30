// Versioned shell cache. Never cache API/health/auth — live data must stay live.
const CACHE = 'embassey-distribution-os-v32-media-derivatives';
const SHELL = ['./', 'index.html', 'src/styles.css', 'src/config.js', 'src/data.js',
  'src/prompts.js', 'src/approval-routing.js', 'src/platform-compliance.js', 'src/creative-registry.js', 'src/media-assets.js', 'src/app.js', 'manifest.webmanifest', 'public/icons/icon.svg'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(SHELL)))); // no skipWaiting: user taps Reload
self.addEventListener('message', e => { if (e.data === 'SKIP_WAITING') self.skipWaiting(); });
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // Never cache: health, Supabase API/auth, any cross-origin request.
  if (url.origin !== self.location.origin || url.pathname === '/health'
      || url.pathname.startsWith('/api/') || url.pathname.startsWith('/auth/')) return;
  const isShell = SHELL.some(s => url.pathname.endsWith(s.replace('./', '/')) || url.pathname === '/');
  if (!isShell) return; // network-only for everything else
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return r;
  }).catch(() => caches.match(e.request).then(m => m || caches.match('index.html'))));
});