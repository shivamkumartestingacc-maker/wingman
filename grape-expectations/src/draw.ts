import type { Metrics, Pt } from './face'
import { GRAPE_R, type Game } from './game'

export const INK = '#1f1f21'
const HEAD = '"Inter Tight", Inter, system-ui, sans-serif'

const GRAPES = [
  ['#c79df0', '#6b2fa8', '#3a1263'],
  ['#e3fa95', '#7ac943', '#3f8a24'],
]

export function drawGrape(ctx: CanvasRenderingContext2D, x: number, y: number, r: number, hue: number, stem = false) {
  const [a, b, c] = GRAPES[hue % 2]
  const g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r)
  g.addColorStop(0, a); g.addColorStop(0.55, b); g.addColorStop(1, c)
  if (stem) {
    ctx.strokeStyle = '#3f8a24'; ctx.lineWidth = Math.max(2, r * 0.14); ctx.lineCap = 'round'
    ctx.beginPath(); ctx.moveTo(x, y - r * 0.9); ctx.quadraticCurveTo(x + r * 0.1, y - r * 1.4, x + r * 0.4, y - r * 1.5); ctx.stroke()
    ctx.fillStyle = '#b6f23a'; ctx.strokeStyle = INK; ctx.lineWidth = 1.5
    ctx.beginPath(); ctx.ellipse(x + r * 0.62, y - r * 1.42, r * 0.34, r * 0.18, -0.4, 0, 7); ctx.fill(); ctx.stroke()
  }
  ctx.fillStyle = g
  ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill()
  ctx.strokeStyle = 'rgba(31,31,33,.55)'; ctx.lineWidth = Math.max(1.5, r * 0.07); ctx.stroke()
  ctx.fillStyle = 'rgba(255,255,255,.85)'
  ctx.beginPath(); ctx.ellipse(x - r * 0.38, y - r * 0.42, r * 0.28, r * 0.16, -0.6, 0, 7); ctx.fill()
  ctx.beginPath(); ctx.arc(x + r * 0.35, y + r * 0.4, r * 0.07, 0, 7); ctx.fill()
}

const easeOutBack = (t: number) => { const c = 1.70158; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2) }
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

/** Die-cut lettering: ink text, thick white border, hard shadow. */
export function stickerText(ctx: CanvasRenderingContext2D, text: string, x: number, y: number, size: number, rot: number, scale = 1) {
  ctx.save()
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scale, scale)
  ctx.font = `900 ${size}px ${HEAD}`
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'
  ctx.lineWidth = size * 0.3; ctx.strokeStyle = INK; ctx.strokeText(text, 0, size * 0.07)
  ctx.lineWidth = size * 0.26; ctx.strokeStyle = '#fff'; ctx.strokeText(text, 0, 0)
  ctx.fillStyle = INK; ctx.fillText(text, 0, 0)
  ctx.restore()
}

/** White die-cut border around a path, then fill and ink outline. */
function sticker(ctx: CanvasRenderingContext2D, path: () => void, fill: string | CanvasGradient, lw: number) {
  ctx.lineJoin = 'round'
  ctx.beginPath(); path(); ctx.lineWidth = lw + 9; ctx.strokeStyle = '#fff'; ctx.stroke()
  ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke()
}

function at(ctx: CanvasRenderingContext2D, p: Pt, angle: number, fn: () => void) {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(angle); fn(); ctx.restore()
}

export const REACTIONS = [
  { eyes: 'bug', caption: 'om nom nom' },
  { eyes: 'shades', caption: 'too smooth' },
  { eyes: 'teary', caption: 'so beautiful' },
  { eyes: 'stars', caption: 'grape success' },
] as const

function star(ctx: CanvasRenderingContext2D, r: number) {
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2, rr = i % 2 ? r * 0.45 : r
    i ? ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr)
  }
  ctx.closePath()
}

function drawEyes(ctx: CanvasRenderingContext2D, m: Metrics, kind: (typeof REACTIONS)[number]['eyes'], age: number, calm: boolean) {
  const er = m.faceW * 0.085
  const [l, r] = m.eyes
  if (kind === 'shades') {
    const mid = { x: (l.x + r.x) / 2, y: (l.y + r.y) / 2 }
    const px = er * 0.42
    const lens = ['0111110', '1111111', '1111111', '0111110']
    at(ctx, mid, m.angle, () => {
      const lw = lens[0].length * px, half = (r.x - l.x) / 2
      for (const sgn of [-1, 1]) {
        const ox = sgn * half - lw / 2, oy = -2 * px
        ctx.fillStyle = '#fff'
        ctx.fillRect(ox - px, oy - px, lw + 2 * px, 6 * px)
        ctx.fillStyle = INK
        lens.forEach((row, ry) => [...row].forEach((c, cx) => { if (c === '1') ctx.fillRect(ox + cx * px, oy + ry * px, px + 0.6, px + 0.6) }))
        ctx.fillStyle = '#fff'; ctx.fillRect(ox + px, oy + px, px, px); ctx.fillRect(ox + 2 * px, oy + 2 * px, px, px)
      }
      const gap = 2 * half - lw
      ctx.fillStyle = INK; ctx.fillRect(-gap / 2 - 1, -px, gap + 2, px)
    })
    return
  }
  for (const [i, e] of [l, r].entries()) {
    at(ctx, e, m.angle, () => {
      if (kind === 'bug') {
        sticker(ctx, () => ctx.arc(0, 0, er * 1.3, 0, 7), '#fff', 3)
        ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(er * 0.12 * (i ? -1 : 1), 0, er * 0.45, 0, 7); ctx.fill()
        ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(-er * 0.05, -er * 0.18, er * 0.14, 0, 7); ctx.fill()
      } else if (kind === 'teary') {
        sticker(ctx, () => ctx.arc(0, 0, er * 1.15, 0, 7), '#fff', 3)
        ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, er * 0.05, er * 0.7, 0, 7); ctx.fill()
        ctx.fillStyle = '#fff'
        ctx.beginPath(); ctx.arc(-er * 0.25, -er * 0.2, er * 0.24, 0, 7); ctx.fill()
        ctx.beginPath(); ctx.arc(er * 0.2, er * 0.25, er * 0.11, 0, 7); ctx.fill()
        const drop = calm ? 0.5 : (age % 900) / 900
        ctx.fillStyle = '#5ec8e8'; ctx.strokeStyle = INK; ctx.lineWidth = 2.5
        ctx.beginPath(); const ty = er * (1.5 + drop * 1.6), s = er * 0.38
        ctx.moveTo(0, ty - s * 1.4); ctx.quadraticCurveTo(s * 1.1, ty + s * 0.2, 0, ty + s); ctx.quadraticCurveTo(-s * 1.1, ty + s * 0.2, 0, ty - s * 1.4)
        ctx.fill(); ctx.stroke()
      } else {
        ctx.rotate(calm ? 0 : age / 600)
        sticker(ctx, () => star(ctx, er * 1.7), '#ffe600', 3)
      }
    })
  }
}

function drawFaceSticker(ctx: CanvasRenderingContext2D, m: Metrics, caught: number, age: number, idx: number, calm: boolean) {
  const u = m.faceW
  const stuffed = Math.min(caught, 12)
  // stuffed cheeks, pushed outward from the face centre
  const cheekR = u * 0.13 * (1 + 0.05 * stuffed)
  const cx = (m.cheeks[0].x + m.cheeks[1].x) / 2
  for (const c of m.cheeks) {
    const p = { x: c.x + Math.sign(c.x - cx) * u * 0.04, y: c.y }
    at(ctx, p, m.angle, () => {
      const g = ctx.createRadialGradient(-cheekR * 0.3, -cheekR * 0.3, 2, 0, 0, cheekR)
      g.addColorStop(0, '#ffe3f1'); g.addColorStop(0.55, '#ffc4e3'); g.addColorStop(1, '#ff93c9')
      sticker(ctx, () => ctx.arc(0, 0, cheekR, 0, 7), g, 3)
      ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.beginPath(); ctx.ellipse(-cheekR * 0.35, -cheekR * 0.4, cheekR * 0.2, cheekR * 0.1, -0.6, 0, 7); ctx.fill()
    })
  }
  // grin packed with grapes
  const gw = Math.max(m.mouthW * 1.7, u * 0.5), gh = gw * 0.4
  at(ctx, m.mouth, m.angle, () => {
    const grin = () => {
      ctx.moveTo(-gw / 2, -gh * 0.1)
      ctx.quadraticCurveTo(0, gh * 0.2, gw / 2, -gh * 0.1)
      ctx.quadraticCurveTo(0, gh * 1.7, -gw / 2, -gh * 0.1)
    }
    sticker(ctx, grin, '#fff', 3.5)
    ctx.save(); ctx.beginPath(); grin(); ctx.clip()
    const n = Math.min(caught, 7), gr = gh * 0.3
    for (let i = 0; i < n; i++) drawGrape(ctx, ((i + 0.5) / 7 - 0.5) * gw * 0.9, gh * (0.5 + 0.1 * Math.sin(i * 2)), gr, i)
    ctx.restore()
    ctx.beginPath(); grin(); ctx.lineWidth = 3.5; ctx.strokeStyle = INK; ctx.stroke()
  })
  drawEyes(ctx, m, REACTIONS[idx % REACTIONS.length].eyes, age, calm)
}

export interface Overlay {
  m: Metrics | null
  game: Game | null
  mouthOpen: boolean
  banner: string
  sub: string
  calm: boolean
}

export function drawOverlay(ctx: CanvasRenderingContext2D, W: number, H: number, o: Overlay) {
  ctx.clearRect(0, 0, W, H)
  const { m, game, calm } = o
  const gr = GRAPE_R * W

  if (game && m) {
    // catch zone: shows exactly where a grape counts
    const rx = Math.max(0.6 * m.mouthW, 0.03 * W)
    ctx.setLineDash([6, 6]); ctx.lineWidth = 3
    ctx.strokeStyle = o.mouthOpen ? '#b6f23a' : 'rgba(255,255,255,.75)'
    ctx.beginPath(); ctx.ellipse(m.mouth.x, m.mouth.y, rx, rx * 0.8, m.angle, 0, 7); ctx.stroke()
    ctx.setLineDash([])
  }

  if (game) {
    const p = game.grapePos(W, H)
    if (p) drawGrape(ctx, p.x, p.y, gr, 0, true)
    if (game.eat) {
      const t = game.eatProgress(), e = t * t * (3 - 2 * t)
      const x = game.eat.fx + (game.mouth.x - game.eat.fx) * e, y = game.eat.fy + (game.mouth.y - game.eat.fy) * e
      drawGrape(ctx, x, y, gr * (1 - 0.45 * e), 0, true)
    }
    const act = game.activeReaction()
    if (act && act.r.kind === 'hit' && m) {
      const pop = calm ? 1 : easeOutBack(clamp(act.age / 220, 0, 1))
      const fade = clamp((2400 - act.age) / 250, 0, 1)
      ctx.save(); ctx.globalAlpha = fade
      drawFaceSticker(ctx, m, game.caught, act.age, act.r.idx, calm)
      const rx = REACTIONS[act.r.idx % REACTIONS.length]
      let size = clamp(m.faceW * 0.26, 22, 60)
      ctx.font = `900 ${size}px ${HEAD}`
      const w = ctx.measureText(rx.caption).width
      if (w > W * 0.92) size *= (W * 0.92) / w
      const x = clamp(m.top.x, W * 0.3, W * 0.7)
      stickerText(ctx, rx.caption, x, clamp(m.top.y - m.faceH * 0.1, size, H), size, -0.07, 0.5 + 0.5 * pop)
      ctx.restore()
    } else if (act && act.r.kind === 'miss') {
      const pop = calm ? 1 : easeOutBack(clamp(act.age / 220, 0, 1))
      const fade = clamp((1400 - act.age) / 250, 0, 1)
      const x = clamp(act.r.x * W, W * 0.25, W * 0.75)
      ctx.save(); ctx.globalAlpha = fade
      const s = clamp(W * 0.1, 30, 80)
      stickerText(ctx, 'nope', x, H * 0.72, s, 0.06, 0.5 + 0.5 * pop)
      stickerText(ctx, act.r.line, x, H * 0.72 + s * 0.95, clamp(W * 0.034, 14, 26), -0.03, 0.5 + 0.5 * pop)
      ctx.restore()
    }
  }

  if (o.banner) {
    const s = clamp(W * 0.1, 30, 84)
    stickerText(ctx, o.banner, W / 2, H * 0.22, s, -0.05)
    if (o.sub) stickerText(ctx, o.sub, W / 2, H * 0.22 + s * 0.95, clamp(W * 0.036, 15, 28), 0.02)
  }
}

/** Dev-only stand-in for the camera picture in ?sim mode. */
export function drawSimBackdrop(ctx: CanvasRenderingContext2D, W: number, H: number, m: Metrics | null) {
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#8ec5d6'); g.addColorStop(1, '#d9c8a5')
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H)
  if (!m) return
  ctx.fillStyle = '#e9b98f'; ctx.strokeStyle = INK; ctx.lineWidth = 3
  ctx.beginPath(); ctx.ellipse((m.eyes[0].x + m.eyes[1].x) / 2, m.mouth.y - m.faceH * 0.3, m.faceW / 2, m.faceH / 2, 0, 0, 7); ctx.fill(); ctx.stroke()
  ctx.fillStyle = INK
  for (const e of m.eyes) { ctx.beginPath(); ctx.arc(e.x, e.y, m.faceW * 0.03, 0, 7); ctx.fill() }
  ctx.beginPath(); ctx.ellipse(m.mouth.x, m.mouth.y, m.mouthW / 2, Math.max(2, m.ratio * m.faceW / 2), 0, 0, 7); ctx.fill()
}
