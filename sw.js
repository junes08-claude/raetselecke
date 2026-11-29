// Rätselecke: Offline-Speicher. Bei Änderungen VERSION erhöhen.
var VERSION = "raetselecke-v4";
// Wird beim Installieren sofort gespeichert
var CORE = ["./", "index.html", "icon.svg", "icon-192.png", "icon-512.png", "manifest.json"];
// Wird danach im Hintergrund gespeichert, damit auch die Geografie-Spiele offline gehen
var DATA = ["laender.json", "flaggen.json"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); })
    .then(function () { return self.clients.claim(); })
    .then(function () { return caches.open(VERSION).then(function (c) { return Promise.all(DATA.map(function (u) { return c.match(u).then(function (hit) { return hit || c.add(u).catch(function () {}); }); })); }); }));
});
function put(req, res) { if (res && res.ok) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, copy); }); } return res; }
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  // Fremde Dateien (Schriften) und Flaggen ändern sich nie: erst Speicher, sonst Netz
  if (url.origin !== location.origin || /\/flaggen\/[a-z-]+\.svg$/.test(url.pathname)) {
    e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request).then(function (res) { return put(e.request, res); }); }));
    return;
  }
  // Eigene Seiten: erst Netz (immer aktuell), sonst Speicher (offline)
  e.respondWith(fetch(e.request).then(function (res) { return put(e.request, res); })
    .catch(function () { return caches.match(e.request).then(function (r) { return r || (e.request.mode === "navigate" ? caches.match("index.html") : Response.error()); }); }));
});
