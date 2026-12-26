// ECOS offline: page from the network when it answers quickly, else from the cache. Voices are big (about 45 MB in all): each pack is kept when a region first needs it, and only until its content changes (?v=…).
const VOICES = 'ecos-voices', CACHE = 'ecos-0f780ca8ab9a', FILES = ["./","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-mask.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ecos-') && k !== CACHE && k !== VOICES).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') { e.respondWith((async () => { const c = await caches.open(CACHE), old = await c.match('./'); const net = fetch(e.request).then(r => { if (!r.ok) throw 0; return r; }); net.catch(() => { }); try { return await Promise.race([net, new Promise((_, no) => { if (old) setTimeout(no, 3000); })]); } catch { return old || net; } })()); return; }
  if (/\/voice\//.test(u.pathname)) { e.respondWith((async () => { const c = await caches.open(VOICES), old = await c.match(e.request); if (old) return old; const r = await fetch(e.request); if (r.ok && r.status === 200) { const copy = r.clone(); e.waitUntil((async () => { for (const k of await c.keys()) if (new URL(k.url).pathname === u.pathname) await c.delete(k); await c.put(e.request, copy); })().catch(() => { })); } return r; })()); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
});
