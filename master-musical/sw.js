// Master Musical offline cache: songs are cache-first, the page is network-first.
var CACHE = "master-musical-v1";
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(["./", "index.html"]); }).catch(function(){}));
  self.skipWaiting();
});
self.addEventListener("activate", function(e){
  e.waitUntil(caches.keys().then(function(ks){
    return Promise.all(ks.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener("fetch", function(e){
  var req = e.request;
  if(req.method !== "GET" || req.headers.has("range")) return;
  var url = new URL(req.url);
  if(url.origin !== location.origin) return;
  if(/\/songs\/[^/]+\.mp3$/.test(url.pathname)){
    e.respondWith(caches.open(CACHE).then(function(c){
      return c.match(req).then(function(hit){
        return hit || fetch(req).then(function(r){ if(r.ok) c.put(req, r.clone()); return r; });
      });
    }));
    return;
  }
  e.respondWith(fetch(req).then(function(r){
    if(r.ok){ var copy = r.clone(); caches.open(CACHE).then(function(c){ c.put(req, copy); }); }
    return r;
  }).catch(function(){ return caches.match(req); }));
});
