/* Nur für Benachrichtigungen. Lädt und speichert nichts vom Spiel. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {}; try { d = e.data.json(); } catch { }
  // „Fertig“ ersetzt ein nicht beachtetes „Da ist etwas los“ derselben Arbeit
  const tag = d.id === 'ereignis' || d.id === 'fertig' ? 'arbeit' : d.id || 'trockenfall';
  e.waitUntil(self.registration.showNotification(d.titel || 'Trockenfall', { body: d.text || 'Schau vorbei.', icon: 'icon-192.png', tag, renotify: true, lang: 'de' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => { const c = cs.find(c => c.url.startsWith(self.registration.scope)); return c ? c.focus() : self.clients.openWindow('./'); }));
});
