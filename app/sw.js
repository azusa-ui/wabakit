const NAME = 'pkd-field-a6ba918c';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'font-400.woff2', 'font-700.woff2', 'font-head.woff2', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('pkd-field-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') {
    const slow = new Promise((_, no) => setTimeout(() => no(new Error('slow')), 4000));
    e.respondWith(Promise.race([fetch(e.request).then(r => r.ok ? r : Promise.reject(r)), slow]).catch(() => caches.open(NAME).then(c => c.match('index.html'))));
  } else e.respondWith(caches.open(NAME).then(c => c.match(e.request)).then(r => r || (/\/(ocr|eng|msa)[^/]*$/.test(u.pathname) ? caches.open('pkd-ocr-1').then(o => o.match(e.request).then(h => h || fetch(e.request).then(x => { if (x.ok) o.put(e.request, x.clone()); return x; }))) : fetch(e.request))));
});
