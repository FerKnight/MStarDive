// Service worker de StarDive: permite instalar la web y usarla sin conexión.
// - Imágenes: se sirven desde la caché y se actualizan en segundo plano.
// - Todo lo demás (página, estilos, scripts, db.json): siempre se pide a la red y, si no hay conexión, se usa la copia guardada.
const CACHE = 'stardive-v1';

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));

// La página envía la lista de archivos que ya cargó para dejarlos guardados.
self.addEventListener('message', e => {
  if (e.data && e.data.tipo === 'cachear') e.waitUntil(guardar(e.data.urls || []));
});

async function guardar(urls) {
  const c = await caches.open(CACHE);
  await Promise.allSettled(urls.map(async u => {
    const r = await fetch(u, { cache: 'no-cache' });
    if (r.ok) await c.put(u, r);
  }));
}

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin) return;
  const forzar = req.cache === 'reload' || req.cache === 'no-store';   // equivale a Ctrl+F5
  e.respondWith(req.destination === 'image' && !forzar ? imagen(req) : red(req));
});

async function red(req) {
  try {
    const r = await fetch(req, { cache: 'no-cache' });
    if (r.ok) (await caches.open(CACHE)).put(req, r.clone());
    return r;
  } catch (err) {
    const c = await caches.match(req, { ignoreSearch: true });
    if (c) return c;
    if (req.mode === 'navigate') {
      const base = self.registration.scope;
      return (await caches.match(base)) || (await caches.match(base + 'index.html')) || Response.error();
    }
    return Response.error();
  }
}

async function imagen(req) {
  const cache = await caches.open(CACHE);
  const guardada = await cache.match(req);
  const nueva = fetch(req, { cache: 'no-cache' })
    .then(r => { if (r.ok) cache.put(req, r.clone()); return r; })
    .catch(() => null);
  return guardada || (await nueva) || Response.error();
}
