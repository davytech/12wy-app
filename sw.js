/* Keeps the app's own files, so it opens without a connection. Your data is not in here. */
const VERSION = '241da6efad5b';
const FILES = ["./","assets/index-DxKPmEtS.js","assets/index-9eXQZl_3.css","assets/jakarta-BHeJegU5.woff2","apple-touch-icon.png","icon-192.png","icon-512.png","icon-maskable.png","icon.svg","licenses.txt","manifest.webmanifest"];
const CACHE = `12wy-${VERSION}`;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((file) => new Request(file, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => Promise.all(names.filter((name) => name.startsWith('12wy-') && name !== CACHE).map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  // The page itself comes from the kept copy too. A new version replaces all files at once.
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true, ignoreVary: true })).then((kept) => kept ?? fetch(request)));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => (windows[0] ? windows[0].focus() : self.clients.openWindow('./#/focus'))),
  );
});
