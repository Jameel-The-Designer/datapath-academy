/* ==========================================================================
   DataPath Academy — Service Worker
   Cache-first for the app shell so the whole site works offline after the
   first visit. Cross-origin assets (fonts, the Pyodide Python engine) are
   cached opportunistically the first time they're fetched, so code
   execution keeps working offline too, once it's been used once online.
   ========================================================================== */

const CACHE_VERSION = "dpa-v3";
const PRECACHE = [
  "./",
  "index.html",
  "curriculum.html",
  "session.html",
  "projects.html",
  "resources.html",
  "settings.html",
  "manifest.json",
  "css/tokens.css",
  "css/global.css",
  "css/components.css",
  "css/animations.css",
  "js/storage.js",
  "js/theme.js",
  "js/curriculum-helpers.js",
  "js/projects-data.js",
  "js/quiz-engine.js",
  "js/timer.js",
  "js/code-runner.js",
  "js/onboarding.js",
  "js/prompt-generator.js",
  "js/app.js",
  "js/app-dashboard.js",
  "js/app-curriculum.js",
  "js/app-session.js",
  "js/app-projects.js",
  "js/app-settings.js",
  "js/curriculum/week1.js",
  "js/curriculum/week2.js",
  "js/curriculum/week3.js",
  "js/curriculum/week4.js",
  "js/curriculum/week5.js",
  "js/curriculum/week6.js",
  "js/curriculum/week7.js",
  "js/curriculum/week8.js",
  "js/curriculum/week9.js",
  "js/curriculum/week10.js",
  "js/curriculum/week11.js",
  "js/curriculum/week12.js",
  "data/p7_inventory.csv",
  "data/p8_orders.csv",
  "data/p9_customers_messy.csv",
  "data/p10_regional_sales.csv",
  "data/p11_sales.csv",
  "data/p11_stores.csv",
  "data/p12_transactions.csv",
  "data/p12_stores.csv",
  "data/p12_products.csv",
  "icons/icon.svg",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;

  const isSameOrigin = new URL(req.url).origin === self.location.origin;

  if (isSameOrigin) {
    // Network-first for our own app files: when online, always fetch the latest
    // version so updates actually reach returning visitors; cache is only the
    // offline fallback, not the primary source.
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(() =>
          caches.match(req).then((cached) => {
            if (cached) return cached;
            if (req.mode === "navigate") return caches.match("index.html");
            return new Response("", { status: 504, statusText: "Offline and not yet cached" });
          })
        )
    );
    return;
  }

  // Cross-origin (fonts, the Pyodide CDN): cache-first. These URLs are either
  // versioned or effectively immutable, so a cached copy is always safe and
  // this is what makes code execution keep working offline after first use.
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_VERSION).then((cache) => cache.put(req, copy));
        }
        return res;
      });
    })
  );
});
