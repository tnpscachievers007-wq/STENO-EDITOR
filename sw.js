/* Online: always fetch the newest files. Offline: use the saved copy. */
var PREFIX = "strokes-editor-";
var CACHE = PREFIX + "2026-12-13";
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "apple-touch-icon.png"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){
    return c.addAll(FILES.map(function(f){ return new Request(f, { cache: "reload" }); }));
  }).then(function(){ return self.skipWaiting(); }));
});

self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k.indexOf(PREFIX) === 0 && k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});

self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(fetch(req.url, { cache: "no-cache" }).then(function(res){
    if(res.ok){ var copy = res.clone(); e.waitUntil(caches.open(CACHE).then(function(c){ return c.put(req, copy); })); }
    return res;
  }).catch(function(){
    return caches.match(req, { ignoreSearch: true }).then(function(hit){
      return hit || (req.mode === "navigate" ? caches.match("index.html") : Response.error());
    });
  }));
});
