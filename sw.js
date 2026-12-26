const CACHE_NAME = "r1-shop-delivery-v36";
const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./loja.html",
  "./motoboy.html",
  "./manifest.json",
  "./manifest-loja.json",
  "./manifest-motoboy.json",
  "./icon-192.png",
  "./icon-512.png",
  "./r1-logo.png",
  "./r1-logo-quadrada.png",
  "./r1-motoboy.png",
  "./r1-splash-cidade.jpg",
  "./banner-r1.jpg",
  "./firebase-messaging-sw.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(FILES_TO_CACHE.map((f) => cache.add(f).catch(() => null)))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((names) =>
      Promise.all(names.filter((n) => n !== CACHE_NAME).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

// Busca primeiro na internet (versão nova) e usa o cache só se estiver sem conexão.
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  event.respondWith(
    fetch(req)
      .then((res) => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then((c) => c.put(req, copy)).catch(() => null);
        return res;
      })
      .catch(() => caches.match(req).then((r) => r || caches.match("./index.html")))
  );
});

// Toque na notificação abre o painel direto
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
      for (const c of list) { if ("focus" in c) return c.focus(); }
      return clients.openWindow("./index.html");
    })
  );
});
