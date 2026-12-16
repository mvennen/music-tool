"""Raster-Notenleser für eingescannte Einzeilen-Leadsheets (Violinschlüssel): findet Notenzeilen,
gefüllte Notenköpfe mit Tonhöhe und Taktstriche. Hohle Köpfe (Halbe, Ganze) und den Rhythmus
ergänzt man beim Abschreiben. Aufruf: python3 raster.py seite.png [Schwelle für Notenlinien, Standard 0.5]"""
import sys, cv2, numpy as np
LET = 'CDEFGAB'

def analyse(path, sharps=1):
    g = cv2.imread(path, 0)
    b = (g < 140).astype(np.uint8)
    H, W = b.shape
    rows = np.where(b.sum(1) > W * float(sys.argv[2] if len(sys.argv) > 2 else 0.5))[0]
    groups = []
    for r in rows:
        if groups and r - groups[-1][-1] <= 3: groups[-1].append(r)
        else: groups.append([r])
    lines = [np.mean(g_) for g_ in groups]
    systems = []; i = 0
    while i + 4 < len(lines):
        g_ = lines[i:i + 5]; d = np.diff(g_)
        if d.max() - d.min() < 2 and 9 < d.mean() < 16: systems.append(g_); i += 5
        else: i += 1
    out = []
    for st in systems:
        sp = (st[4] - st[0]) / 4
        y0, y1 = max(0, int(st[0] - 5 * sp)), int(st[4] + 5 * sp)
        sub = b[y0:y1].copy()
        # Hilfslinien entfernen: kurze waagrechte Striche ~ 2*sp breit, dünn -> schon schwer; Kopf-Öffnung genügt
        k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (int(sp * 0.95), int(sp * 0.7)))
        heads = cv2.morphologyEx(sub, cv2.MORPH_OPEN, k)
        n, lab, stats, cent = cv2.connectedComponentsWithStats(heads)
        hs = []
        for i in range(1, n):
            x, y, w, h, a = stats[i]
            if w > 2.2 * sp or h > 1.6 * sp or a < sp * sp * 0.4: continue
            cx, cy = cent[i]
            pos = round((st[4] - (cy + y0)) / (sp / 2))
            dn = 30 + pos
            hs.append((int(cx), LET[dn % 7] + ('#' if LET[dn % 7] in 'F'[:sharps] else '') + str(dn // 7), int(w), int(h)))
        # Taktstriche: senkrechte Linien genau über die Notenzeile
        col = b[int(st[0]):int(st[4]) + 1].sum(0)
        above = b[int(st[0] - 2.5 * sp):int(st[0] - 3)].sum(0)
        below = b[int(st[4] + 4):int(st[4] + 2.5 * sp)].sum(0)
        bars = [x for x in range(W) if col[x] >= (st[4] - st[0]) * 0.97 and above[x] < 2 and below[x] < 2]
        bx = []
        for x in bars:
            if not bx or x - bx[-1] > 4: bx.append(x)
        out.append((st, sp, sorted(hs), bx))
    return out

if __name__ == '__main__':
    for si, (st, sp, hs, bx) in enumerate(analyse(sys.argv[1])):
        print(f'System {si + 1} sp={sp:.1f} bars={bx}')
        print('   ', ' '.join(f'{x}:{p}' for x, p, w, h in hs))
