// Service worker mínimo: guarda la portada para que la app se pueda instalar.
// Los datos siempre vienen en vivo desde la app (no se guardan aquí).
const CACHE = 'ptar-v2';
const BASE = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;            // la app de Google pasa directo
  e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
});
