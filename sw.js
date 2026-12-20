// Rangkaian dahulu, cache sebagai sandaran bila tiada internet.
const CACHE = 'duitku-lakaran-v37';
const FAIL = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'drive.js', 'app.js', 'tema.js', 'privacy.html', 'privacy.js', 'https://cdn.jsdelivr.net/npm/sweetalert2@11.26.28/dist/sweetalert2.all.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FAIL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(k => Promise.all(k.filter(n => n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())
));

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // Hanya fail aplikasi dan pustaka dicache, bukan jawapan Google yang mengandungi maklumat akaun
  const url = new URL(e.request.url);
  if (url.origin !== location.origin && url.hostname !== 'cdn.jsdelivr.net') return;
  e.respondWith(
    // Fail aplikasi sentiasa disahkan dengan pelayan, supaya index.html dan drive.js tidak bercampur versi
    fetch(url.origin === location.origin ? new Request(e.request.url, {cache: 'no-cache'}) : e.request)
      .then(res => {
        const salinan = res.clone();
        if (res.ok) caches.open(CACHE).then(c => c.put(e.request, salinan));
        return res;
      })
      .catch(() => caches.match(e.request))
  );
});
