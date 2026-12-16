// Vorschaubild eines Lieds: erste Notenseite als PNG (für Liedpakete, Finder/MuseScore-Vorschau).
export async function previewPng(xml, width = 820) {
  const OSMD = window.opensheetmusicdisplay?.OpenSheetMusicDisplay;
  if (!OSMD || !xml) return null;
  const div = document.createElement('div');
  div.style.cssText = `position:fixed;left:-20000px;top:0;width:${width}px;background:#fff`;
  document.body.append(div);
  try {
    const o = new OSMD(div, { autoResize: false, backend: 'svg', drawTitle: true, drawComposer: true, drawPartNames: false,
      drawMeasureNumbers: false, pageFormat: 'A4_P', pageBackgroundColor: '#FFFFFF' });
    await o.load(xml);
    o.render();
    const svg = div.querySelector('svg');
    if (!svg) return null;
    const w = svg.width.baseVal.value || width, h = svg.height.baseVal.value || width * 1.414;
    svg.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    const url = URL.createObjectURL(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml' }));
    try {
      const img = new Image();
      await new Promise((ok, err) => { img.onload = ok; img.onerror = err; img.src = url; });
      const scale = 600 / w;
      const c = document.createElement('canvas');
      c.width = 600; c.height = Math.round(h * scale);
      const g = c.getContext('2d');
      g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
      g.drawImage(img, 0, 0, c.width, c.height);
      const blob = await new Promise(ok => c.toBlob(ok, 'image/png'));
      return blob ? new Uint8Array(await blob.arrayBuffer()) : null;
    } finally { URL.revokeObjectURL(url); }
  } catch { return null; } finally { div.remove(); }
}
