/* © 2026 Emmanuel Francis — GlucoThali. All rights reserved. Do not copy or reuse without written permission. Contact: emmanuelfrancis2909@gmail.com */
const CACHE = 'glucothali-v37';
const ASSETS = [
  './',
  './index.html',
  './styles.css?v=48',
  './data.js?v=48',
  './engine.js?v=48',
  './card.js?v=48',
  './app.js?v=48',
  './gt3d.js?v=48',
  './three.module.min.js',
  './site-config.js?v=48',
  './privacy.html',
  './terms.html',
  './manifest.webmanifest',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS)).catch(() => {}));
  self.skipWaiting();
});
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  // The APK is large and changes with each build. Never serve it from cache.
  if (url.pathname.endsWith('.apk')) return;
  // Network first for pages, so updates show at once. Cache is the offline fallback.
  if (e.request.mode === 'navigate') {
    e.respondWith(
      fetch(e.request)
        .then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; })
        .catch(() => caches.match(e.request).then((r) => r || caches.match('./index.html')))
    );
    return;
  }
  e.respondWith(
    caches.match(e.request).then((r) => r || fetch(e.request).catch(() => caches.match('./index.html')))
  );
});
