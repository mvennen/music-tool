"""Schreibt die Version in version.json und index.html (wird von .github/workflows/version.yml aufgerufen).

In index.html bekommen CSS und alle JS-Module ?v=<hash> angehängt (die Module über eine Import-Map).
So lädt der Browser nach einem neuen Stand nicht mehr die alten Dateien aus dem Cache.
Aufruf: python3 tools/version.py <hash> <datum-iso>
"""
import json, os, re, sys

h, date = sys.argv[1], sys.argv[2]
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
json.dump({'hash': h, 'date': date}, open(os.path.join(root, 'version.json'), 'w'))

mods = sorted(f for f in os.listdir(os.path.join(root, 'js')) if f.endswith('.js'))
imap = {'imports': {f'./js/{m}': f'./js/{m}?v={h}' for m in mods}}
block = ('<!-- version:start -->\n'
         f'<meta name="version" content="{h}" data-date="{date}">\n'
         f'<script type="importmap">{json.dumps(imap)}</script>\n'
         '<!-- version:end -->')
p = os.path.join(root, 'index.html')
s = open(p, encoding='utf-8').read()
s = re.sub(r'<!-- version:start -->.*?<!-- version:end -->', lambda m: block, s, flags=re.S)
s = re.sub(r'href="css/app\.css(\?v=[^"]*)?"', f'href="css/app.css?v={h}"', s)
s = re.sub(r'src="js/app\.js(\?v=[^"]*)?"', f'src="js/app.js?v={h}"', s)
s = re.sub(r'src="vendor/osmd/opensheetmusicdisplay\.min\.js(\?v=[^"]*)?"', f'src="vendor/osmd/opensheetmusicdisplay.min.js?v={h}"', s)
open(p, 'w', encoding='utf-8').write(s)
