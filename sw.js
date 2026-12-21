const APP_CACHE = "china-maps-app-v4";
const TILE_CACHE = "china-maps-tiles-v1";
const MAX_TILES = 3500;

const APP_ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon.png",
  "./suzhou/",
  "./suzhou/index.html",
  "./shanghai/",
  "./shanghai/index.html",
  "./guangzhou/",
  "./guangzhou/index.html",
  "./hangzhou/",
  "./hangzhou/index.html"
];

const TILE_HOSTS = [
  "server.arcgisonline.com",
  "webrd01.is.autonavi.com",
  "webrd02.is.autonavi.com",
  "webrd03.is.autonavi.com",
  "webrd04.is.autonavi.com"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(APP_CACHE)
      .then((cache) => cache.addAll(APP_ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((k) => k !== APP_CACHE && k !== TILE_CACHE)
          .map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

async function trimTileCache(cache) {
  const keys = await cache.keys();
  if (keys.length <= MAX_TILES) return;
  const excess = keys.length - Math.floor(MAX_TILES * 0.85);
  await Promise.all(keys.slice(0, excess).map((req) => cache.delete(req)));
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const url = new URL(req.url);

  // 1. Basemap tiles: cache-first, auto-cache every visited tile for offline use
  if (TILE_HOSTS.includes(url.hostname)) {
    event.respondWith((async () => {
      const cache = await caches.open(TILE_CACHE);
      const hit = await cache.match(req.url);
      if (hit) return hit;
      try {
        const res = await fetch(req);
        if (res && (res.ok || res.type === "opaque")) {
          event.waitUntil(
            cache.put(req.url, res.clone()).then(() => trimTileCache(cache)).catch(() => {})
          );
        }
        return res;
      } catch (_) {
        // Offline & uncached tile: return empty 504 so map overlays stay crisp without throwing
        return new Response("", { status: 504, statusText: "Offline tile" });
      }
    })());
    return;
  }

  // 2. Same-origin app shell & maps: network-first with instant offline cache fallback
  if (url.origin === self.location.origin) {
    event.respondWith((async () => {
      const cache = await caches.open(APP_CACHE);
      try {
        const res = await fetch(req);
        if (res && res.ok) {
          event.waitUntil(cache.put(req, res.clone()).catch(() => {}));
        }
        return res;
      } catch (_) {
        const cached = await cache.match(req, { ignoreSearch: true });
        if (cached) return cached;
        if (req.mode === "navigate") {
          return (await cache.match("./index.html")) || Response.error();
        }
        return Response.error();
      }
    })());
  }
});
