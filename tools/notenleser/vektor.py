"""Vektor-Notenleser: erkennt Notenzeichen in PDFs, deren Noten als Vektorpfade gezeichnet sind
(z. B. Notensatzprogramme mit Pfad-Export). Liefert je Notenzeile Ereignisse mit Lage, Dauer und Köpfen.
Die Zeichenformen (Kopf, Kreuz, Pause …) sind an einem verbreiteten Notensatz geeicht;
bei anderen Vorlagen classify() anpassen."""
import fitz, sys, collections

def ops(x): return ''.join(i[0] for i in x['items'])

def is_bbox(a, b):
    """a (re) ist nur der Begrenzungsrahmen des folgenden Zeichens b"""
    ra, rb = a['rect'], b['rect']
    return ops(a) == 're' and ra.contains(rb) and ra.width - rb.width > 1.5 and ra.height - rb.height > 1.5

def classify(x):
    r = x['rect']; w, h = round(r.width, 1), round(r.height, 1); o = ops(x); t = x['type']
    if t == 'fs' and set(o) == {'c'}: return 'curve'
    if t != 'f': return None
    if o == 'cccccccc':
        if 4.8 <= w <= 5.6 and 3.8 <= h <= 4.6: return 'head'
        if 3.6 <= w <= 4.2 and 2.8 <= h <= 3.4: return 'head'
    if o.startswith('cccclcccc') and len(o) == 17: return 'half'
    if o == 'ccccccccccccccc' and h < 5: return 'whole'
    if o == 'cccc' and w < 2.2 and h < 2.2: return 'dot'
    if set(o) == {'l'} and h > 8 and w < 4 and len(o) > 14 and w > 3: return 'sharp'
    if set(o) == {'l'} and h > 8 and w < 4 and len(o) == 12: return 'natural'
    if set(o) == {'l'} and h > 8 and 1.8 < w < 2.2 and len(o) == 8: return 'bar'
    if o.startswith('ccclclllll') and h > 8: return 'flag'
    if o.startswith('clllcccclllllclc') and h > 6: return 'flag'
    if o.startswith('ccccllclccll') and h > 10: return 'flag16'
    if o.startswith('ccccllccll') and h > 6: return 'r16'
    if o.startswith('lccllllcccc'): return 'r8'
    if o.startswith('ccllccccll') and h > 7: return 'r4'
    if o.startswith('clllllllllccll'): return 'ts4'
    if o.startswith('cccccccccclclc') and 5 < w < 6: return 'ts2'
    if o.startswith('cccllccccllccc') and h > 20: return 'gclef'
    if o.startswith('lcclcccccccccl') and h > 10: return 'fclef'
    if o == 'rere': return 'bar'
    if o == 'llll':
        if w < 1 and h > 8: return 'bar'
        if 6.5 < w < 7.5 and 6.5 < h < 7.5: return 'rect7'
        if w > 4 and 1.6 < h: return 'beam'
    if o == 're':
        if w < 0.8 and h > 6: return 'stem' if w > 0.65 else 'bar'
        if w > 4 and 1.6 < h < 2.4: return 'beam'
        if h < 0.6 and w > 5: return 'ledger' if w < 20 else 'line'
    return None

class It:
    def __init__(s, k, r): s.k = k; s.r = r; s.x = (r.x0 + r.x1) / 2; s.y = (r.y0 + r.y1) / 2
    def __repr__(s): return f'{s.k}@{s.x:.0f},{s.y:.0f}'

def items(pg):
    dr = pg.get_drawings(); out = []
    for i, x in enumerate(dr):
        if i + 1 < len(dr) and is_bbox(x, dr[i + 1]): continue
        c = classify(x)
        if c: out.append(It(c, x['rect']))
    return out

STEP = {'C': 0, 'D': 1, 'E': 2, 'F': 3, 'G': 4, 'A': 5, 'B': 6}
LET = 'CDEFGAB'; SEMI = [0, 2, 4, 5, 7, 9, 11]
SHARP_ORDER = 'FCGDAEB'

def analyse(pdf, pages=None):
    d = fitz.open(pdf); result = []
    for pn, pg in enumerate(d):
        if pages and pn + 1 not in pages: continue
        its = items(pg)
        lines = sorted([i for i in its if i.k == 'line'], key=lambda i: i.r.y0)
        ys = []
        for l in lines:
            if not ys or abs(l.r.y0 - ys[-1][0]) > 0.3: ys.append([l.r.y0, l.r.x0, l.r.x1])
            else: ys[-1][1] = min(ys[-1][1], l.r.x0); ys[-1][2] = max(ys[-1][2], l.r.x1)
        staves = []; i = 0
        while i + 4 < len(ys):
            g = ys[i:i + 5]; sp = [g[j + 1][0] - g[j][0] for j in range(4)]
            if max(sp) - min(sp) < 0.3 and sp[0] < 8:
                staves.append({'top': g[0][0], 'bot': g[4][0], 's': sp[0], 'x0': g[0][1], 'x1': g[0][2]}); i += 5
            else: i += 1
        # Systeme: Notenzeilen mit gleicher linker Kante und kleinem Abstand
        systems = []
        for st in staves:
            if systems and abs(systems[-1][-1]['x0'] - st['x0']) < 1 and st['top'] - systems[-1][-1]['bot'] < 55: systems[-1].append(st)
            else: systems.append([st])
        allst = [s for sy in systems for s in sy]
        def staff_of(it, margin=7):
            best = None
            for s in allst:
                if it.x < s['x0'] - 2 or it.x > s['x1'] + 2: continue
                if it.y < s['top']: dd = s['top'] - it.y
                elif it.y > s['bot']: dd = it.y - s['bot']
                else: dd = 0
                if dd <= margin * s['s'] and (best is None or dd < best[0]): best = (dd, s)
            return best[1] if best else None
        for s in allst: s['its'] = []; s['all'] = its
        ledgers = [i for i in its if i.k == 'ledger']
        def ledger_staff(it):
            above = [s for s in allst if s['bot'] < it.y and s['x0'] - 2 <= it.x <= s['x1'] + 2]
            below = [s for s in allst if s['top'] > it.y and s['x0'] - 2 <= it.x <= s['x1'] + 2]
            if not above or not below: return None
            A = max(above, key=lambda s: s['bot']); B = min(below, key=lambda s: s['top'])
            near = [l.y for l in ledgers if abs(l.x - it.x) < 5]
            if B['top'] - A['bot'] > 90: return None
            def chain(start, stepv, sp):
                n = int((abs(it.y - start) + 0.3 * sp) // sp)
                return all(any(abs(y - (start + stepv * k * sp)) < 0.8 for y in near) for k in range(1, n + 1))
            okA = chain(A['bot'], 1, A['s'])
            okB = chain(B['top'], -1, B['s'])
            if okA and not okB: return A
            if okB and not okA: return B
            return None
        for it in its:
            if it.k in ('line',): continue
            s = None
            if it.k in ('head', 'half', 'whole'):
                s = ledger_staff(it)
            s = s or staff_of(it)
            if s: s['its'].append(it)
        result.append((pn + 1, systems))
    return result

def pitch_of(s, y, clef):
    pos = round((s['bot'] - y) / (s['s'] / 2))  # 0 = unterste Linie
    base = (4 * 7 + 2) if clef == 'g' else (2 * 7 + 4)  # E4 / G2 diatonisch
    dn = base + pos
    return dn  # diatonische Nummer: oct*7 + step

def dn_name(dn, alt):
    return LET[dn % 7] + {1: '#', -1: 'b', 0: '', 2: '##'}[alt] + str(dn // 7)

def staff_events(s, ts_state, key_state, clef_state):
    its = s['its']; sp = s['s']
    heads = [i for i in its if i.k in ('head', 'half', 'whole')]
    A = s['all']
    stems = [i for i in A if i.k == 'stem' and s['top'] - 40 < i.y < s['bot'] + 40]
    beams = [i for i in A if i.k == 'beam']
    flags = [i for i in A if i.k in ('flag', 'flag16')]
    dots = [i for i in A if i.k == 'dot']
    bars = sorted(set(round(i.x) for i in its if i.k == 'bar' and i.r.y0 <= s['top'] + 1 and i.r.y1 >= s['bot'] - 1))
    xb = []
    for b in bars:
        if not xb or b - xb[-1] > 4: xb.append(b)
    # Schlüssel, Vorzeichen, Takt
    clefs = sorted([i for i in its if i.k in ('gclef', 'fclef')], key=lambda i: i.x)
    sharps = [i for i in its if i.k == 'sharp']; nats = [i for i in its if i.k == 'natural']
    tsd = [i for i in its if i.k in ('ts4', 'ts2')]
    # Hälse den Köpfen zuordnen
    groups = {}
    for h in heads:
        if h.k == 'whole':
            groups.setdefault(('w', round(h.x / 3)), []).append(h); continue
        best = None
        for st in stems:
            if h.y < st.r.y0 - 3 or h.y > st.r.y1 + 3: continue
            dup = abs(st.x - h.r.x1 + 0.35); ddn = abs(st.x - h.r.x0 - 0.35)
            for dd, dr in ((dup, 'u'), (ddn, 'd')):
                if dd < 1.3 and (best is None or dd < best[0]): best = (dd, st, dr)
        if best:
            groups.setdefault(id(best[1]), [best[1], best[2]]).append(h)
        else:
            groups.setdefault(('x', round(h.x)), [None, '?']).append(h)
    evs = []
    for k, g in groups.items():
        if isinstance(k, tuple) and k[0] == 'w':
            hs = g; st = None; dr = 'w'
        else:
            st, dr, *hs = g
        kind = hs[0].k
        if kind == 'whole': dur = 16
        elif kind == 'half': dur = 8
        else:
            dur = 4
            flagged = False
            if st is not None:
                if dr == 'u': y0, y1 = st.r.y0 - 1.5, st.r.y0 + 7.5
                else: y0, y1 = st.r.y1 - 7.5, st.r.y1 + 1.5
                nb = sum(1 for b in beams if b.r.x0 - 1 <= st.x <= b.r.x1 + 1 and b.r.y1 >= y0 and b.r.y0 <= y1)
                nf = sum(2 if f.k == 'flag16' else 1 for f in flags if st.x - 1.5 <= f.r.x0 <= st.x + 2 and f.r.y1 >= y0 and f.r.y0 <= y1)
                n = nb + nf
                dur = {0: 4, 1: 2, 2: 1, 3: 0.5}[min(n, 3)]
                flagged = nf > 0
        dotted = any(0.3 < dt.r.x0 - h.r.x1 < 7 and abs(dt.y - h.y) < sp * 0.75 for h in hs for dt in dots)
        if dotted: dur *= 1.5
        x = min(h.x for h in hs)
        evs.append({'x': x, 'dir': dr, 'dur': dur, 'heads': hs, 'rest': False, 'stem': st, 'flag': kind not in ('whole', 'half') and flagged})
    for r in its:
        if r.k in ('r8', 'r16', 'r4'):
            dur = {'r16': 1, 'r8': 2, 'r4': 4}[r.k]
            if any(0.3 < dt.r.x0 - r.r.x1 < 5 and abs(dt.y - r.y) < 1.6 * sp for dt in dots): dur *= 1.5
            evs.append({'x': r.x, 'dir': 'r', 'dur': dur, 'heads': [], 'rest': True, 'y': r.y})
        if r.k == 'beam' and r.r.width < 7.5 and r.r.height < 2.5:
            if not any(r.r.x0 - 1 <= st.x <= r.r.x1 + 1 and (abs(st.r.y0 - r.y) < 12 or abs(st.r.y1 - r.y) < 12) for st in stems):
                # Ganze Pause hängt an Linie 4, halbe liegt auf Linie 3
                mid = s['top'] + 2 * sp
                evs.append({'x': r.x, 'dir': 'r', 'dur': 8 if abs(r.r.y1 - mid) < 0.8 else 'W', 'heads': [], 'rest': True, 'y': r.y})
    evs.sort(key=lambda e: e['x'])
    return evs, xb, clefs, sharps, nats, tsd

if __name__ == '__main__':  # Rohausgabe zum Prüfen: python3 vektor.py noten.pdf [Seiten]
    pdf = sys.argv[1]; pages = [int(a) for a in sys.argv[2:]] or None
    for pn, systems in analyse(pdf, pages):
        for si, sy in enumerate(systems):
            print(f'== Seite {pn} System {si+1}: {len(sy)} Zeilen')
            for st in sy:
                evs, xb, clefs, sharps, nats, tsd = staff_events(st, None, None, None)
                print(f"  Zeile y={st['top']:.0f} s={st['s']:.1f} bars={xb} clefs={[c.k+str(round(c.x)) for c in clefs]} sharps={len(sharps)} nats={len(nats)} ts={[t.k+str(round(t.x)) for t in tsd]}")
                for e in evs:
                    print('   ', round(e['x']), e['dir'], e['dur'], [round(h.y,1) for h in e['heads']] if not e['rest'] else 'R')
