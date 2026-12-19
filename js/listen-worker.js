// Hintergrund-Thread für die Live-Tonerkennung (Basic Pitch). Nachrichten:
//  -> {type:'init', base}            base = URL von vendor/basicpitch/
//  <- {type:'ready', backend, ms}    Modell geladen, ms = Dauer eines Laufs
//  -> {type:'audio', data}           Float32Array bei 22050 Hz
//  <- {type:'frames', start, fixed, prov, provOn, ms}  start = globaler Frame-Index von fixed[0]
//  -> {type:'notes', from, to, onset, frame, minLen}   Noten aus den festen Frames (Basic-Pitch-Auswertung)
//  <- {type:'notes', notes}
//  -> {type:'reset'}
import { StreamPitch } from './streampitch.js';

let lib, sp, busy = false, pending = false;

onmessage = async ({ data: m }) => {
  if (m.type === 'init') {
    lib = await import(m.base + 'basic-pitch.mjs');
    const { tf } = lib;
    lib.setWasmPaths(m.base);
    // Jedes Backend kurz messen und das schnellste nehmen (WebGL ist nur mit echter Grafikkarte schnell)
    let best = null;
    for (const b of m.backends || ['webgl', 'wasm']) {
      try {
        if (!(await tf.setBackend(b))) continue;
        await tf.ready();
        const model = await tf.loadGraphModel(m.base + 'model/model.json');
        const t = new StreamPitch(tf, model);
        t.push(new Float32Array(44100)); await t.step(); // erster Lauf kompiliert
        const a = performance.now(); t.end = 0; t.next = 0; t.push(new Float32Array(44100)); await t.step();
        const ms = performance.now() - a;
        if (!best || ms < best.ms) best = { b, ms, model };
        if (ms < 60) break; // schnell genug
      } catch { /* nächstes Backend */ }
    }
    if (!best) return postMessage({ type: 'error', text: 'Kein Rechenweg für das KI-Modell verfügbar' });
    await tf.setBackend(best.b); await tf.ready();
    sp = new StreamPitch(tf, best.model);
    postMessage({ type: 'ready', backend: best.b, ms: best.ms });
  } else if (m.type === 'audio') {
    if (!sp) return;
    sp.push(m.data);
    run();
  } else if (m.type === 'debug') { self.DEBUG_SP = m.on;
  } else if (m.type === 'reset') {
    if (sp) sp = new StreamPitch(sp.tf, sp.model);
  } else if (m.type === 'notes') {
    const f = sp.frames.slice(m.from || 0, m.to ?? sp.frames.length), o = sp.onsets.slice(m.from || 0, m.to ?? sp.onsets.length);
    const notes = f.length ? lib.outputToNotesPoly(f, o, m.onset ?? 0.5, m.frame ?? 0.3, m.minLen ?? 5) : [];
    postMessage({ type: 'notes', notes: notes.map(n => ({ ...n, startFrame: n.startFrame + (m.from || 0) })), id: m.id });
  }
};

// Läuft ohne Pause, solange neues Audio da ist: so ist die Verzögerung etwa eine Laufzeit
async function run() {
  if (busy) { pending = true; return; }
  busy = true;
  do {
    // erst alle wartenden Audio-Nachrichten annehmen (WASM rechnet synchron, sonst käme je Lauf nur ein Stück an)
    await new Promise(r => setTimeout(r, 0));
    pending = false;
    const start = sp.next, a = performance.now();
    const r = await sp.step();
    if (self.DEBUG_SP) console.log('step', start, sp.next, sp.end, r.added, r.prov.length);
    if (r.added || r.prov.length) postMessage({ type: 'frames', start, fixed: sp.frames.slice(start), prov: r.prov, provOn: r.provOn, ms: performance.now() - a, end: sp.end });
  } while (pending);
  busy = false;
}
