var C='ph-tracker-v1';
self.addEventListener('install',function(e){
 e.waitUntil(caches.open(C).then(function(c){return c.addAll(['./','manifest.json','icon-192.png','icon-512.png','icon-512-maskable.png']
);}));
});
self.addEventListener('activate',function(e){
 e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==C;}).map(function(k){return caches.delete(k);}));}));
});
self.addEventListener('fetch',function(e){
 e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request);}));
});
