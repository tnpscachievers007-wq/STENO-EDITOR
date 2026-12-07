/* Strokes Editor service worker: makes the app work offline.
   When you upload a new index.html, change VERSION below so phones pick up the update. */
var VERSION = "strokes-editor-v12";
var FILES = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"];

self.addEventListener("install", function(e){
  e.waitUntil(caches.open(VERSION).then(function(c){ return c.addAll(FILES); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(keys){
    return Promise.all(keys.filter(function(k){ return k !== VERSION; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
/* network first, so Refresh gets the newest version when you are online; the saved copy is used when offline or the network is slow */
self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET" || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(VERSION).then(function(cache){
    return new Promise(function(resolve){
      var done = false;
      var timer = setTimeout(function(){
        cache.match(req, { ignoreSearch: true }).then(function(hit){ if(hit && !done){ done = true; resolve(hit); } });
      }, 2500);
      fetch(req).then(function(res){
        if(res && res.ok) cache.put(req, res.clone());
        clearTimeout(timer); if(!done){ done = true; resolve(res); }
      }).catch(function(){
        clearTimeout(timer);
        cache.match(req, { ignoreSearch: true }).then(function(hit){ if(!done){ done = true; resolve(hit || Response.error()); } });
      });
    });
  }));
});
