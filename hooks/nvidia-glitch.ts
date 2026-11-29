// NVIDIA (unofficial fan parody), phase 2B: the GPU glitch, the skin's own (never Cyberpunk's RGB split or relic text). Short
// bursts, 0.3-0.5 s, of a graphics card drawing its frame, in the band's empty spans and along its edges:
//   resolve   a strip renders in coarse 8 px tiles that upscale to 4 px, 2 px, then sharp (a DLSS-style resolve)
//   denoise   ray-traced noise: dense speckle that clears in three passes into the clean board
//   tear      a shader-compile hitch: three scanline strips tear sideways and snap back, a bright tear line between
//   scan      the frame fills in tile by tile, left to right, then flashes done
//   framegen  an interpolated ghost frame of the presenter's box, offset, tagged GEN (a frame-generation stutter)
//   edge      a run of the board's edge (top or bottom) breaks into blocks that jitter
// Plus the SURGE: when a job starts, a bus surges along R1 and R2 (the job's end surges in nvidia-trace.ts).
// Seeded per 3 s slot (a pure function of the clock), pinned to each burst's start, drawn up to 24 s ahead (4 at most), so a redraw resumes
// a burst and never restarts it. More often in RTX ON and as the context rises; rare at rest; none while a fight or a big act owns
// the band (`nvBusy`), none on COMPLIANT EDITION. Every burst stands in a free rect of the band (nvidia-trace.ts `detourRects`:
// clear of every word, readout and chip), on the board's edge, or over the presenter's box: never over a number, label or chip.
// No filters, no blend modes: stepped windows of patterns and rects. Reduced motion: hidden (the board as it is).
import { R1, R2, pal, r1, unit } from './nvidia'
import type { NvMode } from './nvidia'
import { ROUTE_MS, detourRects, routeSvg, TRACE_CSS } from './nvidia-trace'
import { nvBusy } from './nvidia-show'
import { nvActDrawn } from './nvidia-room'
import { pin } from './smooth'
import type { Rect } from './stage/keep'
import type { ExtraArgs } from './themes'

export type GlitchKind = 'resolve' | 'denoise' | 'tear' | 'scan' | 'framegen' | 'edge'
const KINDS: [GlitchKind, number, number][] = [['resolve', 3, 0.45], ['denoise', 2, 0.42], ['tear', 2, 0.3], ['scan', 2, 0.5], ['edge', 2, 0.36], ['framegen', 1, 0.3]]
export const GLITCH_SLOT = 3_000
/** Drawn this far ahead (a working band redraws every few seconds), at most this many at once (the band) and on a card. */
export const GLITCH_AHEAD = 24_000
export const GLITCH_MAX = 4
export const GLITCH_MAX_CARD = 2
export const glitchMs = (k: GlitchKind): number => Math.round(((KINDS.find(x => x[0] === k)?.[2] ?? 0.4) as number) * 1000)

/** The chance of a burst in a 3 s slot: working one in ~7 s (KEYNOTE) or ~4.6 s (RTX ON), at rest one in ~33 s / ~19 s (the
 *  review: twice as often, so the glitch reads at a glance); more at 85% and 95% context. A pane card: a third of that. */
export const glitchChance = (working: boolean, ctxPct: number, m: NvMode, pane = false): number => {
  const rtx = m === 'rtx'
  let c = working ? (rtx ? 0.65 : 0.42) : rtx ? 0.16 : 0.09
  if (ctxPct >= 95) c *= 2
  else if (ctxPct >= 85) c *= 1.6
  return Math.min(0.9, pane ? c / 3 : c)
}
export type Burst = { start: number; kind: GlitchKind; seed: string }
/** The bursts starting in [t0, t1): stateless, from the seed and the clock. */
export const glitchPlan = (t0: number, t1: number, chance: number, seed = 'nv-glitch', kinds: GlitchKind[] = KINDS.map(k => k[0])): Burst[] => {
  const out: Burst[] = []
  const pool = KINDS.filter(k => kinds.includes(k[0]))
  const sum = pool.reduce((a, k) => a + k[1], 0)
  for (let w = Math.floor(t0 / GLITCH_SLOT); w * GLITCH_SLOT < t1; w++) {
    const s = `${seed}|${w}`
    if (unit(s) >= chance) continue
    const start = w * GLITCH_SLOT + Math.floor(unit(`${s}|t`) * (GLITCH_SLOT - 700))
    if (start < t0 || start >= t1) continue
    let r = unit(`${s}|k`) * sum
    let kind = (pool[0] as [GlitchKind, number, number])[0]
    for (const [k, wt] of pool) { if (r < wt) { kind = k; break } r -= wt }
    out.push({ start, kind, seed: s })
  }
  return out
}

export { nvActDrawn }

// ---------------------------------------------------------------- the drawing
const CSS = '.nvGf{opacity:0;animation:nvGf var(--d,.1s) linear;animation-delay:calc(var(--g) + var(--o,0s))}@keyframes nvGf{from,to{opacity:var(--a,1)}}.nvGs{opacity:0;animation:nvGs var(--d,.4s) steps(var(--n,6),end);animation-delay:calc(var(--g) + var(--o,0s))}@keyframes nvGs{from{opacity:1;transform:scaleX(0)}to{opacity:1;transform:scaleX(1)}}@media (prefers-reduced-motion: reduce){.nvGf,.nvGs{animation:none;display:none}}'
/** A frame shown from `o` s after the burst's start for `d` s (at opacity `a`). */
const fr = (o: number, d: number, inner: string, a = 1): string => `<g class="nvGf" style="--o:${r1(o * 100) / 100}s;--d:${r1(d * 100) / 100}s${a !== 1 ? `;--a:${a}` : ''}">${inner}</g>`
const box = (x: number, y: number, w: number, h: number, fill: string, extra = ''): string => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" fill="${fill}"${extra}/>`

/** The patterns the bursts use (only those drawn): coarse to fine tiles, three noise passes, scan tiles, edge blocks. */
const defsFor = (kinds: Set<GlitchKind>, m: NvMode, p: string): string => {
  const P = pal(m)
  let d = ''
  if (kinds.has('resolve')) for (const s of [8, 4, 2]) d += `<pattern id="${p}t${s}" width="${s * 2}" height="${s * 2}" patternUnits="userSpaceOnUse"><path d="M0 0h${s}v${s}H0z" fill="${P.a}" fill-opacity=".75"/><path d="M${s} 0h${s}v${s}h-${s}z" fill="${P.a2}" fill-opacity=".35"/><path d="M0 ${s}h${s}v${s}H0z" fill="${P.ray}" fill-opacity=".35"/><path d="M${s} ${s}h${s}v${s}h-${s}z" fill="${P.a}" fill-opacity=".5"/></pattern>`
  if (kinds.has('denoise')) for (const [i, n] of [[1, 16], [2, 8], [3, 3]] as const) {
    let dots = ''
    for (let k = 0; k < n; k++) dots += `M${Math.floor(unit(`nvgn${i}|${k}|x`) * 11)} ${Math.floor(unit(`nvgn${i}|${k}|y`) * 12)}h2v1h-2z`
    d += `<pattern id="${p}n${i}" width="12" height="12" patternUnits="userSpaceOnUse"><path d="${dots}" fill="${i === 1 ? P.hot : P.ray}"/></pattern>`
  }
  if (kinds.has('scan')) d += `<pattern id="${p}s" width="16" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h16v8H0z" fill="${P.a}" fill-opacity=".28"/><path d="M0 .5H16M.5 0V8" stroke="${P.a2}" stroke-opacity=".9"/></pattern>`
  if (kinds.has('edge')) d += `<pattern id="${p}e" width="12" height="3" patternUnits="userSpaceOnUse"><path d="M0 0h7v3H0z" fill="${P.a2}"/></pattern>`
  return d ? `<defs>${d}</defs>` : ''
}

/** One burst's frames inside its rect `R` (x, y, w, h). `fig`: the presenter's box (for framegen). */
const burstSvg = (b: Burst, R: Rect, m: NvMode, p: string, fig?: Rect): string => {
  const P = pal(m)
  const [x, y, w, h] = R
  let s = ''
  if (b.kind === 'resolve') {
    s += fr(0, 0.15, box(x, y, w, h, `url(#${p}t8)`)) + fr(0.15, 0.13, box(x, y, w, h, `url(#${p}t4)`)) + fr(0.28, 0.11, box(x, y, w, h, `url(#${p}t2)`))
    s += fr(0.39, 0.06, box(x + 0.5, y + 0.5, w - 1, h - 1, 'none', ` stroke="${P.hot}" stroke-opacity=".8"`))
  } else if (b.kind === 'denoise') {
    s += fr(0, 0.42, box(x, y, w, h, P.a), 0.14)
    s += fr(0, 0.14, box(x, y, w, h, `url(#${p}n1)`)) + fr(0.14, 0.14, box(x, y, w, h, `url(#${p}n2)`)) + fr(0.28, 0.14, box(x, y, w, h, `url(#${p}n3)`))
  } else if (b.kind === 'tear') {
    const strips = [0.12, 0.3, 0.5, 0.68, 0.86].map((f, i) => box(x + 14 + unit(`${b.seed}|o${i}`) * 10, y + h * f - 1, Math.max(8, w - 38) * (0.5 + unit(`${b.seed}|w${i}`) * 0.5), 2, [P.a, P.hot, P.ray, P.a2, P.a][i] as string, ' fill-opacity=".75"')).join('')
    s += fr(0, 0.08, strips) + fr(0.08, 0.08, `<g transform="translate(12 0)">${strips}</g>`) + fr(0.16, 0.08, `<g transform="translate(-8 0)">${strips}</g>`)
    s += fr(0.05, 0.2, box(x + 4, y + h / 2, w - 8, 1, P.hot), 0.9)
  } else if (b.kind === 'scan') {
    const n = Math.max(2, Math.round(w / 16))
    s += `<g class="nvGs" style="--o:0s;--d:.38s;--n:${n};transform-origin:${r1(x)}px 0px">${box(x, y, w, h, `url(#${p}s)`)}</g>`
    s += fr(0.38, 0.08, box(x + 0.5, y + 0.5, w - 1, h - 1, 'none', ` stroke="${P.hot}"`))
  } else if (b.kind === 'framegen' && fig) {
    const [fx, fy, fw, fh] = fig
    const ghost = (dx: number) => `${box(fx + dx, fy, fw, fh, P.a, ` fill-opacity=".08" stroke="${P.ray}" stroke-dasharray="2 2"`)}`
    s += fr(0, 0.12, ghost(3)) + fr(0.12, 0.1, ghost(-2)) + fr(0, 0.3, `<text x="${r1(fx + 2)}" y="${r1(fy + fh - 2)}" font-family="monospace" font-size="6" fill="${P.ray}">GEN</text>`)
  } else if (b.kind === 'edge') {
    s += fr(0, 0.12, box(x, y, w, h, `url(#${p}e)`)) + fr(0.12, 0.12, box(x + 6, y, w - 6, h, `url(#${p}e)`)) + fr(0.24, 0.12, box(x - 4, y, w, h, `url(#${p}e)`), 0.6)
  }
  return s ? `<g data-nv="glitch" data-k="${b.kind}" style="--g:${pin(b.start)}">${s}</g>` : ''
}

/** Where a burst stands: a slice of a free rect (seeded), a run of the board's top or bottom edge, or the presenter's box. */
const placeOf = (b: Burst, rects: Rect[], edges: Rect[], fig?: Rect): Rect | undefined => {
  if (b.kind === 'framegen') return fig
  if (b.kind === 'edge') {
    const e = edges[Math.floor(unit(`${b.seed}|e`) * edges.length)]
    if (!e) return undefined
    const w = Math.min(e[2], 120 + unit(`${b.seed}|ew`) * 240)
    return [e[0] + unit(`${b.seed}|ex`) * Math.max(0, e[2] - w), e[1], w, e[3]]
  }
  const ok = rects.filter(r => r[2] >= 44 && r[3] >= 10)
  const r = ok[Math.floor(unit(`${b.seed}|r`) * ok.length)]
  if (!r) return undefined
  const w = Math.min(r[2] - 4, 150 + unit(`${b.seed}|w`) * 250)
  const h = Math.max(8, r[3] - 2)
  return [r[0] + 2 + unit(`${b.seed}|x`) * Math.max(0, r[2] - 4 - w), r[1] + 1 + unit(`${b.seed}|y`) * Math.max(0, r[3] - 2 - h), w, h]
}

/** The band's glitch bursts at `at` (KEYNOTE and RTX ON only): drawn from 0.6 s ago to 24 s ahead (at most 4), each pinned. */
export const bandGlitch = (m: NvMode, o: ExtraArgs): string => {
  if (o.surface !== 'band' || !o.stage || o.party || (m !== 'keynote' && m !== 'rtx')) return ''
  const working = Boolean(o.working)
  if (nvActDrawn(o.at, working)) return ''
  const bursts = glitchPlan(o.at - 600, o.at + GLITCH_AHEAD, glitchChance(working, o.ctxPct, m)).filter(b => !nvBusy(b.start, b.start + glitchMs(b.kind), working)).slice(0, GLITCH_MAX)
  if (!bursts.length) return ''
  const rects = detourRects(o.W, o.H, o.stage)
  const edges: Rect[] = [[16, 0.8, o.W - 32, 3], [16, o.H - 3.8, o.W - 32, 3]]
  const fig: Rect = [20, 36, 34, 40]
  const p = 'nvg'
  const drawn = bursts.map(b => ({ b, R: placeOf(b, rects, edges, fig) })).filter((x): x is { b: Burst; R: Rect } => Boolean(x.R))
  if (!drawn.length) return ''
  const body = drawn.map(({ b, R }) => burstSvg(b, R, m, p, fig)).join('')
  return `<g pointer-events="none" data-nv="glitches"><style>${CSS}</style>${defsFor(new Set(drawn.map(d => d.b.kind)), m, p)}${body}</g>`
}

/** A pane card's glitch bursts (its frame only): the header row's empty middle, the top and left edges, the header rule. */
export const paneGlitch = (m: NvMode, o: ExtraArgs): string => {
  if (o.surface !== 'pane' || !o.card || o.party || (m !== 'keynote' && m !== 'rtx') || o.W < 300) return ''
  const working = Boolean(o.working)
  const bursts = glitchPlan(o.at - 600, o.at + GLITCH_AHEAD, glitchChance(working, o.ctxPct, m, true), `nv-glitch-${o.card}`, ['resolve', 'denoise', 'edge', 'tear']).filter(b => !nvBusy(b.start, b.start + glitchMs(b.kind), working)).slice(0, GLITCH_MAX_CARD)
  if (!bursts.length) return ''
  const mid: Rect[] = o.W - 300 >= 60 ? [[150, 5, o.W - 300, 15]] : []
  // the tear runs along the header rule's channel (y 22-31: under the title, above the first row)
  const rule: Rect[] = [[14, 22, o.W - 28, 9]]
  const edges: Rect[] = [[12, 0.6, o.W - 24, 2.4], [0.6, 12, 2.4, Math.max(0, o.H - 24)]]
  const p = `nvg${o.card[0]}`
  const drawn = bursts.map(b => ({ b, R: b.kind === 'tear' ? placeOf({ ...b, kind: 'resolve' }, rule, edges) : b.kind === 'edge' ? placeOf(b, [], edges.slice(0, 1)) : placeOf(b, mid, edges) })).filter((x): x is { b: Burst; R: Rect } => Boolean(x.R))
  if (!drawn.length) return ''
  return `<g pointer-events="none" data-nv="glitches"><style>${CSS}</style>${defsFor(new Set(drawn.map(d => d.b.kind)), m, p)}${drawn.map(({ b, R }) => burstSvg(b, R, m, p)).join('')}</g>`
}

/** The job-start SURGE: a bus along R1 left to right and R2 right to left, 2.2 s from the job's start (KEYNOTE and RTX ON). */
export const startSurge = (m: NvMode, o: ExtraArgs): string => {
  const j = o.job?.at
  if (o.surface !== 'band' || !o.stage || o.party || j === undefined || (m !== 'keynote' && m !== 'rtx')) return ''
  if (o.at < j - 1000 || o.at >= j + ROUTE_MS || nvBusy(j, j + ROUTE_MS, true) || nvActDrawn(o.at, Boolean(o.working))) return ''
  const xr = o.W - 20
  const a = routeSvg({ id: `sa${j % 100000}`, start: j, kind: 'surge', hot: false, pts: [[20, R1], [xr, R1]] }, m)
  const b = routeSvg({ id: `sb${j % 100000}`, start: j + 150, kind: 'surge', hot: false, pts: [[xr, R2], [20, R2]] }, m)
  return `<g data-nv="trace" data-surge="start"><style>${TRACE_CSS}</style>${a}${b}</g>`
}

/** Everything this module draws for a panel (nvExtras adds it with one line): the bursts, and on the band the job-start surge. */
export const glitchLayer = (m: NvMode, o: ExtraArgs): string => (o.surface === 'band' ? `${startSurge(m, o)}${bandGlitch(m, o)}` : paneGlitch(m, o))
