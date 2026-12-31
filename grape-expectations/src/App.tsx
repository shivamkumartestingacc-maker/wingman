import { useEffect, useRef, useState } from 'react'
import type { FaceLandmarker } from '@mediapipe/tasks-vision'
import { BottleCap, Clover, Field, GrapeBunch, GrapeIcon, Magnet, MidnightClock, SantaHat, Smiley, Star } from './Decor'
import { detect, loadTracker, metrics, MouthState, simFace, type Face } from './face'
import { Game, TOTAL, type Result } from './game'
import { drawOverlay, drawSimBackdrop } from './draw'
import { Rain } from './rain'

type Phase = 'intro' | 'starting' | 'warmup' | 'playing' | 'finished' | 'error'
type Step = 'greet' | 'aaah' | 'retry'

const params = new URLSearchParams(location.search)
const SIM = params.has('sim') // dev only: fake face, no camera
const SPEED = Number(params.get('speed')) || 1

const GREET_MS = 1800
const AAAH_MS = 3000
const RETRY_MS = 2400
const MIN_OPENING = 0.045 // open - closed, as a fraction of face width

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
const pct = (a: number[], p: number) => { const s = [...a].sort((x, y) => x - y); return s[Math.min(s.length - 1, Math.floor(s.length * p))] ?? 0 }

function cameraError(e: unknown): { title: string; msg: string } {
  const name = (e as { name?: string })?.name
  // A frame without camera permission (some viewers) fails instantly, with no prompt at all.
  const policy = (document as { featurePolicy?: { allowsFeature(f: string): boolean } }).featurePolicy
  if (window !== window.top && policy && !policy.allowsFeature('camera'))
    return { title: 'this window blocks the camera', msg: 'The viewer this page is open in does not allow camera access, so no permission prompt can appear. Run the game locally (npm run dev in grape-expectations) or from a normal browser tab.' }
  if (name === 'NotAllowedError' || name === 'SecurityError')
    return { title: 'camera is blocked', msg: 'Allow camera access using the camera icon in your browser’s address bar, then try again.' }
  if (name === 'NotFoundError' || name === 'OverconstrainedError' || name === 'DevicesNotFoundError')
    return { title: 'no camera found', msg: 'Plug in or enable a camera, then try again.' }
  if (name === 'NotReadableError' || name === 'AbortError' || name === 'TrackStartError')
    return { title: 'camera is busy', msg: 'Another app or tab is using it. Close that, then try again.' }
  if (name === 'Insecure')
    return { title: 'camera needs a secure page', msg: 'Open this game from https:// or http://localhost.' }
  return { title: 'camera did not start', msg: 'Something went wrong starting the camera. Try again.' }
}

interface Runtime {
  tracker: FaceLandmarker | null
  stream: MediaStream | null
  raf: number
  last: number
  vt: number
  simT: number
  face: Face | null
  phase: Phase
  step: Step
  elapsed: number
  samples: number[]
  closed: number
  mouth: MouthState
  game: Game | null
  ui: { countdown: number; seen: boolean; open: boolean; sig: string }
}

export default function App() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rainRef = useRef<HTMLCanvasElement>(null)
  const rt = useRef<Runtime>({
    tracker: null, stream: null, raf: 0, last: 0, vt: -1, simT: 0, face: null, phase: 'intro', step: 'greet',
    elapsed: 0, samples: [], closed: 0, mouth: new MouthState(), game: null,
    ui: { countdown: 0, seen: false, open: false, sig: '' },
  })

  const [phase, setPhaseState] = useState<Phase>('intro')
  const [step, setStep] = useState<Step>('greet')
  const [countdown, setCountdown] = useState(3)
  const [seen, setSeen] = useState(false)
  const [mouthOpen, setMouthOpen] = useState(false)
  const [results, setResults] = useState<Result[]>(Array(TOTAL).fill('wait'))
  const [caught, setCaught] = useState(0)
  const [aspect, setAspect] = useState(4 / 3)
  const [error, setError] = useState<{ title: string; msg: string } | null>(null)

  const setPhase = (p: Phase) => { rt.current.phase = p; setPhaseState(p) }
  const camOn = phase === 'warmup' || phase === 'playing' || phase === 'finished'

  function startRound() {
    const r = rt.current
    r.game = new Game()
    r.mouth.reset()
    setResults(Array(TOTAL).fill('wait'))
    setCaught(0)
    setPhase('playing')
  }

  function tick(now: number) {
    const r = rt.current
    r.raf = requestAnimationFrame(tick)
    const dt = Math.min(now - r.last, 100) * SPEED
    r.last = now
    const cv = canvasRef.current, video = videoRef.current
    if (!cv || !video) return
    const box = cv.getBoundingClientRect()
    const W = box.width, H = box.height
    if (!W || !H) return
    const dpr = devicePixelRatio || 1
    if (cv.width !== Math.round(W * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr) }
    const ctx = cv.getContext('2d')!
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

    if (SIM) { r.simT += dt; r.face = simFace(r.simT) }
    else if (r.tracker && video.readyState >= 2 && video.currentTime !== r.vt) {
      r.vt = video.currentTime
      r.face = detect(r.tracker, video, now)
    }
    const m = r.face ? metrics(r.face, W, H) : null
    const seenNow = !!m
    if (seenNow !== r.ui.seen) { r.ui.seen = seenNow; setSeen(seenNow) }

    let banner = '', sub = ''
    if (r.phase === 'warmup') {
      if (!m) { banner = 'where’d you go?'; sub = 'step into the frame' }
      else if (r.step === 'greet') {
        r.elapsed += dt; r.samples.push(m.ratio)
        banner = 'hi there!'; sub = 'keep your mouth closed'
        if (r.elapsed >= GREET_MS) { r.closed = pct(r.samples, 0.5); r.step = 'aaah'; r.elapsed = 0; r.samples = []; setStep('aaah') }
      } else if (r.step === 'aaah') {
        r.elapsed += dt
        if (r.elapsed > 700) r.samples.push(m.ratio)
        const c = Math.max(1, Math.ceil((AAAH_MS - r.elapsed) / 1000))
        if (c !== r.ui.countdown) { r.ui.countdown = c; setCountdown(c) }
        banner = 'say aaah!'; sub = String(c)
        if (r.elapsed >= AAAH_MS) {
          const delta = pct(r.samples, 0.9) - r.closed
          if (delta < MIN_OPENING) { r.step = 'retry'; r.elapsed = 0; setStep('retry') }
          else {
            r.mouth.openAt = r.closed + 0.55 * delta
            r.mouth.closeAt = r.closed + 0.3 * delta
            startRound()
          }
        }
      } else {
        r.elapsed += dt
        banner = 'a bit small!'; sub = 'open wider, dentist wide'
        if (r.elapsed >= RETRY_MS) { r.step = 'aaah'; r.elapsed = 0; r.samples = []; setStep('aaah') }
      }
    } else if (r.phase === 'playing' && r.game) {
      const open = m ? r.mouth.update(m.ratio) : false
      if (open !== r.ui.open) { r.ui.open = open; setMouthOpen(open) }
      r.game.update(dt, m, open, W, H)
      if (r.game.paused) { banner = 'come back!'; sub = 'the grape is on hold' }
      const sig = r.game.results.join('')
      if (sig !== r.ui.sig) { r.ui.sig = sig; setResults([...r.game.results]); setCaught(r.game.caught) }
      if (r.game.done) { setResults([...r.game.results]); setCaught(r.game.caught); r.ui.open = false; setMouthOpen(false); setPhase('finished') }
    }

    if (SIM) drawSimBackdrop(ctx, W, H, m)
    else ctx.clearRect(0, 0, W, H)
    drawOverlay(ctx, W, H, { m, game: r.phase === 'playing' ? r.game : null, mouthOpen: r.ui.open, banner, sub, calm: calm() })
  }

  async function turnOn() {
    const r = rt.current
    setError(null)
    setPhase('starting')
    try {
      if (!SIM) {
        if (!navigator.mediaDevices?.getUserMedia) throw { name: 'Insecure' }
        r.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: { ideal: 960 }, height: { ideal: 720 } }, audio: false })
        const v = videoRef.current!
        v.srcObject = r.stream
        await v.play()
        if (v.videoWidth) setAspect(v.videoWidth / v.videoHeight)
      }
    } catch (e) {
      console.warn('camera error', e)
      setError(cameraError(e)); setPhase('error'); return
    }
    try {
      await document.fonts.load('900 40px "Inter Tight"')
      r.tracker ??= await loadTracker()
    } catch {
      turnOff(false)
      setError({ title: 'face tracking didn’t load', msg: 'The tracking model failed to load. Reload the page and try again.' })
      setPhase('error'); return
    }
    r.step = 'greet'; r.elapsed = 0; r.samples = []; r.vt = -1; r.face = null
    setStep('greet'); setCountdown(3)
    setPhase('warmup')
    r.last = performance.now()
    cancelAnimationFrame(r.raf)
    r.raf = requestAnimationFrame(tick)
  }

  function turnOff(toIntro = true) {
    const r = rt.current
    cancelAnimationFrame(r.raf)
    r.stream?.getTracks().forEach((t) => t.stop())
    r.stream = null
    r.game = null
    r.face = null
    if (videoRef.current) videoRef.current.srcObject = null
    canvasRef.current?.getContext('2d')?.clearRect(0, 0, 9999, 9999)
    setResults(Array(TOTAL).fill('wait')); setCaught(0); setMouthOpen(false); setSeen(false)
    if (toIntro) setPhase('intro')
  }

  useEffect(() => () => { cancelAnimationFrame(rt.current.raf); rt.current.stream?.getTracks().forEach((t) => t.stop()) }, [])

  useEffect(() => {
    if (phase !== 'finished' || !rainRef.current) return
    const rain = new Rain(rainRef.current, calm())
    return () => rain.stop()
  }, [phase])

  const missed = results.filter((x) => x === 'miss').length
  const left = results.filter((x) => x === 'wait').length
  const verdict = caught >= 9 ? 'Professional grape catcher' : 'Questionable coordination'
  const announce =
    phase === 'playing' ? `${caught} of ${TOTAL} grapes caught, ${missed} missed.` :
    phase === 'finished' ? `Round over. You ate ${caught} grapes. ${verdict}.` :
    phase === 'error' && error ? `${error.title}. ${error.msg}` : ''

  return (
    <div className="page">
      <Field />
      <BottleCap className="decor cap" />
      <Clover className="decor clover" />
      <Smiley className="decor smiley" />
      <Star className="decor star1" />
      <Star className="decor star2" fill="#ffc4e3" />
      <Star className="decor star3" fill="#b6f23a" />
      <MidnightClock className="decor clock" />

      <main className="wrap">
        <header className="hero">
          <h1 className="title">
            <span className="sticker w1">grape</span>
            <span className="sticker w2">expectations</span>
          </h1>
          <p className="sticker tagline">open wide. make a wish.</p>
        </header>

        <section className="stage">
          <div className="left">
            <div className="frame">
              <Magnet className="magnet" />
              <SantaHat className="hat" />
              <GrapeBunch className="bunch" />
              <div className="cam" style={{ aspectRatio: String(aspect) }}>
                <video ref={videoRef} muted playsInline aria-label="Your camera, mirrored" />
                <canvas ref={canvasRef} aria-hidden="true" />
                {!camOn && (
                  <div className="off">
                    <GrapeBunch className="offgrape" />
                    <span>camera is off</span>
                  </div>
                )}
              </div>
            </div>
            <div className="controls">
              <span className={`pill ${camOn && seen ? (mouthOpen ? 'open' : 'closed') : 'idle'}`}>
                <i />{!camOn ? 'mouth: –' : !seen ? 'no face yet' : mouthOpen ? 'mouth open' : 'mouth closed'}
              </span>
              <ol className="dots" aria-label="Grape results">
                {results.map((x, i) => (
                  <li key={i} aria-label={`Grape ${i + 1}: ${x === 'hit' ? 'caught' : x === 'miss' ? 'missed' : 'waiting'}`}><GrapeIcon state={x} /></li>
                ))}
              </ol>
              <span className="count" aria-label={`${caught} of ${TOTAL} grapes caught`}>{caught}/{TOTAL}</span>
              <button className="ghost" onClick={() => turnOff()} disabled={!camOn && phase !== 'starting'}>Turn camera off</button>
            </div>
          </div>

          <aside className="card" aria-live="off">
            <span className="tape" aria-hidden="true" />
            {phase === 'intro' && (
              <>
                <h2>how to play</h2>
                <ol className="how">
                  <li>Turn your camera on and say hi.</li>
                  <li>Say “aaah” so we learn how wide you open.</li>
                  <li>Catch {TOTAL} falling grapes with your open mouth.</li>
                </ol>
                <p className="privacy">Everything runs on your device. Nothing is recorded or uploaded.</p>
                <button className="big" onClick={turnOn}>Turn camera on</button>
              </>
            )}
            {phase === 'starting' && (<><h2>one sec…</h2><p>Waking up your camera and the face tracker.</p></>)}
            {phase === 'warmup' && step === 'greet' && (<><h2>hello!</h2><p>Look at the camera with your mouth closed. We’re learning your resting face.</p></>)}
            {phase === 'warmup' && step === 'aaah' && (<><h2>say aaah!</h2><p>Open as wide as you can and hold it. {countdown}…</p></>)}
            {phase === 'warmup' && step === 'retry' && (<><h2>a bit small</h2><p>We couldn’t see a big enough opening. Tilt your face to the light and open wider, like at the dentist. Trying again…</p></>)}
            {phase === 'playing' && (<><h2>catch them!</h2><p>Open wide when a grape reaches your mouth. {left === 0 ? 'Last one!' : `${left} to go.`}</p></>)}
            {phase === 'finished' && (<><h2>that’s a wrap</h2><p>Pick your grapes up from the floor if you like.</p></>)}
            {phase === 'error' && error && (
              <>
                <h2>{error.title}</h2>
                <p>{error.msg}</p>
                <button className="big" onClick={turnOn}>Try again</button>
              </>
            )}
          </aside>
        </section>
      </main>

      {phase === 'finished' && <div className="scrim" aria-hidden="true" />}
      {phase === 'finished' && (
        <div className="finish" role="dialog" aria-labelledby="fin-title">
          <h2 id="fin-title" className="sticker fin1">congratulations!</h2>
          <p className="sticker fin2">you ate {caught} grape{caught === 1 ? '' : 's'}</p>
          <p className="verdict">{verdict}</p>
          <button className="big" onClick={startRound}>Play again</button>
        </div>
      )}

      <canvas ref={rainRef} className="rain" aria-hidden="true" />
      <div className="sr-only" role="status" aria-live="polite">{announce}</div>
    </div>
  )
}
