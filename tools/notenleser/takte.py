"""Setzt die Ereignisse aus vektor.py zu Takten zusammen: Tonhöhen (Schlüssel, Tonart, Vorzeichen),
Einsätze (Stimmen, deren Dauern den Takt füllen, sonst nach Lage interpoliert), Haltebögen und Akkordsymbole."""
import sys, json
from vektor import analyse, staff_events, LET, SEMI, SHARP_ORDER

def near_head(acc, heads):
    for h in heads:
        if 0 < h.r.x0 - acc.r.x1 < 9 and abs(h.y - acc.y) < 2.2: return h
    return None

import fitz
def page_chords(pg):
    small = []
    for x in pg.get_drawings():
        o = ''.join(i[0] for i in x['items']); r = x['rect']
        if set(o) == {'l'} and len(o) > 14 and 2.4 < r.width < 3 and 8 < r.height < 10: small.append(r)
    spans = []
    for b in pg.get_text('dict')['blocks']:
        for l in b.get('lines', []):
            for sp in l['spans']:
                if 'Sans' not in sp['font']: continue
                t = sp['text']; bb = fitz.Rect(sp['bbox'])
                if t == ' ' and any(bb.x0 - 1 < r.x0 + 1.3 < bb.x1 + 1 and abs((r.y0 + r.y1) / 2 - (bb.y0 + bb.y1) / 2) < 6 for r in small): t = '#'
                spans.append((round(bb.y1), bb.x0, bb.x1, t))
    spans.sort(key=lambda s: s[1])
    for r in small:  # Kreuz nach dem Text (B/F#)
        spans.append((round(r.y1 + 1.5), r.x0, r.x1, '#'))
    spans.sort(key=lambda s: s[1])
    out = []
    for y, x0, x1, t in spans:
        hit = None
        for k in range(len(out) - 1, -1, -1):
            o = out[k]
            if abs(o[0] - y) <= 6 and -0.5 < x0 - o[2] < 1.8: hit = k; break
        if hit is not None and t != ' ':
            o = out[hit]; out[hit] = (o[0], o[1], x1, o[3] + t)
        elif t not in (' ', '#'):
            out.append((y, x0, x1, t))
    return out  # (y, x0, x1, Symbol)

def extract(pdf, roles_fn, pages=None):
    """roles_fn(n_staves) -> Liste der Rollen je Zeile ('mel', 'rh', 'lh', None)"""
    out = []  # Takte
    key = 0; beats = 4
    doc = fitz.open(pdf)
    for pn, systems in analyse(pdf, pages):
        chs = page_chords(doc[pn - 1])
        for si, sy in enumerate(systems):
            roles = roles_fn(len(sy), pn, si)
            data = [staff_events(st, None, None, None) for st in sy]
            # Taktgrenzen: alle Taktstriche des Systems
            xs = sorted(set(x for d in data for x in d[1]))
            xb = []
            for x in xs:
                if not xb or x - xb[-1] > 4: xb.append(x)
            x0 = sy[0]['x0']; x1 = max(s['x1'] for s in sy)
            bounds = [x0] + [x for x in xb if x0 + 5 < x < x1 - 5] + [x1]
            # Vorzeichen (Tonart): Kreuze ohne Notenkopf rechts daneben
            keyev = []  # (x, Anzahl)
            for st, d in zip(sy, data):
                heads = [i for i in st['its'] if i.k in ('head', 'half', 'whole')]
                ks = sorted([a for a in d[3] + d[4] if not near_head(a, heads)], key=lambda a: a.x)
                blocks = []
                for a in ks:
                    if blocks and a.x - blocks[-1][-1].x < 8: blocks[-1].append(a)
                    else: blocks.append([a])
                for b in blocks:
                    keyev.append((b[0].x, sum(1 for a in b if a.k == 'sharp')))
            keyev.sort()
            # Taktart
            tsev = []
            st0, d0 = sy[0], data[0]
            for t in d0[5]:
                mid = st0['top'] + 2 * st0['s']
                if t.y < mid: tsev.append((t.x, 4 if t.k == 'ts4' else 2))
            for bi in range(len(bounds) - 1):
                a, b = bounds[bi], bounds[bi + 1]
                for kx, kn in keyev:
                    if a - 6 <= kx < b - 4: key = kn
                for tx, tn in tsev:
                    if a - 6 <= tx < b - 4: beats = tn
                L = beats * 4
                m = {'page': pn, 'sys': si + 1, 'idx': bi, 'x': (a, b), 'key': key, 'beats': beats, 'parts': {}}
                altered = {k: 1 for k in SHARP_ORDER[:key]}
                ref = []  # (x, onset) aus vollständigen Stimmen
                voices_all = []
                for st, d, role in zip(sy, data, roles):
                    evs = [e for e in d[0] if a < e['x'] < b - 1]
                    if not evs or role is None: continue
                    clefs = [c for c in d[2] if c.x < (a + b) / 2]
                    clef = ('g' if clefs[-1].k == 'gclef' else 'f') if clefs else st.get('clef', 'g')
                    st['clef'] = clef
                    heads = [i for i in st['its'] if i.k in ('head', 'half', 'whole')]
                    accs = {id(near_head(x, heads)): x.k for x in d[3] + d[4] if near_head(x, heads)}
                    meas_alt = {}
                    curves = [i for i in st['all'] if i.k == 'curve']
                    for e in evs:
                        e['pitches'] = []; e['tie'] = []
                        for h in sorted(e['heads'], key=lambda h: h.x):
                            pos = round((st['bot'] - h.y) / (st['s'] / 2))
                            dn = (30 if clef == 'g' else 18) + pos  # E4 = 4*7+2, G2 = 2*7+4
                            lt = LET[dn % 7]
                            if id(h) in accs:
                                meas_alt[dn] = 1 if accs[id(h)] == 'sharp' else 0
                            alt = meas_alt.get(dn, altered.get(lt, 0))
                            e['pitches'].append(12 * (dn // 7 + 1) + SEMI[dn % 7] + alt)
                            tie = False
                            for c in curves:
                                if abs(c.r.x0 - h.r.x1) < 4 and abs((c.r.y0 + c.r.y1) / 2 - h.y) < 5 and c.r.height < 5:
                                    # anderes Ende: gleicher Ton (Haltebogen) oder Zeilenende
                                    if c.r.x1 > st['x1'] - 8 or any(abs(h2.r.x0 - c.r.x1) < 5 and abs(h2.y - h.y) < 1 for h2 in heads):
                                        tie = True
                            e['tie'].append(tie)
                    ups = [e for e in evs if e['dir'] == 'u']; dns = [e for e in evs if e['dir'] == 'd']
                    whs = [e for e in evs if e['dir'] == 'w']
                    if whs:
                        # Ganze Noten: eigene Stimme (verschobene Akkordköpfe zusammenfassen)
                        whs.sort(key=lambda e: e['x']); merged = []
                        for e in whs:
                            if merged and e['x'] - merged[-1]['x'] < 9: merged[-1]['heads'] += e['heads']; merged[-1]['pitches'] += e['pitches']; merged[-1]['tie'] += e['tie']
                            else: merged.append(e)
                        evs = [e for e in evs if e['dir'] != 'w']
                        voices_all.append((role, 'w', merged, sum(e['dur'] for e in merged)))
                        if len(merged) == 1 and merged[0]['dur'] == L:
                            merged[0]['t'] = 0
                        for e in merged:
                            if 't' in e: pass
                    def numsum(lst): return sum(e['dur'] for e in lst if e['dur'] != 'W')
                    split_ok = True
                    if role == 'mel' and ups and dns:
                        split_ok = abs(numsum(evs) - L) > 1e-6  # nur trennen, wenn es als eine Stimme nicht aufgeht
                    if ups and dns and split_ok:
                        uy = sum(h.y for e in ups for h in e['heads']) / sum(len(e['heads']) for e in ups)
                        dy = sum(h.y for e in dns for h in e['heads']) / sum(len(e['heads']) for e in dns)
                        vs = {'1': [], '2': []}
                        for e in evs:
                            if e['dir'] == 'u': vs['1'].append(e)
                            elif e['dir'] == 'd': vs['2'].append(e)
                            else:
                                y = e.get('y') or e['heads'][0].y
                                vs['1' if abs(y - uy) < abs(y - dy) else '2'].append(e)
                    else:
                        vs = {'1': evs}
                    for vn, ve in vs.items():
                        ve = [e for e in ve if not (e['rest'] and e['dur'] == 'W')] or ve
                        if any(e['dur'] == 'W' for e in ve):
                            for e in ve: e['dur'] = L
                        tot = sum(e['dur'] for e in ve)
                        if abs(tot - L) > 1e-6:
                            fl = [e for e in ve if e.get('flag')]
                            for k in range(1, len(fl) + 1):
                                if abs(tot - k - L) < 1e-6:
                                    for e in fl[:k]: e['dur'] = 1 if e['dur'] == 2 else 1.5
                                    tot = sum(e['dur'] for e in ve); break
                        voices_all.append((role, vn, ve, tot))
                        if abs(tot - L) < 1e-6:
                            t = 0
                            for e in ve:
                                ref.append((e['x'], t)); e['t'] = t; t += e['dur']
                ref.append((b, L)); ref.sort()
                def interp(x):
                    if not ref: return None
                    for rx, rt in ref:
                        if abs(rx - x) < 2.5: return rt
                    lo = [r for r in ref if r[0] < x]; hi = [r for r in ref if r[0] > x]
                    if lo and hi:
                        (xa, ta), (xb_, tb) = lo[-1], hi[0]
                        return round(ta + (tb - ta) * (x - xa) / (xb_ - xa))
                    return None
                for role, vn, ve, tot in voices_all:
                    if vn == 'w' and all('t' in e for e in ve): continue
                    if abs(tot - L) < 1e-6 and vn != 'w': continue
                    for e in ve:
                        e['t'] = interp(e['x']); e['guess'] = True
                    m.setdefault('warn', []).append(f'{role}/{vn} Summe {tot} statt {L}')
                for role, vn, ve, tot in voices_all:
                    lst = m['parts'].setdefault(role, [])
                    for e in ve:
                        if e['rest']: continue
                        lst.append({'t': e['t'], 'dur': e['dur'], 'p': e['pitches'], 'tie': e['tie'], 'v': vn, 'x': round(e['x'], 1),
                                    'ys': [round(h.y, 1) for h in e['heads']], 'g': e.get('guess', False)})
                top0 = sy[0]['top']
                m['chords'] = []
                for cy, cx0, cx1, sym in chs:
                    if top0 - 32 < cy < top0 + 2 and a - 4 <= cx0 < b - 4:
                        t = interp(cx0 + 2.5)
                        t = 0 if t is None or t < 1 else int(round(t / 2) * 2)
                        m['chords'].append((t, sym))
                if m['parts'] or b - a > 25:
                    out.append(m)
    return out

NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
def nm(p): return NAMES[p % 12] + str(p // 12 - 1)

