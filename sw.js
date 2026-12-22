const CACHE_NAME = "kt-waiting-v1";
const PRECACHE_ASSETS = [
  "./",
  "./index.html",
  "./logo.png",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./qr.html"
];

self.addEventListener("install", function(event){
  event.waitUntil(
    caches.open(CACHE_NAME).then(function(cache){
      return cache.addAll(PRECACHE_ASSETS);
    }).then(function(){
      return self.skipWaiting();
    })
  );
});

self.addEventListener("activate", function(event){
  event.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(
        keys.filter(function(key){ return key !== CACHE_NAME; })
            .map(function(key){ return caches.delete(key); })
      );
    }).then(function(){
      return self.clients.claim();
    })
  );
});

self.addEventListener("fetch", function(event){
  var req = event.request;
  if(req.method !== "GET") return;

  var url = new URL(req.url);
  var isSameOrigin = url.origin === self.location.origin;
  var isGoogleFont = url.hostname === "fonts.googleapis.com" || url.hostname === "fonts.gstatic.com";

  if(isSameOrigin){
    event.respondWith(
      caches.match(req).then(function(cached){
        var networkFetch = fetch(req).then(function(res){
          if(res && res.status === 200){
            var clone = res.clone();
            caches.open(CACHE_NAME).then(function(cache){ cache.put(req, clone); });
          }
          return res;
        }).catch(function(){
          return cached || (req.mode === "navigate" ? caches.match("./index.html") : undefined);
        });
        return cached || networkFetch;
      })
    );
    return;
  }

  if(isGoogleFont){
    event.respondWith(
      caches.match(req).then(function(cached){
        if(cached) return cached;
        return fetch(req).then(function(res){
          if(res && res.status === 200){
            var clone = res.clone();
            caches.open(CACHE_NAME).then(function(cache){ cache.put(req, clone); });
          }
          return res;
        }).catch(function(){ return cached; });
      })
    );
  }
});
