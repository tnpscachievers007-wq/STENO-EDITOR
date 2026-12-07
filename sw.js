/* Strokes Editor service worker: makes the app work offline.
   When you upload a new index.html, change VERSION below so phones pick up the update. */
var VERSION = "strokes-editor-v10";
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== VERSION; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
/* open from the cache at once, refresh the cache from the network in the background */
self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function(cache){
    return cache.match(req, { ignoreSearch: true }).then(function(hit){
      var net = fetch(req).then(function(res){ if(res && res.ok) cache.put(req, res.clone()); return res; }).catch(function(){ return hit; });
      return hit || net;
    });
  }));
});
