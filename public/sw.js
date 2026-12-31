const CACHE_NAME = 'carpantier-v3';
const OFFLINE_URL = '/offline';

// Assets to cache on install
const PRECACHE_ASSETS = [
  // Für die Offline-Kopie möglichst die gerade geladene Startseite nutzen.
  new Request('/', { cache: 'force-cache' }),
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

// Nur versionierte Dateien direkt aus dem Cache, HTML immer zuerst vom Server.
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

  event.respondWith(serve(event, url));
});

function cached(request) {
  return caches.match(request, { cacheName: CACHE_NAME }).catch(() => undefined);
}

async function serve(event, url) {
  const { request } = event;
  if (url.pathname.startsWith('/_next/static/') && request.cache === 'default') {
    const asset = await cached(request);
    if (asset) return asset;
  }

  try {
    const response = (await event.preloadResponse) || (await fetch(request));
    if (response.status === 200 && !response.headers.get('cache-control')?.includes('no-store')) {
      const copy = response.clone();
      const save = caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
      event.waitUntil(save.catch(() => undefined));
    }
    return response;
  } catch {
    const previous = await cached(request);
    if (previous) return previous;
    if (request.mode === 'navigate') {
      const offline = await cached(OFFLINE_URL);
      if (offline) return offline;
    }
    return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
  }
}
