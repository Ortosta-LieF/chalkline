const CACHE_NAME = 'chalkline-v2.4.4';
const ASSETS = [
  './',
  './index.html',
  './icon.png',
  './first_icon.png',
  './manifest.json',
  './logo.png',
  './logo_black.png',
  './logo_green.png'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((res) => res || fetch(e.request))
  );
});
