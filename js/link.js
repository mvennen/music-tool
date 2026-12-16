// Verbindung Laptop <-> iPad/iPhone über WebRTC (PeerJS).
// Der kostenlose PeerJS-Vermittlungsdienst stellt nur die Verbindung her, die Daten laufen direkt (im WLAN).
const KEY = 'musiktool:v1:linkId';

// Für Tests: localStorage 'musiktool:v1:peerServer' = {"host":"localhost","port":9000,"path":"/","secure":false}
export function peerOptions() {
  try { return JSON.parse(localStorage.getItem('musiktool:v1:peerServer')) || {}; } catch { return {}; }
}

const newId = () => 'musiktool-' + Array.from(crypto.getRandomValues(new Uint8Array(6)), b => (b % 36).toString(36)).join('');

export class Link extends EventTarget {
  constructor() {
    super();
    this.peer = null;
    this.conns = new Set();
    this.state = 'aus';
    this.id = localStorage.getItem(KEY) || newId();
    localStorage.setItem(KEY, this.id);
    this.tries = 0;
  }

  get url() { return new URL('remote.html#' + this.id, location.href).href; }
  get count() { return this.conns.size; }

  #set(state) { this.state = state; this.dispatchEvent(new Event('state')); }

  start() {
    if (this.peer) return;
    if (!window.Peer) { this.#set('Bibliothek fehlt'); return; }
    this.#set('verbinde');
    const peer = this.peer = new window.Peer(this.id, peerOptions());
    peer.on('open', () => { this.tries = 0; this.#set('bereit'); });
    peer.on('connection', conn => {
      conn.on('open', () => {
        this.conns.add(conn); this.#set('bereit');
        this.dispatchEvent(new CustomEvent('join', { detail: conn }));
      });
      conn.on('data', d => this.dispatchEvent(new CustomEvent('msg', { detail: d })));
      const gone = () => { if (this.conns.delete(conn)) this.#set('bereit'); };
      conn.on('close', gone); conn.on('error', gone);
    });
    peer.on('disconnected', () => { if (this.peer === peer && !peer.destroyed) setTimeout(() => this.peer === peer && peer.reconnect(), 2000); });
    peer.on('error', err => {
      if (this.peer !== peer) return;
      // Nach einem Neuladen hält der Dienst die alte Kennung noch ein paar Sekunden
      if (err.type === 'unavailable-id' && this.tries++ < 10) { this.#drop(); setTimeout(() => this.start(), 3000); this.#set('verbinde'); return; }
      if (['network', 'server-error', 'socket-error', 'socket-closed'].includes(err.type)) { this.#drop(); setTimeout(() => this.start(), 5000); this.#set('Dienst nicht erreichbar, neuer Versuch …'); return; }
      console.warn('Kopplung:', err.type, err);
    });
  }

  #drop() { const p = this.peer; this.peer = null; this.conns.clear(); try { p?.destroy(); } catch {} }

  stop() { this.#drop(); this.#set('aus'); }

  // Neue Kennung: alte QR-Codes gelten nicht mehr
  renew() { const on = !!this.peer; this.#drop(); this.id = newId(); localStorage.setItem(KEY, this.id); if (on) this.start(); else this.#set('aus'); }

  send(msg, only) {
    for (const c of only ? [only] : this.conns) if (c.open) try { c.send(msg); } catch (e) { console.warn(e); }
  }
}
