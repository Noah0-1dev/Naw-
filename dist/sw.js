// The server build injects the public file list. Never store a live page or API response.
const version = '__BUILD__'
const assets = /*PUBLIC_FILES*/[]
const cacheName = 'naw-public-' + version
const shell = '/offline.html'
const allowed = new Set(assets)

self.addEventListener('install', event => {
  event.waitUntil(prepareCache())
})

async function prepareCache() {
  if (!allowed.has(shell)) throw Error('Run tools/build.cjs before deployment')
  const cache = await caches.open(cacheName)
  try {
    for (let start = 0; start < assets.length; start += 6) {
      const requests = assets.slice(start, start + 6).map(path =>
        new Request(new URL(path, self.location.origin), {
          credentials: 'omit', cache: 'reload', redirect: 'error'
        }))
      await cache.addAll(requests)
    }
    await self.skipWaiting()
  } catch (error) {
    await caches.delete(cacheName)
    throw error
  }
}

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys()
    await Promise.all(names.filter(n => n.startsWith('naw-public-') && n !== cacheName)
      .map(n => caches.delete(n)))
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  if (req.mode === 'navigate' && ['/', '/index.html'].includes(url.pathname)) {
    event.respondWith(fetch(req).catch(async () => {
      const cache = await caches.open(cacheName)
      return await cache.match(shell) || Response.error()
    }))
  } else if (allowed.has(url.pathname) && !url.search) {
    event.respondWith(fetch(req).catch(async () => {
      const cache = await caches.open(cacheName)
      return await cache.match(url.pathname) || Response.error()
    }))
  }
})
