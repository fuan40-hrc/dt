const CACHE_NAME = 'dictation-dt-v10';
const ASSETS_TO_CACHE = [
  '/dt/',
  '/dt/index.html',
  '/dt/manifest.json',
  '/dt/icons/icon-192.png',
  '/dt/icons/icon-512.png'
];

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)));
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === self.location.origin) {
    event.respondWith(caches.match(req).then((c) => c || fetch(req)));
  } else {
    event.respondWith(fetch(req).catch(() => caches.match(req)));
  }
});
