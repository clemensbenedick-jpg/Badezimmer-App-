// Service Worker – badapp-v4
const CACHE_NAME = 'badapp-v4';
const STATIC_FILES = [
  './',
  './index.html',
  './app.js',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
];

// ─── Install: Kern-Assets cachen ───
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(STATIC_FILES).catch(err => {
        console.log('SW: Einige Dateien konnten nicht gecacht werden:', err);
      });
    })
  );
  self.skipWaiting();
});

// ─── Activate: Alte Caches löschen + Update-Nachricht senden ───
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => {
      return Promise.all(
        keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
      );
    }).then(() => {
      self.clients.claim();
      // Alle offenen Clients über die neue Version informieren
      return self.clients.matchAll({ type: 'window' }).then(clients => {
        clients.forEach(client => {
          client.postMessage({ type: 'UPDATE_AVAILABLE' });
        });
      });
    })
  );
});

// ─── Fetch: Strategien je nach Ressourcentyp ───
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  const isImage = /\.(png|jpg|jpeg|gif|svg|webp|ico)$/.test(url.pathname);

  if (isImage) {
    // Cache-first für Bilder (selten ändernd)
    event.respondWith(
      caches.match(event.request).then(cached => {
        if (cached) return cached;
        return fetch(event.request).then(response => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
          }
          return response;
        });
      })
    );
  } else {
    // Network-first für HTML/JS/CSS – damit Updates ankommen, Cache als Fallback
    event.respondWith(
      fetch(event.request).then(response => {
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => {
        return caches.match(event.request).then(cached => {
          if (cached) return cached;
          // Letzter Fallback: index.html für HTML-Anfragen
          if (event.request.headers.get('accept') &&
              event.request.headers.get('accept').includes('text/html')) {
            return caches.match('./index.html');
          }
        });
      })
    );
  }
});
