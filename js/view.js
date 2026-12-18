// Zeichnet Notenbahn (fallende Noten) und Klaviatur auf ein Canvas
const isBlack = p => [1, 3, 6, 8, 10].includes(p % 12);

export class RollView {
  constructor(canvas, lo = 36, hi = 96) {
    this.c = canvas; this.ctx = canvas.getContext('2d');
    this.lo = lo; this.hi = hi;
    this.lookahead = 8; // sichtbare Viertel
    this.pressed = new Set();
    this.wrong = new Map();
    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(canvas);
  }

  resize() {
    const r = this.c.getBoundingClientRect(), dpr = devicePixelRatio || 1;
    this.c.width = Math.round(r.width * dpr); this.c.height = Math.round(r.height * dpr);
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.w = r.width; this.h = r.height;
    this.layout();
  }

  layout() {
    const whites = []; for (let p = this.lo; p <= this.hi; p++) if (!isBlack(p)) whites.push(p);
    const ww = this.w / whites.length; this.keys = {};
    whites.forEach((p, i) => { this.keys[p] = { x: i * ww, w: ww, black: false }; });
    for (let p = this.lo; p <= this.hi; p++) if (isBlack(p)) {
      const left = this.keys[p - 1]; this.keys[p] = { x: left.x + ww * 0.68, w: ww * 0.64, black: true };
    }
  }

  flashWrong(p) { this.wrong.set(p, performance.now()); }

  draw(player) {
    if (!this.keys) return;
    const { ctx, w, h } = this, kbH = this.keysOnly ? h : Math.min(140, h * 0.32), rollH = h - kbH;
    const css = getComputedStyle(this.c);
    const col = n => css.getPropertyValue(n).trim();
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = col('--roll'); ctx.fillRect(0, 0, w, rollH);

    const song = player.song;
    const expected = new Set(player.expected.map(n => n.pitch));
    const held = new Map(player.held.map(n => [n.pitch, n]));
    if (song && rollH > 0) {
      const pos = player.pos, pxPerBeat = rollH / this.lookahead;
      // Taktlinien
      ctx.strokeStyle = col('--grid'); ctx.lineWidth = 1;
      const bpmM = song.beatsPerMeasure;
      for (let m = Math.floor(pos / bpmM) * bpmM; m < pos + this.lookahead; m += bpmM) {
        const y = rollH - (m - pos) * pxPerBeat; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
        ctx.fillStyle = col('--grid-ink'); ctx.font = '12px system-ui'; ctx.fillText(String(m / bpmM + 1), 4, y - 4);
      }
      for (const n of song.notes) {
        if (n.t + n.dur < pos - 0.05 || n.t > pos + this.lookahead) continue;
        const k = this.keys[n.pitch]; if (!k) continue;
        const active = player.hands.includes(n.hand);
        const y1 = rollH - (n.t - pos) * pxPerBeat, y0 = rollH - (n.t + n.dur - pos) * pxPerBeat;
        ctx.globalAlpha = active ? 1 : 0.25;
        ctx.fillStyle = col(n.hand === 'R' ? '--right' : '--left');
        roundRect(ctx, k.x + 1.5, y0 + 1, k.w - 3, Math.max(6, y1 - y0 - 2), 4); ctx.fill();
        if (n.finger && y1 - y0 > 16) { ctx.fillStyle = '#fff'; ctx.font = '600 12px system-ui'; ctx.textAlign = 'center'; ctx.fillText(n.finger, k.x + k.w / 2, y1 - 6); ctx.textAlign = 'start'; }
        ctx.globalAlpha = 1;
      }
    }

    // Klaviatur
    const now = performance.now();
    const fillKey = (p, k) => {
      const wrongT = this.wrong.get(p);
      if (wrongT && now - wrongT < 400) return col('--wrong');
      if (this.pressed.has(p)) return col('--pressed');
      if (expected.has(p)) { const n = player.expected.find(x => x.pitch === p); return col(n.hand === 'R' ? '--right' : '--left'); }
      if (held.has(p)) return col(held.get(p).hand === 'R' ? '--right-hold' : '--left-hold');
      return k.black ? '#1a1d2e' : '#fbfbff';
    };
    for (const [p, k] of Object.entries(this.keys)) if (!k.black) {
      ctx.fillStyle = fillKey(+p, k); ctx.fillRect(k.x + 0.5, rollH, k.w - 1, kbH);
      ctx.strokeStyle = '#8a90b0'; ctx.strokeRect(k.x + 0.5, rollH, k.w - 1, kbH);
      if (+p % 12 === 0) { ctx.fillStyle = '#55608a'; ctx.font = '11px system-ui'; ctx.textAlign = 'center'; ctx.fillText('C' + (Math.floor(+p / 12) - 1), k.x + k.w / 2, rollH + kbH - 8); ctx.textAlign = 'start'; }
    }
    for (const [p, k] of Object.entries(this.keys)) if (k.black) {
      ctx.fillStyle = fillKey(+p, k); ctx.fillRect(k.x, rollH, k.w, kbH * 0.62);
    }
    // Handlagen: aktuelle als zarter Balken, nächste gestrichelt, mit Fingerzahlen (wie die weißen LEDs)
    const hs = this.handState ? this.handState() : {};
    for (const [hand, st] of Object.entries(hs)) {
      const color = col(hand === 'R' ? '--right' : '--left');
      for (const [pos, next] of [[st.current, false], [st.next, true]]) {
        if (!pos || (!next && !this.showCurrentHand)) continue;
        const ks = pos.keys.map(p => this.keys[p]).filter(Boolean);
        if (!ks.length) continue;
        const x0 = Math.min(...ks.map(k => k.x)), x1 = Math.max(...ks.map(k => k.x + k.w));
        const y = rollH + 3, bh = 16;
        ctx.save();
        ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = 2;
        if (next) { ctx.setLineDash([5, 4]); roundRect(ctx, x0 + 1, y, x1 - x0 - 2, bh, 6); ctx.stroke(); }
        else { ctx.globalAlpha = 0.22; roundRect(ctx, x0 + 1, y, x1 - x0 - 2, bh, 6); ctx.fill(); }
        ctx.restore();
        ctx.fillStyle = color; ctx.font = '600 11px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.lineJoin = 'round';
        pos.keys.forEach((p, i) => { const k = this.keys[p]; if (!k) return; const x = k.x + k.w / 2, yy = y + bh / 2 + 1; ctx.strokeText(String(i + 1), x, yy); ctx.fillText(String(i + 1), x, yy); });
        ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
      }
    }
    // Fingersatz auf den Tasten, die jetzt dran sind
    for (const n of player.expected) {
      const k = this.keys[n.pitch]; if (!k || !n.finger) continue;
      const r = Math.max(7, Math.min(12, k.w / 2 - 2)), cx = k.x + k.w / 2, cy = rollH + (k.black ? kbH * 0.62 - r - 5 : kbH - r - 22);
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = col(n.hand === 'R' ? '--right' : '--left');
      ctx.font = `700 ${Math.round(r * 1.25)}px "Red Hat Text", system-ui`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(n.finger, cx, cy + 1); ctx.textAlign = 'start'; ctx.textBaseline = 'alphabetic';
    }
    ctx.fillStyle = col('--now'); ctx.fillRect(0, rollH - 2, w, 3);
  }
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}
