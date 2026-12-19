/* Permite abrir la app sin señal: guarda una copia de los archivos.
   Al publicar cambios, subí el número de VERSION para que los celulares los bajen. */
const VERSION = 'v3';
const CACHE = 'tekna-' + VERSION;
const BASE = [
  './', 'index.html', 'servidor.js', 'manifest.webmanifest',
  'vendor/supabase-2.120.0.js',
  'materias/catalogo.js', 'materias/pt1.js', 'materias/lt2.js', 'materias/ppis.js', 'materias/isg.js',
  'laboratorios/mezclas.html', 'icons/icon-192.png', 'icons/icon-512.png'
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* primero la red (para tener siempre lo último); si no hay señal, la copia guardada */
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(
    fetch(e.request).then(r => {
      if (r.ok) { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); }
      return r;
    }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html')))
  );
});
