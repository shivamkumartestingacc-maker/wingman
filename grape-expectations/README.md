# grape expectations

Catch 12 falling grapes with your mouth. React + TypeScript, canvas, MediaPipe Face Landmarker.
Face tracking runs on-device; video is never recorded or uploaded, and the model and wasm ship with the app (no CDN).

```bash
npm install
npm run dev      # http://localhost:5173 (camera needs localhost or https)
npm run build    # outputs dist/
```

Dev only: add `?sim` to the URL to run with a fake face and no camera (`&speed=3` fast-forwards).

- `src/game.ts` rules and timings, `src/face.ts` tracking and mouth state, `src/draw.ts` canvas art, `src/rain.ts` finish effect.
