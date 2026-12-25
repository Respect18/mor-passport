/* Funciona sin internet: primero la red y, si falla, la copia guardada */
const C = "mor-v3", F = ["./", "app.css", "app.js", "sellos.js", "codigos.js", "clases.js", "logo-blanco.svg", "manifest.webmanifest", "icon-192.png", "sellos.png", ...[0, 1, 2, 3, 4, 5].map(i => `pj-${i}.webp`), ...[0, 1, 2].map(i => `boss-${i}.webp`)];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(F))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== C).map(x => caches.delete(x)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then(r => { const x = r.clone(); caches.open(C).then(c => c.put(e.request, x)); return r; })
    .catch(() => caches.match(e.request).then(r => r || (e.request.mode === "navigate" ? caches.match("./") : Response.error()))));
});
