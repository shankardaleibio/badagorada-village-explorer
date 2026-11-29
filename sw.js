const CACHE_NAME = 'badagorada-explorer-v1';
const SHELL_ASSETS = [
  './',
  './index.html',
  './style.css',
  './game.js',
  './manifest.json',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/main-road-shrine-hut.jpg',
  './assets/new-jagannath-road-pond.jpg',
  './assets/village-pond-ghat.jpg',
  './assets/village-courtyard-houses.jpg',
  './assets/shree-ram-temple.jpg',
  './assets/temple-health-center.jpg',
  './assets/pond-panoramic-view.jpg',
  './assets/road-transformer-green-shop.jpg',
  './assets/village-road-junction.jpg',
  './assets/badagorada-satellite-map.jpg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(SHELL_ASSETS).catch(() => {
        // Fallback: cache core shell even if an optional asset fails
        return cache.addAll(['./', './index.html', './style.css', './game.js', './manifest.json']);
      });
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match('./index.html'));
    })
  );
});
