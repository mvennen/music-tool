# MediaPipe Hand Landmarker (lokal)

Handerkennung für die Cajón-Kamera (`js/handcam.js`). Google MediaPipe Tasks Vision 1.5.0, Apache 2.0 (siehe LICENSE).

- `vision_bundle.mjs`, `wasm/vision_wasm_internal.{js,wasm}`: aus dem npm-Paket `@mediapipe/tasks-vision@1.5.0` (Source-Map-Verweis entfernt)
- `hand_landmarker.task`: Modell von https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task

Wird erst geladen, wenn die Kamera eingeschaltet wird (zusammen etwa 22 MB), danach hält der Service Worker es vor.
