const CACHE_NAME = "gyogyszer-ora-v2";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./css/main.css",
  "./css/themes.css",
  "./css/testMode.css",
  "./js/app.js",
  "./js/config.js",
  "./js/timeService.js",
  "./js/scheduleEngine.js",
  "./js/uiRenderer.js",
  "./js/kioskGuard.js"
  "./js/testMode.js"
];

// Telepítéskor elmentünk minden fájlt offline használatra
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Régi cache-ek takarítása frissítéskor
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Hálózat-első stratégia: ha van net, frissít; ha nincs net, offline cache-ből adja
self.addEventListener("fetch", (event) => {
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        return response;
      })
      .catch(() => caches.match(event.request))
  );
});
