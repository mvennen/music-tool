// Anzeige auf iPad/iPhone: zeigt das Notenblatt vom Laptop und läuft live mit.
import { SheetView } from './sheet.js';
import { peerOptions } from './link.js';

const $ = id => document.getElementById(id);
const sheet = new SheetView($('sheet'));
sheet.show(true);
const hostId = decodeURIComponent(location.hash.slice(1));
let conn = null, peer = null, timer = null;

function state(text, ok) { $('state').textContent = text; $('state').classList.toggle('ok', !!ok); }

function onData(d) {
  if (!d || typeof d !== 'object') return;
  if (d.t === 'song') {
    $('songTitle').textContent = d.title || 'Lied';
    $('songSub').textContent = d.sub || ' ';
    $('msg').textContent = d.xml ? '' : 'Für dieses Lied gibt es kein Notenblatt.';
    sheet.load(d.xml || null, { layout: d.layout || 'staves', colors: !!d.colors, hideEmpty: innerWidth < 900 }).then(() => sheet.render()).catch(e => { $('msg').textContent = 'Notenblatt konnte nicht angezeigt werden: ' + e.message; });
  } else if (d.t === 'pos') {
    sheet.update(d.pos, d.expected || [], d.held || []);
    $('pos').textContent = d.info || '';
  }
}

function connect() {
  clearTimeout(timer);
  if (!hostId) { state('Kein Kopplungs-Code. Scanne den QR-Code am Laptop.'); return; }
  if (!window.Peer) { state('Bibliothek fehlt'); return; }
  state('Verbinde mit dem Laptop …');
  if (!peer || peer.destroyed) {
    peer = new window.Peer(peerOptions());
    peer.on('error', err => { if (err.type === 'peer-unavailable') state('Laptop nicht gefunden. Ist dort die Seite offen und „iPad koppeln“ aktiv?'); retry(); });
    peer.on('disconnected', () => { if (!peer.destroyed) peer.reconnect(); });
  }
  const go = () => {
    conn = peer.connect(hostId, { reliable: true });
    conn.on('open', () => state('Verbunden', true));
    conn.on('data', onData);
    conn.on('close', () => { state('Verbindung getrennt, neuer Versuch …'); retry(); });
  };
  if (peer.open) go(); else peer.once('open', go);
}
function retry() { clearTimeout(timer); timer = setTimeout(connect, 3000); }

// Tippen auf eine Note: der Laptop springt dorthin
sheet.onSeek = t => { if (conn?.open) conn.send({ t: 'seek', pos: t }); };
document.addEventListener('visibilitychange', () => { if (!document.hidden && !conn?.open) connect(); });
connect();
