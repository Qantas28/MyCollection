const CACHE_NAME = 'mycollection-shell-v38';
const APP_SHELL = [
  './',
  './index.html',
  './app.js?v=film-duration',
  './styles.css?v=mobile-effects',
  './tailwind.generated.css?v=film-filters',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './fonts/inter-400.ttf',
  './fonts/inter-500.ttf',
  './fonts/inter-600.ttf',
  './fonts/inter-700.ttf',
  './fonts/inter-800.ttf',
  './fonts/lora-italic-400.ttf',
  './fonts/lora-500.ttf',
  './fonts/lora-700.ttf',
  './fonts/oswald-600.ttf',
  './fonts/oswald-700.ttf',
  './fonts/space-grotesk-600.ttf',
  './fonts/space-grotesk-700.ttf'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(cacheNames => Promise.all(
        cacheNames
          .filter(name => name.startsWith('mycollection-shell-') && name !== CACHE_NAME)
          .map(name => caches.delete(name))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const requestUrl = new URL(request.url);
  if (request.method !== 'GET' || requestUrl.origin !== self.location.origin) return;

  event.respondWith(
    fetch(request)
      .then(response => {
        if (!response.ok) return response;
        return caches.open(CACHE_NAME).then(cache => {
          cache.put(request, response.clone());
          return response;
        });
      })
      .catch(() => caches.match(request))
  );
});
