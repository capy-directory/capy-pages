// Site SHA-256: 34153955b8cda536d5b734ce6cfa4870366ca5449b3ffe653bee7d8834b96029
const CACHE_STATIC = "capy-static-v29";
const CACHE_SHELL = "capy-shell-v29";
self.addEventListener("install", (e) => self.skipWaiting());
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((ks) =>
      Promise.all(ks.filter((k) => k.startsWith("capy-") && k !== CACHE_STATIC && k !== CACHE_SHELL).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});
self.addEventListener("message", (e) => {
  if (!e.data || e.data.type !== "WARM_TOKEN") return;
  e.waitUntil(
    Promise.all([
      caches.open(CACHE_SHELL).then((c) =>
        c.match("/token/").then((hit) => hit || fetch("/token/").then((r) => {
          if (r && r.status === 200) return c.put("/token/", r.clone());
        }))
      ),
      caches.open(CACHE_STATIC).then((c) =>
        Promise.all(["/token/fonts/inter-400-7.woff2", "/token/brand/capy-wordmark-dark.png"].map((p) =>
          c.match(p).then((hit) => hit || fetch(p).then((r) => {
            if (r && r.status === 200) return c.put(p, r.clone());
          }))
        ))
      ),
    ]).catch(() => {})
  );
});
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);
  if (u.origin !== self.location.origin) return;
  if (u.pathname.startsWith("/api/") || u.pathname.startsWith("/token/api/") || u.pathname === "/assets/policy_index.json" || u.pathname === "/sw.js") return;
  if (
    u.pathname.startsWith("/_split/") ||
    u.pathname.startsWith("/_vendor/") ||
    u.pathname.startsWith("/assets/") ||
    u.pathname.startsWith("/token/_astro/") ||
    u.pathname.startsWith("/token/fonts/") ||
    u.pathname.startsWith("/token/brand/") ||
    u.pathname === "/share-icon.png" ||
    u.pathname === "/token-icon.png"
  ) {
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
  if (u.pathname === "/token" || u.pathname === "/token/" || (u.pathname.startsWith("/token/") && u.pathname.endsWith("/"))) {
    const key = u.pathname === "/token" ? "/token/" : u.pathname;
    e.respondWith(
      caches.open(CACHE_SHELL).then((c) =>
        c.match(key).then((hit) => {
          const net = fetch(req).then((r) => {
            if (r && r.status === 200) c.put(key, r.clone());
            return r;
          }).catch(() => hit);
          if (hit) {
            e.waitUntil(net);
            return hit;
          }
          return net;
        })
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
