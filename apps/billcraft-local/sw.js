
const prefix = 'billcraft:' + self.registration.scope + ':'
const cache = prefix + 'cae14133300dbf2a'
self.addEventListener('install', e => e.waitUntil(caches.open(cache).then(c => c.addAll(["./","./index.html","./mark.svg","./assets/index-CyttmeH6.css","./assets/index-DaXguEtZ.js"])).then(() => self.skipWaiting())))
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(prefix) && k !== cache).map(k => caches.delete(k)))).then(() => self.clients.claim())))
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return
  e.respondWith(caches.open(cache).then(async c => (await c.match(e.request, {ignoreVary: true})) || (e.request.mode === 'navigate' && await c.match(new URL('./index.html', self.registration.scope))) || fetch(e.request)))
})
