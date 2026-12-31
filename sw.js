// Guarda la página para abrirla sin conexión. Siempre intenta primero la red, sin la caché HTTP,
// para traer la versión más nueva; sin conexión sirve la última versión que se descargó.
const CACHE = 'btmm-territorio-v2';
const clave = url => new URL(url).origin + new URL(url).pathname.replace(/index\.html$/, '');
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => fetch(self.registration.scope, { cache: 'no-store' }).then(r => r.ok ? c.put(clave(self.registration.scope), r) : null)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (/\/(version\.json|sw\.js)$/.test(url.pathname)) return; // siempre de la red
  const esPagina = req.mode === 'navigate' || /\/(index\.html)?$/.test(url.pathname);
  if (!esPagina) return;
  const k = clave(req.url);
  e.respondWith(
    fetch(req.url, { cache: 'no-store', credentials: 'same-origin' }).then(res => {
      if (res && res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(k, copia)).catch(() => {}); }
      return res;
    }).catch(() => caches.open(CACHE).then(c => c.match(k)).then(r => r || Response.error()))
  );
});
