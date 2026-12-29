// Guarda la app en el celular para que abra sin internet. armar.py lo copia a sw.js.
const CAJA = 'jovenes-282a0e406f', FIJOS = ['biblia.json', 'manifest.webmanifest', 'icono-180.png', 'icono-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CAJA).then(c => c.addAll(['./', ...FIJOS])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('jovenes-') && k !== CAJA).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url), casa = new URL(self.registration.scope);
  if (e.request.method !== 'GET' || u.origin !== casa.origin || !u.pathname.startsWith(casa.pathname)) return;
  const que = u.pathname.slice(casa.pathname.length);
  // La Biblia y los dibujos salen de lo guardado; la pantalla se pide nueva y, si no hay internet, sale la guardada
  if (FIJOS.includes(que)) return e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request)));
  if (que === '' || que === 'index.html') e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CAJA).then(k => k.put('./', c))); } return r; }).catch(() => caches.match('./')));
});
