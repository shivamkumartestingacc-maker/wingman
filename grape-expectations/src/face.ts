import { FaceLandmarker, FilesetResolver } from '@mediapipe/tasks-vision'

export type Pt = { x: number; y: number }
/** Normalised (0..1) landmarks in raw, un-mirrored video space. */
export type Face = Record<'lipU' | 'lipL' | 'mouthL' | 'mouthR' | 'eyeA' | 'eyeB' | 'faceL' | 'faceR' | 'top' | 'chin' | 'cheekA' | 'cheekB', Pt>

/** Everything the game needs, in mirrored canvas pixels. */
export interface Metrics {
  mouth: Pt
  mouthW: number
  /** inner-lip gap / face width: ~0.01 closed, 0.1+ wide open */
  ratio: number
  eyes: [Pt, Pt]
  cheeks: [Pt, Pt]
  top: Pt
  faceW: number
  faceH: number
  angle: number
}

const avg = (a: Pt, b: Pt): Pt => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 })
const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y)

export async function loadTracker(): Promise<FaceLandmarker> {
  const base = import.meta.env.BASE_URL
  const files = await FilesetResolver.forVisionTasks(`${base}mediapipe`)
  const make = (delegate: 'GPU' | 'CPU') =>
    FaceLandmarker.createFromOptions(files, {
      baseOptions: { modelAssetPath: `${base}face_landmarker.task`, delegate },
      runningMode: 'VIDEO',
      numFaces: 1,
    })
  try {
    return await make('GPU')
  } catch {
    return make('CPU')
  }
}

export function detect(lm: FaceLandmarker, video: HTMLVideoElement, ts: number): Face | null {
  const p = lm.detectForVideo(video, ts).faceLandmarks[0]
  if (!p) return null
  return {
    lipU: p[13], lipL: p[14], mouthL: p[61], mouthR: p[291],
    eyeA: avg(p[33], p[133]), eyeB: avg(p[362], p[263]),
    faceL: p[234], faceR: p[454], top: p[10], chin: p[152], cheekA: p[205], cheekB: p[425],
  }
}

export function metrics(f: Face, W: number, H: number): Metrics {
  const px = (p: Pt): Pt => ({ x: (1 - p.x) * W, y: p.y * H }) // mirrored, like the video
  const [l, r] = [px(f.eyeA), px(f.eyeB)].sort((a, b) => a.x - b.x)
  const faceW = dist(px(f.faceL), px(f.faceR))
  return {
    mouth: avg(px(f.lipU), px(f.lipL)),
    mouthW: dist(px(f.mouthL), px(f.mouthR)),
    ratio: dist(px(f.lipU), px(f.lipL)) / faceW,
    eyes: [l, r],
    cheeks: [px(f.cheekA), px(f.cheekB)].sort((a, b) => a.x - b.x) as [Pt, Pt],
    top: px(f.top),
    faceW,
    faceH: dist(px(f.top), px(f.chin)),
    angle: Math.atan2(r.y - l.y, r.x - l.x),
  }
}

/** Dev only (?sim): a fake face that sweeps left/right and opens its mouth, so the game runs without a camera. */
export function simFace(t: number): Face {
  const cx = 0.5 + 0.17 * Math.sin(t / 2600), cy = 0.52, w = 0.32
  const gap = (t % 2800) > 1600 ? 0.045 : 0.004
  const P = (dx: number, dy: number): Pt => ({ x: 1 - (cx + dx), y: cy + dy }) // already un-mirrored
  return {
    lipU: P(0, 0.17 - gap / 2), lipL: P(0, 0.17 + gap / 2), mouthL: P(-0.07, 0.17), mouthR: P(0.07, 0.17),
    eyeA: P(-0.07, -0.05), eyeB: P(0.07, -0.05), faceL: P(-w / 2, 0.02), faceR: P(w / 2, 0.02),
    top: P(0, -0.24), chin: P(0, 0.31), cheekA: P(-0.12, 0.1), cheekB: P(0.12, 0.1),
  }
}

/** Debounced open/closed mouth with separate thresholds, so one noisy frame can't flip it. */
export class MouthState {
  open = false
  openAt = 0.1
  closeAt = 0.06
  private ema = -1
  private run = 0
  reset() { this.open = false; this.ema = -1; this.run = 0 }
  update(ratio: number): boolean {
    this.ema = this.ema < 0 ? ratio : this.ema + 0.45 * (ratio - this.ema)
    const want = this.open ? this.ema > this.closeAt : this.ema > this.openAt
    if (want === this.open) this.run = 0
    else if (++this.run >= 2) { this.open = want; this.run = 0 }
    return this.open
  }
}
