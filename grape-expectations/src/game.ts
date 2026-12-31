import type { Metrics, Pt } from './face'

export const TOTAL = 12
export const FALL_MS = 5000
export const LOST_MS = 300
export const EAT_MS = 260
export const NEXT_AFTER_HIT = 2900
export const NEXT_AFTER_MISS = 1500
export const HIT_REACTION_MS = 2400
export const MISS_REACTION_MS = 1400
export const GRAPE_R = 0.038 // of frame width

export type Result = 'hit' | 'miss' | 'wait'
export interface Reaction { kind: 'hit' | 'miss'; start: number; idx: number; x: number; line: string }

export const TEASES = [
  'the grape saw that coming',
  'gravity: 1, you: 0',
  'your mouth was right there',
  'grapes are not shy',
  'opening helps, you know',
  'wish denied. try again',
]

/** All game rules. Runs on its own clock, which stops while the face is lost. */
export class Game {
  clock = 0
  results: Result[] = Array(TOTAL).fill('wait')
  launched = 0
  caught = 0
  grape: { x: number; start: number; i: number } | null = null
  eat: { fx: number; fy: number; start: number; i: number } | null = null
  reaction: Reaction | null = null
  done = false
  paused = false
  mouth: Pt = { x: 0, y: 0 }
  private lostMs = 0
  private nextAt = 800
  private finishAt = Infinity
  private tease = 0

  grapePos(W: number, H: number): Pt | null {
    if (!this.grape) return null
    const r = GRAPE_R * W
    return { x: this.grape.x * W, y: -r + ((this.clock - this.grape.start) / FALL_MS) * (H + 2 * r) }
  }

  eatProgress(): number { return this.eat ? Math.min(1, (this.clock - this.eat.start) / EAT_MS) : 0 }

  update(dt: number, m: Metrics | null, open: boolean, W: number, H: number) {
    this.lostMs = m ? 0 : this.lostMs + dt
    this.paused = this.lostMs > LOST_MS
    if (this.paused || this.done) return
    this.clock += dt
    if (m) this.mouth = m.mouth

    if (!this.grape && !this.eat && this.launched < TOTAL && this.clock >= this.nextAt) {
      this.grape = { x: 0.3 + Math.random() * 0.4, start: this.clock, i: this.launched++ }
    }

    const pos = this.grapePos(W, H)
    if (this.grape && pos) {
      const gr = GRAPE_R * W
      if (m && open) {
        const rx = Math.max(0.6 * m.mouthW, 0.03 * W)
        const ry = 0.8 * rx
        const dx = (pos.x - m.mouth.x) / (rx + gr)
        const dy = (pos.y - m.mouth.y) / (ry + gr)
        if (dx * dx + dy * dy <= 1) {
          this.eat = { fx: pos.x, fy: pos.y, start: this.clock, i: this.grape.i }
          this.grape = null
        }
      }
      if (this.grape && pos.y >= H + gr) {
        this.results[this.grape.i] = 'miss'
        this.reaction = { kind: 'miss', start: this.clock, idx: this.grape.i, x: pos.x / W, line: TEASES[this.tease++ % TEASES.length] }
        this.nextAt = this.clock + NEXT_AFTER_MISS
        this.grape = null
        this.checkEnd(MISS_REACTION_MS)
      }
    }

    if (this.eat && this.clock - this.eat.start >= EAT_MS) {
      this.results[this.eat.i] = 'hit'
      this.reaction = { kind: 'hit', start: this.clock, idx: this.caught++, x: 0, line: '' }
      this.nextAt = this.clock + NEXT_AFTER_HIT
      this.eat = null
      this.checkEnd(HIT_REACTION_MS)
    }

    if (this.clock >= this.finishAt) this.done = true
  }

  /** Reaction currently on screen, with its age in ms. */
  activeReaction(): { r: Reaction; age: number } | null {
    if (!this.reaction) return null
    const age = this.clock - this.reaction.start
    return age < (this.reaction.kind === 'hit' ? HIT_REACTION_MS : MISS_REACTION_MS) ? { r: this.reaction, age } : null
  }

  private checkEnd(reactionMs: number) {
    if (this.results.every((r) => r !== 'wait')) this.finishAt = this.clock + reactionMs
  }
}
