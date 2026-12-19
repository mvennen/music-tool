// Aufnahme -> Noten: erkannte Töne (aus Basic Pitch) aufräumen, in Takt und Raster einrasten und als MusicXML schreiben.
// Töne: {pitch (MIDI), start, end (Sekunden), amp (0–1)}.

// Tonumfang je Instrument (klingend)
export const RANGES = { gitarre: [40, 88], klavier: [21, 108], stimme: [40, 84], frei: [21, 108] };
const HARMONICS = [12, 19, 24, 28, 31, 36]; // Obertöne als Abstand in Halbtönen über dem Grundton

// Basic-Pitch-Noten (Frames) -> Sekunden
export const fromFrames = (notes, fps) => notes.map(n => ({ pitch: n.pitchMidi, start: n.startFrame / fps, end: (n.startFrame + n.durationFrames) / fps, amp: n.amplitude }));

// Gleiche Töne, die sich überlappen oder fast lückenlos folgen (< 60 ms, ohne neuen Anschlag), zusammenfassen
export function mergeSame(notes, gap = 0.06) {
  const out = [];
  for (const n of [...notes].sort((a, b) => a.pitch - b.pitch || a.start - b.start)) {
    const p = out[out.length - 1];
    if (p && p.pitch === n.pitch && ((n.start <= p.end + gap && n.start - p.start < 0.12) || (n.start <= p.end + 0.25 && n.amp < 0.7 * p.amp))) { p.end = Math.max(p.end, n.end); p.amp = Math.max(p.amp, n.amp); } // gleich nochmal, aber schwächer: Nachklang, kein neuer Anschlag
    else if (p && p.pitch === n.pitch && n.start < p.end) { p.end = n.start; out.push({ ...n }); } // neuer Anschlag: alten kürzen
    else out.push({ ...n });
  }
  return out.sort((a, b) => a.start - b.start || a.pitch - b.pitch);
}

// Töne außerhalb des Umfangs und schwache Obertöne gleichzeitiger kräftigerer Töne entfernen.
// Ein Oberton hat dieselbe Tonklasse wie sein Grundton oder ist dessen Quinte, die Harmonie bleibt also erhalten.
export function cleanNotes(notes, { instrument = 'frei', harmonics = true, minAmp = 0.2 } = {}) {
  const [lo, hi] = RANGES[instrument] || RANGES.frei;
  let ns = mergeSame(notes).filter(n => n.pitch >= lo && n.pitch <= hi && n.amp >= minAmp && n.end - n.start >= 0.04);
  if (!harmonics) return ns;
  return ns.filter(n => !ns.some(m => m !== n && HARMONICS.includes(n.pitch - m.pitch) && m.amp > n.amp
    && Math.abs(m.start - n.start) < 0.1 && n.amp < Math.max(0.4, 0.55 * m.amp)));
}

// Sekunden -> Viertel, auf ein Raster (in Vierteln, z. B. 0.25 = Sechzehntel) eingerastet.
// t0: Sekunde, an der Takt 1 beginnt. Töne vor t0 fallen weg.
export function quantize(notes, { bpm, t0 = 0, grid = 0.25, strum = 0.07 }) {
  const q = s => Math.round(((s - t0) * bpm / 60) / grid) * grid;
  // Anschläge, die fast gleichzeitig beginnen (Akkord gezupft oder geschlagen), bekommen denselben Start
  const sorted = [...notes].sort((a, b) => a.start - b.start);
  let lead = null;
  const out = sorted.map(n => {
    if (!lead || n.start - lead > strum) lead = n.start;
    const a = q(lead);
    return { ...n, q: a, qd: Math.max(grid, q(n.end) - a) };
  });
  return out.filter(n => n.q >= 0);
}

// Tempo schätzen, wenn ohne Metronom gespielt: häufigster Abstand zwischen Anschlägen (als Viertel 60–160 BPM)
export function guessBpm(notes) {
  // häufigster Abstand zwischen aufeinanderfolgenden Anschlägen (auf 20 ms gerundet) = ein Viertel, Achtel oder Halbe
  const on = [...new Set(notes.map(n => Math.round(n.start * 50) / 50))].sort((a, b) => a - b);
  const hist = new Map();
  for (let i = 1; i < on.length; i++) { const d = Math.round((on[i] - on[i - 1]) * 50) / 50; if (d >= 0.15 && d <= 2) hist.set(d, (hist.get(d) || 0) + 1); }
  if (!hist.size) return 90;
  const sm = d => (hist.get(d) || 0) + 0.5 * ((hist.get(+(d - 0.02).toFixed(2)) || 0) + (hist.get(+(d + 0.02).toFixed(2)) || 0));
  const d = [...hist.keys()].sort((a, b) => sm(b) - sm(a))[0];
  let bpm = 60 / d;
  while (bpm > 150) bpm /= 2;
  while (bpm < 60) bpm *= 2;
  return Math.round(bpm);
}

// ---------- MusicXML ----------
const SHARP = [['C', 0], ['C', 1], ['D', 0], ['D', 1], ['E', 0], ['F', 0], ['F', 1], ['G', 0], ['G', 1], ['A', 0], ['A', 1], ['B', 0]];
const FLAT = [['C', 0], ['D', -1], ['D', 0], ['E', -1], ['E', 0], ['F', 0], ['G', -1], ['G', 0], ['A', -1], ['A', 0], ['B', -1], ['B', 0]];
const pitchXml = (p, flats) => { const [st, al] = (flats ? FLAT : SHARP)[p % 12]; return `<pitch><step>${st}</step>${al ? `<alter>${al}</alter>` : ''}<octave>${Math.floor(p / 12) - 1}</octave></pitch>`; };
// Notenwerte in Sechzehnteln -> Typ und Punkt
const VALUES = [[16, 'whole', 0], [12, 'half', 1], [8, 'half', 0], [6, 'quarter', 1], [4, 'quarter', 0], [3, 'eighth', 1], [2, 'eighth', 0], [1, '16th', 0]];
function split16(n, pos16, beat16) {
  // in darstellbare Werte zerlegen; mitten im Schlag nicht über die nächste Schlaggrenze hinaus (lesbarer)
  const out = [];
  while (n > 0) {
    const room = pos16 % beat16 ? beat16 - pos16 % beat16 : Infinity;
    const v = VALUES.find(([d]) => d <= n && d <= room) || VALUES[VALUES.length - 1];
    out.push(v); n -= v[0]; pos16 += v[0];
  }
  return out;
}

// Tonart grob aus den Tönen: Dur-Tonart mit den meisten leitereigenen Tönen (Gewicht Dauer)
export function guessFifths(notes) {
  const w = new Array(12).fill(0);
  for (const n of notes) w[n.pitch % 12] += (n.qd || n.end - n.start || 1);
  let best = 0, bs = -1;
  for (let f = -5; f <= 6; f++) {
    const tonic = ((f * 7) % 12 + 12) % 12;
    const s = [0, 2, 4, 5, 7, 9, 11].reduce((a, i) => a + w[(tonic + i) % 12], 0);
    if (s > bs + 1e-9) { bs = s; best = f; }
  }
  return best;
}

// staffs: [{notes (quantisiert), clef: 'G'|'F'|'G8'}]
export function toMusicXML({ title = 'Aufnahme', bpm = 90, beats = 4, beatType = 4, notes, instrument = 'frei', composer = '' }) {
  const fifths = guessFifths(notes), flats = fifths < 0;
  const measureQ = beats * 4 / beatType, m16 = Math.round(measureQ * 4), beat16 = beatType === 8 && beats % 3 === 0 ? 6 : 16 / beatType * 1;
  // Systeme
  let staffs;
  if (instrument === 'klavier') staffs = [{ notes: notes.filter(n => n.pitch >= 60), clef: 'G' }, { notes: notes.filter(n => n.pitch < 60), clef: 'F' }];
  else if (instrument === 'gitarre') staffs = [{ notes, clef: 'G8' }];
  else { const med = [...notes].map(n => n.pitch).sort((a, b) => a - b)[Math.floor(notes.length / 2)] ?? 60; staffs = [{ notes, clef: med >= 55 ? 'G' : 'F' }]; }
  const shift = instrument === 'gitarre' ? 12 : 0; // Gitarre eine Oktave höher notiert
  const end16 = Math.max(m16, ...notes.map(n => Math.round((n.q + n.qd) * 4)));
  const nMeasures = Math.ceil(end16 / m16);
  // je System: Akkord-Ereignisse (eine Stimme), Dauer bis zum nächsten Anschlag begrenzt
  const events = staffs.map(st => {
    const by = new Map();
    for (const n of st.notes) { const k = Math.round(n.q * 4); (by.get(k) || by.set(k, []).get(k)).push(n); }
    const keys = [...by.keys()].sort((a, b) => a - b);
    return keys.map((k, i) => {
      const ns = by.get(k), next = keys[i + 1] ?? Infinity;
      let d = Math.max(1, Math.min(next - k, Math.round(Math.max(...ns.map(n => n.qd)) * 4)));
      if (next !== Infinity && next - k - d <= 4) d = next - k; // kleine Lücken bis zum nächsten Anschlag füllen (gebunden statt Pause)
      return { at: k, dur: d, pitches: [...new Set(ns.map(n => n.pitch + shift))].sort((a, b) => a - b) };
    });
  });
  const clefXml = (c, i) => c === 'F' ? `<clef number="${i}"><sign>F</sign><line>4</line></clef>` : `<clef number="${i}"><sign>G</sign><line>2</line>${c === 'G8' ? '<clef-octave-change>-1</clef-octave-change>' : ''}</clef>`;
  const ms = [];
  for (let m = 0; m < nMeasures; m++) {
    const mStart = m * m16, mEnd = mStart + m16;
    let body = '';
    if (m === 0) {
      body += `<attributes><divisions>4</divisions><key><fifths>${fifths}</fifths></key><time><beats>${beats}</beats><beat-type>${beatType}</beat-type></time>`
        + (staffs.length > 1 ? `<staves>${staffs.length}</staves>` : '') + staffs.map((s, i) => clefXml(s.clef, i + 1)).join('')
        + (instrument === 'gitarre' ? '<transpose><diatonic>0</diatonic><chromatic>0</chromatic><octave-change>-1</octave-change></transpose>' : '') + '</attributes>'
        + `<direction placement="above"><direction-type><metronome><beat-unit>quarter</beat-unit><per-minute>${bpm}</per-minute></metronome></direction-type><sound tempo="${bpm}"/></direction>`;
    }
    events.forEach((evs, si) => {
      if (si > 0) body += `<backup><duration>${m16}</duration></backup>`;
      const staff = staffs.length > 1 ? `<staff>${si + 1}</staff>` : '';
      const voice = si === 0 ? 1 : 5;
      let pos = mStart;
      const rest = (n) => { for (const [d, type, dot] of split16(n, pos - mStart, beat16)) { body += `<note><rest${d === m16 && n === m16 ? ' measure="yes"' : ''}/><duration>${d}</duration><voice>${voice}</voice><type>${type}</type>${dot ? '<dot/>' : ''}${staff}</note>`; pos += d; } };
      for (const e of evs) {
        const a = Math.max(e.at, mStart), b = Math.min(e.at + e.dur, mEnd);
        if (b <= mStart || a >= mEnd) continue;
        if (a > pos) rest(a - pos);
        const parts = split16(b - a, a - mStart, beat16);
        let p = a;
        parts.forEach(([d, type, dot], pi) => {
          const tieStart = p + d < e.at + e.dur, tieStop = p > e.at;
          e.pitches.forEach((pitch, ci) => {
            const ties = (tieStop ? '<tie type="stop"/>' : '') + (tieStart ? '<tie type="start"/>' : '');
            const tied = (tieStop ? '<tied type="stop"/>' : '') + (tieStart ? '<tied type="start"/>' : '');
            body += `<note>${ci ? '<chord/>' : ''}${pitchXml(pitch, flats)}<duration>${d}</duration>${ties}<voice>${voice}</voice><type>${type}</type>${dot ? '<dot/>' : ''}${staff}${tied ? `<notations>${tied}</notations>` : ''}</note>`;
          });
          p += d;
        });
        pos = b;
      }
      if (pos < mEnd) rest(mEnd - pos);
    });
    ms.push(`<measure number="${m + 1}">${body}</measure>`);
  }
  const esc = s => String(s).replace(/[<&>]/g, c => ({ '<': '&lt;', '&': '&amp;', '>': '&gt;' })[c]);
  const partName = { gitarre: 'Gitarre', klavier: 'Klavier', stimme: 'Stimme' }[instrument] || 'Aufnahme';
  return '<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n'
    + `<score-partwise version="4.0"><work><work-title>${esc(title)}</work-title></work><identification>${composer ? `<creator type="composer">${esc(composer)}</creator>` : ''}<encoding><software>Musik Tool Aufnahme (Basic Pitch)</software></encoding></identification>`
    + `<part-list><score-part id="P1"><part-name>${partName}</part-name></score-part></part-list><part id="P1">${ms.join('')}</part></score-partwise>\n`;
}
