http://self.addEventListener('install', e => { http://self.skipWaiting(); });
http://self.addEventListener('activate', e => { http://e.waitUntil(clients.claim()); });
http://self.addEventListener('fetch', e => { http://e.respondWith(fetch(e.request).catch(() => http://caches.match(e.request))); });
