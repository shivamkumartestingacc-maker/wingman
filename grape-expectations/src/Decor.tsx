// Sticker-book decoration: all inline SVG, all decorative (aria-hidden).
const ink = '#1f1f21'

export function BottleCap({ className }: { className?: string }) {
  const teeth = Array.from({ length: 24 }, (_, i) => {
    const a = (i * Math.PI) / 12, r = i % 2 ? 44 : 50
    return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`
  }).join(' ')
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={teeth} fill="#ffe600" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      <circle cx="50" cy="50" r="33" fill="#ffc4e3" stroke={ink} strokeWidth="3" />
      <text x="50" y="58" textAnchor="middle" fontFamily="Inter Tight" fontWeight="900" fontSize="22" fill={ink}>2027</text>
    </svg>
  )
}

export function Clover({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      {[0, 90, 180, 270].map((r) => (
        <g key={r} transform={`rotate(${r} 50 50)`}>
          <path d="M50 50 C28 40 26 14 42 14 C50 14 50 24 50 30 C50 24 50 14 58 14 C74 14 72 40 50 50Z" fill="#b6f23a" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
        </g>
      ))}
      <path d="M52 52 Q62 78 78 88" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function Smiley({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="46" fill="#ffe600" stroke={ink} strokeWidth="3" />
      <circle cx="50" cy="50" r="38" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="3 5" />
      <circle cx="36" cy="40" r="5" fill={ink} /><circle cx="64" cy="40" r="5" fill={ink} />
      <path d="M30 58 Q50 82 70 58" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

export function Star({ className, fill = '#ffe600' }: { className?: string; fill?: string }) {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = (i * Math.PI) / 5 - Math.PI / 2, r = i % 2 ? 20 : 46
    return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`
  }).join(' ')
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <polygon points={pts} fill={fill} stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
    </svg>
  )
}

export function SantaHat({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 120 100" aria-hidden="true">
      <path d="M12 78 C14 30 50 8 92 20 C80 30 82 50 104 70 Z" fill="#ff4d4d" stroke={ink} strokeWidth="3.5" strokeLinejoin="round" />
      <rect x="6" y="68" width="104" height="24" rx="12" fill="#fff" stroke={ink} strokeWidth="3.5" />
      <circle cx="98" cy="20" r="11" fill="#fff" stroke={ink} strokeWidth="3.5" />
    </svg>
  )
}

export function MidnightClock({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="44" fill="#fff" stroke={ink} strokeWidth="4" />
      <circle cx="50" cy="50" r="36" fill="#c4eef6" stroke={ink} strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1="50" y1="17" x2="50" y2={i % 3 ? 21 : 25} stroke={ink} strokeWidth={i % 3 ? 2 : 3.5} strokeLinecap="round" transform={`rotate(${i * 30} 50 50)`} />
      ))}
      <line x1="50" y1="50" x2="50" y2="24" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <line x1="50" y1="50" x2="50" y2="30" stroke="#ff4d4d" strokeWidth="3" strokeLinecap="round" />
      <circle cx="50" cy="50" r="4" fill={ink} />
    </svg>
  )
}

export function Magnet({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 60 60" aria-hidden="true">
      <circle cx="30" cy="32" r="24" fill={ink} opacity=".25" />
      <circle cx="30" cy="28" r="24" fill="#ffc4e3" stroke={ink} strokeWidth="3" />
      <ellipse cx="21" cy="19" rx="8" ry="4.5" fill="#fff" opacity=".9" transform="rotate(-30 21 19)" />
    </svg>
  )
}

export function GrapeBunch({ className }: { className?: string }) {
  const g = [[30, 40], [50, 40], [20, 60], [40, 60], [60, 60], [30, 80], [50, 80], [40, 100]]
  return (
    <svg className={className} viewBox="0 0 80 130" aria-hidden="true">
      <path d="M40 0 V34" stroke={ink} strokeWidth="3" fill="none" />
      <path d="M40 30 C54 14 74 22 70 38 C54 40 44 36 40 30Z" fill="#b6f23a" stroke={ink} strokeWidth="3" strokeLinejoin="round" />
      {g.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r="11" fill="#6b2fa8" stroke={ink} strokeWidth="3" />
          <ellipse cx={x - 4} cy={y - 4} rx="3.5" ry="2.2" fill="#fff" opacity=".85" transform={`rotate(-35 ${x - 4} ${y - 4})`} />
        </g>
      ))}
    </svg>
  )
}

const DAISIES: [number, number, number][] = [
  [4, 30, 30], [11, 62, 22], [18, 18, 26], [25, 70, 34], [33, 40, 20], [41, 78, 28], [49, 24, 32], [57, 60, 22], [64, 36, 28],
  [72, 74, 30], [80, 22, 24], [87, 56, 34], [94, 34, 22], [8, 84, 24], [46, 88, 22], [68, 90, 26], [92, 80, 28],
]

/** Sunny daisy field along the bottom of the page. */
export function Field() {
  return (
    <div className="field" aria-hidden="true">
      {DAISIES.map(([x, y, s], i) => (
        <svg key={i} className="daisy" style={{ left: `${x}%`, top: `${y}%`, width: s * 1.6, transform: `translate(-50%,-50%) rotate(${i * 37}deg)` }} viewBox="0 0 100 100">
          {Array.from({ length: 8 }, (_, k) => (
            <ellipse key={k} cx="50" cy="22" rx="12" ry="22" fill="#fff" stroke={ink} strokeWidth="2.5" transform={`rotate(${k * 45} 50 50)`} />
          ))}
          <circle cx="50" cy="50" r="14" fill="#ffe600" stroke={ink} strokeWidth="2.5" />
        </svg>
      ))}
    </div>
  )
}

export function GrapeIcon({ state }: { state: 'hit' | 'miss' | 'wait' }) {
  const fill = state === 'hit' ? '#b6f23a' : state === 'miss' ? '#ffc4e3' : '#e4e4e6'
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="13" r="9" fill={fill} stroke={state === 'wait' ? '#9a9a9f' : ink} strokeWidth="2" />
      {state === 'hit' && <ellipse cx="8.5" cy="9.5" rx="3" ry="1.8" fill="#fff" transform="rotate(-35 8.5 9.5)" />}
      {state === 'miss' && <path d="M8 9l8 8M16 9l-8 8" stroke="#e5252a" strokeWidth="3" strokeLinecap="round" />}
      <path d="M12 4 V1.5" stroke={state === 'wait' ? '#9a9a9f' : ink} strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
