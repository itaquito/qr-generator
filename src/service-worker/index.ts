// Precaches the whole app on install so repeat visits load instantly and the
// generator keeps working offline (everything already runs in the browser).
//
// - Hashed build files and static files: cache-first. Each deploy gets a new
//   cache, so nothing is ever stale.
// - Pages: network-first with a cache fallback, so online users always get the
//   latest deploy and offline users still get the app.

import { dev, version } from '$app/env';
import { assets, immutable, prerendered } from '$app/manifest';
import { self } from '$app/service-worker';

const CACHE = `cache-${version}`;

/**
 * Manifest paths are relative to the app's base path (`''` is the home page),
 * so resolve them against the registration scope to get absolute pathnames.
 */
const toPathname = ({ path }: { path: string }) =>
  new URL(path, self.registration.scope).pathname;

const CACHE_FIRST = new Set<string>([
  ...immutable.map(toPathname),
  // `_headers` is read by Cloudflare and never served, so it can't be cached.
  ...assets.filter(({ path }) => !path.endsWith('_headers')).map(toPathname),
]);
const PAGES = new Set<string>(prerendered.map(toPathname));

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll([...CACHE_FIRST, ...PAGES]))
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))
        )
      )
  );
});

// Servers may add `Vary: Origin`, and module scripts are requested with an
// `Origin` header that the precache requests don't have. Every cached URL is
// either content-hashed or one of our own pages, so `Vary` can be ignored.
const MATCH = { ignoreVary: true } satisfies CacheQueryOptions;

async function cacheFirst(request: Request) {
  const cached = await caches.match(request, MATCH);
  return cached ?? fetch(request);
}

async function networkFirst(request: Request, pathname: string) {
  const cache = await caches.open(CACHE);

  try {
    const response = await fetch(request);
    if (response.ok && PAGES.has(pathname)) {
      await cache.put(pathname, response.clone());
    }
    return response;
  } catch (error) {
    const cached =
      (await cache.match(pathname, MATCH)) ??
      (request.mode === 'navigate' ? await cache.match('/', MATCH) : undefined);
    if (cached) return cached;
    throw error;
  }
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (dev || request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (CACHE_FIRST.has(url.pathname)) {
    event.respondWith(cacheFirst(request));
  } else if (request.mode === 'navigate' || PAGES.has(url.pathname)) {
    event.respondWith(networkFirst(request, url.pathname));
  }
});
