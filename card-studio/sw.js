/* Network first, so updates arrive; the last copy is used offline. */
const C = 'wajh-5', F = ['./', 'index.html', 'style.css', 'engine.js', 'app.js', 'icon.png', 'fonts/alexandria-arabic-wght-normal.woff2', 'fonts/alexandria-latin-wght-normal.woff2', 'fonts/alexandria-latin-ext-wght-normal.woff2', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(F)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('wajh-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; e.respondWith(fetch(e.request).then(r => { if (r.ok) { const q = r.clone(); caches.open(C).then(c => c.put(e.request, q)); } return r; }).catch(() => caches.match(e.request))); });
