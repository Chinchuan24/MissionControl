// NVIDIA (unofficial fan parody): the TYPED eggs (nvidia-EGGS.md §3, all 54), each a trigger (whole phrases only: nvidia-eggs.ts
// `registerNvTrigger`) and an act (`registerNvAct`) with a band layer in its lane (nvidia-eggkit.ts: clipped minus every word of the
// band) and/or a pane layer (the KEYNOTE card's meme slide, a plate on YOUR SILICON or AI FACTORY). One act at a time: a typed act
// is the director's held window (nvidia-show.ts nvHeld). Every act is replayable (`/missioncontrol play <id>`).
// Content (NVIDIA-CREW.md, the bible's §12): real people are costume caricatures and say only the verified quotes in
// nvidia-eggpools.ts VERIFIED; the export-desk eggs are props, an inspector and a FACELESS trench coat that is three GPUs; the
// hero never helps it; entity names say (FICTIONAL); dated facts only (the fee schedule); no country named; no real prices.
import type { Sprite } from './cast'
import { D, M, T, dinW, pal } from './nvidia'
import type { NvMode } from './nvidia'
import { registerNvAct, registerNvPlay, registerNvTrigger } from './nvidia-eggs'
import type { NvActArgs } from './nvidia-eggs'
import { setNvTyped } from './nvidia-show'
import { Kit, bandKit, bars, botRow, capPlate, cardboardSvg, clockSvg, cores, goldBox, labelSvg, memeSlide, ovenSvg, panePlate, plugSvg, receiptSvg, rocketSvg, spatulasSvg, stampSvg } from './nvidia-eggkit'
import type { SlideSpec } from './nvidia-eggkit'
import { FOOTNOTES, VERIFIED, pick } from './nvidia-eggpools'
import * as SP from './nvidia-sprites'
import * as PR from './nvidia-props'
import * as CS from './nvidia-egg-sprites'
import * as fx from './stage/fx'
import * as light from './stage/light'
import { r1 } from './stage/timeline'

// ---------------------------------------------------------------- the row format
export type EggRow = {
  id: string
  /** Whole phrases (nvidia-eggs phraseRe). */
  phrases: string[]
  /** Every one of these must ALSO be in the prompt (T46: `hairdryer` + `serial number`). */
  all?: string[]
  solo?: boolean
  ms: number
  toast?: string
  /** The hero's bust pose while it plays (NV_BUST_POSES). */
  pose?: string
  band?: (k: Kit, o: NvActArgs) => string
  slide?: (o: NvActArgs) => SlideSpec
  plate?: { card: 'cred' | 'factory' | 'log'; text: string; stamp?: boolean; ok?: boolean; sub?: string }
  /** Any other pane layer (by card). */
  pane?: (o: NvActArgs) => string
  /** The bible's row (T1 ... T58). */
  src: string
}
const FOOT = (seed: string): string => pick(FOOTNOTES, seed)
const J = {
  idle: ['jIdle', SP.NV_JENSEN_IDLE] as [string, Sprite], present: ['jPresent', SP.NV_JENSEN_PRESENT] as [string, Sprite], chip: ['jChip', SP.NV_JENSEN_CHIP] as [string, Sprite],
  laugh: ['jLaugh', SP.NV_JENSEN_LAUGH] as [string, Sprite], palm: ['jPalm', SP.NV_JENSEN_FACEPALM] as [string, Sprite], shrug: ['jShrug', SP.NV_JENSEN_SHRUG] as [string, Sprite],
  w1: ['jW1', SP.NV_JENSEN_WALK1] as [string, Sprite], w2: ['jW2', SP.NV_JENSEN_WALK2] as [string, Sprite], sign: ['jSign', CS.NV_JENSEN_SIGN] as [string, Sprite],
  plates: ['jPlates', CS.NV_JENSEN_PLATES] as [string, Sprite], phone: ['jPhone', CS.NV_JENSEN_PHONE] as [string, Sprite], hat: ['jHat', CS.NV_JENSEN_HARDHAT] as [string, Sprite],
  bow: ['jBow', CS.NV_JENSEN_BOW] as [string, Sprite], wave: ['jWave', CS.NV_JENSEN_WAVE] as [string, Sprite],
}
const I = { stand: ['iStand', CS.NV_INSP_STAND] as [string, Sprite], stamp: ['iStamp', CS.NV_INSP_STAMP] as [string, Sprite], knock: ['iKnock', CS.NV_INSP_KNOCK] as [string, Sprite], nod: ['iNod', CS.NV_INSP_NOD] as [string, Sprite], stop: ['iStop', CS.NV_INSP_STOP] as [string, Sprite] }
const C = { walk: ['cWalk', CS.NV_COAT_WALK] as [string, Sprite], label: ['cLabel', CS.NV_COAT_LABEL] as [string, Sprite], dryer: ['cDryer', CS.NV_COAT_HAIRDRYER] as [string, Sprite], empty: ['cEmpty', CS.NV_COAT_EMPTY] as [string, Sprite] }
type Pose = [number, number, string, Sprite]
const ps = (a: number, b: number, p: [string, Sprite]): Pose => [a, b, p[0], p[1]]
const WALK: [string, Sprite][] = [J.w1, J.w2]

// ---------------------------------------------------------------- shared beats
/** THE RECEIPT (M1): a till printer at the lane's floor prints a tape upward, one line at a time. */
export const receiptBeat = (k: Kit, lines: string[], t0: number, xf = 0.12): string => {
  const x = k.x(xf)
  const w = Math.min(130, k.L.w * 0.42)
  const maxLines = Math.max(2, Math.floor((k.L.h - 26) / 10))
  const ls = lines.slice(-maxLines)
  const r = receiptSvg(x, k.L.gy, ls, k.P, w)
  let body = k.show(r.printer, t0, k.ms / 1000 - 0.1, { still: true })
  // the tape grows up out of the printer (a clip that rises), each line as it prints
  const cid = `${k.act.p}rc`
  const tape = `<defs><clipPath id="${cid}"><rect x="${r1(x - 4)}" y="${r1(k.L.gy - 12 - r.h)}" width="${r1(w + 8)}" height="${r1(r.h + 2)}"/></clipPath></defs><g clip-path="url(#${cid})">${k.act.kf(r.tape, [[0, `transform:translateY(${r.h}px)`], [t0 + 0.2, `transform:translateY(${r.h}px)`], [t0 + 0.2 + ls.length * 0.3, 'transform:none']], { ease: 'steps(' + ls.length + ',end)' })}</g>`
  body += k.act.on(tape, t0, k.ms / 1000 - 0.1)
  k.still += `<g>${r.tape}</g>`
  return body
}
const RECEIPT = (spent: string, n: number): string[] => ['GPUS x1', 'TOKENS', 'JACKET INCL.', '----------', spent, `YOU SAVED ${bars(n)}*`]
/** A caption sequence (T5 / E1's keynote opener): lines one after another. */
export const captionRun = (k: Kit, lines: string[], t0: number, each: number, xf = 0.5): string => lines.map((l, i) => k.cap(l, t0 + i * each, t0 + (i + 1) * each - 0.05, { xf, ...(i === lines.length - 1 ? { still: true } : {}) })).join('')
/** The opener: the lane dims, captions in turn, Jensen walks on to present. */
export const openerBand = (k: Kit, lines: string[]): string => captionRun(k, lines, 0.3, 1.3, 0.55) + k.walk('j', WALK, 0.2, 0.4, 2.2, [ps(2.2, k.ms / 1000, J.present)], { from: 'l' })
/** A crate on the floor at xf (closed or open view). */
const crate = (k: Kit, xf: number, t0: number, t1: number, open = false, still = true): string => k.prop(open ? 'crO' : 'cr', open ? PR.NV_CRATE_OPEN_0 : PR.NV_CRATE_0, xf, t0, t1, { sc: k.sc * 0.8, still })
const godRays = (k: Kit, n: number, id: string, t0: number, t1: number): string => {
  let s = ''
  for (let i = 0; i < n; i++) {
    const g = light.godRay({ id: `${k.act.p}${id}${i}`, x: k.x(0.2 + i * (0.6 / Math.max(1, n - 1))), y: k.L.y, len: k.L.h, spread: 24, angle: -8 + i * 8, color: k.P.a2, op: 0.22 })
    s += `<style>${g.css}</style>${g.svg}`
  }
  return k.show(s, t0, t1, { fade: 0.3 })
}
const crowd = (k: Kit, xf: number, t0: number, t1: number): string => {
  k.cast('crowd', CS.NV_CROWD_UP)
  const sc = Math.min(k.sc, (k.L.w * 0.5) / 69)
  return k.act.mv(k.act.still('crowd', 0, 0, 1, sc), [[0, k.x(xf), k.L.gy + 20], [t0, k.x(xf), k.L.gy + 20], [t0 + 0.4, k.x(xf), k.L.gy - (29 * sc) / 2], [t1, k.x(xf), k.L.gy - (29 * sc) / 2], [t1 + 0.3, k.x(xf), k.L.gy + 20]], { ease: 'settle' })
}
/** Silver marker squiggle that draws on. */
const squiggle = (k: Kit, x: number, y: number, t0: number): string => k.act.kf(`<path d="M${r1(x)} ${r1(y)}c4 -6 6 6 10 0s6 6 10 0s5 4 8 -2" fill="none" stroke="#DCE3E6" stroke-width="1.4" stroke-dasharray="40 40"/>`, [[0, 'stroke-dashoffset:40'], [t0, 'stroke-dashoffset:40'], [t0 + 0.5, 'stroke-dashoffset:0']])
const slideRow = (id: string, o: NvActArgs, ms: number, s: SlideSpec): string => memeSlide(`nv-${id}-s`, o.W, o.H, o.start, ms, o.m, s)

// ---------------------------------------------------------------- the 54 rows
export const EGG_ROWS: EggRow[] = [
  // ---- 3.1 Jensen: keynotes, jackets, kitchen
  { id: 'make', src: 'T3', phrases: ['the more you buy, the more you make', 'the more you buy the more you make'], ms: 4000, pose: 'grin', toast: VERIFIED.buyMake,
    band: k => receiptBeat(k, RECEIPT('SPENT: A LOT', 6), 0.1) + k.show(`<rect x="${k.x(0.12) - 4}" y="${k.L.gy - 14}" width="${Math.min(138, k.L.w * 0.42 + 8)}" height="3" fill="${k.P.a}"/>`, 1.8, 3.9) + k.cap('CHIEF REVENUE DESTROYER', 2.0, 3.9, { xf: 0.66, still: true }) + cores(k, 2.1, k.x(0.66), k.L.y + 14, 'nvmk') },
  { id: 'receipt', src: 'T1', phrases: ['the more you buy'], ms: 4000, pose: 'grin', toast: VERIFIED.buySave,
    band: k => receiptBeat(k, RECEIPT('SPENT: SOME', 8), 0.1) + k.foot('*Jensen math', 2.6, 3.9, { still: true }),
    plate: { card: 'cred', text: `RECEIPTS 1 · YOU SAVED ${bars(4)}` } },
  { id: 'save', src: 'T2', phrases: ['the more you save'], ms: 5000, toast: VERIFIED.buySave,
    band: k => receiptBeat(k, [...RECEIPT('SPENT: MORE', 12), 'KEEP BUYING', 'KEEP SAVING'], 0.1) + k.stand('j', [ps(0.5, 4.9, J.shrug)], 0.78) + k.cap(`YOU SAVED ${bars(12)}`, 2.4, 4.9, { xf: 0.62, size: 11, still: true }) },
  { id: 'crd', src: 'T4', phrases: ['chief revenue destroyer'], ms: 3000, pose: 'grin',
    band: k => k.cap('CHIEF REVENUE DESTROYER', 0.1, 2.9, { xf: 0.5, size: 14, still: true }) + cores(k, 0.5, k.x(0.3), k.L.y + 20, 'nvcd') + cores(k, 0.8, k.x(0.7), k.L.y + 20, 'nvce') + k.foot('*self-awarded', 1.2, 2.9) },
  { id: 'iamai', src: 'T5', phrases: ['i am ai'], solo: true, ms: 6000,
    band: k => openerBand(k, ['I am a linter.', 'I am a merge conflict.', 'I am AI.']),
    slide: () => ({ title: 'I AM AI', lines: ['I am a linter.', 'I am a merge conflict.', 'I am AI.'] }) },
  { id: 'concert', src: 'T6', phrases: ['this is not a concert'], ms: 4000,
    band: k => godRays(k, 3, 'cr', 0.1, 3.9) + crowd(k, 0.42, 0.4, 3.5) + k.cap('(IT IS A DEVELOPER CONFERENCE)', 0.9, 3.9, { xf: 0.5, size: 11, still: true }),
    slide: () => ({ title: 'THIS IS NOT A CONCERT', lines: ['(It is a developer conference.)', 'Please lower the glow sticks.'] }) },
  { id: 'checkoven', src: 'T7', phrases: ['check the oven'], ms: 5000,
    band: k => {
      const x = k.x(0.18)
      const s = Math.min(1.4, k.sc)
      return k.show(ovenSvg(x, k.L.gy, k.P, { glow: true, s }), 0.1, 1.6) + k.show(ovenSvg(x, k.L.gy, k.P, { open: true, s }), 1.6, 4.9, { still: true }) + fx.smoke(k.act, 1.6, x + 22 * s, k.L.gy - 30 * s, { seed: 'nvov', n: 4 }) +
        k.walk('j', WALK, 0.55, 0.2, 1.5, [ps(1.5, 2.4, J.present), ps(2.4, 4.9, J.chip)], { from: 'r' }) + k.prop('tro', PR.NV_TROPHY_CHIP_0, 0.55, 2.4, 4.9, { sc: k.sc * 0.55, dy: -k.L.h * 0.55, still: true }) + k.cap('DING.', 2.4, 4.6, { xf: 0.82, still: true })
    } },
  { id: 'largest', src: 'T8', phrases: ["world's largest graphics card", 'worlds largest graphics card'], ms: 6000,
    band: k => {
      const s = Math.min(1.2, k.sc)
      const x = k.x(0.04)
      let cards = ''
      const n = Math.max(2, Math.min(6, Math.floor((k.L.w * 0.8) / (64 * s * 0.55))))
      k.cast('cf', PR.NV_GPU_CARD_FRONT)
      for (let i = 0; i < n; i++) cards += k.act.still('cf', x + 44 * s + 6 + (i + 0.5) * 64 * s * 0.55, k.L.gy - 16 * s * 0.55 - 2, 1, s * 0.55)
      return k.show(ovenSvg(x, k.L.gy, k.P, { open: true, s }), 0.1, 5.9, { still: true }) + k.act.kf(`<g>${cards}</g>`, [[0, 'transform:scaleX(0)'], [0.6, 'transform:scaleX(0)'], [3.6, 'transform:scaleX(1)']], { origin: `${r1(x + 44 * s)}px ${k.L.gy}px`, ease: 'steps(6,end)' }) + k.cap("WORLD'S LARGEST*", 1.2, 5.9, { xf: 0.6, still: true }) + k.foot('*today', 2.0, 5.9, { still: true })
    },
    plate: { card: 'cred', text: "WORLD'S LARGEST*", sub: '*today' } },
  { id: 'spatula', src: 'T11', phrases: ['pass the spatula'], ms: 3000,
    band: k => k.show(spatulasSvg(k.x(0.2), k.L.gy), 0.1, 2.9, { still: true }) + k.walk('j', WALK, 0.5, 0.1, 1.0, [ps(1.0, 2.9, J.present)], { from: 'r' }) + k.cap('PASS THE SPATULA', 1.1, 2.9, { xf: 0.76, size: 11, still: true }),
    slide: () => ({ title: 'TODAY: SPATULAS', lines: ['✓ one for stirring', '✓ one for flipping', '✓ one for the keynote'] }) },
  { id: 'shield', src: 'T12', phrases: ['gpu shield'], ms: 4000,
    band: k => {
      k.cast('w0', PR.NV_WAFER_0)
      const views = PR.NV_WAFER_TURN.map((sp, i) => { const key = `w${i}`; k.cast(key, sp); return key })
      const x = k.x(0.5)
      const y = k.L.y + 2 + 20 * k.sc * 0.5
      const segs: [number, number, string][] = []
      for (let t = 0.6, i = 0; t < 3.0; t += 0.12, i++) segs.push([r1(t), r1(t + 0.12), views[i % views.length] as string])
      segs.push([3.0, 3.9, 'w0'])
      const wafer = k.act.actor('wf', segs, [[0, x, y], [3.9, x, y]], { sc: k.sc * 0.5 })
      k.still += k.act.still('w0', x, y, 1, k.sc * 0.5)
      return godRays(k, 3, 'sh', 0.3, 3.9) + k.stand('j', [ps(0.1, 3.9, J.chip)], 0.5) + wafer
    } },
  { id: 'samejacket', src: 'T13', phrases: ['same jacket'], ms: 4000,
    slide: () => ({ title: 'SPOT THE DIFFERENCE', cards: [{ label: '2016', sprite: SP.NV_JENSEN_IDLE }, { label: '2026', sprite: SP.NV_JENSEN_IDLE, hot: true }], foot: 'SPOT THE DIFFERENCE: THERE IS NONE' }) },
  { id: 'vegas', src: 'T14', phrases: ['vegas jacket'], ms: 3000, pose: 'glint',
    band: k => {
      const sw = light.sweep({ id: `${k.act.p}vg`, x: 18, y: 36, w: 38, h: 42, act: k.act, t0: 0.2, t1: 1.0, color: '#FFFFFF', op: 0.8 })
      k.fig += `<g clip-path="url(#nvjk)">${sw.svg}</g>` + fx.sparks(k.act, 0.5, 30, 60, { n: 3, seed: 'nvvg', color: '#FFFFFF' }) + fx.sparks(k.act, 1.0, 44, 52, { n: 3, seed: 'nvvh', color: k.P.a2 })
      return k.cap('VEGAS JACKET: 8% SHINIER*', 0.4, 2.9, { xf: 0.4, size: 11, still: true }) + k.foot('*nobody can prove it', 1.0, 2.9)
    } },
  { id: 'jacketchip', src: 'T15', phrases: ['the jacket is part of the chip'], ms: 4000,
    band: k => {
      const views = PR.NV_JACKET_TURN.map((sp, i) => { const key = `jk${i}`; k.cast(key, sp); return key })
      const x = k.x(0.35)
      const y = k.L.gy - 36 * k.sc * 0.7 / 2 - 2
      const segs: [number, number, string][] = []
      for (let t = 0, i = 0; t < 1.6; t += 0.14, i++) segs.push([r1(t), r1(t + 0.14), views[i % views.length] as string])
      segs.push([1.6, 3.9, 'jk4'])
      k.cast('cores', PR.NV_CHIP_CORES_LIT)
      const grid = k.act.kf(k.act.still('cores', x, y, 1, k.sc * 0.55), [[0, 'opacity:0'], [1.8, 'opacity:0'], [2.6, 'opacity:.9']], { ease: 'steps(4,end)' })
      k.still += k.act.still('jk4', x, y, 1, k.sc * 0.7)
      return k.act.actor('jk', segs, [[0, x, y], [3.9, x, y]], { sc: k.sc * 0.7 }) + grid + k.cap('LINING: 384 CORES*', 2.0, 3.9, { xf: 0.72, size: 11, still: true }) + k.foot('*part of the chip', 2.4, 3.9)
    } },
  { id: 'jersey', src: 'T16', phrases: ['jersey swap'], ms: 10000,
    band: k => {
      k.fig += k.act.on(`<rect x="18" y="36" width="38" height="42" fill="#8A5A34" opacity=".72" clip-path="url(#nvjk)"/>`, 0.3, 9.7, { fade: 0.3 })
      const views = PR.NV_JACKET_TURN.map((sp, i) => { const key = `jk${i}`; k.cast(key, sp); return key })
      const x = k.x(0.3)
      const y = k.L.y + 6 + 36 * k.sc * 0.6 / 2
      const segs: [number, number, string][] = []
      for (let t = 0.3, i = 0; t < 9.6; t += 0.3, i++) segs.push([r1(t), r1(t + 0.3), views[i % views.length] as string])
      k.still += k.act.still('jk0', x, y, 1, k.sc * 0.6)
      return k.act.actor('jk', segs, [[0, x, y], [9.7, x, y + 4]], { sc: k.sc * 0.6 }) + k.cap('JERSEY SWAP: SHEARLING ON LOAN', 0.6, 9.6, { xf: 0.66, size: 11, still: true })
    } },
  { id: 'swift', src: 'T17', phrases: ['taylor swift of tech'], ms: 5000, toast: VERIFIED.swift,
    band: k => godRays(k, 4, 'sw', 0.1, 4.9) + k.cap('STADIUM MODE', 0.4, 4.9, { xf: 0.5, still: true }),
    slide: () => ({ title: 'THE ARCHITECTURES TOUR', cards: [{ label: 'HOPPER' }, { label: 'BLACKWELL' }, { label: 'RUBIN' }, { label: 'FEYNMAN', hot: true }], foot: 'ONE NIGHT ONLY. EVERY YEAR.' }) },
  { id: 'jensanity', src: 'T18', phrases: ['jensanity'], ms: 6000,
    band: k => crowd(k, 0.6, 0.2, 5.6) + k.walk('j', WALK, 0.25, 0.3, 1.8, [ps(1.8, 5.9, J.sign)], { from: 'l' }) + squiggle(k, k.x(0.4), k.L.gy - 18, 2.2) + k.cap('JENSANITY', 0.6, 5.9, { xf: 0.6, size: 14, still: true }),
    slide: () => ({ title: 'JENSANITY', lines: ['Signing: pens, phones, a baseball.', 'Queue: everyone.'], tag: 'SIGNED' }) },
  { id: 'signgpu', src: 'T19', phrases: ['sign my gpu'], ms: 3000,
    band: k => k.prop('cf', PR.NV_GPU_CARD_FRONT, 0.32, 0.1, 2.9, { sc: k.sc * 0.6, still: true }) + k.stand('j', [ps(0.1, 2.9, J.sign)], 0.62, { dir: -1 }) + squiggle(k, k.x(0.27), k.L.gy - 22 * k.sc * 0.6, 0.8),
    plate: { card: 'cred', text: 'SIGNED · DO NOT RESELL' } },
  { id: 'nightmarket', src: 'T20', phrases: ['night market'], ms: 6000,
    band: k => {
      let lan = `<path d="M${k.L.x} ${k.L.y + 4}Q${k.x(0.5)} ${k.L.y + 16} ${k.L.x + k.L.w} ${k.L.y + 4}" fill="none" stroke="#6F8763"/>`
      for (let i = 1; i < 8; i++) lan += `<rect x="${r1(k.x(i / 8) - 3)}" y="${r1(k.L.y + 6 + Math.sin((i / 8) * Math.PI) * 9)}" width="6" height="8" rx="2" fill="${i % 2 ? '#FF5B4A' : '#FFB627'}"/>`
      const sx = k.x(0.12)
      const stall = `<rect x="${sx}" y="${k.L.gy - 22}" width="46" height="22" fill="#3A2A16" stroke="#6E4E2A"/><path d="M${sx - 3} ${k.L.gy - 22}h52l-4 -8h-44z" fill="#FF5B4A"/>${[0, 1, 2, 3].map(i => `<circle cx="${sx + 8 + i * 10}" cy="${k.L.gy - 15}" r="3" fill="${['#FFB627', '#76B900', '#FF9A8A', '#C9A7FF'][i]}"/>`).join('')}`
      return k.act.kf(lan, [[0, 'transform:translateY(-30px)'], [0.6, 'transform:none']], { ease: 'settle' }) + k.show(stall, 0.4, 5.9, { still: true }) + crowd(k, 0.42, 1.4, 5.6) + k.walk('j', WALK, 0.82, 0.6, 1.8, [ps(1.8, 5.9, J.laugh)], { from: 'r' }) + k.cap('ONE (1) COMPLIMENT LATER', 2.6, 5.9, { xf: 0.5, size: 11, still: true })
    } },
  { id: 'plates', src: 'T21', phrases: ['ten plates'], ms: 4000,
    band: k => {
      k.cast('jPlates', CS.NV_JENSEN_PLATES)
      const x = k.x(0.5)
      const y = k.cy(CS.NV_JENSEN_PLATES)
      k.still += k.act.still('jPlates', x, y, 1, k.sc)
      return k.act.kf(k.act.still('jPlates', x, y, 1, k.sc), [[0, 'transform:rotate(0deg)'], [0.6, 'transform:rotate(-2deg)'], [1.2, 'transform:rotate(2deg)'], [1.8, 'transform:rotate(-1.5deg)'], [2.4, 'transform:rotate(1deg)'], [3.0, 'transform:rotate(0deg)']], { origin: `${x}px ${k.L.gy}px` }) + k.cap('10 PLATES · 0 DROPPED', 0.8, 3.9, { xf: 0.5, size: 11, still: true })
    },
    slide: () => ({ title: 'TEN PLATES', lines: ['A diner job, long ago.', 'Still balancing. Still not dropping.'] }) },
  { id: 'mytreat', src: 'T23', phrases: ['chimaek'], ms: 3000,
    band: k => {
      const x = k.x(0.22)
      const bucket = `<path d="M${x} ${k.L.gy - 16}h18l-2 16h-14z" fill="#F1F5EC" stroke="#FF5B4A"/><rect x="${x + 2}" y="${k.L.gy - 21}" width="14" height="5" rx="2" fill="#C8873A"/>`
      const mugs = [0, 1, 2].map(i => `<rect x="${x + 28 + i * 11}" y="${k.L.gy - 12}" width="8" height="11" rx="1" fill="#FFB627" fill-opacity=".85" stroke="#F1F5EC"/><rect x="${x + 28 + i * 11}" y="${k.L.gy - 13}" width="8" height="3" fill="#F1F5EC"/>`).join('')
      return k.show(bucket + mugs, 0.1, 2.9, { still: true }) + k.act.cue('pop', 0.9, `<text x="${x + 38}" y="${k.L.gy - 18}" font-size="9" font-weight="700" fill="#F1F5EC">*clink*</text>`, { d: 0.8 }) + k.stand('j', [ps(0.1, 2.9, J.laugh)], 0.66) + k.cap('MY TREAT', 1.2, 2.9, { xf: 0.84, size: 12, color: k.P.gold, still: true })
    } },
  { id: 'pain', src: 'T24', phrases: ['ample doses of pain'], ms: 3000, pose: 'cheer', toast: VERIFIED.pain,
    band: k => k.cap('CHARACTER: BUILDING', 0.2, 2.9, { xf: 0.4, still: true }) + k.foot('— J. Huang, Stanford 2024', 0.6, 2.9),
    pane: o => (o.card === 'task' ? panePlate(`nv-pain-p`, o.W, o.H, o.start, 3000, o.m, 'CHARACTER: BUILDING', { y: 40 }) : '') },
  { id: 'thirtydays', src: 'T25', phrases: ['thirty days from going out of business', '30 days from going out of business'], ms: 4000,
    band: k => {
      const r = Math.min(14, k.L.h * 0.2)
      const c = clockSvg(k.x(0.16), k.L.gy - r - 4, r, k.P)
      const hand = k.act.kf(c.hand, [[0, 'transform:rotate(0deg)'], [0.5, 'transform:rotate(6deg)'], [1.0, 'transform:rotate(0deg)'], [1.5, 'transform:rotate(6deg)'], [2.0, 'transform:rotate(0deg)'], [2.5, 'transform:rotate(6deg)'], [3.0, 'transform:rotate(0deg)']], { origin: `${k.x(0.16)}px ${r1(k.L.gy - r - 4)}px`, ease: 'steps(1,end)' })
      k.still += c.hand
      return k.show(c.face, 0.1, 3.9, { still: true }) + hand + k.cap('30 DAYS FROM GOING OUT OF BUSINESS', 0.4, 3.9, { xf: 0.6, size: 11, still: true }) + k.foot('— J. Huang, Dec 2025 (every day since 1993)', 0.9, 3.9)
    } },
  { id: 'aifactory', src: 'T26', phrases: ['is this an ai factory'], ms: 5000,
    band: k => {
      const tag = (x: number, y: number, t: number) => k.show(labelSvg(x, y, 'AI FACTORY', '#76B900', '#050705', 7.5), t, 4.9, { still: true })
      const cup = `<path d="M${k.x(0.2)} ${k.L.gy - 12}h10l-1.5 12h-7z" fill="#F1F5EC"/><path d="M${k.x(0.2) + 3} ${k.L.gy - 15}q2 -3 0 -6" stroke="#B7C3AD" fill="none"/>`
      const moon = `<circle cx="${k.x(0.42)}" cy="${k.L.y + 12}" r="7" fill="#E8FFC2"/><circle cx="${k.x(0.42) + 3}" cy="${k.L.y + 10}" r="6" fill="#050705"/>`
      return k.show(cup + moon, 0.1, 4.9, { still: true }) + k.stand('j', [ps(0.1, 1.2, J.idle), ps(1.2, 4.9, J.present)], 0.8, { dir: -1 }) + tag(k.x(0.2) + 5, k.L.gy - 22, 1.4) + tag(k.x(0.42), k.L.y + 26, 2.2) + tag(k.x(0.62), k.L.gy - 6, 3.0)
    },
    plate: { card: 'factory', text: '(ALSO AN AI FACTORY)' } },
  { id: 'eatsoftware', src: 'T27', phrases: ['ai is going to eat software'], ms: 4000,
    band: k => {
      const x0 = k.x(0.22)
      const y = k.L.gy - 10
      const word = 'SOFTWARE'
      let s = ''
      ;[...word].forEach((ch, i) => { s += k.act.on(D(x0 + 20 + i * 11, y, ch, 13, '#F1F5EC'), 0, 0.6 + (i + 1) * 0.36) })
      k.cast('chip', PR.NV_CHIP_0)
      const cs = Math.min(0.7, k.sc * 0.5)
      const chomp = k.act.mv(`${k.act.still('chip', 0, 0, 1, cs)}<path d="M2 -2l12 -6v14z" fill="#050705"/>`, [[0, x0, y - 5], [0.6, x0, y - 5], [3.6, x0 + 20 + word.length * 11, y - 5]], { ease: 'steps(8,end)' })
      k.still += k.act.still('chip', x0 + 20 + word.length * 11, y - 5, 1, cs)
      return s + chomp + k.cap('SOFTWARE: EATEN', 3.4, 3.95, { xf: 0.5, still: true })
    } },
  { id: 'afterblackwell', src: 'T28', phrases: ['what comes after blackwell'], ms: 4000,
    slide: () => ({ title: 'THE ROADMAP', cards: [{ label: 'HOPPER' }, { label: 'BLACKWELL' }, { label: 'RUBIN' }, { label: 'FEYNMAN', sub: '2028. PROBABLY.', hot: true }] }) },
  { id: 'envy', src: 'T29', phrases: ['green with envy'], ms: 3000,
    band: k => k.act.kf(`<rect x="${k.L.x}" y="${k.L.y}" width="${k.L.w}" height="${k.L.h}" fill="${k.P.a}"/>`, [[0, 'opacity:0'], [0.5, 'opacity:.22'], [1.0, 'opacity:.05'], [1.5, 'opacity:.22'], [2.0, 'opacity:.05'], [2.6, 'opacity:0']]) + k.cap('NV · NEXT VERSION · INVIDIA', 0.3, 2.9, { xf: 0.5, size: 12, color: k.P.a2, still: true }) },
  { id: 'robot', src: 'T30', phrases: ['robot on stage'], ms: 5000,
    band: k => k.walk('r', [['rW1', CS.NV_ROBOT_WALK1], ['rW2', CS.NV_ROBOT_WALK2]], 0.45, 0.1, 2.4, [ps(2.4, 3.2, ['rBeep', CS.NV_ROBOT_BEEP]), ps(3.2, 4.9, ['rWave', CS.NV_ROBOT_WAVE])], { from: 'r', sc: k.sc }) + k.stand('j', [ps(0.1, 3.0, J.idle), ps(3.0, 4.9, J.wave)], 0.16) + k.bubble('*beep*', 0.45, 2.4, 3.4),
    pane: o => (o.card === 'task' ? robotStage(o) : '') },
  // ---- 3.2 Gamers, DLSS
  { id: 'dlss5', src: 'T33', phrases: ['dlss 5 on', 'dlss five'], ms: 6000, toast: VERIFIED.slop,
    band: k => {
      const sw = light.sweep({ id: `${k.act.p}dl`, x: k.L.x, y: k.L.y, w: k.L.w, h: k.L.h, act: k.act, t0: 0.3, t1: 1.3, color: '#FFFFFF', op: 0.5 })
      const sw2 = light.sweep({ id: `${k.act.p}dm`, x: k.L.x, y: k.L.y, w: k.L.w, h: k.L.h, act: k.act, t0: 2.4, t1: 3.4, color: k.P.ray, op: 0.5 })
      return sw.svg + sw2.svg + k.stand('j', [ps(0.1, 5.9, J.idle)], 0.2) + k.act.on(`<rect x="${k.x(0.2) - 9 * k.sc}" y="${k.L.gy - 46 * k.sc}" width="${18 * k.sc}" height="${46 * k.sc}" rx="6" fill="#FFFFFF" opacity=".18"/>`, 0.6, 5.9, { fade: 0.4 }) + k.cap('ARTIST INTENT: PRESERVED*', 1.0, 5.9, { xf: 0.6, still: true }) + k.foot('*mostly', 1.8, 5.9, { still: true })
    } },
  { id: 'fakeframes', src: 'T34', phrases: ['fake frames'], ms: 6000,
    band: k => {
      k.cast('jIdle', SP.NV_JENSEN_IDLE)
      let s = ''
      for (let i = 0; i < 4; i++) {
        const x = k.x(0.12 + i * 0.2)
        const y = k.cy(SP.NV_JENSEN_IDLE)
        const fig = k.act.still('jIdle', x, y, 1, k.sc)
        const gen = i > 0 ? `<rect x="${r1(x - 9 * k.sc)}" y="${r1(k.L.gy - 47 * k.sc)}" width="${r1(18 * k.sc)}" height="${r1(47 * k.sc)}" fill="none" stroke="${k.P.a}" stroke-dasharray="2 2"/>${labelSvg(x, k.L.gy - 47 * k.sc - 6, 'GEN', k.P.a, '#050705', 7)}` : ''
        s += k.show(`<g${i > 0 ? ' opacity=".7"' : ''}>${fig}</g>${gen}`, 0.3 + i * 0.6, 5.9, { still: true, fade: 0.05 })
      }
      return s + k.cap('3 OF 4 FRAMES GENERATED*', 2.4, 5.9, { xf: 0.55, size: 11, still: true }) + k.foot(FOOT('ff'), 3.0, 5.9)
    } },
  { id: 'perf4090', src: 'T35', phrases: ['4090 performance'], ms: 3000,
    slide: () => ({ title: '4090 PERFORMANCE · $549*', cards: [{ label: 'FLEX', sprite: PR.NV_GPU_CARD_FRONT, hot: true }], foot: '*with 3 of 4 frames made up' }) },
  { id: 'vram8', src: 'T36', phrases: ['8gb was enough'], ms: 3000,
    plate: { card: 'cred', text: '8GB WAS ENOUGH (IN 2016)' } },
  { id: 'paperlaunch', src: 'T37', phrases: ['paper launch'], ms: 3000,
    band: k => crate(k, 0.3, 0.1, 0.9, false, false) + crate(k, 0.3, 0.9, 2.9, true) + fx.confetti(k.act, 0.9, k.x(0.3), k.L.gy - 24, { n: 10, seed: 'nvpl', colors: ['#F4F1E6', '#FFB627', '#76B900'], px: 3 }) + k.stand('g', [ps(0.1, 1.3, ['gCheer', CS.NV_GAMER_CHEER]), ps(1.3, 2.9, ['gSigh', CS.NV_GAMER_SIGH])], 0.62, { sc: k.sc * 1.1 }) + k.cap('SOLD OUT IN 4 SECONDS', 1.4, 2.9, { xf: 0.5, size: 11, still: true }) },
  { id: 'f5', src: 'T38', phrases: ['f5 for a gpu'], ms: 4000,
    band: k => {
      const x = k.x(0.42)
      const y = k.L.gy - 30
      const mon = `<rect x="${x}" y="${y}" width="64" height="24" rx="2" fill="#16191A" stroke="#9AA3A8"/><rect x="${x + 28}" y="${y + 24}" width="8" height="5" fill="#9AA3A8"/>`
      let s = k.show(mon, 0.1, 3.9, { still: true })
      for (let i = 0; i < 4; i++) s += k.act.on(D(x + 5, y + 15, 'OUT OF STOCK', 9.5, k.P.alert), 0.3 + i * 0.6, 0.3 + i * 0.6 + 0.45)
      s += k.act.win(2.75, 2.85, D(x + 12, y + 15, 'IN STOCK', 9.5, k.P.a2)) + k.act.on(D(x + 5, y + 15, 'OUT OF STOCK', 9.5, k.P.alert), 2.85, 3.9)
      k.still += D(x + 5, y + 15, 'OUT OF STOCK', 9.5, k.P.alert)
      return s + k.stand('g', [ps(0.1, 2.85, ['gPiggy', CS.NV_GAMER_PIGGY]), ps(2.85, 3.9, ['gSlump', CS.NV_GAMER_SLUMP])], 0.28, { sc: k.sc * 1.1 }) + k.cap('F5 · F5 · F5', 0.3, 3.9, { xf: 0.78, size: 11, still: true })
    } },
  { id: 'connector', src: 'T39', phrases: ['melting connector'], ms: 3000, pose: 'glint',
    band: k => {
      const x = k.x(0.4)
      const y = k.L.gy - 14
      return k.show(plugSvg(x, y, '#FFB627'), 0.1, 0.9) + k.show(plugSvg(x, y, '#FF9A4A'), 0.9, 1.7) + k.show(plugSvg(x, y, '#FF5B4A'), 1.7, 2.9, { still: true }) + fx.smoke(k.act, 1.8, x + 6, y - 2, { seed: 'nvcn', n: 1 }) + k.cap('16 PINS · 1 PUFF', 0.6, 2.9, { xf: 0.62, size: 11, still: true }) + k.foot('*a cartoon glow, not a safety claim', 1.0, 2.9)
    } },
  { id: 'gigarays', src: 'T40', phrases: ['ten gigarays'], ms: 3000,
    band: k => {
      const cx = k.x(0.3)
      const cy = k.L.gy - 4
      const r = Math.min(22, k.L.h * 0.4)
      const dial = `<path d="M${r1(cx - r)} ${cy}a${r} ${r} 0 0 1 ${2 * r} 0" fill="#16191A" stroke="${k.P.ray}" stroke-width="2"/>`
      const needle = k.act.kf(`<path d="M${cx} ${cy}h${r1(-r + 4)}" stroke="${k.P.a2}" stroke-width="1.6"/>`, [[0, 'transform:rotate(0deg)'], [0.3, 'transform:rotate(0deg)'], [1.6, 'transform:rotate(172deg)'], [1.8, 'transform:rotate(165deg)']], { origin: `${cx}px ${cy}px`, ease: 'cubic-bezier(.2,1.3,.4,1)' })
      k.still += `<path d="M${cx} ${cy}h${r1(r - 4)}" stroke="${k.P.a2}" stroke-width="1.6"/>`
      return k.show(dial, 0.1, 2.9, { still: true }) + needle + k.cap('10 GIGARAYS/s', 1.0, 2.9, { xf: 0.68, still: true }) + k.foot('(a real unit, we checked)', 1.4, 2.9, { still: true })
    } },
  // ---- 3.3 The export desk (props, the inspector and the faceless coat only)
  { id: 'papers', src: 'T41', phrases: ['papers, please', 'papers please'], ms: 4000,
    band: k => {
      const forms = [0, 1, 2].map(i => k.act.on(`<rect x="${k.x(0.5) + i * 4}" y="${k.L.y + 8 + i * 3}" width="16" height="20" fill="#F4F1E6" stroke="#9AA3A8"/><path d="M${k.x(0.5) + i * 4 + 3} ${k.L.y + 14 + i * 3}h10M${k.x(0.5) + i * 4 + 3} ${k.L.y + 18 + i * 3}h8" stroke="#6F8763"/>`, 0.8 + i * 0.4, 0.8 + i * 0.4 + 0.5)).join('')
      return crate(k, 0.24, 0.1, 3.9) + k.stand('i', [ps(0.1, 1.0, I.stop), ps(1.0, 2.4, I.stand), ps(2.4, 3.9, I.stamp)], 0.72, { dir: -1 }) + forms + k.stamp('CLEARED', 0.24, k.L.gy - 26 * k.sc * 0.8, 2.5, 3.9, { ok: true, still: true })
    } },
  { id: 'licensereq', src: 'T42', phrases: ['license required', 'licence required'], ms: 3000,
    band: k => crate(k, 0.3, 0.1, 2.9) + k.stand('i', [ps(0.1, 0.9, I.stand), ps(0.9, 1.6, I.stamp), ps(1.6, 2.9, I.nod)], 0.7, { dir: -1 }) + k.stamp('LICENSE REQUIRED', 0.3, k.L.gy - 26 * k.sc * 0.8, 0.9, 2.9, { still: true, size: 11 }),
    plate: { card: 'factory', text: 'LICENSE REQUIRED', stamp: true } },
  { id: 'entitylist', src: 'T43', phrases: ['entity list'], ms: 4000,
    band: k => {
      const x = k.x(0.5)
      const y = k.L.y + 4
      const names = ['ACME CLOUD (FICTIONAL)', 'TOTALLY LEGIT SERVERS LLC (FICTIONAL)', 'DEFINITELY A BAKERY (FICTIONAL)', 'RACKS R US (FICTIONAL)']
      const board = `<rect x="${x}" y="${y}" width="${Math.min(170, k.L.w * 0.48)}" height="${Math.min(60, k.L.h - 8)}" rx="2" fill="#F4F1E6" stroke="#6E4E2A"/><rect x="${x + 20}" y="${y - 3}" width="22" height="6" rx="1" fill="#9AA3A8"/>`
      const cid = `${k.act.p}el`
      const list = names.map((n, i) => M(x + 5, y + 14 + i * 11, n, 7.5, '#1B2317')).join('')
      const scroll = `<defs><clipPath id="${cid}"><rect x="${x}" y="${y + 4}" width="${Math.min(170, k.L.w * 0.48)}" height="${Math.min(52, k.L.h - 14)}"/></clipPath></defs><g clip-path="url(#${cid})">${k.act.kf(`<g>${list}</g>`, [[0, 'transform:translateY(20px)'], [0.4, 'transform:translateY(20px)'], [3.0, 'transform:translateY(-6px)']])}</g>`
      k.still += `<g clip-path="url(#${cid})">${list}</g>`
      return k.show(board, 0.1, 3.9, { still: true }) + scroll + crate(k, 0.2, 0.1, 3.9) + k.show(labelSvg(k.x(0.2), k.L.gy - 20 * k.sc * 0.8, 'LISTED', k.P.alert, '#050705', 7.5), 2.4, 3.9, { still: true })
    } },
  { id: 'dummy', src: 'T44', phrases: ['dummy server', 'cardboard server'], ms: 4000,
    band: k => crate(k, 0.2, 0.1, 1.0, false, false) + crate(k, 0.2, 1.0, 3.9, true) + k.show(cardboardSvg(k.x(0.2) + 18 * k.sc, k.L.gy, 30, 16), 1.1, 3.9, { still: true }) + k.stand('i', [ps(0.1, 1.4, I.stand), ps(1.4, 2.4, I.knock), ps(2.4, 3.9, I.stand)], 0.5, { dir: -1 }) + k.act.cue('pop', 1.6, D(k.x(0.36), k.L.y + 16, 'BONK', 12, k.P.a2), { d: 0.7 }) + k.stand('j', [ps(0.1, 2.2, J.idle), ps(2.2, 3.9, J.palm)], 0.84, { dir: -1 }),
    plate: { card: 'factory', text: 'CARDBOARD SERVER DETECTED' } },
  { id: 'relabel', src: 'T45', phrases: ['relabel the boxes'], ms: 4000,
    band: k => {
      const cx = k.x(0.4)
      const ly = k.L.gy - 14 * k.sc
      return crate(k, 0.4, 0.1, 3.9) + k.rim(k.stand('c', [ps(0.1, 1.8, C.label)], 0.16)) + k.stand('i', [ps(1.8, 3.9, I.stand)], 0.66, { dir: -1 }) + k.show(labelSvg(cx, ly, 'DEFINITELY NOT GPUS', '#F4F1E6', '#050705', 8), 0.9, 2.5) + k.show(labelSvg(cx, ly, 'GPUS', k.P.alert, '#050705', 9), 2.5, 3.9, { still: true })
    } },
  { id: 'hairdryer', src: 'T46', phrases: ['hairdryer'], all: ['serial number'], ms: 5000,
    band: k => {
      const tx = k.x(0.62)
      const toaster = `<rect x="${tx}" y="${k.L.gy - 14}" width="22" height="14" rx="3" fill="#9AA3A8"/><rect x="${tx + 4}" y="${k.L.gy - 16}" width="5" height="3" fill="#16191A"/><rect x="${tx + 12}" y="${k.L.gy - 16}" width="5" height="3" fill="#16191A"/>`
      const lab = k.act.mv(labelSvg(0, 0, 'SN 0000', '#F4F1E6', '#050705', 7), [[0, k.x(0.38), k.L.gy - 20], [1.0, k.x(0.38), k.L.gy - 20], [1.6, k.x(0.5), k.L.y + 10], [2.2, tx + 11, k.L.gy - 18]], { ease: 'ease-in-out' })
      return k.rim(k.stand('c', [ps(0.1, 2.0, C.dryer)], 0.14)) + k.show(cardboardSvg(k.x(0.34), k.L.gy, 30, 18), 0.1, 4.9, { still: true }) + lab + k.show(toaster, 0.1, 4.9, { still: true }) + k.stand('i', [ps(2.2, 3.0, I.stand), ps(3.0, 4.9, I.stamp)], 0.84, { dir: -1 }) + k.stamp('NOT A SERVER', 0.66, k.L.gy - 26, 3.1, 4.9, { size: 10, still: true })
    } },
  { id: 'nobackdoors', src: 'T47', phrases: ['no kill switches', 'no backdoors', 'no kill switch'], ms: 3000,
    band: k => ['NO BACKDOORS', 'NO KILL SWITCHES', 'NO SPYWARE'].map((t, i) => k.stamp(t, 0.18 + i * 0.32, k.L.y + k.L.h * 0.5, 0.3 + i * 0.5, 2.9, { ok: true, size: 10, still: true, rot: -4 + i * 4 })).join('') + k.show(`<title>A blog title, Aug 2025</title>`, 0.1, 2.9) + k.foot('a blog title, Aug 2025', 1.6, 2.9, { still: true }) },
  { id: 'trenchcoat', src: 'T48', phrases: ['three gpus in a trench coat', 'gpus in a trench coat'], ms: 5000,
    band: k => {
      k.cast('cf', PR.NV_GPU_CARD_FRONT)
      const cs = Math.min(0.45, k.sc * 0.32)
      const x = k.x(0.42)
      const stack = [0, 1, 2].map(i => k.act.mv(k.act.still('cf', 0, 0, 1, cs), [[0, x, k.L.gy - 8 - i * 12 * cs * 2.4], [2.4, x, k.L.gy - 8 - i * 12 * cs * 2.4], [3.2 + i * 0.2, k.x(0.16), k.L.gy - 10]], { ease: 'ease-in' })).join('')
      k.cast('cEmpty', CS.NV_COAT_EMPTY)
      const coatGone = k.act.mv(k.act.still('cEmpty', 0, 0, 1, k.sc * 0.8), [[0, x, k.L.gy - 6], [2.2, x, k.L.gy - 6], [2.3, x, k.L.y + 10], [2.9, x + 30, k.L.gy - 6]], { ease: 'ease-out' })
      return crate(k, 0.16, 0.1, 4.9) + k.rim(k.walk('c', [C.walk], 0.42, 0.1, 1.6, [ps(1.6, 2.2, C.walk)], { from: 'r', still: false })) + k.show(stack, 2.2, 4.9, { fade: 0.02 }) + k.rim(k.show(coatGone, 2.2, 4.9, { fade: 0.02 })) + k.cap('PAPERWORK 1 · TRENCH COAT 0', 3.2, 4.9, { xf: 0.55, size: 11, still: true }) + k.act.cue('pop', 3.6, D(k.x(0.82), k.L.y + k.L.h * 0.55, 'TWEET!', 11, k.P.a2), { d: 0.8 })
    } },
  { id: 'feeschedule', src: 'T49', phrases: ['export fee schedule'], ms: 4000,
    slide: () => ({ title: 'FEE SCHEDULE UPDATED', cards: [{ label: 'AUG 2025', sub: '15 %' }, { label: 'DEC 2025', sub: '25 %', hot: true }], foot: 'dated facts; the turnstile has no opinion', tag: 'TURNSTILE' }) },
  { id: 'rental', src: 'T50', phrases: ['rental loophole'], ms: 4000,
    band: k => {
      const rx = k.x(0.86)
      const cable = `<path d="M${k.L.x + 6} ${k.L.gy - 8}H${rx}" stroke="${k.P.ray}" stroke-width="1.4"/>`
      const cut = k.x(0.45)
      const scissors = `<g transform="translate(${cut} ${k.L.gy - 8})"><circle cx="-4" cy="-6" r="2.5" fill="none" stroke="#DCE3E6"/><circle cx="4" cy="-6" r="2.5" fill="none" stroke="#DCE3E6"/><path d="M-3 -4L2 4M3 -4L-2 4" stroke="#DCE3E6" stroke-width="1.2"/></g>`
      return k.prop('rack', PR.NV_RACK_0, 0.86, 0.1, 3.9, { sc: k.sc * 0.8, still: true }) + k.show(cable, 0.1, 1.6) + k.show(`<path d="M${k.L.x + 6} ${k.L.gy - 8}H${cut - 3}M${cut + 3} ${k.L.gy - 6}H${rx}" stroke="${k.P.ray}" stroke-width="1.4"/>`, 1.6, 3.9, { still: true }) + k.act.cue('pop', 1.5, scissors, { d: 0.6 }) + k.cap('5 NEW STOPS: LICENSE REQUIRED', 2.0, 3.9, { xf: 0.45, size: 11, still: true })
    } },
  { id: 'whereismygpu', src: 'T50b', phrases: ['where is my gpu'], ms: 4000,
    band: k => {
      let s = ''
      const xs = [0.12, 0.32, 0.52, 0.72].map(f => k.x(f))
      xs.forEach((x, i) => { s += k.show(`<rect x="${x - 8}" y="${k.L.gy - 12}" width="16" height="11" fill="#B98A52" stroke="#6E4E2A"/>${M(x - 7, k.L.gy - 15, `STOP ${'ABCD'[i]}`, 7, k.P.sub)}`, 0.1, 3.9, { still: true }) })
      const cart = `<path d="M${k.x(0.9) - 8} ${k.L.gy - 12}h14l-2 7h-10z" fill="none" stroke="${k.P.a2}" stroke-width="1.2"/><circle cx="${k.x(0.9) - 5}" cy="${k.L.gy - 2}" r="1.5" fill="${k.P.a2}"/><circle cx="${k.x(0.9) + 3}" cy="${k.L.gy - 2}" r="1.5" fill="${k.P.a2}"/>`
      const dot = k.act.mv(`<circle r="3" fill="${k.P.alert}"/>`, [[0, xs[0] as number, k.L.gy - 18], [0.6, xs[1] as number, k.L.gy - 18], [1.2, xs[2] as number, k.L.gy - 18], [1.8, xs[3] as number, k.L.gy - 18], [2.4, k.x(0.9), k.L.gy - 14]], { ease: 'steps(5,end)' })
      return s + k.show(cart, 0.1, 3.9, { still: true }) + dot + k.cap('IT WAS IN YOUR CART', 2.5, 3.9, { xf: 0.5, size: 11, still: true })
    } },
  // ---- 3.4 Public moments (verified 2024-2025 moments; caricatures by costume; only the verified quotes)
  { id: 'whathell', src: 'T51', phrases: ['what the hell is nvidia'], ms: 6000, toast: VERIFIED.whatJobToast,
    band: k => {
      const views = PR.NV_EMBLEM_COIN_TURN.map((sp, i) => { const key = `co${i}`; k.cast(key, sp); return key })
      const cx = k.x(0.66)
      const cy = k.L.y + 4 + 16 * k.sc * 0.55
      const segs: [number, number, string][] = []
      for (let t = 0, i = 0; t < 5.9; t += 0.18, i++) segs.push([r1(t), r1(t + 0.18), views[i % views.length] as string])
      k.still += k.act.still('co0', cx, cy, 1, k.sc * 0.55)
      return k.act.actor('coin', segs, [[0, cx, cy], [5.9, cx, cy]], { sc: k.sc * 0.55 }) +
        k.walk('rc', [['rcW1', CS.NV_RC_WALK1], ['rcW2', CS.NV_RC_WALK2]], 0.22, 0.1, 1.2, [ps(1.2, 3.2, ['rcSq', CS.NV_RC_SQUINT]), ps(3.2, 5.9, ['rcTh', CS.NV_RC_THUMBS])], { from: 'l' }) +
        k.stand('j', [ps(0.1, 3.6, J.idle), ps(3.6, 5.9, J.bow)], 0.82, { dir: -1 }) + k.bubble(VERIFIED.whatHell, 0.22, 1.3, 3.1) + k.bubble(VERIFIED.whatJob, 0.22, 3.3, 5.8, { still: true }) + k.foot('— D. Trump, AI summit, Jul 2025', 1.4, 5.9, { still: true })
    } },
  { id: 'speaker', src: 'T52', phrases: ['put me on speaker'], ms: 4000,
    band: k => {
      const x = k.x(0.42)
      const y = k.L.y + 12
      const icon = `<path d="M${x} ${y + 4}h4l5 -4v14l-5 -4h-4z" fill="#F1F5EC"/><path d="M${x - 2} ${y + 13}l16 -14" stroke="${k.P.alert}" stroke-width="1.6"/>`
      return k.stand('j', [ps(0.1, 3.9, J.phone)], 0.24) + k.show(icon, 0.5, 3.9, { still: true }) + k.bubble('…', 0.86, 1.2, 3.9) + k.cap('SPEAKERPHONE: STILL LOOKING', 1.4, 3.9, { xf: 0.62, size: 11, still: true })
    } },
  { id: 'nineteen', src: 'T53', phrases: ['built in nineteen days', 'built in 19 days'], ms: 6000, toast: VERIFIED.superhuman,
    band: k => {
      k.cast('rack', PR.NV_RACK_0)
      const rs = Math.min(0.7, (k.L.h - 10) / 48)
      let s = ''
      for (let i = 0; i < 6; i++) s += k.act.on(k.act.still('rack', k.x(0.08 + i * 0.09), k.L.gy - 24 * rs, 1, rs), 0.3 + i * 0.5, 5.9)
      for (let i = 0; i < 6; i++) k.still += k.act.still('rack', k.x(0.08 + i * 0.09), k.L.gy - 24 * rs, 1, rs)
      const day = [1, 4, 8, 12, 16, 19].map((d, i) => k.act.on(D(k.x(0.62), k.L.y + 16, `DAY ${d}`, 13, k.P.a2), 0.3 + i * 0.5, i === 5 ? 5.9 : 0.8 + i * 0.5)).join('')
      k.still += D(k.x(0.62), k.L.y + 16, 'DAY 19', 13, k.P.a2)
      return s + day + k.stand('bt', [ps(3.2, 5.9, ['btHat', CS.NV_BT_HARDHAT])], 0.86, { dir: -1 }) + k.foot(VERIFIED.superhuman, 3.4, 5.9, { still: true })
    },
    plate: { card: 'factory', text: 'DAY 1 → DAY 19' } },
  { id: 'smallest', src: 'T54', phrases: ['smallest supercomputer'], ms: 6000,
    band: k => {
      const rx = k.x(0.9)
      const rh = Math.max(30, k.L.h - 14)
      const rocket = k.act.mv(rocketSvg(0, 0, rh), [[0, rx, k.L.gy + rh + 8], [0.2, rx, k.L.gy + rh + 8], [1.4, rx, k.L.gy - 6]], { ease: 'settle' })
      k.still += `<g transform="translate(${rx} ${k.L.gy - 6})">${rocketSvg(0, 0, rh)}</g>`
      const box = k.act.mv(goldBox(0, 0, 0.9), [[0, k.x(0.3), k.L.gy - 26 * k.sc], [2.0, k.x(0.3), k.L.gy - 26 * k.sc], [2.8, k.x(0.52), k.L.gy - 26 * k.sc]], { ease: 'ease-in-out' })
      return rocket + k.stand('j', [ps(0.1, 4.0, J.present), ps(4.0, 5.9, J.wave)], 0.26) + k.stand('bt', [ps(0.1, 2.8, ['btWave', CS.NV_BT_WAVE]), ps(2.8, 5.9, ['btRx', CS.NV_BT_RECEIVE])], 0.6, { dir: -1 }) + k.show(box, 1.0, 5.9) + k.cap('SMALLEST SUPERCOMPUTER · BIGGEST ROCKET · OCT 2025', 3.0, 5.9, { xf: 0.45, size: 10, still: true })
    } },
  { id: 'firstdgx', src: 'T55', phrases: ['first dgx', 'first dgx-1', 'first dgx 1'], ms: 4000,
    band: k => {
      const bx = k.x(0.36)
      const box = `<rect x="${bx}" y="${k.L.gy - 20}" width="36" height="20" fill="#16191A" stroke="#9AA3A8"/><rect x="${bx + 3}" y="${k.L.gy - 17}" width="30" height="2" fill="${k.P.a}"/>`
      const sil = [0, 1, 2].map(i => `<rect x="${k.x(0.66) + i * 12}" y="${k.L.gy - 40 * k.sc * 0.8}" width="9" height="${40 * k.sc * 0.8}" rx="4" fill="#2C3828"/>`).join('')
      return k.show(box, 0.1, 3.9, { still: true }) + k.stand('j', [ps(0.1, 3.9, J.sign)], 0.18) + squiggle(k, bx + 4, k.L.gy - 8, 0.8) + k.show(sil, 0.1, 3.9, { still: true }) + k.cap('2016', 0.4, 3.9, { xf: 0.5, size: 13, still: true })
    } },
  { id: 'pledge', src: 'T56', phrases: ['five hundred billion'], ms: 5000,
    slide: () => ({ title: 'UP TO $500B OF US AI INFRASTRUCTURE*', cards: [{ label: 'HARD HATS', sprite: CS.NV_JENSEN_HARDHAT }, { label: 'RACKS', sprite: PR.NV_RACK_0 }, { label: 'CRANE', sub: 'lowering…' }], foot: '*announced Apr 2025 · "up to" doing the heavy lifting' }) },
  // ---- 3.5 The pretend market (a joke, not data)
  { id: 'split', src: 'T57', phrases: ['ten for one split', '10 for 1 split', 'ten-for-one split'], ms: 3000,
    pane: o => (o.card === 'task' ? splitSlide(o) : '') },
  { id: 'onechip', src: 'T58', phrases: ['the whole market is one chip'], ms: 3000,
    slide: () => ({ title: 'THE INDEX', cards: Array.from({ length: 6 }, (_, i) => ({ label: 'CHIP', hot: i === 5 })), foot: 'ALWAYS HAS BEEN. (not data, not advice)' }) },
]

// ---------------------------------------------------------------- two bespoke pane layers
/** T30: the little robot crosses the KEYNOTE stage floor (under the slide). */
const robotStage = (o: NvActArgs): string => {
  const k = new Kit('nv-robot-p', 5000, o.start, o.W, o.H, o.m, { x: 0, y: 0, w: o.W, h: o.H, gy: 192, sc: 1 })
  const body = k.walk('r', [['rW1', CS.NV_ROBOT_WALK1], ['rW2', CS.NV_ROBOT_WALK2]], 0.7, 0.1, 3.8, [ps(3.8, 4.9, ['rWave', CS.NV_ROBOT_WAVE])], { from: 'l', sc: 1 })
  return k.act.done(`<g data-egg="nv-robot-p">${body}</g>`, k.still)
}
/** T57: the KEYNOTE slide splits into 10 minis, then merges back. */
const splitSlide = (o: NvActArgs): string => {
  const P = pal(o.m)
  const k = new Kit('nv-split-p', 3000, o.start, o.W, o.H, o.m, { x: 8, y: 34, w: o.W - 16, h: 112, gy: 146, sc: 1 })
  const w = (o.W - 16 - 9 * 4) / 10
  let minis = ''
  for (let i = 0; i < 10; i++) minis += `<rect x="${r1(8 + i * (w + 4))}" y="60" width="${r1(w)}" height="60" rx="2" fill="#000000" stroke="${P.line}"/><rect x="${r1(8 + i * (w + 4))}" y="60" width="${r1(w)}" height="2" fill="${P.a}"/>`
  const plate = capPlate('10 FOR 1 · STILL ONE KEYNOTE', o.W / 2, 128, P, 10.5)
  const body = k.act.on(`<rect x="8" y="34" width="${o.W - 16}" height="112" fill="${P.bg}"/>`, 0.1, 2.9) + k.act.kf(`<g>${minis}</g>`, [[0, 'transform:scaleX(.1)'], [0.2, 'transform:scaleX(.1)'], [0.7, 'transform:scaleX(1)'], [2.2, 'transform:scaleX(1)'], [2.8, 'transform:scaleX(.1);opacity:0']], { origin: `${o.W / 2}px 90px`, ease: 'steps(5,end)' }) + k.act.on(plate, 0.8, 2.6)
  return k.act.done(`<g data-egg="nv-split">${body}</g>`, `<rect x="8" y="34" width="${o.W - 16}" height="112" fill="${P.bg}"/>${minis}${plate}`)
}

// ---------------------------------------------------------------- registration
const paneOf = (row: EggRow) => (o: NvActArgs): string => {
  if (o.card === 'task' && row.slide) return slideRow(row.id, o, row.ms, row.slide(o))
  if (row.plate && o.card === row.plate.card) return panePlate(`nv-${row.id}-p${row.plate.card[0]}`, o.W, o.H, o.start, row.ms, o.m, row.plate.text, { ...(row.plate.stamp ? { stamp: true } : {}), ...(row.plate.ok ? { ok: true } : {}), ...(row.plate.sub ? { sub: row.plate.sub } : {}), ...(row.plate.card === 'factory' ? { y: o.H - 40 } : {}) })
  return row.pane ? row.pane(o) : ''
}
/** The act of a row: its band layer in the lane, its pane layers. */
export const actOfRow = (row: EggRow) => ({
  ms: row.ms,
  ...(row.pose ? { pose: row.pose } : {}),
  band: (o: NvActArgs): string => {
    if (!row.band) return ''
    const k = bandKit(`nv-${row.id}-b`, o, row.ms)
    return k ? k.done(row.band(k, o), o.stage as NonNullable<NvActArgs['stage']>, `nv-${row.id}`) : ''
  },
  pane: paneOf(row),
})
for (const row of EGG_ROWS) {
  registerNvTrigger({ id: row.id, phrases: row.phrases, ...(row.solo ? { solo: true } : {}), ...(row.toast ? { toast: row.toast } : {}), ...(row.all ? { all: row.all } : {}) })
  registerNvAct(row.id, actOfRow(row))
  registerNvPlay(row.id, `the ${row.src} egg ("${row.phrases[0]}")`, at => setNvTyped(row.id, at))
}
export const EGG_IDS = EGG_ROWS.map(r => r.id)
void T
void dinW
void stampSvg
void botRow
export type { NvMode }
