// Only packaged, anonymous resources may enter this cache. Reuse identical
// bytes across releases, even when a news update changes the offline page.
const revisions = /*REVISIONS*/{}
const cacheName = 'naw-public-assets-v2'
const shell = '/offline.html'
const paths = Object.keys(revisions)
const key = path => path + '?v=' + revisions[path]
const current = new Set(paths.map(key))
const optional = path => path.endsWith('.woff2')

self.addEventListener('install', event => event.waitUntil(prepareCache()))

async function prepareCache() {
  if (!revisions[shell]) throw Error('Run tools/build.cjs before deployment')
  const cache = await caches.open(cacheName)
  const existing = new Set((await cache.keys()).map(req => req.url))
  const missing = paths.filter(path => !optional(path))
    .map(path => new URL(key(path), self.location.origin).href)
    .filter(url => !existing.has(url))
  // A failed install leaves the previous offline set intact.
  for (let i = 0; i < missing.length; i += 6) {
    await cache.addAll(missing.slice(i, i+6).map(url => new Request(url, {
      credentials: 'omit', cache: 'reload', redirect: 'error'
    })))
  }
  await self.skipWaiting()
}

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName)
    for (const request of await cache.keys()) {
      const url = new URL(request.url)
      if (!current.has(url.pathname + url.search)) await cache.delete(request)
    }
    const names = await caches.keys()
    await Promise.all(names.filter(n => /^naw-public-[a-f0-9]{20}$/.test(n))
      .map(n => caches.delete(n)))
    await self.clients.claim()
  })())
})

async function asset(path) {
  const cache = await caches.open(cacheName)
  const hit = await cache.match(key(path))
  if (hit) return hit
  const response = await fetch(new URL(key(path), self.location.origin), {
    credentials: 'omit', redirect: 'error'
  })
  if (response.ok) {
    try { await cache.put(key(path), response.clone()) } catch {}
  }
  return response
}

self.addEventListener('fetch', event => {
  const req = event.request
  const url = new URL(req.url)
  if (req.method !== 'GET' || url.origin !== self.location.origin) return
  if (req.mode === 'navigate' && ['/', '/index.html'].includes(url.pathname)) {
    event.respondWith(fetch(req).catch(async () => {
      const cache = await caches.open(cacheName)
      return await cache.match(key(shell)) || Response.error()
    }))
  } else if (Object.hasOwn(revisions,url.pathname) &&
             (!url.search || current.has(url.pathname+url.search))) {
    event.respondWith(asset(url.pathname))
  }
})
