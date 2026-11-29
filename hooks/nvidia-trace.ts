// NVIDIA (unofficial fan parody): ROUTING, the skin's signature (nvidia-look.md §3). Not Capri's random hairlines: orthogonal PCB
// routes with 45° mitres that run ONLY along the band's own channels (the rails between the text rows, the gutters at the
// edges) and dip into a free rectangle of the band (`freeRects` over its words) to cross the middle; a bus of three traces that
// draws on, glows hot, then cools back into the copper rail (it never retracts). Packets ride the rails while tools run.
// Horizontal travel only on the rails, vertical only in the gutters or inside a free rect: a route never crosses a number, a
// label or a chip (nvidia-trace.test.ts checks every segment at all five band-fit widths). Cheap at rest: the rails are static
// (drawn by the band's `rule` and `foot`), a route at rest comes about every 10 min, pinned and drawn ahead.
import { freeRects, wordsOf } from './stage/keep'
import type { BandStage, Rect } from './stage/keep'
import { perWindow } from './stage/director'
import { G0, R0, R1, R2, colX, colsIn, g3, pal, r1, unit } from './nvidia'
import type { NvMode } from './nvidia'
import { nvBusy, nvFeed, nvFxIn } from './nvidia-show'
import { nvActDrawn } from './nvidia-room'
import { pin } from './smooth'
import { netLabel, netLabelPath } from './nvidia-eggevents'

/** One route: 2.2 s, every keyframe a percent of it, pinned to its start (a redraw in the middle resumes it). */
export const ROUTE_MS = 2_200
/** Routes are drawn this far ahead (an idle band redraws once a minute). */
export const ROUTE_AHEAD = 75_000
/** The bus: three traces 2.5 px apart that bend together (one path stroked three times: lime 6.5, ground 3.6, lime 1.2). */
// phase 2B (bolder ROUTING): 8 px (was 6.5), a brighter glow, vias that flash as the head turns a corner
export const BUS_W = 8
export const TRACE_CSS = `
.nvR{animation:nvR 2.2s linear both}@keyframes nvR{0%{opacity:0}.1%,61%{opacity:1}100%{opacity:0}}
.nvR .nvRd,.nvR .nvRe,.nvR .nvRh,.nvR .nvRp,.nvR .nvRg,.nvR .nvRl{animation-delay:inherit;animation-duration:2.2s;animation-fill-mode:both;animation-timing-function:linear}
.nvRd{animation-name:nvRd}@keyframes nvRd{0%,11%{stroke-dashoffset:var(--L);stroke:var(--h)}34%,61%{stroke-dashoffset:0;stroke:var(--h)}82%,100%{stroke-dashoffset:0;stroke:var(--c)}}
.nvRe{animation-name:nvRe}@keyframes nvRe{0%,11%{stroke-dashoffset:var(--L)}34%,100%{stroke-dashoffset:0}}
.nvRh{animation-name:nvRh}@keyframes nvRh{0%,11%{stroke-dashoffset:var(--h0);opacity:1}33.9%{stroke-dashoffset:var(--h1);opacity:1}34%,100%{opacity:0}}
.nvRp{animation-name:nvRp}@keyframes nvRp{0%,4%,8%,12%{fill:var(--w)}2%,6%,10%{fill:var(--c)}13%,61%{fill:var(--h)}82%,100%{fill:var(--c)}}
.nvRl{animation-name:nvRl}@keyframes nvRl{0%,34%{opacity:0}36%,61%{opacity:1}74%,100%{opacity:0}}
.nvRg{animation-name:nvRg}@keyframes nvRg{0%,33.9%{opacity:0}34%,61%{opacity:.45}78%,100%{opacity:0}}
.nvRv{opacity:0;animation:nvRv .32s steps(2,end)}@keyframes nvRv{0%{opacity:1}100%{opacity:.4}}
.nvPv{animation:nvPv 1.6s steps(1) infinite}@keyframes nvPv{0%,12%{opacity:1}13%,100%{opacity:.3}}
.nvP{animation:nvP var(--pd,4s) steps(var(--ps,48)) infinite}@keyframes nvP{to{stroke-dashoffset:var(--pl)}}
@media (prefers-reduced-motion: reduce){.nvR,.nvRv,.nvP,.nvPv{display:none}}`

type Pt = [number, number]
export type Route = { id: string; start: number; pts: Pt[]; hot: boolean; kind: string }

const len = (pts: Pt[]): number => pts.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - (pts[i] as Pt)[0], p[1] - (pts[i] as Pt)[1]), 0)
const dOf = (pts: Pt[]): string => pts.map((p, i) => `${i ? 'L' : 'M'}${r1(p[0])} ${r1(p[1])}`).join('')

/** The task row's die box and the figure box: not words, but no route detours over them. */
const extraHoles = (stage: BandStage): Rect[] => {
  const pctX = stage.wide?.keep[0]?.[0] ?? stage.x1
  return [[16, 34, 44, 46], [60, 58, Math.max(0, pctX + 6 - 60), 22]]
}
/** The free rectangles a detour may dip into: inside the act span (never the header, never the readout column), around the
 *  band's words (each word box widened a quarter: the keep-out test measures generously) and the die and the figure. */
export const detourRects = (W: number, H: number, stage: BandStage): Rect[] => {
  const x2 = Math.min(stage.wide?.x2 ?? stage.x1, W - 20)
  const words = wordsOf(stage).map(([x, y, w, h]) => [x - 2, y, w * 1.25 + 8, h] as Rect)
  const holes = [...words, ...extraHoles(stage), [x2, 0, W, H] as Rect]
  const rows: Rect[] = [[62, 35, x2 - 62, 25], [20, 87, x2 - 20, 22]]
  const out: Rect[] = []
  for (const [x, y, w, h] of freeRects(W, H, holes, 4)) {
    for (const [rx, ry, rw, rh] of rows) {
      const a = Math.max(x, rx)
      const b = Math.max(y, ry)
      const c = Math.min(x + w, rx + rw)
      const d = Math.min(y + h, ry + rh)
      if (c - a >= 60 && d - b >= 12) out.push([a, b, c - a, d - b])
    }
  }
  return out
}
/**
 * A detour off a rail into the free rect `r`: leave the rail at 45°, run the rect's mid-line, rejoin at 45°. Every leg stays
 * inside the rect (the bus's half width in from its edges) or in the rail's own gap. Undefined when the rect does not touch
 * the rail closely enough or is too narrow.
 */
export const detour = (rail: number, r: Rect): Pt[] | undefined => {
  const [x, y, w, h] = r
  const m = BUS_W / 2 + 0.5
  const above = rail < y
  // the rect must start within 6 px of the rail's gap (R1 into the task row, R2 into the step row) or end at it (R2, task row)
  if (above ? y - rail > 6 : rail - (y + h) > 6) return undefined
  const ym = above ? Math.min(y + h - m, Math.max(y + m, y + h / 2)) : Math.max(y + m, Math.min(y + h - m, y + h / 2))
  const dy = Math.abs(ym - rail)
  const xa = x + m + 2
  const xb = x + w - m - 2
  if (xb - xa < 2 * dy + 24) return undefined
  return [[xa, rail], [xa + dy, ym], [xb - dy, ym], [xb, rail]]
}
/** A route along `rail` from xa to xb, dipping into up to `n` of the rects on the way (in x order, none overlapping). */
export const routeAlong = (rail: number, xa: number, xb: number, rects: Rect[], n: number, seed: string): Pt[] => {
  const lo = Math.min(xa, xb)
  const hi = Math.max(xa, xb)
  const cands = rects
    .map(r => ({ r, legs: detour(rail, r) }))
    .filter((c): c is { r: Rect; legs: Pt[] } => Boolean(c.legs) && (c.legs as Pt[])[0]![0] > lo + 4 && (c.legs as Pt[])[3]![0] < hi - 4)
    .sort((a, b) => unit(`${seed}|${a.r.join(',')}`) - unit(`${seed}|${b.r.join(',')}`))
  const picked: Pt[][] = []
  for (const c of cands) {
    if (picked.length >= n) break
    if (picked.some(p => !(c.legs[3]![0] < p[0]![0] - 6 || c.legs[0]![0] > p[3]![0] + 6))) continue
    picked.push(c.legs)
  }
  picked.sort((a, b) => a[0]![0] - b[0]![0])
  const pts: Pt[] = [[lo, rail]]
  for (const legs of picked) pts.push(...legs)
  pts.push([hi, rail])
  return xa <= xb ? pts : pts.reverse()
}

/** The chance of an ambient route in a 30 s window: one in ~75 s working (the review: was 2.5 min, too rare to see at a glance),
 *  ~10 min at rest, more at 85% / 95%; RTX ON 1.5x. */
export const routeChance = (working: boolean, ctxPct: number, m: NvMode): number => {
  const base = ctxPct >= 95 ? perWindow(0.6) : ctxPct >= 85 ? perWindow(0.9) : working ? perWindow(1.25) : perWindow(10)
  return Math.min(1, base * (m === 'rtx' ? 1.5 : 1))
}
/** The ambient route starts in [t0, t1): stateless, from the seed and the clock (as Capri's hackPlan). */
export const routePlan = (t0: number, t1: number, chance: number, seed = 'nv-route'): number[] => {
  const out: number[] = []
  for (let w = Math.floor(t0 / 30_000); w * 30_000 < t1; w++) {
    if (unit(`${seed}|${w}`) >= chance) continue
    const s = w * 30_000 + Math.floor(unit(`${seed}|${w}|t`) * 27_800)
    if (s >= t0 && s < t1) out.push(s)
  }
  return out
}

export type TraceArgs = { W: number; H: number; at: number; m: NvMode; working: boolean; ctxPct: number; stage: BandStage; party?: boolean; hasReadouts?: boolean }
/** Every route due on the band at `at` (started up to 2.2 s ago, or within the next 75 s): ambient, plus the events (a sub-agent
 *  spawned, a step done, the bus saturated, the fuse). At most 3, at most 3 starts a second; none while a fight or a big act owns
 *  the band; none while the cheer draws (the cheer lights its own). */
export const routesAt = (a: TraceArgs): Route[] => {
  if (a.party) return []
  const { W, at, m, stage } = a
  let rc: Rect[] | undefined
  const rects = (): Rect[] => (rc ??= detourRects(W, a.H, stage))
  const xr = W - 14
  const out: Route[] = []
  const hotCtx = a.ctxPct >= 85
  for (const s of routePlan(at - ROUTE_MS, at + ROUTE_AHEAD, routeChance(a.working, a.ctxPct, m))) {
    const rail = unit(`nvrr|${s}`) < 0.5 ? R1 : R2
    const span = Math.max(160, (xr - 20) * (0.45 + unit(`nvrs|${s}`) * 0.5))
    const xa = 20 + unit(`nvrx|${s}`) * Math.max(0, xr - 20 - span)
    const flip = unit(`nvrd|${s}`) < 0.4
    const pts = routeAlong(rail, flip ? xa + span : xa, flip ? xa : xa + span, rects(), a.working ? 3 : 1, `nvr${s}`)
    out.push({ id: `a${s % 100000}`, start: s, pts, hot: hotCtx, kind: 'ambient' })
  }
  const wk = stage.wide?.keep ?? []
  const pctX = wk[0]?.[0] ?? W * 0.6
  const crewX = wk[1] ? wk[1][0] + 10 : W - 60
  for (const e of nvFxIn(at - ROUTE_MS, at + 1)) {
    const id = `${e.kind[0]}${e.at % 100000}`
    if (e.kind === 'spawn') {
      const x = Math.min(xr - 6, Math.max(80, crewX))
      out.push({ id, start: e.at, kind: 'spawn', hot: hotCtx, pts: [[G1X, R2], [x, R2], [x, R2 + 3.5]] })
    } else if (e.kind === 'step') {
      const pct = Math.max(0, Math.min(100, nvFeed().pct))
      const cols = colsIn(Math.max(0, pctX - 6 - 64 - 8))
      const lit = Math.max(1, Math.floor((pct / 100) * cols))
      const fx = 68 + colX(lit - 1) + 1.5
      const px = 25 + Math.min(15, e.data?.i ?? 0) * 13
      out.push({ id, start: e.at, kind: 'step', hot: hotCtx, pts: [[fx, 79.5], [fx, R2], [px, R2], [px, 91]] })
    } else if (e.kind === 'done') {
      // phase 2B: the job's end SURGES along both buses, right to left on R1 and left to right on R2
      out.push({ id: `${id}a`, start: e.at, kind: 'surge', hot: false, pts: [[xr - 6, R1], [20, R1]] })
      out.push({ id: `${id}b`, start: e.at + 150, kind: 'surge', hot: false, pts: [[20, R2], [xr - 6, R2]] })
    } else if (e.kind === 'saturated') {
      out.push({ id: `${id}a`, start: e.at, kind: 'saturated', hot: hotCtx, pts: [[20, R1], [xr - 6, R1]] })
      out.push({ id: `${id}b`, start: e.at, kind: 'saturated', hot: hotCtx, pts: [[xr - 6, R2], [20, R2]] })
    } else if (e.kind === 'throttle' || e.kind === 'route' || e.kind === 'hot') {
      out.push({ id, start: e.at, kind: e.kind, hot: true, pts: routeAlong(R1, 20, xr - 6, rects(), 2, `nve${e.at}`) })
    }
  }
  // the limits: 3 starts a second, 3 drawn, none while a fight or a big act owns the band
  const kept: Route[] = []
  for (const r of out.sort((p, q) => p.start - q.start)) {
    if (kept.length >= 3) break
    if (kept.filter(k => Math.abs(k.start - r.start) < 1000).length >= 3) continue
    if (nvBusy(r.start, r.start + ROUTE_MS, a.working)) continue
    kept.push(r)
  }
  return kept
}
const G1X = 57.5

/** One route drawn: the bus (three strokes of one path, drawn on with a dash), the white-hot head, the end pads, the underglow. */
/** M3 (phase 2A eggs): the bus's net name, silkscreened on its first long straight run while it glows (a dark plate, lime cells:
 *  paths only, inside the bus's own keep-out box). */
const busLabel = (r: Route, m: NvMode): string => {
  const label = netLabel(r.id, r.start)
  const w = label.length * 4 + 4
  for (let i = 0; i + 1 < r.pts.length; i++) {
    const [ax, ay] = r.pts[i] as Pt
    const [bx, by] = r.pts[i + 1] as Pt
    if (Math.abs(ay - by) > 0.01 || Math.abs(bx - ax) < w + 16) continue
    const x = Math.min(ax, bx) + 8
    return `<g class="nvRl"><rect x="${r1(x - 2)}" y="${r1(ay - 3)}" width="${w}" height="6" fill="${pal(m).ink}"/><path d="${netLabelPath(label, x, ay - 2.5)}" fill="${pal(m).a2}"/></g>`
  }
  return ''
}
export const routeSvg = (r: Route, m: NvMode): string => {
  const P = pal(m)
  const L = Math.ceil(len(r.pts)) + 2
  const d = dOf(r.pts)
  const hot = r.hot ? P.warn : P.a
  const [x0, y0] = r.pts[0] as Pt
  const [x1, y1] = r.pts[r.pts.length - 1] as Pt
  // a stub (the last leg off the rail) is a single trace: it reaches toward a figure or a pad, never a bus
  const single = r.kind === 'spawn' || r.kind === 'step'
  const wOuter = single ? 1.6 : BUS_W
  const pad = (x: number, y: number) => `<circle class="nvRp" data-nvt="pad" cx="${r1(x)}" cy="${r1(y)}" r="2.4"/>`
  const layers = single
    ? `<path class="nvRd" data-nvt="route" d="${d}" fill="none" stroke-width="1.6" stroke-dasharray="${L} ${L}"/>`
    : `<path class="nvRd" data-nvt="route" d="${d}" fill="none" stroke-width="${BUS_W}" stroke-linejoin="round" stroke-dasharray="${L} ${L}"/><path class="nvRe" d="${d}" fill="none" stroke="${P.tile}" stroke-width="4.2" stroke-linejoin="round" stroke-dasharray="${L} ${L}"/><path class="nvRd" d="${d}" fill="none" stroke-width="1.6" stroke-linejoin="round" stroke-dasharray="${L} ${L}"/>`
  const glow = single ? '' : `<path class="nvRg" data-nvt="glow" d="${d}" fill="none" stroke="${hot}" stroke-width="${BUS_W}" stroke-linejoin="round" opacity="0"/>`
  const head = `<path class="nvRh" d="${d}" fill="none" stroke="${P.hot}" stroke-width="${single ? 2.2 : 4}" stroke-dasharray="8 ${L + 8}" stroke-dashoffset="8"/>`
  // the vias where the route turns flash white-hot as the head passes (the head runs from 11% to 34% of the 2.2 s)
  let run = 0
  let vias = ''
  for (let i = 1; i < r.pts.length - 1; i++) {
    run += Math.hypot((r.pts[i] as Pt)[0] - (r.pts[i - 1] as Pt)[0], (r.pts[i] as Pt)[1] - (r.pts[i - 1] as Pt)[1])
    const [vx, vy] = r.pts[i] as Pt
    vias += `<circle class="nvRv" data-nvt="pad" cx="${r1(vx)}" cy="${r1(vy)}" r="${single ? 2 : 3}" fill="${P.hot}" style="animation-delay:calc(${pin(r.start)} + ${(0.242 + (run / Math.max(1, L)) * 0.504).toFixed(3)}s)"/>`
  }
  return `<g class="nvR" data-nv="route" data-k="${r.kind}" style="animation-delay:calc(${pin(r.start)} + 0s);--L:${L}px;--h0:6px;--h1:${6 - L}px;--h:${hot};--c:${P.copper};--w:${P.hot}" pointer-events="none" data-w="${wOuter}">${glow}${layers}${head}${single ? '' : busLabel(r, m)}${pad(x0, y0)}${pad(x1, y1)}</g>${vias}`
}

/** The rails a packet rides, by tools in flight: 0 (thinking) R1 slow; 1 R1; 2 + R2 back; 3 + R0 and the gutters; 4+ every rail,
 *  two packets each (BUS SATURATED). Speed by burn a minute: under 2 k a lap in 6 s, 2-10 k 4 s, over 10 k 2.5 s. */
export const packets = (W: number, H: number, m: NvMode, o: { inFlight: number; burn: number; ctxPct: number }): string => {
  const P = pal(m)
  const n = o.inFlight
  const lap = n === 0 ? 8 : o.burn > 10_000 ? 2.5 : o.burn >= 2_000 ? 4 : 6
  const col = o.ctxPct >= 95 ? P.alert : o.ctxPct >= 85 ? P.warn : P.a
  // phase 2B: more packets while tools run (2 a rail from two tools, 3 from four)
  const k = n >= 4 ? 3 : n >= 2 ? 2 : 1
  const rails: [string, number, boolean][] = [[`M14 ${R1}H${W - 14}`, W - 28, false]]
  if (n >= 2) rails.push([`M${W - 14} ${R2}H14`, W - 28, true])
  if (n >= 3) rails.push([`M14 ${R0}H${W - 14}`, W - 28, false], [`M${G0} 14V${H - 14}`, H - 28, false], [`M${r1(g3(W))} ${H - 20}V14`, H - 34, false])
  let s = ''
  rails.forEach(([d, L, back], i) => {
    const per = L / k
    const dur = (lap * (L / Math.max(1, W - 28))) / k
    const steps = Math.max(4, Math.round(dur * 12))
    const ph = (unit(`nvpk|${i}`) * dur).toFixed(2)
    const st = (shift: number) => `--pl:${r1(shift - per)}px;--pd:${dur.toFixed(2)}s;--ps:${steps};animation-delay:-${ph}s`
    // the review: a fading trail behind each packet (the same rail, the same width), so the traffic reads at a glance; RTX ON's
    // packets carry a ray-traced head
    s += `<path class="nvP" d="${d}" fill="none" stroke="${col}" stroke-opacity=".35" stroke-width="2.4" stroke-dasharray="18 ${r1(per - 18)}" stroke-dashoffset="18" style="${st(18)}"/>`
    s += `<path class="nvP" data-nvt="packet" d="${d}" fill="none" stroke="${col}" stroke-width="2.4" stroke-dasharray="6 ${r1(per - 6)}" style="${st(0)}"/>`
    s += `<path class="nvP" d="${d}" fill="none" stroke="${m === 'rtx' ? P.ray : P.hot}" stroke-width="2.4" stroke-dasharray="2 ${r1(per - 2)}" stroke-dashoffset="-4" style="${st(-4)}"/>`
    // phase 2B: branch points on the horizontal rails, vias that blink as traffic passes (stepped, seeded)
    const hy = /^M[\d.]+ ([\d.]+)H/.exec(d)?.[1]
    if (hy) for (let b = 0; b < 4; b++) s += `<circle class="nvPv" data-nvt="pad" cx="${r1(30 + unit(`nvbr|${i}|${b}`) * (W - 60))}" cy="${hy}" r="1.8" fill="${P.hot}" style="animation-delay:-${(unit(`nvbd|${i}|${b}`) * 1.6).toFixed(2)}s"/>`
    void back
  })
  return `<g data-nv="packets" pointer-events="none">${s}</g>`
}
/** The fuse (95%+): R1 breaks and stays a red dashed 20 px gap until the context drops. */
export const fuse = (W: number, m: NvMode): string => {
  const P = pal(m)
  const x = Math.round(W * 0.62)
  return `<g data-nv="fuse"><path d="M${x} ${R1}h20" stroke="${P.tile}" stroke-width="3"/><path data-nvt="fuse" d="M${x} ${R1}H${x + 20}" stroke="${P.alert}" stroke-width="1.4" stroke-dasharray="3 2"/></g>`
}

/** The whole ROUTING layer on the band at `at`: packets while working, the due routes, the fuse at 95%. */
export const traceLayer = (a: TraceArgs): string => {
  const f = nvFeed()
  // phase 2B: an act drawn ahead of its start (a fight's pre-roll) also hushes the packets and the ambient routes (nvidia-room.ts)
  const hush = nvBusy(a.at, a.at + 1, a.working) || nvActDrawn(a.at, a.working)
  let s = ''
  if (a.working && !hush && !a.party) s += packets(a.W, a.H, a.m, { inFlight: f.inFlight, burn: f.burn, ctxPct: a.ctxPct })
  for (const r of routesAt(a)) if (!hush || r.kind !== 'ambient') s += routeSvg(r, a.m)
  if (a.ctxPct >= 95) s += fuse(a.W, a.m)
  return s ? `<g data-nv="trace"><style>${TRACE_CSS}</style>${s}</g>` : ''
}

// ---------------------------------------------------------------- the keep-out test's reader
export type Seg = { x0: number; y0: number; x1: number; y1: number; w: number; what: string }
/** Every trace segment drawn in `svg` (paths marked `data-nvt`), with its stroke width: what the keep-out test boxes up. */
export const traceSegs = (svg: string): Seg[] => {
  const out: Seg[] = []
  for (const m of svg.matchAll(/<(path|circle)\b([^>]*\bdata-nvt="([^"]+)"[^>]*)\/?>/g)) {
    const at = m[2] as string
    const what = m[3] as string
    if (m[1] === 'circle') {
      const n = (k: string) => Number(new RegExp(`\\b${k}="([-\\d.]+)"`).exec(at)?.[1] ?? 0)
      const cx = n('cx')
      const cy = n('cy')
      const rr = n('r')
      out.push({ x0: cx - rr, y0: cy - rr, x1: cx + rr, y1: cy + rr, w: 0, what })
      continue
    }
    const d = /\bd="([^"]+)"/.exec(at)?.[1] ?? ''
    const w = Number(/\bstroke-width="([\d.]+)"/.exec(at)?.[1] ?? 1)
    let x = 0
    let y = 0
    for (const c of d.matchAll(/([MLHV])\s*(-?[\d.]+)(?:[\s,]+(-?[\d.]+))?/g)) {
      const k = c[1]
      const a = Number(c[2])
      const b = Number(c[3])
      const nx = k === 'H' ? a : k === 'V' ? x : a
      const ny = k === 'H' ? y : k === 'V' ? a : b
      if (k !== 'M') out.push({ x0: Math.min(x, nx), y0: Math.min(y, ny), x1: Math.max(x, nx), y1: Math.max(y, ny), w, what })
      x = nx
      y = ny
    }
  }
  return out
}
/** A segment's box: its stroke's half width plus `margin` on every side (x, y, w, h). */
export const segBox = (s: Seg, margin = 2): Rect => {
  const e = s.w / 2 + margin
  return [s.x0 - e, s.y0 - e, s.x1 - s.x0 + 2 * e, s.y1 - s.y0 + 2 * e]
}
