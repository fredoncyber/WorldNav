const PREFIX = "worldnav:" + self.registration.scope + ":";
const CACHE = PREFIX + "v10";
const urls = ["index.html", "manifest.json", "styles.css", "offline-data.json",
  "js/visa.js", "js/travel.js", "js/geocoding.js", "js/app.js", "js/data.js", "js/destinations.js", "PRIVACY.md", "eagle.png", "icons/icon-192.png", "icons/icon-512.png"].map(p => new URL(p, self.registration.scope).href);
const index = urls[0];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls.map(url => new Request(url, {cache:"reload"})))));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith(PREFIX) && key !== CACHE) || key === "worldnav-hybrid-v1") await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(self.registration.scope)) return;
  const navigation = request.mode === "navigate" && (url.pathname === new URL(self.registration.scope).pathname || url.pathname === new URL(index).pathname);
  const eagle = new URL("eagle.png", self.registration.scope).href;
  if (!navigation && !urls.includes(url.href) && url.href !== eagle) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const key = navigation ? index : url.href;
    const cached = await cache.match(key);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response.ok && response.type === "basic" && !response.redirected) {
        try { await cache.put(key, response.clone()); } catch (error) { console.warn("Cache write failed", error); }
        return response;
      }
      if (response.status < 500) return response;
      return (await cache.match(key)) || response;
    } catch {
      return (await cache.match(key)) || new Response("Offline resource unavailable", {status:503});
    }
  })());
});
