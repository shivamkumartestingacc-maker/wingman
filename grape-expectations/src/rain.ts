// Glossy grapes rain over the window, pile up, and can be pushed with the pointer.
import { drawGrape } from './draw'

interface B { x: number; y: number; vx: number; vy: number; r: number; hue: number }

export class Rain {
  private bodies: B[] = []
  private raf = 0
  private spawned = 0
  private last = 0
  private ctx: CanvasRenderingContext2D
  private W = 0
  private H = 0
  private px = -1e4
  private py = -1e4
  private count = 170

  constructor(private cv: HTMLCanvasElement, private still: boolean) {
    this.ctx = cv.getContext('2d')!
    this.resize()
    addEventListener('resize', this.resize)
    if (!still) addEventListener('pointermove', this.onMove)
    if (still) { // reduced motion: no rain, just the finished pile
      while (this.spawned < this.count) this.spawn(Math.random() * this.H * 0.6)
      for (let i = 0; i < 500; i++) this.step(1)
      this.draw()
    } else this.raf = requestAnimationFrame(this.frame)
  }

  stop() {
    cancelAnimationFrame(this.raf)
    removeEventListener('resize', this.resize)
    removeEventListener('pointermove', this.onMove)
    this.ctx.clearRect(0, 0, this.W, this.H)
  }

  private resize = () => {
    const dpr = devicePixelRatio || 1
    this.W = innerWidth
    this.H = innerHeight
    this.cv.width = this.W * dpr
    this.cv.height = this.H * dpr
    this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    if (this.still && this.bodies.length) this.draw()
  }

  private onMove = (e: PointerEvent) => {
    const dx = e.clientX - this.px, dy = e.clientY - this.py
    if (Math.abs(this.px) < 1e3) { // only push once the pointer position is known
      for (const b of this.bodies) {
        const ox = b.x - e.clientX, oy = b.y - e.clientY
        const d = Math.hypot(ox, oy)
        if (d < b.r + 46) {
          b.vx += dx * 0.35 + (ox / (d || 1)) * 2
          b.vy += dy * 0.35 + (oy / (d || 1)) * 2
        }
      }
    }
    this.px = e.clientX
    this.py = e.clientY
  }

  private spawn(y = -40) {
    const r = Math.max(16, Math.min(this.W, this.H) * 0.034) * (0.8 + Math.random() * 0.45)
    this.bodies.push({ x: r + Math.random() * (this.W - 2 * r), y, vx: 0, vy: 0, r, hue: Math.random() < 0.55 ? 0 : 1 })
    this.spawned++
  }

  private step(k: number) {
    const bs = this.bodies, g = 0.55 * k
    for (const b of bs) {
      b.vy += g
      b.x += b.vx * k
      b.y += b.vy * k
      b.vx *= 0.995
      if (b.x < b.r) { b.x = b.r; b.vx *= -0.4 }
      if (b.x > this.W - b.r) { b.x = this.W - b.r; b.vx *= -0.4 }
      if (b.y > this.H - b.r) { b.y = this.H - b.r; b.vy *= -0.25; b.vx *= 0.9 }
    }
    for (let it = 0; it < 3; it++) {
      for (let i = 0; i < bs.length; i++) {
        for (let j = i + 1; j < bs.length; j++) {
          const a = bs[i], b = bs[j]
          const dx = b.x - a.x, dy = b.y - a.y, min = a.r + b.r
          const d2 = dx * dx + dy * dy
          if (d2 >= min * min || d2 === 0) continue
          const d = Math.sqrt(d2), o = (min - d) / 2, nx = dx / d, ny = dy / d
          a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
          if (rv < 0) { const j2 = rv * 0.5; a.vx += j2 * nx; a.vy += j2 * ny; b.vx -= j2 * nx; b.vy -= j2 * ny }
        }
      }
    }
  }

  private draw() {
    this.ctx.clearRect(0, 0, this.W, this.H)
    for (const b of this.bodies) drawGrape(this.ctx, b.x, b.y, b.r, b.hue)
  }

  private frame = (t: number) => {
    const k = Math.min(2, (t - this.last) / 16.7 || 1)
    this.last = t
    if (this.spawned < this.count && Math.random() < 0.55 * k) this.spawn()
    this.step(k)
    this.draw()
    this.raf = requestAnimationFrame(this.frame)
  }
}
