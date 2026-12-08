// Rotta d'Esame: funziona anche senza rete dopo la prima apertura.
const VERSIONE = "rotta-v11b";
const FILE = ["./", "./index.html", "./manifest.webmanifest", "./icone/icona-192.png", "./icone/icona-512.png", "./icone/favicon.svg"];
self.addEventListener("install", e => { e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== VERSIONE).map(x => caches.delete(x))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(resp => {
    const copia = resp.clone();
    if (resp.ok || resp.type === "opaque") caches.open(VERSIONE).then(c => c.put(e.request, copia));
    return resp;
  }).catch(() => caches.match("./index.html"))));
});
