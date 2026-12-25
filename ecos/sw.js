// ECOS offline: page from the network when it answers quickly, else from the cache; voices from the cache first.
const CACHE = 'ecos-81d8c34a0960', FILES = ["./","voice/d1.mp3","voice/e.mp3","voice/m.mp3","voice/w1.mp3","voice/x1.mp3","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-mask.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ecos-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  if (e.request.mode === 'navigate') { e.respondWith((async () => { const c = await caches.open(CACHE), old = await c.match('./'); const net = fetch(e.request).then(r => { if (!r.ok) throw 0; return r; }); net.catch(() => { }); try { return await Promise.race([net, new Promise((_, no) => { if (old) setTimeout(no, 3000); })]); } catch { return old || net; } })()); return; }
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request)).then(r => r || fetch(e.request)));
});
