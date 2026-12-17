const CACHE = 'bga-0.47.0';
const FILES = ['./', 'index.html', 'js/czytnik.js', 'css/style.css', 'css/aldona.css', 'img/tlo.svg', 'img/tlo-noc.svg', 'js/data.js', 'js/foods.js', 'js/recipes2.js', 'js/recipes3.js', 'js/micro.js', 'js/facts.js', 'js/symptoms.js', 'js/nutri.js', 'js/care.js', 'js/images.js', 'js/products.js', 'js/backup.js', 'js/guide.js', 'js/flour.js', 'js/shop.js', 'js/voice.js', 'js/tracker.js', 'js/health.js', 'js/alerts.js', 'js/plu.js', 'js/labels.js', 'js/days.js', 'js/today.js', 'js/scan.js', 'js/barcode.js', 'js/app.js', 'manifest.webmanifest', 'icons/aldona.svg', 'icons/aldona-192.png', 'icons/aldona-512.png', 'fonts/caveat-latin.woff2', 'fonts/caveat-latin-ext.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('bga-') && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; }).catch(() => caches.match(e.request)));
});
