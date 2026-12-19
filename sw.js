// Service Worker: Der Spieler läuft nach dem ersten Besuch auch ohne Internet. Angemeldet von js/offline.js.
//
// Regeln (nur GET auf der eigenen Adresse; alles andere – Google-Schriften, Google Drive/Anmeldung, PeerJS – geht
// unverändert ins Netz und wird nie gespeichert):
//  - Seiten (HTML) und version.json: erst Netz, ohne Netz aus dem Cache. So kommt nie ein alter Stand, solange es Netz gibt.
//  - Dateien mit ?v=<hash> (CSS, JS, vendor; schreibt tools/version.py): erst Cache. Der Hash ändert sich mit jedem
//    Stand, also ist eine solche Adresse nie veraltet. Ältere Hashes derselben Datei werden gelöscht.
//  - JS/CSS ohne ?v= (fm1/, sl-mk3.html, Worker): erst Netz, ohne Netz aus dem Cache.
//  - Alles Übrige (Lieder in songs/, Bilder, WASM, das KI-Modell in vendor/basicpitch): sofort aus dem Cache und im
//    Hintergrund auffrischen; gespeichert wird es erst, wenn es benutzt wurde.
// Bei der Installation wird index.html gelesen und alles vorgeladen, was der Spieler braucht (samt Beispiellied).
// Beim ersten Besuch nennt die Seite außerdem, was sie schon geladen hat (Nachricht „cache“).
const CACHE = 'musiktool-v1';
const ROOT = new URL('./', self.location).href;
const PRECACHE = ['./', 'index.html', 'version.json', 'songs/ode-an-die-freude.json'];

// Adressen mit ?v= aus einer Seite: href/src von CSS, JS, vendor und die Import-Map der Module
function versionedUrls(html, base) {
  const out = new Set();
  for (const m of html.matchAll(/(?:href|src)="([^"]+\?v=[^"]+)"/g)) out.add(new URL(m[1], base).href);
  const map = html.match(/<script type="importmap">([\s\S]*?)<\/script>/);
  if (map) try { for (const u of Object.values(JSON.parse(map[1]).imports || {})) out.add(new URL(u, base).href); } catch { /* ohne Import-Map */ }
  return [...out].filter(u => u.startsWith(ROOT));
}

async function put(cache, req, res) {
  if (!res || !res.ok || res.type !== 'basic') return;
  await cache.put(req, res.clone());
  // ältere Stände derselben Datei (anderes ?v=) entfernen
  const url = new URL(typeof req === 'string' ? req : req.url);
  if (!url.searchParams.has('v')) return;
  for (const k of await cache.keys(url.origin + url.pathname, { ignoreSearch: true })) if (k.url !== url.href) await cache.delete(k);
}

async function precache() {
  const cache = await caches.open(CACHE);
  const urls = new Set(PRECACHE.map(u => new URL(u, ROOT).href));
  try {
    const res = await fetch(new URL('index.html', ROOT), { cache: 'no-cache' });
    if (res.ok) for (const u of versionedUrls(await res.clone().text(), ROOT)) urls.add(u);
  } catch { /* ohne Netz installiert: kommt beim nächsten Besuch */ }
  await Promise.all([...urls].map(async u => {
    try { if (!(await cache.match(u))) await put(cache, u, await fetch(u, { cache: 'no-cache' })); } catch { /* fehlt eben, wird bei Benutzung geholt */ }
  }));
}

self.addEventListener('install', e => { e.waitUntil(precache().then(() => self.skipWaiting())); });
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('musiktool-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

async function fromCache(cache, req, { page = false } = {}) {
  let hit = await cache.match(req);
  if (hit || !page) return hit;
  // Seite mit anderem Anhang (index.html?lied=…) oder Ordner statt index.html
  hit = await cache.match(req, { ignoreSearch: true });
  if (hit) return hit;
  const url = new URL(req.url);
  if (url.pathname.endsWith('/')) return cache.match(url.origin + url.pathname + 'index.html');
  if (url.pathname.endsWith('/index.html')) return cache.match(url.origin + url.pathname.slice(0, -10));
}

async function networkFirst(req, opts) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    put(cache, req, res).catch(() => {});
    return res;
  } catch (err) {
    const hit = await fromCache(cache, req, opts);
    if (hit) return hit;
    throw err;
  }
}
async function cacheFirst(req) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  put(cache, req, res).catch(() => {});
  return res;
}
async function staleWhileRevalidate(req, event) {
  const cache = await caches.open(CACHE);
  const hit = await cache.match(req);
  const fresh = fetch(req).then(res => { put(cache, req, res).catch(() => {}); return res; });
  if (!hit) return fresh;
  event.waitUntil(fresh.catch(() => {}));
  return hit;
}

// Erster Besuch: Die Seite nennt, was sie schon geladen hat (js/offline.js), damit es beim nächsten Mal offline da ist
self.addEventListener('message', e => {
  if (e.data?.type !== 'cache' || !Array.isArray(e.data.urls)) return;
  e.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    for (const u of new Set(e.data.urls)) {
      if (typeof u !== 'string' || !u.startsWith(ROOT) || u.endsWith('/sw.js')) continue;
      try { if (!(await cache.match(u))) await put(cache, u, await fetch(u)); } catch { /* wird bei Benutzung geholt */ }
    }
  })());
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.href.startsWith(ROOT)) return; // fremde Adressen: nie anfassen
  if (url.pathname.endsWith('/sw.js')) return;
  const page = req.mode === 'navigate' || /\.html$/.test(url.pathname) || url.pathname.endsWith('/');
  if (page || url.pathname.endsWith('/version.json')) e.respondWith(networkFirst(req, { page }));
  else if (url.searchParams.has('v')) e.respondWith(cacheFirst(req));
  else if (/\.(m?js|css)$/.test(url.pathname)) e.respondWith(networkFirst(req));
  else e.respondWith(staleWhileRevalidate(req, e));
});
