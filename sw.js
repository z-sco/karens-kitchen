// Offline support for Karen's Kitchen.
// Recipes and the page itself: newest version when online, saved copy when offline.
// Everything else: saved copy right away, refreshed in the background.
// Change CACHE_NAME only when adding or removing files in CORE_ASSETS.
const CACHE_NAME = 'karens-kitchen-pwa-v4';
const CORE_ASSETS = [
  './index.html',
  './recipes.json',
  './migrate-v3.json',
  './manifest.json',
  './icon-pot-180.png',
  './icon-pot-192.png',
  './icon-pot-512.png',
  './images/moms-book.jpg',
  './vendor/tailwind-3.4.17.js',
  './vendor/lucide-0.460.0.min.js',
  './vendor/fonts.css',
  './vendor/fonts/caveat-latin.woff2',
  './vendor/fonts/eb-garamond-latin.woff2',
  './vendor/fonts/eb-garamond-italic-latin.woff2',
  './vendor/fonts/inter-latin.woff2',
  './vendor/fonts/playfair-display-latin.woff2',
  './vendor/fonts/playfair-display-italic-latin.woff2'
];
const NETWORK_WAIT_MS = 5000; // on weak Wi-Fi, stop waiting and use the saved copy

// Save any recipe photos we don't have yet, so new recipes work offline too
async function savePhotos(recipesResponse) {
  try {
    const recipes = await recipesResponse.json();
    const cache = await caches.open(CACHE_NAME);
    await Promise.all(
      recipes
        .map((r) => r.image)
        .filter((src) => src && !src.startsWith('data:'))
        .map(async (src) => {
          if (!(await cache.match(src))) await cache.add(src).catch(() => {});
        })
    );
  } catch (e) {}
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      await cache.addAll(CORE_ASSETS.map((url) => new Request(url, { cache: 'reload' })));
      await savePhotos(await cache.match('./recipes.json'));
      await self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith('karens-kitchen-') && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

function newestFirst(event, cacheKey, afterSave) {
  const fromNetwork = (async () => {
    const res = await fetch(event.request);
    if (res.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(cacheKey, res.clone());
      if (afterSave) event.waitUntil(afterSave(res.clone()));
    }
    return res;
  })();
  event.waitUntil(fromNetwork.catch(() => {}));

  return (async () => {
    const saved = await caches.match(cacheKey);
    if (!saved) return fromNetwork;
    const timeout = new Promise((resolve) => setTimeout(() => resolve(saved), NETWORK_WAIT_MS));
    const res = await Promise.race([fromNetwork.catch(() => saved), timeout]);
    return res.ok ? res : saved;
  })();
}

function savedFirst(event) {
  const refresh = fetch(event.request).then(async (res) => {
    if (res.ok) {
      const cache = await caches.open(CACHE_NAME);
      await cache.put(event.request, res.clone());
    }
    return res;
  });
  event.waitUntil(refresh.catch(() => {}));
  return caches.match(event.request).then((saved) => saved || refresh);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(newestFirst(event, './index.html'));
  } else if (url.pathname.endsWith('/recipes.json')) {
    event.respondWith(newestFirst(event, './recipes.json', savePhotos));
  } else {
    event.respondWith(savedFirst(event));
  }
});
