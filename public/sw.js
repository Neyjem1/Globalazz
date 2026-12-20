/* GlobalAz — Service Worker: offline səhifə + statik fayl keşi. /api sorğuları HEÇ VAXT keşlənmir. */
const CACHE = 'globalaz-v1';
const SHELL = ['/offline.html', '/icon-192.png', '/icon-512.png', '/icon.svg'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== location.origin || u.pathname.startsWith('/api/') || u.pathname === '/admin') return;
  if (r.mode === 'navigate') { e.respondWith(fetch(r).catch(() => caches.match('/offline.html'))); return; }
  if (SHELL.includes(u.pathname)) e.respondWith(caches.match(r).then((m) => m || fetch(r)));
});
