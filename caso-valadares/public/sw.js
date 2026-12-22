// Lets the installed game open without a connection: the page comes from the network first, everything else from what was kept.
const KEEP = 'pocketful-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => /^(valadares|pocketful)-/.test(n) && n !== KEEP).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || e.request.headers.has('range') || (u.origin !== location.origin && !/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))) return;
  const net = () => fetch(e.request).then(r => { if (r.ok && r.status === 200) { const c = r.clone(); e.waitUntil(caches.open(KEEP).then(k => k.put(e.request, c))); } return r; });
  // file names stay the same between versions, so ask the network first and fall back on the kept copy
  e.respondWith(net().catch(() => caches.match(e.request).then(r => r || Response.error())));
});
