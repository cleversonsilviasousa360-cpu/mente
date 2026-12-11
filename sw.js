/* Mente: guarda o app no aparelho para abrir sem internet. */
const CACHE = 'mente-12629387';
const SHELL = ['./', './index.html', './app.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './vendor/three.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(SHELL);
    // Também guarda o app.css, o app.js e o stark.js da versão atual.
    const html = await (await c.match('./app.html')).text();
    const extra = [...html.matchAll(/(?:href|src)="((?:app\.(?:css|js)|stark\.js)\?v=[0-9a-f]+)"/g)].map(m => './' + m[1]);
    await c.addAll(extra);
  }).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin) return;
  const page = r.mode === 'navigate' || u.pathname.endsWith('.html') || u.pathname.endsWith('/');
  if (page) {
    // Página: tenta a versão nova primeiro; sem internet, usa a guardada.
    e.respondWith(fetch(r).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); return res; })
      .catch(() => caches.match(r, { ignoreSearch: true }).then(m => m || caches.match('./app.html'))));
    return;
  }
  // Arquivos com versão (?v=) e imagens: usa o guardado e atualiza por trás.
  e.respondWith(caches.match(r).then(m => {
    const net = fetch(r).then(res => { if (res.ok) { const cp = res.clone(); caches.open(CACHE).then(c => c.put(r, cp)); } return res; }).catch(() => m);
    return m || net;
  }));
});
