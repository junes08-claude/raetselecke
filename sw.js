// Rätselecke: Offline-Speicher. Bei Änderungen VERSION erhöhen.
var VERSION = "raetselecke-v1";
var FILES = ["./", "index.html", "icon.svg", "icon-192.png", "icon-512.png", "manifest.json"];
self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
// Erst Netz (immer aktuell), sonst Speicher (offline)
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var url = new URL(e.request.url);
  if (url.origin !== location.origin) {
    e.respondWith(caches.match(e.request).then(function (r) { return r || fetch(e.request).then(function (res) { var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); return res; }); }));
    return;
  }
  e.respondWith(fetch(e.request).then(function (res) {
    var copy = res.clone(); caches.open(VERSION).then(function (c) { c.put(e.request, copy); }); return res;
  }).catch(function () { return caches.match(e.request).then(function (r) { return r || caches.match("index.html"); }); }));
});
