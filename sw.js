// Site SHA-256: ec297fab1a18ce17dadfb1140dda6c4fe80f3e7b9d5767b9ef322e29cc7692f2
const CACHE_STATIC = "capy-static-v11";
const CACHE_SHELL = "capy-shell-v11";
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
    e.respondWith(
      caches.open(CACHE_SHELL).then((c) =>
        c.match(req).then((hit) => {
          const net = fetch(req).then((r) => {
            if (r && r.status === 200) c.put(req, r.clone());
            return r;
          }).catch(() => hit);
          return hit || net;
        })
      )
    );
  }
});
