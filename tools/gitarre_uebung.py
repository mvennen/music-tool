"""Baut songs/gitarre-erste-griffe.musicxml: eine kurze, selbst geschriebene Übung für Gitarre (Noten + Tabulatur).
Takt 1–4 Einzeltöne auf leeren Saiten und im 2. Bund, Takt 5–8 Griffe Em, Am, C, G als ganze Noten.
Notiert wie üblich im Violinschlüssel mit 8 darunter (klingt eine Oktave tiefer), darunter die Tabulatur.
Aufruf: python3 tools/gitarre_uebung.py
"""
import os

TUNING = [40, 45, 50, 55, 59, 64]  # E A D G H e (klingend)
STEPS = ['C', 'C', 'D', 'D', 'E', 'F', 'F', 'G', 'G', 'A', 'A', 'B']
ALTER = [0, 1, 0, 1, 0, 0, 1, 0, 1, 0, 1, 0]

def pitch_xml(sounding):
    w = sounding + 12  # notiert eine Oktave höher
    return f'<pitch><step>{STEPS[w % 12]}</step>{"<alter>1</alter>" if ALTER[w % 12] else ""}<octave>{w // 12 - 1}</octave></pitch>'

def note(s, f, dur, typ, staff, chord=False, voice=1):
    p = TUNING[s] + f
    # Saite und Bund nur in der Tabulatur (im Notensystem würde sie als römische Saitenzahl erscheinen)
    tech = f'<notations><technical><string>{6 - s}</string><fret>{f}</fret></technical></notations>' if staff == 2 else ''
    return (f'<note>{"<chord/>" if chord else ""}{pitch_xml(p)}<duration>{dur}</duration><voice>{voice}</voice>'
            f'<type>{typ}</type><staff>{staff}</staff>{tech}</note>')

def harmony(root, kind, alter=0):
    a = f'<root-alter>{alter}</root-alter>' if alter else ''
    return f'<harmony><root><root-step>{root}</root-step>{a}</root><kind>{kind}</kind></harmony>'

# (Akkord, Töne als (Saite, Bund, Dauer in Vierteln))
MELODY = [
    (('E', 'minor'), [(5, 0, 1), (4, 0, 1), (3, 0, 1), (4, 0, 1)]),
    (('A', 'minor'), [(4, 1, 1), (3, 2, 1), (2, 2, 2)]),
    (('C', 'major'), [(4, 1, 1), (3, 0, 1), (4, 0, 2)]),
    (('G', 'major'), [(5, 3, 1), (4, 0, 1), (3, 0, 2)]),
]
GRIFFE = [
    (('E', 'minor'), [(0, 0), (1, 2), (2, 2), (3, 0), (4, 0), (5, 0)]),
    (('A', 'minor'), [(1, 0), (2, 2), (3, 2), (4, 1), (5, 0)]),
    (('C', 'major'), [(1, 3), (2, 2), (3, 0), (4, 1), (5, 0)]),
    (('G', 'major'), [(0, 3), (1, 2), (2, 0), (3, 0), (4, 0), (5, 3)]),
]
TYP = {1: 'quarter', 2: 'half', 4: 'whole'}

def measures():
    out = []
    for i, ((r, k), ns) in enumerate(MELODY):
        body = harmony(r, k)
        body += ''.join(note(s, f, d, TYP[d], 1) for s, f, d in ns)
        body += '<backup><duration>4</duration></backup>'
        body += ''.join(note(s, f, d, TYP[d], 2, voice=5) for s, f, d in ns)
        out.append(body)
    for (r, k), ns in GRIFFE:
        body = harmony(r, k)
        body += ''.join(note(s, f, 4, 'whole', 1, chord=j > 0) for j, (s, f) in enumerate(ns))
        body += '<backup><duration>4</duration></backup>'
        body += ''.join(note(s, f, 4, 'whole', 2, chord=j > 0, voice=5) for j, (s, f) in enumerate(ns))
        out.append(body)
    return out

ATTR = ('<attributes><divisions>1</divisions><key><fifths>0</fifths></key><time><beats>4</beats><beat-type>4</beat-type></time>'
        '<staves>2</staves><clef number="1"><sign>G</sign><line>2</line><clef-octave-change>-1</clef-octave-change></clef>'
        '<clef number="2"><sign>TAB</sign><line>5</line></clef>'
        '<staff-details number="2"><staff-lines>6</staff-lines>'
        + ''.join(f'<staff-tuning line="{i + 1}"><tuning-step>{STEPS[p % 12]}</tuning-step><tuning-octave>{p // 12 - 1}</tuning-octave></staff-tuning>' for i, p in enumerate(TUNING))
        + '</staff-details><transpose><diatonic>0</diatonic><chromatic>0</chromatic><octave-change>-1</octave-change></transpose></attributes>'
        '<direction placement="above"><direction-type><words>Ruhig</words></direction-type><sound tempo="72"/></direction>')

ms = measures()
xml = ('<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE score-partwise PUBLIC "-//Recordare//DTD MusicXML 4.0 Partwise//EN" "http://www.musicxml.org/dtds/partwise.dtd">\n'
       '<score-partwise version="4.0"><work><work-title>Erste Griffe</work-title></work>'
       '<identification><creator type="composer">Übung</creator></identification>'
       '<part-list><score-part id="P1"><part-name>Gitarre</part-name></score-part></part-list><part id="P1">'
       + ''.join(f'<measure number="{i + 1}">{ATTR if i == 0 else ""}{m}</measure>' for i, m in enumerate(ms))
       + '</part></score-partwise>\n')
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
open(os.path.join(root, 'songs', 'gitarre-erste-griffe.musicxml'), 'w', encoding='utf-8').write(xml)
print('songs/gitarre-erste-griffe.musicxml')
