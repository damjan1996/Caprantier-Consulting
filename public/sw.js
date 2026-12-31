const CACHE_NAME = 'carpantier-v2';
const OFFLINE_URL = '/offline';

// Assets to cache on install
const PRECACHE_ASSETS = [
  '/',
  '/offline',
];

// Install event - cache critical assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    })
  );
  self.skipWaiting();
});

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    Promise.all([
      self.registration.navigationPreload?.enable().catch(() => false),
      self.clients.claim(),
      caches.keys().then((cacheNames) => {
        return Promise.all(
          cacheNames
            .filter((name) => name.startsWith('carpantier-') && name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        );
      }),
    ])
  );
});

// Fetch event - network first, fallback to cache
self.addEventListener('fetch', (event) => {
  // Skip non-GET requests
  if (event.request.method !== 'GET') return;

  // Skip external requests
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Next verwaltet die einzelnen Router-Segmente selbst. Sie sind kein Offline-HTML.
  if (url.searchParams.has('_rsc') || event.request.headers.has('RSC')) return;

  // Skip API routes and tracking
  if (
    event.request.url.includes('/api/') ||
    event.request.url.includes('google') ||
    event.request.url.includes('calendly') ||
    event.request.url.includes('analytics')
  ) {
    return;
  }

  event.respondWith(
    Promise.resolve(event.preloadResponse)
      .then((response) => response || fetch(event.request))
      .then((response) => {
        if (response.status === 200 && !response.headers.get('cache-control')?.includes('no-store')) {
          const copy = response.clone();
          // Nicht auf den Schreibzugriff warten, aber den Worker bis zum Abschluss aktiv halten.
          const save = caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          event.waitUntil(save.catch(() => undefined));
        }

        return response;
      })
      .catch(() => {
        // Return cached version or offline page
        return caches.match(event.request).then((cachedResponse) => {
          if (cachedResponse) {
            return cachedResponse;
          }

          // Return offline page for navigation requests
          if (event.request.mode === 'navigate') {
            return caches.match(OFFLINE_URL);
          }

          return new Response('Offline', {
            status: 503,
            statusText: 'Service Unavailable',
          });
        });
      })
  );
});
