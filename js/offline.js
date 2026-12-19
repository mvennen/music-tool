// Meldet den Service Worker (sw.js) an: nach dem ersten Besuch laufen Spieler und Übungsseiten auch ohne Internet.
// Auf localhost bleibt er aus, damit beim Entwickeln nie ein alter Stand aus dem Cache kommt.
// Zum Testen dort: ?sw=1 an die Adresse hängen (merkt sich das; ?sw=0 schaltet wieder ab).
const FLAG = 'musiktool:v1:sw';
(async () => {
  if (!('serviceWorker' in navigator)) return;
  try {
    const q = new URLSearchParams(location.search).get('sw');
    if (q === '1') localStorage.setItem(FLAG, 'on');
    if (q === '0') localStorage.removeItem(FLAG);
    const local = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
    const url = new URL('../sw.js', import.meta.url); // Wurzel der Seite, auch von fm1/ aus
    url.search = '';
    if (local && localStorage.getItem(FLAG) !== 'on') {
      // abgeschaltet: einen früher angemeldeten Service Worker samt Cache wieder entfernen
      const reg = await navigator.serviceWorker.getRegistration(url.href);
      if (reg) { await reg.unregister(); for (const k of await caches.keys()) if (k.startsWith('musiktool-')) await caches.delete(k); }
      return;
    }
    const scope = new URL('./', url).href;
    const first = !navigator.serviceWorker.controller; // erster Besuch: diese Seite wurde noch ohne Service Worker geladen
    await navigator.serviceWorker.register(url.href, { scope });
    if (!first) return;
    // Was die Seite beim ersten Besuch geladen hat, dem Service Worker zum Speichern nennen (er holt es aus dem
    // Browser-Cache). So läuft schon der zweite Besuch ohne Internet, auch auf den Übungsseiten.
    const reg = await navigator.serviceWorker.ready;
    const send = () => reg.active?.postMessage({ type: 'cache', urls: [location.href, ...performance.getEntriesByType('resource').map(e => e.name)].filter(u => u.startsWith(scope)) });
    if (document.readyState === 'complete') setTimeout(send, 1500); else addEventListener('load', () => setTimeout(send, 1500));
  } catch (err) { console.warn('Offline-Speicher nicht verfügbar:', err.message); }
})();
