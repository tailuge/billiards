self.addEventListener('install', (_event) => {
  // skipWaiting() forces the waiting service worker to become the active service worker.
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  // claim() allows an active service worker to set itself as the controller for all clients within its scope.
  event.waitUntil(self.clients.claim())
})

self.addEventListener('fetch', (event) => {
  // Transparent pass-through to the network.
  // No caching is performed as per the requirements.
  // Only GETs are handled. Publishes (POST to Nchan) and the referrer ping go
  // straight to the network from the page: they skip the worker hop, keep their
  // `keepalive` semantics on unload, and still work if this worker misbehaves.
  // The listener stays registered either way, which is what installability
  // checks look for.
  if (event.request.method !== 'GET') return
  event.respondWith(fetch(event.request))
})
