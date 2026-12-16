"""Notenleser: liest Takte aus einer Noten-PDF mit Vektor-Notensatz und schreibt sie als JSON.

  python3 tools/notenleser/notenleser.py noten.pdf takte.json [--seiten 1,2] [--rollen auto]

Rollen je System: bei 2 Notenzeilen rh/lh (Klavier), bei 3 mel/rh/lh (Gesang + Klavier),
bei 4 mel/–/rh/lh (zweite Gesangszeile wird übergangen). Jeder Takt enthält Seite, System, Tonart
(Anzahl Kreuze), Taktart, Akkordsymbole und je Rolle Töne {t, dur, p (MIDI), tie, g (geschätzt)}.
'warn' nennt Stimmen, deren Dauern den Takt nicht füllen: dort sind die Einsätze nach Lage geschätzt.
Form (Wiederholungen, D.S., Coda) und die Stufen baut ein Lied-Skript daraus, siehe README.md.
Eingescannte Noten (Bilder) liest raster.py.
"""
import sys, os, json, argparse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from takte import extract, nm

def roles(n, pn, si):
    return {2: ['rh', 'lh'], 3: ['mel', 'rh', 'lh'], 4: ['mel', None, 'rh', 'lh']}.get(n, [None] * n)

if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('pdf'); ap.add_argument('out')
    ap.add_argument('--seiten', default='')
    a = ap.parse_args()
    pages = [int(x) for x in a.seiten.split(',') if x] or None
    ms = extract(a.pdf, roles, pages)
    json.dump(ms, open(a.out, 'w'))
    for i, m in enumerate(ms):
        print(f"#{i + 1} S{m['page']}.{m['sys']}.{m['idx']} {m['beats']}/4 #={m['key']} {m['chords']} {m.get('warn', '')}")
        for r, ns in m['parts'].items():
            print('   ', r, ' '.join(f"{n['t']}:{'+'.join(nm(p) for p in n['p'])}/{n['dur']}{'?' if n['g'] else ''}"
                                      for n in sorted(ns, key=lambda n: n['t'] if n['t'] is not None else -1)))
