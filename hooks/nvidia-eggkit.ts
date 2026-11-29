// NVIDIA (unofficial fan parody): the drawing kit every egg act is built from (phase 2A). One `Kit` a call: the act (stage/
// timeline), the band LANE it plays in (stage/keep.ts: right of the task title and its chip, under the header, above the tip line,
// clipped MINUS every word the band hands it, so nothing is ever drawn over a number, a label or a chip), and a few props drawn in
// code (a stamp, a caption slide, a speech bubble, a crate label, the till printer, an oven, a clock...). The pane side: the
// KEYNOTE card's MEME SLIDE (it takes over the slide for the act's length) and small plates for YOUR SILICON and AI FACTORY.
// Content rules (NVIDIA-CREW.md): real people only as costume caricatures; their words only as verified quotes (in the egg rows);
// the trench coat is faceless; no real logos; no real prices.
import type { Sprite } from './cast'
import { D, DIN, M, T, dinW, monoW, pal, sansW } from './nvidia'
import type { NvMode } from './nvidia'
import { Act, r1 } from './stage/timeline'
import { allHoles, keepClip, laneIn, wordsOf } from './stage/keep'
import type { BandStage, Rect } from './stage/keep'
import { esc } from './stage/budget'
import * as fx from './stage/fx'

export type P = ReturnType<typeof pal>
/** Where a band act plays: x, y, w, h; `gy` the floor its cast stands on; `sc` the cast's scale (46-row figures). */
export type Lane = { x: number; y: number; w: number; h: number; gy: number; sc: number }
/** The band's floor for an act: above the tip line (y 110), so the tip and the totals under it are never behind a figure. */
export const NV_FLOOR = 110
export const LANE_TALL = 240
export const LANE_LOW = 180
export const LANE_MAX = 460
const clamp = (v: number, a: number, b: number): number => Math.max(a, Math.min(b, v))
/**
 * The band's lane for an egg: TALL (the header rule to the floor, right of the title and the Tasks chip: a wide band) or LOW
 * (under the title row, y 63 down, right of the step pips: 750-900 px). Undefined when neither fits (600 px and under): the act's
 * pane side still plays.
 */
export const eggLane = (stage: BandStage): Lane | undefined => {
  const holes = allHoles(stage)
  const x1 = Math.max(0, stage.x1 - 8)
  const l = laneIn([8, 34, x1, NV_FLOOR - 34], holes, LANE_TALL) ?? laneIn([8, 63, x1, NV_FLOOR - 63], holes, LANE_LOW)
  if (!l) return undefined
  const w = Math.min(LANE_MAX, l[2])
  return { x: l[0], y: l[1], w, h: l[3], gy: NV_FLOOR - 1, sc: r1(clamp((l[3] - 6) / 46, 0.85, 1.5)) }
}
/** The clip a band act draws in: its lane minus every word of the band (holes, the title, the prose), padded 2 px. */
export const laneClip = (id: string, lane: Lane, stage: BandStage): string => keepClip(id, [lane.x, lane.y, lane.w, lane.h], wordsOf(stage).map(([x, y, w, h]) => [x - 2, y - 1, w + 4, h + 2] as Rect))

/** One act's tools. Build pieces with the helpers, then `done(body)`; `still` collects what the reduced-motion frame shows. */
export class Kit {
  readonly act: Act
  readonly P: P
  still = ''
  /** Markup over the hero's figure box (x 18-56, y 36-78: no words there), outside the lane's clip. */
  fig = ''
  private rimmed = false
  /** A 1 px silver rim round a dark figure (the faceless coat reads on the dark board): a filter, inside this act only. */
  rim(svg: string): string { this.rimmed = true; return `<g filter="url(#${this.act.p}rim)">${svg}</g>` }
  constructor(readonly id: string, readonly ms: number, readonly start: number, readonly W: number, readonly H: number, readonly m: NvMode, readonly L: Lane) {
    this.act = new Act({ id, ms, at: start, W, H, K: 6 })
    this.P = pal(m)
  }
  /** x at a fraction of the lane. */
  x(f: number): number { return r1(this.L.x + this.L.w * f) }
  get sc(): number { return this.L.sc }
  /** A pose (cut once). */
  cast(key: string, sp: Sprite, ax = 0.5): this { if (!this.act.bank.has(key)) this.act.cast(key, sp, ax); return this }
  /** The y of a pose's centre when it stands on the floor at scale `sc`. */
  cy(sp: Sprite, sc = this.sc): number { return r1(this.L.gy - (sp.rows.length * sc) / 2) }
  /** A figure that walks in from off the lane's edge to `xf` (walk frames swap every .16 s), then holds its poses `then`. */
  walk(name: string, frames: [string, Sprite][], xf: number, t0: number, t1: number, then: [number, number, string, Sprite][], o: { from?: 'l' | 'r'; dir?: 1 | -1; sc?: number; still?: boolean } = {}): string {
    const sc = o.sc ?? this.sc
    for (const [k, sp] of frames) this.cast(k, sp)
    for (const [, , k, sp] of then) this.cast(k, sp)
    const from = o.from ?? 'r'
    const dir = o.dir ?? (from === 'r' ? -1 : 1)
    const x0 = from === 'r' ? this.L.x + this.L.w + 30 : this.L.x - 30
    const x1 = this.x(xf)
    const segs: [number, number, string, (1 | -1)?][] = []
    const step = 0.16
    for (let t = t0, i = 0; t < t1 - 1e-6; t += step, i++) segs.push([r1(t), r1(Math.min(t1, t + step)), (frames[i % frames.length] as [string, Sprite])[0], dir])
    if (t0 > 0) segs.unshift([0, t0, (frames[0] as [string, Sprite])[0], dir])
    for (const [a, b, k] of then) segs.push([a, b, k, dir])
    const sp0 = (frames[0] as [string, Sprite])[1]
    const y = this.cy(sp0, sc)
    const last = then[then.length - 1]
    if (o.still !== false && last) this.still += this.act.still(last[2], x1, this.cy(last[3], sc), dir, sc)
    // each pose stands on the floor: the actor's y is the walk frame's centre; poses of other heights are drawn by their own centre
    // (frames.ts anchors at the pose's vertical centre), so the path keeps the feet on the floor through the walk
    return this.act.actor(name, segs, [[0, x0, y], [t0, x0, y], [t1, x1, y], [this.ms / 1000, x1, y]], { sc })
  }
  /** A figure standing at `xf` through its poses. */
  stand(name: string, poses: [number, number, string, Sprite][], xf: number, o: { dir?: 1 | -1; sc?: number; still?: boolean } = {}): string {
    const sc = o.sc ?? this.sc
    for (const [, , k, sp] of poses) this.cast(k, sp)
    const dir = o.dir ?? 1
    const x = this.x(xf)
    let out = ''
    for (const [a, b, k, sp] of poses) out += this.act.on(this.act.still(k, x, this.cy(sp, sc), dir, sc), a, b)
    const last = poses[poses.length - 1]
    if (o.still !== false && last) this.still += this.act.still(last[2], x, this.cy(last[3], sc), dir, sc)
    return out
  }
  /** A prop pose standing on the floor at `xf` (shown t0-t1, popping in). */
  prop(key: string, sp: Sprite, xf: number, t0: number, t1: number, o: { sc?: number; dy?: number; still?: boolean; fade?: number } = {}): string {
    this.cast(key, sp)
    const sc = o.sc ?? this.sc
    const svg = this.act.still(key, this.x(xf), this.cy(sp, sc) + (o.dy ?? 0), 1, sc)
    if (o.still) this.still += svg
    return this.act.on(svg, t0, t1, { fade: o.fade ?? 0.12 })
  }
  /** Any markup shown t0-t1 (faded). */
  show(svg: string, t0: number, t1: number, o: { fade?: number; still?: boolean } = {}): string {
    if (o.still) this.still += svg
    return this.act.on(svg, t0, t1, { fade: o.fade ?? 0.12 })
  }
  /** A caption slide (a tiny black slide with a lime underline, DIN, white): at the lane's top, centred at `xf`. */
  cap(text: string, t0: number, t1: number, o: { xf?: number; y?: number; size?: number; color?: string; still?: boolean } = {}): string {
    // the low lane (under the title row) starts at y 63: its captions sit at its very top, at most 11 px, clear of the R2 rail
    const low = this.L.y >= 60
    const size = Math.min(o.size ?? 12, low ? 11 : 99, this.fitSize(text, o.size ?? 12))
    const svg = capPlate(text, this.x(o.xf ?? 0.5), o.y ?? (low ? this.L.y : this.L.y + 3), this.P, size, o.color)
    if (o.still) this.still += svg
    return this.act.on(svg, t0, t1, { fade: 0.1 })
  }
  /** The largest DIN size (to 8) a caption fits the lane at. */
  fitSize(text: string, size: number): number { let s = size; while (s > 8 && dinW(text, s, 0.8) + 18 > this.L.w - 8) s -= 0.5; return s }
  /** A speech bubble over `xf` (a short verified quote or a 1-3 word sound only: the egg rows hold the words). */
  bubble(text: string, xf: number, t0: number, t1: number, o: { y?: number; still?: boolean } = {}): string {
    const svg = bubble(text, this.x(xf), o.y ?? this.L.gy - 46 * this.sc - 4, this.P, this.L)
    if (o.still) this.still += svg
    return this.act.on(svg, t0, t1, { fade: 0.08 })
  }
  /** An outlined stamp that slams down at `t` (alert red, or done green) centred at (`xf`, y). */
  stamp(text: string, xf: number, y: number, t: number, t1: number, o: { ok?: boolean; size?: number; still?: boolean; rot?: number } = {}): string {
    const svg = stampSvg(text, this.x(xf), y, o.ok ? this.P.done : this.P.alert, o.size ?? 12, o.rot ?? -6)
    if (o.still) this.still += svg
    return this.act.slam(svg, t, t1)
  }
  /** A Jensen-math footnote (mono 7, the skin's own jokes): at the lane's bottom-left. Never on a real number. */
  foot(text: string, t0: number, t1: number, o: { still?: boolean } = {}): string {
    const svg = M(this.L.x + 4, this.L.gy - 2, text, 7, this.P.sub)
    if (o.still) this.still += svg
    return this.act.on(svg, t0, t1, { fade: 0.1 })
  }
  /** The light dim inside the lane (.35: the rails and the die read through it). */
  scrim(): string {
    return this.act.on(`<rect x="${this.L.x}" y="${this.L.y}" width="${this.L.w}" height="${this.L.h}" fill="${this.P.bg}"/>`, 0, this.ms / 1000 - 0.05, { fade: 0.2, op: 0.62 })
  }
  /** The act as one band layer, clipped to its lane minus the band's words. */
  done(body: string, stage: BandStage, egg: string): string {
    const cid = `${this.act.p}w`
    const rimDef = this.rimmed ? `<filter id="${this.act.p}rim" x="-20%" y="-20%" width="140%" height="140%"><feMorphology in="SourceAlpha" operator="dilate" radius="1" result="d"/><feFlood flood-color="#9AA3A8"/><feComposite in2="d" operator="in" result="o"/><feMerge><feMergeNode in="o"/><feMergeNode in="SourceGraphic"/></feMerge></filter>` : ''
    const fig = this.fig ? `<g data-egg="${egg}-fig" clip-path="url(#${cid}f)">${this.fig}</g>` : ''
    const figClip = this.fig ? `<clipPath id="${cid}f"><rect x="18" y="36" width="38" height="42"/></clipPath>` : ''
    return this.act.done(`<defs>${laneClip(cid, this.L, stage)}${figClip}${rimDef}</defs><g data-egg="${egg}" clip-path="url(#${cid})">${this.scrim()}${body}</g>${fig}`, `<g data-egg="${egg}" clip-path="url(#${cid})">${this.still}</g>`)
  }
}
/** A kit for a band act, or undefined when the band has no lane for it. */
export const bandKit = (id: string, o: { W: number; H: number; start: number; m: NvMode; stage?: BandStage }, ms: number): Kit | undefined => {
  const L = o.stage ? eggLane(o.stage) : undefined
  return L ? new Kit(id, ms, o.start, o.W, o.H, o.m, L) : undefined
}

// ---------------------------------------------------------------- props drawn in code
/** A caption slide centred at x, top y. */
export const capPlate = (text: string, cx: number, y: number, P: P, size = 12, color?: string): string => {
  const w = dinW(text, size, 0.8) + 18
  const h = size + 9
  const x = cx - w / 2
  return `<g data-nv="cap"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${h}" rx="2" fill="#000000" stroke="${P.line}"/><rect x="${r1(x + 9)}" y="${r1(y + h - 3)}" width="${r1(Math.min(40, w - 18))}" height="1.5" fill="${P.a}"/>${D(x + 9, y + size + 1.5, text, size, color ?? '#FFFFFF', 'letter-spacing=".8"')}</g>`
}
/** A speech bubble above (cx, bottom y), kept inside the lane. */
export const bubble = (text: string, cx: number, by: number, P: P, L: Lane): string => {
  const size = 9.5
  const w = sansW(text, size, 0, true) + 14
  // beside the speaker's head (to its right, or its left near the lane's right edge), never on it
  const right = cx + 10 + w <= L.x + L.w - 2
  const x = clamp(right ? cx + 10 : cx - 10 - w, L.x + 2, L.x + L.w - w - 2)
  const y = Math.max(L.y + 1, by - 17)
  const tx = right ? x + 6 : x + w - 9
  return `<g data-nv="bubble"><path d="M${r1(x + 2)} ${r1(y)}h${r1(w - 4)}q2 0 2 2v10q0 2 -2 2H${r1(tx + 3)}l-3 4l-1 -4H${r1(x + 2)}q-2 0 -2 -2v-10q0 -2 2 -2z" fill="#F1F5EC" stroke="#050705" stroke-width=".8"/>${T(x + 7, y + 10.5, text, size, '#050705', '', 700)}</g>`
}
/** An outlined customs stamp (DIN, letter-spaced), centred at (cx, cy), tilted. */
export const stampSvg = (text: string, cx: number, cy: number, color: string, size = 12, rot = -6): string => {
  const w = dinW(text, size, 1.4) + 14
  const h = size + 8
  return `<g data-nv="stamp" transform="translate(${r1(cx)} ${r1(cy)}) rotate(${rot})"><rect x="${r1(-w / 2)}" y="${r1(-h / 2)}" width="${r1(w)}" height="${h}" rx="2" fill="#050705" fill-opacity=".85" stroke="${color}" stroke-width="1.6"/><rect x="${r1(-w / 2 + 2.5)}" y="${r1(-h / 2 + 2.5)}" width="${r1(w - 5)}" height="${h - 5}" rx="1" fill="none" stroke="${color}" stroke-width=".6"/>${D(-w / 2 + 7, size / 2 - 1, text, size, color, 'letter-spacing="1.4"')}</g>`
}
/** The till printer and its receipt tape (zigzag top edge), `lines` printed upward; the tape is `h` tall above the printer at (x, floor). */
export const receiptSvg = (x: number, gy: number, lines: string[], P: P, w = 112): { printer: string; tape: string; h: number } => {
  const lh = 10
  const h = lines.length * lh + 10
  const top = gy - 12 - h
  let zz = `M${r1(x)} ${r1(top + 3)}`
  for (let i = 0; i < w / 6; i++) zz += `l3 -3l3 3`
  const tape = `<path d="${zz}V${r1(gy - 10)}H${r1(x)}z" fill="#F4F1E6"/>${lines.map((l, i) => M(x + 5, top + 12 + i * lh, l, 8, '#1B2317')).join('')}`
  const printer = `<rect x="${r1(x - 6)}" y="${r1(gy - 12)}" width="${w + 12}" height="11" rx="2" fill="#16191A" stroke="${P.gold}"/><rect x="${r1(x - 2)}" y="${r1(gy - 10)}" width="${w + 4}" height="2" fill="#050705"/><circle cx="${r1(x + w)}" cy="${r1(gy - 4)}" r="1.6" fill="${P.a}"/>`
  return { printer, tape, h }
}
/** "████" bars (no number: Jensen math). */
export const bars = (n: number): string => '█'.repeat(n)
/** An oven: a box with a glowing window, a dial and a door; `open` swings the door down. */
export const ovenSvg = (x: number, gy: number, P: P, o: { open?: boolean; glow?: boolean; s?: number } = {}): string => {
  const s = o.s ?? 1
  const w = 44 * s
  const h = 34 * s
  const y = gy - h
  const door = o.open
    ? `<path d="M${r1(x + 3 * s)} ${r1(gy - 2 * s)}l${r1(-6 * s)} ${r1(2 * s)}h${r1(w)}l${r1(6 * s)} ${r1(-2 * s)}z" fill="#2A2F2C" stroke="${P.silver}" stroke-width=".7"/>`
    : `<rect x="${r1(x + 4 * s)}" y="${r1(y + 10 * s)}" width="${r1(w - 8 * s)}" height="${r1(h - 14 * s)}" rx="1.5" fill="${o.glow ? '#FFB627' : '#1B1F1C'}" fill-opacity="${o.glow ? 0.55 : 1}" stroke="${P.silver}" stroke-width=".8"/>`
  return `<g data-nv="oven"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="2" fill="#3A403C" stroke="${P.silver}" stroke-width=".8"/><rect x="${r1(x + 2 * s)}" y="${r1(y + 2 * s)}" width="${r1(w - 4 * s)}" height="${r1(6 * s)}" fill="#262B28"/><circle cx="${r1(x + w - 7 * s)}" cy="${r1(y + 5 * s)}" r="${r1(2 * s)}" fill="#9AA3A8"/><circle cx="${r1(x + w - 14 * s)}" cy="${r1(y + 5 * s)}" r="${r1(2 * s)}" fill="#9AA3A8"/>${door}</g>`
}
/** A spatula bouquet in a jar (colourful heads). */
export const spatulasSvg = (x: number, gy: number): string => {
  const cols = ['#FF5B4A', '#FFB627', '#76B900', '#7FE7FF', '#C9A7FF']
  let s = ''
  cols.forEach((c, i) => {
    const a = -16 + i * 8
    s += `<g transform="translate(${r1(x + 10)} ${r1(gy - 16)}) rotate(${a})"><rect x="-.6" y="-20" width="1.2" height="16" fill="#C8B79A"/><rect x="-3" y="-27" width="6" height="8" rx="1.5" fill="${c}"/></g>`
  })
  return `<g data-nv="spatulas">${s}<path d="M${r1(x + 2)} ${r1(gy - 16)}h16l-2 16h-12z" fill="#7FE7FF" fill-opacity=".35" stroke="#B4F03C" stroke-width=".7"/></g>`
}
/** A 16-pin power plug glowing in a tint (no flame: a cartoon glow, never a safety claim). */
export const plugSvg = (x: number, y: number, tint: string): string =>
  `<g data-nv="plug"><rect x="${r1(x)}" y="${r1(y)}" width="14" height="9" rx="1.5" fill="#16191A" stroke="${tint}" stroke-width="1.2"/>${[0, 1, 2, 3].map(i => `<rect x="${r1(x + 2 + i * 3)}" y="${r1(y + 2)}" width="2" height="2" fill="${tint}"/><rect x="${r1(x + 2 + i * 3)}" y="${r1(y + 5)}" width="2" height="2" fill="${tint}"/>`).join('')}<path d="M${r1(x + 14)} ${r1(y + 4.5)}h10" stroke="#16191A" stroke-width="3"/></g>`
/** A desk clock face reading `label` under it (the hands never move; the seconds hand twitches in the act). */
export const clockSvg = (cx: number, cy: number, r: number, P: P): { face: string; hand: string } => ({
  face: `<g data-nv="clock"><circle cx="${r1(cx)}" cy="${r1(cy)}" r="${r}" fill="#F1F5EC" stroke="${P.gold}" stroke-width="2"/><path d="M${r1(cx)} ${r1(cy)}v${r1(-r * 0.6)}M${r1(cx)} ${r1(cy)}h${r1(r * 0.45)}" stroke="#050705" stroke-width="1.6"/></g>`,
  hand: `<path d="M${r1(cx)} ${r1(cy)}v${r1(-r * 0.85)}" stroke="${P.alert}" stroke-width=".8"/>`,
})
/** A cardboard server (a brown box with a drawn-on front: the "dummy server"). */
export const cardboardSvg = (x: number, gy: number, w = 34, h = 18): string =>
  `<g data-nv="cardboard"><rect x="${r1(x)}" y="${r1(gy - h)}" width="${w}" height="${h}" fill="#B98A52" stroke="#6E4E2A"/><path d="M${r1(x + 4)} ${r1(gy - h + 5)}h${w - 8}M${r1(x + 4)} ${r1(gy - h + 10)}h${w - 8}" stroke="#3A2A16" stroke-width="1.2" stroke-dasharray="2 2"/><circle cx="${r1(x + w - 5)}" cy="${r1(gy - 4)}" r="1.4" fill="#3A2A16"/></g>`
/** A sticky label on a crate (`text` in dark ink). */
export const labelSvg = (cx: number, cy: number, text: string, fill = '#F4F1E6', ink = '#050705', size = 8): string => {
  const w = dinW(text, size, 0.6) + 8
  return `<g data-nv="label"><rect x="${r1(cx - w / 2)}" y="${r1(cy - size / 2 - 3)}" width="${r1(w)}" height="${size + 6}" fill="${fill}" stroke="${ink}" stroke-width=".5"/>${D(cx - w / 2 + 4, cy + size / 2 - 0.5, text, size, ink, 'letter-spacing=".6"')}</g>`
}
/** A tiny gold box (the smallest supercomputer). */
export const goldBox = (x: number, y: number, s = 1): string => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(10 * s)}" height="${r1(6 * s)}" rx="1" fill="#D9A43B" stroke="#8C6A24" stroke-width=".7"/><rect x="${r1(x + 2 * s)}" y="${r1(y + 2 * s)}" width="${r1(6 * s)}" height="1" fill="#F4D47C"/>`
/** A rocket silhouette (no logo, no person). */
export const rocketSvg = (x: number, base: number, h: number): string => {
  const w = h / 6
  return `<g data-nv="rocket"><path d="M${r1(x)} ${r1(base - h)}q${r1(w / 2)} ${r1(h * 0.12)} ${r1(w / 2)} ${r1(h * 0.3)}V${r1(base)}h${r1(-w)}V${r1(base - h * 0.7)}q0 ${r1(-h * 0.18)} ${r1(w / 2)} ${r1(-h * 0.3)}z" fill="#C9CFD2" stroke="#6E7A80" stroke-width=".8"/><path d="M${r1(x - w / 2)} ${r1(base)}l${r1(-w / 3)} 6h${r1(w * 1.66)}l${r1(-w / 3)} -6" fill="#6E7A80"/></g>`
}
/** A row of N small GPU-bots (the queue), drawn as plain card bodies with a fan face. */
export const botRow = (x: number, gy: number, n: number, P: P, gap = 14): string => {
  let s = ''
  for (let i = 0; i < n; i++) s += `<g transform="translate(${r1(x + i * gap)} ${r1(gy - 14)})"><rect width="10" height="12" rx="1" fill="#16191A" stroke="${P.a}" stroke-width=".7"/><circle cx="5" cy="5" r="3" fill="none" stroke="${P.a}"/><rect x="2" y="12" width="2" height="2" fill="${P.gold}"/><rect x="6" y="12" width="2" height="2" fill="${P.gold}"/></g>`
  return s
}
/** Confetti of square "cores". */
export const cores = (k: Kit, t: number, x: number, y: number, seed: string): string => fx.confetti(k.act, t, x, y, { n: 10, seed, colors: [k.P.a, '#FFFFFF', k.P.done, k.P.gold], px: 3 })

// ---------------------------------------------------------------- the pane: the KEYNOTE card's MEME SLIDE, and small plates
/** The KEYNOTE card's slide (nvidia-cards keynoteCard): x 8, y 34, W - 16 wide, 112 tall. */
export const slideBox = (W: number): Rect => [8, 34, W - 16, 112]
export type SlideSpec = {
  title: string
  /** Lines in body type under the title, revealed one by one (`at` each, s). */
  lines?: string[]
  /** Cards in a row (architecture cards, polaroids): label + an optional sub line. */
  cards?: { label: string; sub?: string; sprite?: Sprite; hot?: boolean }[]
  /** A footnote (Jensen math), mono 8. */
  foot?: string
  /** A tag plate at the slide's top right. */
  tag?: string
}
/** A meme slide over the KEYNOTE slide for the act's length: flips in, reveals its parts, holds, fades. Never over the card's
 *  header (its title and SLIDE n / N sit above y 34). */
export const memeSlide = (id: string, W: number, H: number, start: number, ms: number, m: NvMode, s: SlideSpec): string => {
  const P = pal(m)
  const act = new Act({ id, ms, at: start, W, H, K: 6 })
  const [sx, sy, sw, sh] = slideBox(W)
  const T1 = ms / 1000
  let parts = ''
  let still = ''
  const add = (svg: string, t: number): void => { parts += act.on(svg, t, T1 - 0.2, { fade: 0.12 }); still += svg }
  const base = `<rect x="${sx}" y="${sy}" width="${sw}" height="${sh}" rx="3" fill="#000000" stroke="${P.line}"/><rect x="${sx}" y="${sy}" width="${sw}" height="2" fill="${P.a}"/>`
  const ts = Math.min(17, ((sw - 28) / Math.max(1, dinW(s.title, 17, 0.4))) * 17)
  const title = `${D(sx + 12, sy + 24, s.title, r1(ts), '#FFFFFF', 'letter-spacing=".4"')}<rect x="${sx + 12}" y="${sy + 31}" width="40" height="2" fill="${P.a}"/>`
  still += base + title
  let body = act.kf(`<g>${base}${title}</g>`, [[0, 'opacity:0;transform:scaleY(.04)'], [0.25, 'opacity:1;transform:scaleY(1)'], [T1 - 0.25, 'opacity:1;transform:scaleY(1)'], [T1, 'opacity:0;transform:scaleY(1)']], { origin: `0px ${sy + sh / 2}px` })
  ;(s.lines ?? []).forEach((l, i) => add(T(sx + 14, sy + 52 + i * 16, l, 11.5, i === (s.lines?.length ?? 0) - 1 && s.lines!.length > 1 ? P.a2 : P.text), 0.4 + i * 0.45))
  if (s.cards?.length) {
    const n = s.cards.length
    const gap = 8
    const cw = Math.min(120, (sw - 24 - gap * (n - 1)) / n)
    const ch = 52
    const cy = sy + 44
    s.cards.forEach((c, i) => {
      const x = sx + 12 + i * (cw + gap)
      let svg = `<rect x="${r1(x)}" y="${cy}" width="${r1(cw)}" height="${ch}" rx="2" fill="${P.tile2}" stroke="${c.hot ? P.a : P.line}"/>`
      if (c.sprite) {
        const h = c.sprite.rows.length
        const w = Math.max(...c.sprite.rows.map(r => r.length))
        const k = `c${i}`
        if (!act.bank.has(k)) act.cast(k, c.sprite)
        const sc = Math.min(1, (ch - 16) / h, (cw - 8) / w)
        svg += act.still(k, x + cw / 2, cy + 4 + (h * sc) / 2, 1, sc)
      }
      const fs = Math.min(10.5, ((cw - 8) / Math.max(1, dinW(c.label, 10.5, 0.6))) * 10.5)
      svg += D(x + 5, cy + ch - (c.sub ? 14 : 5), c.label, r1(fs), c.hot ? P.a2 : '#FFFFFF', 'letter-spacing=".6"')
      if (c.sub) svg += M(x + 5, cy + ch - 4, c.sub, 8, P.sub)
      add(svg, 0.35 + i * 0.4)
    })
  }
  if (s.foot) add(M(sx + 12, sy + sh - 8, s.foot, 8, P.sub), Math.min(T1 - 1, 1.6))
  if (s.tag) {
    const w = dinW(s.tag, 9.5, 1) + 12
    add(`<rect x="${r1(sx + sw - w - 8)}" y="${sy + 8}" width="${r1(w)}" height="15" rx="2" fill="${P.a}"/>${D(sx + sw - w - 2, sy + 19, s.tag, 9.5, P.ink, 'letter-spacing="1"')}`, 0.5)
  }
  body += parts
  return act.done(`<g data-egg="nv-slide" pointer-events="none">${body}</g>`, `<g data-egg="nv-slide">${still}</g>`)
}
/** A plate on a pane card (YOUR SILICON, AI FACTORY, PROFILER): at the card's bottom right, over its floor, never its header. */
export const panePlate = (id: string, W: number, H: number, start: number, ms: number, m: NvMode, text: string, o: { stamp?: boolean; ok?: boolean; y?: number; sub?: string } = {}): string => {
  const P = pal(m)
  const act = new Act({ id, ms, at: start, W, H })
  const size = 10.5
  const w = (o.stamp ? dinW(text, 12, 1.4) + 14 : dinW(text, size, 0.8) + 18)
  const cx = W - 16 - w / 2
  const y = o.y ?? H - 30
  const svg = o.stamp ? stampSvg(text, cx, y + 9, o.ok ? P.done : P.alert, 12, -4) : capPlate(text, cx, y, P, size)
  const sub = o.sub ? M(Math.max(12, W - 16 - monoW(o.sub, 7.5)), y - 4, o.sub, 7.5, P.sub) : ''
  const body = (o.stamp ? act.slam(svg, 0.2, ms / 1000 - 0.3) : act.on(svg, 0.15, ms / 1000 - 0.2, { fade: 0.12 })) + (sub ? act.on(sub, 0.5, ms / 1000 - 0.2, { fade: 0.1 }) : '')
  return act.done(`<g data-egg="nv-plate" pointer-events="none">${body}</g>`, `<g data-egg="nv-plate">${svg}${sub}</g>`)
}
/** Text safe for an attribute or a text node. */
export const safe = (s: string): string => esc(s)
export { DIN }
