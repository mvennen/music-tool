# Basic Pitch (lokale KI-Tonerkennung)

- `basic-pitch.mjs`: ein ES-Modul aus TensorFlow.js 4.22.0 (core, converter, WebGL- und WASM-Backend) und der Auswertung `outputToNotesPoly` aus @spotify/basic-pitch 1.0.1 (Apache-2.0, siehe LICENSE-*).
- `model/`: das Basic-Pitch-Modell (TF.js-Graph, ca. 0,9 MB).
- `*.wasm`: WASM-Backend von TensorFlow.js (mit SIMD und Threads, falls der Browser es kann).

Alles läuft im Browser, nichts geht ins Netz. Neu bauen:

```
npm i @spotify/basic-pitch@1.0.1 @tensorflow/tfjs-core@4.22.0 @tensorflow/tfjs-converter@4.22.0 @tensorflow/tfjs-backend-webgl@4.22.0 @tensorflow/tfjs-backend-wasm@4.22.0
cat > entry.mjs <<'X'
import * as core from '@tensorflow/tfjs-core';
import { loadGraphModel } from '@tensorflow/tfjs-converter';
import '@tensorflow/tfjs-backend-webgl';
import '@tensorflow/tfjs-backend-wasm';
export { setWasmPaths } from '@tensorflow/tfjs-backend-wasm';
export const tf = { ...core, loadGraphModel };
export { outputToNotesPoly } from '@spotify/basic-pitch/esm/toMidi.js';
X
npx esbuild entry.mjs --bundle --format=esm --minify --platform=browser --outfile=basic-pitch.mjs --legal-comments=none
```
