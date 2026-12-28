self.addEventListener('install', (event) => {
  // This ensures the service worker is activated immediately and not wait until all tabs close
  self.skipWaiting();
});

// Bump this version whenever deployed content should invalidate old caches.
const SITE_CACHE_VERSION = 'v2';
const CACHE_NAME = `site-cache-${SITE_CACHE_VERSION}`;

self.addEventListener('fetch', (event) => {
  // HTML pages: network-first so content updates are never stuck in cache
  const isNavigation = event.request.mode === 'navigate';

  if (isNavigation) {
    event.respondWith(
      fetch(event.request)
        .then((networkResponse) => {
          const clone = networkResponse.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return networkResponse;
        })
        .catch(() =>
          caches.match(event.request).then((cached) => cached || caches.match('index.html'))
        )
    );
    return;
  }

  // Static assets: cache-first with background refresh
  event.respondWith(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.match(event.request).then((cachedResponse) => {
        const fetchPromise = fetchAndCacheSuccess(event.request, cache)
        return cachedResponse || fetchPromise;
      });
    })
  );
});

function fetchAndCacheSuccess(request, cache) {
  return fetch(request).then((networkResponse) => {
    if (networkResponse && networkResponse.status === 200) {
      const responseClone = networkResponse.clone();
      cache.put(request, responseClone);
    }
    return networkResponse;
  });
}

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      );
    })
  );
  clients.claim();
});