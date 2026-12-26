const CACHE = 'murmel-__VERSION__'
const AUDIO = 'recordings-v1' // kept across updates: a recording's name changes when its sentence does
const FILES = __FILES__
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()))
})
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('murmel-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()))
})
async function recording(request) {
  const cache = await caches.open(AUDIO)
  const hit = await cache.match(request, { ignoreVary: true })
  if (hit) return hit
  const response = await fetch(request)
  if (response.status === 200) await cache.put(request, response.clone())
  return response
}
self.addEventListener('fetch', e => {
  const { request } = e
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  if (request.mode === 'navigate') e.respondWith(fetch(request).catch(() => caches.match('./')))
  else if (/\/audio\/[^/]+\.mp3$/.test(request.url)) e.respondWith(recording(request))
  else e.respondWith(caches.match(request, { ignoreVary: true }).then(hit => hit || fetch(request)))
})
