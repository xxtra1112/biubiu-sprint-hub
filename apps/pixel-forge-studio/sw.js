const prefix = 'pixel-forge:' + self.registration.scope + ':';
const cacheName = prefix + 'd6401e861204';
const base = self.registration.scope;
const urls = ["THIRD_PARTY_NOTICES.txt","assets/geist-latin-wght-normal-BgDaEnEv.woff2","assets/index-DZaDJoyx.js","assets/index-Jo9lmP50.css","forge.svg","index.html"].map(file => new URL(file, base).href);
self.addEventListener('install', event => event.waitUntil(
  caches.open(cacheName).then(cache => cache.addAll(urls)).then(() => self.skipWaiting())
));
self.addEventListener('activate', event => event.waitUntil(
  caches.keys().then(names => Promise.all(names.filter(key => key.startsWith(prefix) && key !== cacheName).map(key => caches.delete(key)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(base)) return;
  if (event.request.mode === 'navigate') {
    event.respondWith(fetch(event.request).catch(() => caches.open(cacheName).then(cache => cache.match(new URL('index.html', base).href))));
  } else if (urls.includes(event.request.url)) {
    event.respondWith(caches.open(cacheName).then(cache => cache.match(event.request)).then(hit => hit || fetch(event.request)));
  }
});