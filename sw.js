const CACHE = 'scorecard-v3';
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon.png',
  './ring.png',
  './bg-overview.jpg',
  './bg-overview-mobile.jpg',
  './bg-bio.jpg',
  './bg-phy.jpg',
  './bg-chem.jpg'
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match(e.request))
  );
});
