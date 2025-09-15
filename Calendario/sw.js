const cacheN = "app-cache-v1";
const cacheI = [
    "/index.html",
    "/manifest.json",
    "/script.js",
    "/style.css",
    "/sw.js",
];

self.addEventListener("install", (event) => {
    event.waitUntil( caches.open(cacheN).then((cache) => {
        cache.addAll(cacheI);
    })
);
});

self.addEventListener("fetch", (event) => {
    event.respondWith(
        caches.match(event.request).then((Response) => {
            return Response || fetch(event.request);

        })
    );
});

self.addEventListener('install', e => {
    console.log('Service Worker instalado');
});
self.addEventListener('activate', e => {
    console.log('Service Worker ativado')
})
self.addEventListener('fetch', e => {
    e.respondWith(fetch(e.request));
});
