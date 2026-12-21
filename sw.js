// Site SHA-256: 5da862558b6ca91ca7f85ff61f47dbd3e1f3f2ed718cc69765e4efe2c3c031f8
const CACHE_STATIC = "capy-static-v26";
const CACHE_SHELL = "capy-shell-v26";
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) =>
      Promise.all(ks.filter((k) => k.startsWith("capy-") && k !== CACHE_STATIC && k !== CACHE_SHELL).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  if (u.pathname.startsWith("/api/") || u.pathname === "/assets/policy_index.json" || u.pathname === "/sw.js") return;
  if (u.pathname.startsWith("/_split/") || u.pathname.startsWith("/_vendor/") || u.pathname.startsWith("/assets/") || u.pathname === "/share-icon.png" || u.pathname === "/token-icon.png") {
    e.respondWith(
      caches.open(CACHE_STATIC).then((c) =>
        c.match(req).then((hit) => hit || fetch(req).then((r) => {
          if (r && r.status === 200) c.put(req, r.clone());
          return r;
        }))
      )
    );
    return;
  }
  if (u.pathname === "/" || u.pathname === "/space" || u.pathname === "/space/") {
    e.respondWith((async () => {
      let response;
      try {
        response = await fetch(req);
      } catch (error) {
        const hit = await caches.match(req, { cacheName: CACHE_SHELL });
        if (hit) return hit;
        throw error;
      }
      if (response.status !== 200) {
        const hit = await caches.match(req, { cacheName: CACHE_SHELL });
        return hit || response;
      }
      // A cache write failure must not discard a fresh page.
      try {
        const cache = await caches.open(CACHE_SHELL);
        await cache.put(req, response.clone());
      } catch (error) {}
      return response;
    })());
  }
});
