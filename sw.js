const cacheName = 'patio-mobile-v1';
const assets = [
  './', './index.html', './manifest.webmanifest', './favicon-64.png',
  './apple-touch-icon.png', './icon-192.png', './icon-512.png',
  './icon-maskable-512.png'
];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(assets)));
});

self.addEventListener('activate', event => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  event.respondWith(fetch(request).catch(async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(request)
      ?? (request.mode === 'navigate' ? await cache.match('./') : Response.error());
  }));
});
