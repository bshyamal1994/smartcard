let STATIC_CASHE_NAME ="offline-data1";
let DYNAMIC_CACHE_NAME = "dynamic-offline-cache";

let urlsToCashe = ['/static/js/bundle.js','/manifest.json','/favicon.ico','/logo192.png','/'];

// install cashe data waitUntil
self.addEventListener('install', (event)=>{
    event.waitUntil(
        caches.open(STATIC_CASHE_NAME).then(function(cache){  cache.addAll(urlsToCashe) })
    )
})

self.addEventListener('fetch', (event)=>{
    event.respondWith(
        caches.match(event.request).then((cachRes)=>{  return cachRes })
    )
})