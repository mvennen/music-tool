"""Baut Lied-Pakete (musiktool-lied, Version 2) aus einer kompakten Notenschreibweise.

Schreibweise je Takt und Hand, durch Leerzeichen getrennt:
  C5/4      Ton und Dauer in Sechzehnteln (1 = Sechzehntel, 2 = Achtel, 4 = Viertel, 6 = punktierte Viertel, 8 = Halbe, 16 = Ganze)
  Eb5/2.    b = erniedrigt, # = erhöht; Punkt am Ende = staccato, Minus = tenuto
  C5/2(     Bogen beginnt, ) Bogen endet; [ und ] für einen zweiten Bogen gleichzeitig (z. B. Phrasenbogen)
  C5/4~     Haltebogen zum nächsten gleichen Ton
  C3+E3+G3/8  Akkord
  r/4       Pause
Aufruf: python3 tools/liedpaket.py songs/ode-an-die-freude.json   (baut das Beispiellied)
        python3 tools/liedpaket.py --mxl lied.json lied.mxl [vorschau.png] [bild.jpg …]   (Liedpaket als .mxl)

Liedpaket (.mxl): ZIP wie komprimiertes MusicXML (mimetype + META-INF/container.xml), damit Notenprogramme
wie MuseScore die Originalstufe (erste rootfile) öffnen. Dazu stufen/stufe-N-….musicxml je Stufe,
musiktool.json (Titel, Übersetzung, Tempo, Quelle, Stufen, Bilder, Cover), Thumbnails/thumbnail.png (erste Seite)
und bilder/… (Fotos oder Scans der Vorlage).
"""
import json, sys
from xml.sax.saxutils import escape

TYPES = {1: ('16th', 0), 2: ('eighth', 0), 3: ('eighth', 1), 4: ('quarter', 0), 6: ('quarter', 1), 8: ('half', 0), 12: ('half', 1), 16: ('whole', 0)}
KINDS = {'': 'major', 'm': 'minor', '7': 'dominant', 'maj7': 'major-seventh', 'm7': 'minor-seventh',
         'sus4': 'suspended-fourth', '7sus4': 'dominant', 'maj7(9)': 'major-ninth', 'dim': 'diminished', '6': 'major-sixth'}


def parse_pitch(p):
    step, rest, alter = p[0], p[1:], 0
    while rest and rest[0] in 'b#':
        alter += -1 if rest[0] == 'b' else 1
        rest = rest[1:]
    return step, alter, int(rest)


def note_xml(tok, staff, voice):
    marks = ''
    while tok and tok[-1] in '()[]~':
        marks, tok = tok[-1] + marks, tok[:-1]
    art = ''
    if tok.endswith('.'): art, tok = 'staccato', tok[:-1]
    elif tok.endswith('-'): art, tok = 'tenuto', tok[:-1]
    pitches, dur = tok.split('/')
    dur = int(dur)
    typ, dots = TYPES[dur]
    out = []
    for i, p in enumerate(pitches.split('+')):
        x = '<note>' + ('<chord/>' if i else '')
        if p == 'r':
            x += '<rest/>'
        else:
            s, a, o = parse_pitch(p)
            x += f'<pitch><step>{s}</step>' + (f'<alter>{a}</alter>' if a else '') + f'<octave>{o}</octave></pitch>'
        x += f'<duration>{dur}</duration>'
        if '~' in marks and p != 'r':
            x += '<tie type="start"/>'
        x += f'<voice>{voice}</voice><type>{typ}</type>' + '<dot/>' * dots + f'<staff>{staff}</staff>'
        nota = ''
        if p != 'r' and i == 0:
            if '~' in marks:
                nota += '<tied type="start"/>'
            for c, kind, num in (('(', 'start', 1), (')', 'stop', 1), ('[', 'start', 2), (']', 'stop', 2)):
                if c in marks:
                    nota += f'<slur type="{kind}" number="{num}"' + (' placement="above"' if staff == 1 and kind == 'start' else '') + '/>'
            if art:
                nota += f'<articulations><{art}/></articulations>'
        if nota:
            x += f'<notations>{nota}</notations>'
        out.append(x + '</note>')
    return ''.join(out), dur


def tie_stops(xml):
    """Setzt zu jedem Haltebogen-Anfang (~) das Ende beim nächsten Ton gleicher Höhe im selben System."""
    import re
    out, last, open_ = [], 0, set()
    for m in re.finditer(r'<note>(?:(?!</note>).)*</note>', xml, re.S):
        n = m.group(0)
        pm, st = re.search(r'<pitch>.*?</pitch>', n), re.search(r'<staff>(\d)</staff>', n)
        if pm and st:
            key = (st.group(1), pm.group(0))
            if key in open_:
                open_.discard(key)
                n = n.replace('</duration>', '</duration><tie type="stop"/>', 1)
                n = (n.replace('<notations>', '<notations><tied type="stop"/>', 1) if '<notations>' in n
                     else n.replace('</note>', '<notations><tied type="stop"/></notations></note>'))
            if '<tie type="start"/>' in m.group(0):
                open_.add(key)
        out.append(xml[last:m.start()] + n)
        last = m.end()
    return ''.join(out) + xml[last:]


DYN = ('ppp', 'pp', 'p', 'mp', 'mf', 'f', 'ff', 'fff')


def dyn_xml(pos, kind, full):
    """Dynamik am Taktanfang einfügen; pos = Abstand in Sechzehnteln. kind: p, mf, … oder cresc/dim (Gabel bis Taktende)."""
    off = f'<offset>{pos}</offset>' if pos else ''
    if kind in DYN:
        return (f'<direction placement="below"><direction-type><dynamics><{kind}/></dynamics></direction-type>{off}'
                f'<staff>1</staff></direction>')
    typ = 'crescendo' if kind == 'cresc' else 'diminuendo'
    return (f'<direction placement="below"><direction-type><wedge type="{typ}"/></direction-type>{off}<staff>1</staff></direction>'
            f'<direction placement="below"><direction-type><wedge type="stop"/></direction-type><offset>{full - 1}</offset><staff>1</staff></direction>')


def _step_alter(s):
    return s[0], (-1 if s[1:2] == 'b' else 1 if s[1:2] == '#' else 0)


def harmony_xml(sym):
    bass = ''
    if '/' in sym:
        sym, b = sym.split('/')
        bs, ba = _step_alter(b)
        bass = f'<bass><bass-step>{bs}</bass-step>' + (f'<bass-alter>{ba}</bass-alter>' if ba else '') + '</bass>'
    root, rest = sym[0], sym[1:]
    alter = 0
    if rest[:1] in ('b', '#'):
        alter, rest = (-1 if rest[0] == 'b' else 1), rest[1:]
    x = f'<root><root-step>{root}</root-step>' + (f'<root-alter>{alter}</root-alter>' if alter else '') + '</root>'
    return f'<harmony>{x}<kind text="{escape(rest)}">{KINDS.get(rest, "major")}</kind>{bass}</harmony>'


def build(measures, chords, *, title, composer, fifths, mode, bpm, tempo_word='', beats=4, changes=None, dynamics=None):
    """measures: Liste von (rechts, links oder None); chords: je Takt Liste von (Sechzehntel, Symbol);
    changes: optional {Taktindex: dict(fifths, mode, bpm, word, mark)} für Tonart-, Tempo- und Teilwechsel ab Takt 2
    dynamics: optional {Taktindex: [(Sechzehntel, 'p'|'mf'|…|'cresc'|'dim')]}"""
    full = beats * 4
    out = []
    changes = changes or {}
    for mi, (rh, lh) in enumerate(measures):
        x = f'<measure number="{mi + 1}">'
        if mi == 0:
            x += (f'<attributes><divisions>4</divisions><key><fifths>{fifths}</fifths><mode>{mode}</mode></key>'
                  f'<time><beats>{beats}</beats><beat-type>4</beat-type></time><staves>2</staves>'
                  '<clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef></attributes>'
                  '<direction placement="above"><direction-type><words font-weight="bold">'
                  f'{escape(tempo_word or " ")}</words></direction-type><sound tempo="{bpm}"/></direction>')
        elif mi in changes:
            c = changes[mi]
            if 'fifths' in c or 'clef2' in c:
                x += '<attributes>'
                if 'fifths' in c:
                    x += f'<key><fifths>{c["fifths"]}</fifths><mode>{c.get("mode", "major")}</mode></key>'
                if 'clef2' in c:
                    x += '<clef number="2">' + ('<sign>G</sign><line>2</line>' if c['clef2'] == 'G' else '<sign>F</sign><line>4</line>') + '</clef>'
                x += '</attributes>'
            if c.get('mark'):
                x += ('<direction placement="above"><direction-type><rehearsal enclosure="square">'
                      f'{escape(c["mark"])}</rehearsal></direction-type></direction>')
            if c.get('word') or c.get('bpm'):
                x += ('<direction placement="above"><direction-type><words font-weight="bold">'
                      f'{escape(c.get("word") or " ")}</words></direction-type>'
                      + (f'<sound tempo="{c["bpm"]}"/>' if c.get('bpm') else '') + '</direction>')
        for pos, kind in (dynamics or {}).get(mi, []):
            x += dyn_xml(pos, kind, full)
        ch, pos = dict(chords[mi]), 0
        for tok in rh.split():
            if pos in ch:
                x += harmony_xml(ch.pop(pos))
            nx, d = note_xml(tok, 1, 1)
            x += nx
            pos += d
        assert pos == full, (mi + 1, 'rechts', pos)
        x += f'<backup><duration>{full}</duration></backup>'
        if lh:
            pos = 0
            for tok in lh.split():
                nx, d = note_xml(tok, 2, 5)
                x += nx
                pos += d
            assert pos == full, (mi + 1, 'links', pos)
        else:
            x += note_xml(f'r/{full}', 2, 5)[0]
        if mi == len(measures) - 1:
            x += '<barline location="right"><bar-style>light-heavy</bar-style></barline>'
        out.append(x + '</measure>')
    return tie_stops('<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0">'
            f'<work><work-title>{escape(title)}</work-title></work>'
            f'<identification><creator type="composer">{escape(composer)}</creator></identification>'
            '<part-list><score-part id="P1"><part-name>Klavier</part-name></score-part></part-list>'
            '<part id="P1">' + ''.join(out) + '</part></score-partwise>')


def package(meta, order, chords, levels, **opts):
    """levels: Liste von (Nummer, Name, Beschreibung, rechts{}, links{} oder None)"""
    res = dict(format='musiktool-lied', version=2, **meta, levels=[])
    for n, name, desc, rh, lh in levels:
        ms = [(rh[k], lh[k] if lh and lh.get(k) else None) for k in order]
        xml = build(ms, chords, title=meta['title'], composer=meta.get('composer', ''), bpm=meta['bpm'], **opts)
        res['levels'].append({'level': n, 'name': name, 'description': desc, 'musicxml': xml})
    return res


MXL_MIME = 'application/vnd.recordare.musicxml'


# Linke Hand in einer Handlage (Regeln für Stufe 2 bis 4, siehe README „Handlage in den Stufen“).
# Tonklassen 0–11 (C = 0), Töne als MIDI-Nummern (C3 = 48).

def lh_bass(root, fifth, prev=48, lo=43, hi=55):
    """Stufe 2: ein Basston, möglichst nah am vorigen, in der Fünftonlage G2–G3; Grundton, sonst Quinte.

    >>> lh_bass(0, 7)          # C nach C3
    48
    >>> lh_bass(7, 2, prev=48)  # G-Dur nach C3: G2 liegt in der Lage
    43
    >>> lh_bass(9, 4, prev=55)  # A-Dur nach G3: A3 liegt über der Lage, also Quinte E3 statt Sprung zum A2
    52
    """
    return min((abs(n - prev) + (0 if n % 12 == root else 3), n)
               for n in range(lo, hi + 1) if n % 12 in (root, fifth))[1]


def lh_chord(root, triad, prev=(48, 52, 55), prev_bass=48, lo=43, hi=55):
    """Stufe 3/4: Bass + Dreiklang in nächstliegender Umkehrung, alles innerhalb einer Oktave.
    triad = [Grundton, Terz, Quinte] als Tonklassen. Gibt (Bass, [Akkordtöne]) zurück.

    >>> lh_chord(0, [0, 4, 7])                   # C: C3 + E3 G3 C4
    (48, [52, 55, 60])
    >>> b, v = lh_chord(7, [7, 11, 2], prev=[52, 55, 60]); v[-1] - b <= 12
    True
    """
    pens = {triad[0]: 0, triad[2]: 3, triad[1]: 6}
    best = None
    for r in range(lo, hi + 1):
        if r % 12 not in pens: continue
        for inv in range(3):
            order = triad[inv:] + triad[:inv]
            v = [r + 1 + (order[0] - r - 1) % 12]
            for pc in order[1:]:
                v.append(v[-1] + 1 + (pc - v[-1] - 1) % 12)
            if v[-1] > r + 12: continue
            cost = 2 * abs(r - prev_bass) + sum(abs(a - b) for a, b in zip(v, prev)) + pens[r % 12]
            if best is None or cost < best[0]: best = (cost, r, v)
    return best[1], best[2]


def _slug(s):
    import re, unicodedata
    s = unicodedata.normalize('NFKD', s or 'lied').encode('ascii', 'ignore').decode()
    return re.sub(r'[^\w.-]+', '-', s).strip('-')[:60] or 'lied'


def write_container(pkg, path, preview=None, images=(), cover=None):
    """pkg: Paket (version 2, levels[].musicxml); preview/cover: PNG-/JPG-Bytes; images: [(Dateiname, Bytes)]"""
    import zipfile, os
    levels = sorted(pkg['levels'], key=lambda l: -l['level'])
    files = [(f"stufen/stufe-{l['level']}-{_slug(l['name']).lower()}.musicxml", l) for l in levels]
    meta = {k: v for k, v in pkg.items() if k not in ('levels', 'format', 'version', 'legacy', 'images', 'cover')}
    meta = dict(format='musiktool-lied', version=3, **meta,
                levels=[dict(level=l['level'], name=l['name'], description=l.get('description', ''), file=f) for f, l in files],
                images=[])
    imgs = []
    for i, (name, data) in enumerate(images):
        ext = os.path.splitext(name)[1].lower() or '.bin'
        f = f'bilder/{i + 1:02d}-{_slug(os.path.splitext(name)[0])}{ext}'
        meta['images'].append(dict(file=f, name=name, caption=''))
        imgs.append((f, data))
    if cover:
        meta['cover'] = 'cover.jpg' if cover[:2] == b'\xff\xd8' else 'cover.png'
    if preview:
        meta['preview'] = 'Thumbnails/thumbnail.png'
    container = ('<?xml version="1.0" encoding="UTF-8"?>\n<container><rootfiles>\n'
                 + '\n'.join(f'<rootfile full-path="{f}" media-type="application/vnd.recordare.musicxml+xml"/>' for f, _ in files)
                 + '\n</rootfiles></container>\n')
    with zipfile.ZipFile(path, 'w') as z:
        z.writestr(zipfile.ZipInfo('mimetype'), MXL_MIME, compress_type=zipfile.ZIP_STORED)
        z.writestr('META-INF/container.xml', container, compress_type=zipfile.ZIP_DEFLATED)
        for f, l in files:
            z.writestr(f, l['musicxml'], compress_type=zipfile.ZIP_DEFLATED)
        z.writestr('musiktool.json', json.dumps(meta, ensure_ascii=False, indent=1), compress_type=zipfile.ZIP_DEFLATED)
        if preview:
            z.writestr('Thumbnails/thumbnail.png', preview, compress_type=zipfile.ZIP_STORED)
        if cover:
            z.writestr(meta['cover'], cover, compress_type=zipfile.ZIP_STORED)
        for f, data in imgs:
            z.writestr(f, data, compress_type=zipfile.ZIP_STORED)


def ode():
    C, G = [(0, 'C')], [(0, 'G')]
    CG = [(0, 'C'), (8, 'G')]
    order = ['a', 'b', 'c', 'd', 'a', 'b', 'c', 'e']
    chords = [C, G, C, CG, C, G, C, [(0, 'G'), (8, 'C')]]
    rh = {'a': 'E4/4 E4/4 F4/4 G4/4', 'b': 'G4/4 F4/4 E4/4 D4/4', 'c': 'C4/4 C4/4 D4/4 E4/4',
          'd': 'E4/6 D4/2 D4/8', 'e': 'D4/6 C4/2 C4/8'}
    rh1 = dict(rh, d='E4/4 D4/4 D4/8', e='D4/4 C4/4 C4/8')
    root = {'a': 'C3/16', 'b': 'G2/16', 'c': 'C3/16', 'd': 'C3/8 G2/8', 'e': 'G2/8 C3/8'}
    triad = {'a': 'C3+E3+G3/16', 'b': 'B2+D3+G3/16', 'c': 'C3+E3+G3/16', 'd': 'C3+E3+G3/8 B2+D3+G3/8', 'e': 'B2+D3+G3/8 C3+E3+G3/8'}
    fifth = {'a': 'C3/4 G3/4 C3/4 G3/4', 'b': 'G2/4 D3/4 G2/4 D3/4', 'c': 'C3/4 G3/4 C3/4 G3/4',
             'd': 'C3/4 G3/4 G2/4 D3/4', 'e': 'G2/4 D3/4 C3/8'}
    alberti = {'a': 'C3/2 G3/2 E3/2 G3/2 C3/2 G3/2 E3/2 G3/2', 'b': 'G2/2 D3/2 B2/2 D3/2 G2/2 D3/2 B2/2 D3/2',
               'c': 'C3/2 G3/2 E3/2 G3/2 C3/2 G3/2 E3/2 G3/2', 'd': 'C3/2 G3/2 E3/2 G3/2 G2/2 D3/2 B2/2 D3/2',
               'e': 'G2/2 D3/2 B2/2 D3/2 C3+E3+G3/8'}
    meta = dict(title='Ode an die Freude', titleOriginal='', composer='Ludwig van Beethoven',
                source='Beispiel (gemeinfrei)', bpm=80)
    return package(meta, order, chords, [
        (1, 'Melodie', 'Nur die rechte Hand, nur Viertel und Halbe.', rh1, None),
        (2, 'Melodie + Bass', 'Links nur der Grundton des Akkords.', rh1, root),
        (3, 'Melodie + Akkorde', 'Links Dreiklänge bei jedem Akkordwechsel.', rh1, triad),
        (4, 'Leichte Begleitung', 'Melodie im Originalrhythmus, links Grundton und Quinte.', rh, fifth),
        (5, 'Original', 'Melodie mit gebrochenen Akkorden links.', rh, alberti),
    ], fifths=0, mode='major', tempo_word='Moderato')


if __name__ == '__main__':
    if sys.argv[1] == '--mxl':
        src, dst, *extra = sys.argv[2:]
        pkg = json.load(open(src))
        preview = open(extra[0], 'rb').read() if extra and extra[0].endswith('.png') else None
        imgs = [(p.split('/')[-1], open(p, 'rb').read()) for p in extra[1 if preview else 0:]]
        write_container(pkg, dst, preview=preview, images=imgs)
    else:
        json.dump(ode(), open(sys.argv[1], 'w'), ensure_ascii=False, indent=1)
