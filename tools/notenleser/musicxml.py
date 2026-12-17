"""Schreibt MusicXML (zwei Notenzeilen) aus Takten mit absoluten Tönen; Haltebögen je Ton,
Takt- und Tonartwechsel, Akkordsymbole, Dynamik, Teilmarken."""
import sys
import os
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
from liedpaket import dyn_xml, _step_alter
from xml.sax.saxutils import escape

TYPES = {1: ('16th', 0), 2: ('eighth', 0), 3: ('eighth', 1), 4: ('quarter', 0), 6: ('quarter', 1), 8: ('half', 0),
         12: ('half', 1), 16: ('whole', 0)}
SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B']

KINDS = {'': 'major', 'm': 'minor', '7': 'dominant', 'maj7': 'major-seventh', 'm7': 'minor-seventh', '6': 'major-sixth',
         '9': 'dominant-ninth', 'maj9': 'major-ninth', 'm9': 'minor-ninth', 'sus4': 'suspended-fourth', 'dim': 'diminished'}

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

def spell(p, fifths):
    n = (SHARP_NAMES if fifths >= 0 else FLAT_NAMES)[p % 12]
    if fifths <= 1 and p % 12 == 10: n = 'Bb'  # in G-Dur/e-Moll als b notiert
    octv = p // 12 - 1
    alt = 1 if '#' in n else -1 if 'b' in n else 0
    # E# / B# in Tonarten mit vielen Kreuzen
    if fifths >= 6 and n == 'F': return 'E', 1, octv
    if fifths >= 7 and n == 'C': return 'B', 1, octv - 1
    return n[0], alt, octv

def pieces(a, b):
    """Strecke [a,b) in notierbare Stücke teilen (an Zählzeiten orientiert)"""
    out = []
    while a < b:
        best = None
        for d in (16, 12, 8, 6, 4, 3, 2, 1):
            if a + d > b: continue
            # lange Werte nur auf passenden Positionen
            if d >= 8 and a % 8: continue
            if d in (4, 6) and a % 2: continue
            if d == 12 and a % 16: continue
            best = d; break
        out.append((a, best)); a += best
    return out

def flatten(notes, L):
    """notes: [{'t','dur','p':[..],'tie':[..]}] -> Liste (start, dauer, [(pitch, tie_out)]) lückenlos"""
    ev = []
    for n in notes:
        t = int(round(n['t'])); d = max(1, int(round(n['dur'])))
        if t >= L: continue
        d = min(d, L - t)
        for p, tie in zip(n['p'], n.get('tie') or [False] * len(n['p'])):
            ev.append((t, t + d, p, tie))
    # gleiche Tonhöhe überlappend: kürzen
    ev.sort()
    clean = []
    for e in ev:
        for i, c in enumerate(clean):
            if c[2] == e[2] and c[0] < e[0] < c[1]: clean[i] = (c[0], e[0], c[2], False)
        if not any(c[2] == e[2] and c[0] == e[0] for c in clean): clean.append(e)
    cuts = sorted(set([0, L] + [c[0] for c in clean] + [c[1] for c in clean]))
    segs = []
    for a, b in zip(cuts, cuts[1:]):
        snd = [c for c in clean if c[0] <= a < c[1]]
        for pa, pd in pieces(a, b):
            last = pa + pd >= b
            segs.append((pa, pd, sorted([(c[2], (not last) or b < c[1] or (c[1] == b and c[3])) for c in snd])))
    return segs

def measure_xml(segs, staff, voice, fifths):
    x = ''
    for a, d, ps in segs:
        typ, dots = TYPES[d]
        if not ps:
            x += f'<note><rest/><duration>{d}</duration><voice>{voice}</voice><type>{typ}</type>' + '<dot/>' * dots + f'<staff>{staff}</staff></note>'
            continue
        for i, (p, tie) in enumerate(ps):
            s, al, o = spell(p, fifths)
            x += '<note>' + ('<chord/>' if i else '') + f'<pitch><step>{s}</step>' + (f'<alter>{al}</alter>' if al else '') + f'<octave>{o}</octave></pitch>'
            x += f'<duration>{d}</duration>' + ('<tie type="start"/>' if tie else '')
            x += f'<voice>{voice}</voice><type>{typ}</type>' + '<dot/>' * dots + f'<staff>{staff}</staff>'
            x += ('<notations><tied type="start"/></notations>' if tie else '') + '</note>'
    return x

def add_tie_stops(xml):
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
            if '<tie type="start"/>' in m.group(0): open_.add(key)
        out.append(xml[last:m.start()] + n); last = m.end()
    return ''.join(out) + xml[last:]

def build(bars, *, title, composer, bpm, tempo_word):
    """bars: [{beats, fifths, rh:[notes], lh:[notes] oder None, chords:[(t,sym)], mark, dyn:[(t,kind)], word}]"""
    out = []; prev = {}
    for mi, b in enumerate(bars):
        L = b['beats'] * 4
        x = f'<measure number="{mi + 1}">'
        att = ''
        if mi == 0: att += '<divisions>4</divisions>'
        if b['fifths'] != prev.get('fifths'): att += f'<key><fifths>{b["fifths"]}</fifths><mode>major</mode></key>'
        if b['beats'] != prev.get('beats'): att += f'<time><beats>{b["beats"]}</beats><beat-type>4</beat-type></time>'
        if mi == 0: att += '<staves>2</staves><clef number="1"><sign>G</sign><line>2</line></clef><clef number="2"><sign>F</sign><line>4</line></clef>'
        if att: x += f'<attributes>{att}</attributes>'
        if mi == 0:
            x += ('<direction placement="above"><direction-type><words font-weight="bold">'
                  f'{escape(tempo_word)}</words></direction-type><sound tempo="{bpm}"/></direction>')
        if b.get('mark'):
            x += ('<direction placement="above"><direction-type><rehearsal enclosure="square">'
                  f'{escape(b["mark"])}</rehearsal></direction-type></direction>')
        for pos, kind in b.get('dyn', []):
            x += dyn_xml(pos, kind, L)
        prev = b
        # Akkordsymbole vor die erste Note an ihrer Position: als eigene Stimme ohne Dauer geht nicht, daher
        # vorwärts mit <forward> in einer Hilfsstimme
        rh = flatten(b['rh'], L)
        ch = dict((t, s) for t, s in b.get('chords', []))
        body = ''
        for seg in rh:
            for t in sorted(ch):
                if seg[0] <= t < seg[0] + seg[1]:
                    hx = harmony_xml(ch.pop(t))
                    if t > seg[0]: hx = hx.replace('</harmony>', f'<offset>{t - seg[0]}</offset></harmony>')
                    body += hx
            body += measure_xml([seg], 1, 1, b['fifths'])
        x += body + f'<backup><duration>{L}</duration></backup>'
        x += measure_xml(flatten(b['lh'] or [], L), 2, 5, b['fifths'])
        if mi == len(bars) - 1:
            x += '<barline location="right"><bar-style>light-heavy</bar-style></barline>'
        out.append(x + '</measure>')
    return add_tie_stops('<?xml version="1.0" encoding="UTF-8"?><score-partwise version="4.0">'
                         f'<work><work-title>{escape(title)}</work-title></work>'
                         f'<identification><creator type="composer">{escape(composer)}</creator></identification>'
                         '<part-list><score-part id="P1"><part-name>Klavier</part-name></score-part></part-list>'
                         '<part id="P1">' + ''.join(out) + '</part></score-partwise>')
