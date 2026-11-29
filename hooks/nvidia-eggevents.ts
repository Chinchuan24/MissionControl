// NVIDIA (unofficial fan parody): the EVENT eggs (nvidia-EGGS.md §4, all 34) and the signature mechanics (§2, M1-M8). The register
// raises `nvEvent(kind, args)` at the same moments as The Boys' events (plus push, model, weekend, cost50); the listeners here keep
// the little memory each needs (a failing test run, the refused tool, the cost steps, the idle stretch), start an act through the
// typed slot (one at a time: never over an act already playing) and return the toast. Small pane beats that need no band
// (ALLOCATED, SIGNED, DRIVER CRASHED, NEW DIE, DAY 7 OF 7, 8GB WAS ENOUGH*, BENCHMARK) draw from `nvEggLayer` for a few seconds,
// pinned to the event, and never hush the routes. The lower third's crawl (M8) and the net labels (M3) are pure functions here.
import { D, M, dinW, monoW, pal, sansW } from './nvidia'
import type { NvMode } from './nvidia'
import { nvActAt, onNvEvent, registerNvAct, registerNvPlay } from './nvidia-eggs'
import type { NvActArgs, NvEventArgs, NvEventKind } from './nvidia-eggs'
import { nvFx, nvTypedRaw, setNvTyped } from './nvidia-show'
import { EGG_ROWS, actOfRow, captionRun, openerBand, receiptBeat } from './nvidia-eggacts'
import type { EggRow } from './nvidia-eggacts'
import { Kit, bars, botRow, capPlate, labelSvg, plugSvg, stampSvg } from './nvidia-eggkit'
import { CRAWL_TAKEOVER, HEADLINES, NET_LABELS, TOASTS, VERIFIED, pick } from './nvidia-eggpools'
import * as PR from './nvidia-props'
import * as SP from './nvidia-sprites'
import * as CS from './nvidia-egg-sprites'
import * as fx from './stage/fx'
import * as light from './stage/light'
import { pin } from './smooth'
import { r1 } from './stage/timeline'

// ---------------------------------------------------------------- memory
type Mem = { fails: number; failing: boolean; fails3At: number; errRun: number; lint: boolean; refused: Map<string, number>; cost: number; idleFrom: number; idle10: boolean; idle20: boolean; night: number; model: string; ctx: number; tool?: { id: string; tool: string; at: number }; firstDone: boolean; agents: number; market?: { kind: 'down' | 'up'; at: number }; crawl?: { kind: string; at: number }; pending: string[]; beats: { card: 'cred' | 'task' | 'log' | 'factory'; text: string; at: number; ms: number; ok?: boolean }[]; label: { label: string; at: number }[]; gaps: Map<string, number> }
const fresh = (): Mem => ({ fails: 0, failing: false, fails3At: 0, errRun: 0, lint: false, refused: new Map(), cost: 0, idleFrom: 0, idle10: false, idle20: false, night: 0, model: '', ctx: 0, firstDone: false, agents: 0, pending: [], beats: [], label: [], gaps: new Map() })
let S: Mem = fresh()
/** Tests: forget everything. */
export const resetNvEggEvents = (): void => { S = fresh() }
export const nvEggMem = (): Readonly<Mem> => S
/** True (and remembered) when `key` has not fired within `ms`. */
const gap = (key: string, at: number, ms: number): boolean => {
  const last = S.gaps.get(key)
  if (last !== undefined && at - last < ms) return false
  S.gaps.set(key, at)
  return true
}
/** Starts an event act now, unless an act already plays (one at a time). */
export const playEgg = (kind: string, at: number): boolean => {
  if (nvActAt(at)) return false
  const raw = nvTypedRaw()
  if (raw && at - raw.at < 6_000) return false
  setNvTyped(kind, at)
  return true
}
/** A small pane beat (no band): shown `ms` on one card, pinned to `at`. */
const beat = (card: Mem['beats'][number]['card'], text: string, at: number, ms = 3_000, ok = false): void => { S.beats = [...S.beats.filter(b => at - b.at < 3_600_000), { card, text, at, ms, ok }].slice(-8) }
/** The next route's net name (M3): an event can claim it. */
const claimLabel = (label: string, at: number): void => { S.label = [...S.label, { label, at }].slice(-4) }

// ---------------------------------------------------------------- the event acts (band + pane), registered and replayable
const E = (id: string, src: string, ms: number, row: Omit<EggRow, 'id' | 'src' | 'ms' | 'phrases'>): EggRow => ({ id, src, ms, phrases: [], ...row })
/** The LICENSE DESK (M4): a desk and its barrier arm at the lane's right; the crate rolls up to it. */
const desk = (k: Kit, arm: 'down' | 'up' | 'broken', t0: number): string => {
  const x = k.x(0.62)
  const y = k.L.gy - 18
  const deskSvg = `<rect x="${x}" y="${y}" width="44" height="18" fill="#2C3828" stroke="${k.P.silver}"/><rect x="${x + 3}" y="${y + 3}" width="38" height="3" fill="${k.P.silk}"/>${M(x + 4, y + 14, 'CUSTOMS', 7, k.P.text)}`
  const post = `<rect x="${x + 46}" y="${y - 6}" width="3" height="24" fill="${k.P.silver}"/>`
  const armSvg = (rot: number): string => `<g transform="translate(${x + 47.5} ${y - 4}) rotate(${rot})"><rect x="0" y="-1.5" width="${Math.min(60, k.L.w * 0.25)}" height="3" fill="${k.P.alert}"/><rect x="10" y="-1.5" width="6" height="3" fill="#F1F5EC"/><rect x="26" y="-1.5" width="6" height="3" fill="#F1F5EC"/></g>`
  let s = k.show(deskSvg + post, t0, k.ms / 1000 - 0.1, { still: true })
  if (arm === 'down') s += k.show(armSvg(0), t0, k.ms / 1000 - 0.1, { still: true })
  else if (arm === 'up') s += k.show(armSvg(0), t0, 1.4) + k.show(armSvg(-70), 1.4, k.ms / 1000 - 0.1, { still: true })
  else s += k.show(armSvg(0), t0, 1.0) + k.show(armSvg(35), 1.0, k.ms / 1000 - 0.1, { still: true }) + fx.debris(k.act, 1.0, x + 60, y - 4, { n: 5, seed: 'nvarm', colors: [k.P.alert, '#F1F5EC'] })
  return s
}
const rollingCrate = (k: Kit, x0: number, x1: number, t0: number, t1: number, back?: number): string => {
  k.cast('cr', PR.NV_CRATE_0)
  const sc = k.sc * 0.8
  const y = k.cy(PR.NV_CRATE_0, sc)
  const keys: [number, number, number][] = [[0, k.x(x0), y], [t0, k.x(x0), y], [t1, k.x(x1), y]]
  if (back !== undefined) keys.push([t1 + 0.8, k.x(back), y])
  k.still += k.act.still('cr', k.x(back ?? x1), y, 1, sc)
  return k.act.mv(k.act.still('cr', 0, 0, 1, sc), keys, { ease: 'ease-in-out' })
}
/** RTX FLASH (M2): the comparison slider's half sweep inside the lane: one side flat (RTX OFF), the other glossy. */
const flash = (k: Kit, kind: 'off' | 'on' | 'fix'): string => {
  const { x, y, w, h } = k.L
  const mid = x + w / 2
  const from = kind === 'on' ? x - 4 : x + w + 4
  const div = `<rect x="-1" y="${y}" width="2" height="${h}" fill="${k.P.ray}"/><rect x="-.5" y="${y}" width="1" height="${h}" fill="#FFFFFF"/>`
  const keys: [number, number, number][] = kind === 'fix' ? [[0, x - 4, 0], [0.2, x - 4, 0], [2.4, x + w + 4, 0]] : [[0, from, 0], [0.2, from, 0], [1.0, mid, 0], [k.ms / 1000 - 0.8, mid, 0], [k.ms / 1000 - 0.1, from, 0]]
  const flat = `<rect x="${kind === 'on' ? x : mid}" y="${y}" width="${w / 2}" height="${h}" fill="#3A403C" opacity=".55"/><rect x="${kind === 'on' ? x : mid}" y="${y}" width="${w / 2}" height="${h}" fill="url(#${k.act.p}dq)" opacity=".5"/>`
  const pat = `<defs><pattern id="${k.act.p}dq" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#8C9A83"/><rect x="2" y="2" width="2" height="2" fill="#8C9A83"/></pattern></defs>`
  const tabL = capPlate('RTX OFF', kind === 'on' ? x + w * 0.25 : x + w * 0.75, y + 4, k.P, 11)
  const tabR = capPlate(kind === 'off' ? 'RTX OFF' : 'RTX ON (PREVIEW)', kind === 'on' ? x + w * 0.75 : x + w * 0.25, y + 4, k.P, 11, k.P.a2)
  let s = pat
  if (kind !== 'fix') s += k.show(flat, 0.9, k.ms / 1000 - 0.6, { still: true })
  if (kind === 'on') s += light.sweep({ id: `${k.act.p}gl`, x: mid, y, w: w / 2, h, act: k.act, t0: 1.0, t1: 1.8, color: '#FFFFFF', op: 0.6 }).svg + k.show(tabR, 1.0, k.ms / 1000 - 0.6, { still: true }) + k.show(tabL, 1.0, k.ms / 1000 - 0.6)
  else if (kind === 'off') s += k.show(tabL, 1.0, k.ms / 1000 - 0.6, { still: true })
  else s += k.cap('FLAT → RAY TRACED', 0.6, 2.6, { xf: 0.5, still: true })
  if (kind !== 'on') k.fig += k.act.on(`<rect x="18" y="36" width="38" height="42" fill="#3A403C" opacity=".5"/>`, 0.6, kind === 'fix' ? 1.4 : k.ms / 1000 - 0.6, { fade: 0.15 })
  return s + k.act.mv(`<g>${div}</g>`, keys.map(([t, xx, yy]) => [t, xx, yy] as [number, number, number]), { ease: 'cubic-bezier(.45,0,.55,1)' })
}
/** DLSS COMPACTION (E9): the lane re-sharpens from blocks in 4 steps. */
const dlss = (k: Kit): string => {
  const { x, y, w, h } = k.L
  let s = ''
  ;[16, 8, 4, 2].forEach((b, i) => {
    const id = `${k.act.p}b${b}`
    s += k.act.on(`<defs><pattern id="${id}" width="${b * 2}" height="${b * 2}" patternUnits="userSpaceOnUse"><rect width="${b}" height="${b}" fill="${k.P.a}" opacity=".35"/><rect x="${b}" y="${b}" width="${b}" height="${b}" fill="${k.P.a}" opacity=".35"/></pattern></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#${id})"/>`, 0.3 + i * 0.45, 0.3 + (i + 1) * 0.45)
  })
  return s + k.cap('UPSCALING CONTEXT FROM 1/4 RES', 0.2, 3.9, { xf: 0.5, size: 11, still: true }) + k.foot('*3 of 4 memories generated', 1.6, 3.9, { still: true })
}
/** THE RECEIPT (M1) for a cost step. */
const receiptRow = (id: string, src: string, usd: number, n: number, crd: boolean): EggRow => E(id, src, crd ? 6000 : 4500, {
  pose: 'grin',
  band: k => receiptBeat(k, ['GPUS x1', 'TOKENS', 'JACKET INCL.', '----------', `SPENT $${usd.toFixed(2)}`, `YOU SAVED ${bars(n)}*`], 0.1) + k.foot('*Jensen math', 2.4, k.ms / 1000 - 0.1, { still: true }) + (crd ? k.cap('CHIEF REVENUE DESTROYER', 2.2, 5.9, { xf: 0.68, still: true }) + fx.confetti(k.act, 2.4, k.x(0.68), k.L.y + 14, { n: 10, seed: 'nvcrd', colors: [k.P.a, k.P.gold, '#FFFFFF'], px: 3 }) : ''),
  plate: { card: 'cred', text: `RECEIPTS · YOU SAVED ${bars(Math.min(8, n))}` },
})
export const EVENT_ROWS: EggRow[] = [
  E('firstprompt', 'E1', 6000, { band: k => openerBand(k, ['I am a to-do list.', 'I am a stack trace.', 'I am your first prompt.']), slide: () => ({ title: 'GOOD MORNING', lines: ['I am a to-do list.', 'I am a stack trace.', 'I am your first prompt.'] }) }),
  E('jacketdrop', 'E2', 3000, { band: k => {
    k.cast('jk0', PR.NV_JACKET_0)
    k.fig += k.act.mv(k.act.still('jk0', 0, 0, 1, 0.9), [[0, 37, 10], [0.3, 37, 10], [1.0, 37, 58]], { ease: 'cubic-bezier(.5,0,1,1)' }) + fx.dust(k.act, 1.0, 37, 76, { n: 4, seed: 'nvjd' })
    return k.cap('JACKET: ON', 1.0, 2.9, { xf: 0.2, still: true })
  } }),
  E('ding', 'E4', 4500, { band: (k, o) => (EGG_ROWS.find(r => r.id === 'checkoven')?.band?.(k, o) ?? '') }),
  E('rtxoff', 'E5', 4500, { band: k => flash(k, 'off'), pane: o => (o.card === 'task' ? capOnSlide('nv-rtxoff-s', o, 4500, 'RTX OFF: BUGS STILL THERE') : '') }),
  E('rtxon', 'E6', 3500, { band: k => flash(k, 'on') }),
  E('rtxfix', 'E7', 3000, { band: k => flash(k, 'fix') }),
  E('dlss', 'E9', 4000, { band: k => dlss(k), plate: { card: 'cred', text: 'VRAM: REFILLED (UPSCALED)' } }),
  E('plug', 'E11', 3000, { pose: 'glint', band: k => {
    const x = k.x(0.3)
    const y = k.L.gy - 14
    return k.show(plugSvg(x, y, '#FFB627'), 0.1, 0.9) + k.show(plugSvg(x, y, '#FF9A4A'), 0.9, 1.7) + k.show(plugSvg(x, y, '#FF5B4A'), 1.7, 2.9, { still: true }) + k.stand('j', [[0.1, 2.9, 'jLaugh', SP.NV_JENSEN_LAUGH]], 0.62) + fx.smoke(k.act, 1.8, x + 6, y - 2, { seed: 'nvpg', n: 2 }) + k.cap('PLUG_16P: WARM*', 0.5, 2.9, { xf: 0.62, size: 11, still: true }) + k.foot('*a cartoon glow, not a safety claim', 1.0, 2.9)
  } }),
  E('shortage', 'E14', 5000, { band: k => k.act.mv(botRow(0, 0, 6, k.P, 16), [[0, k.L.x + k.L.w, k.L.gy], [0.2, k.L.x + k.L.w, k.L.gy], [2.0, k.x(0.12), k.L.gy]], { ease: 'steps(10,end)' }) + k.stand('g', [[2.0, 4.9, 'gPiggy', CS.NV_GAMER_PIGGY]], 0.12 + 6 * 16 / Math.max(1, k.L.w) + 0.06, { sc: k.sc * 1.1 }) + k.cap('SHORTAGE · PLEASE QUEUE', 1.0, 4.9, { xf: 0.62, size: 11, still: true }) }),
  receiptRow('receipt1', 'E16 $1', 1, 2, false),
  receiptRow('receipt5', 'E16 $5', 5, 5, false),
  receiptRow('receipt20', 'E16 $20', 20, 9, false),
  receiptRow('receipt50', 'E17 $50', 50, 14, true),
  E('license', 'E18', 4000, { band: k => desk(k, 'down', 0.1) + rollingCrate(k, 1.05, 0.5, 0.2, 1.0, 0.18) + k.stamp('LICENSE REQUIRED', 0.36, k.L.y + k.L.h * 0.35, 1.0, 1.9, { size: 11 }) + k.stamp('DENIED', 0.36, k.L.y + k.L.h * 0.35, 2.0, 3.9, { still: true, size: 13 }), plate: { card: 'factory', text: 'LICENSE REQUIRED', stamp: true } }),
  E('granted', 'E19', 3500, { band: k => desk(k, 'up', 0.1) + rollingCrate(k, 0.18, 1.1, 1.4, 2.8) + k.stamp('GRANTED', 0.36, k.L.y + k.L.h * 0.35, 0.6, 3.4, { ok: true, still: true, size: 13 }), plate: { card: 'factory', text: 'GRANTED', stamp: true, ok: true } }),
  E('cleared', 'E20', 3500, { band: k => desk(k, 'up', 0.1) + rollingCrate(k, 0.05, 1.1, 0.6, 2.8) + k.stamp('CLEARED CUSTOMS', 0.36, k.L.y + k.L.h * 0.35, 1.2, 3.4, { ok: true, still: true, size: 11 }) }),
  E('forcepush', 'E21', 3500, { band: k => desk(k, 'broken', 0.1) + rollingCrate(k, 0.0, 1.15, 0.3, 1.4) + k.stamp('…CLEARED?', 0.36, k.L.y + k.L.h * 0.35, 2.2, 3.4, { still: true, size: 13 }) }),
  E('safemode', 'E23', 5000, { band: k => {
    const id = `${k.act.p}sm`
    const pat = `<defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#0000AA" opacity=".45"/><rect width="3" height="3" fill="#AAAAAA" opacity=".25"/></pattern></defs>`
    k.fig += k.act.on(`<rect x="18" y="36" width="38" height="42" fill="#0000AA" opacity=".35"/>`, 0.2, 4.8, { fade: 0.1 })
    return pat + k.show(`<rect x="${k.L.x}" y="${k.L.y}" width="${k.L.w}" height="${k.L.h}" fill="url(#${id})"/>`, 0.2, 4.8) + k.cap('SAFE MODE · 640×480 · 16 COLOURS', 0.3, 4.8, { xf: 0.5, size: 11, still: true }) + k.stand('j', [[0.3, 4.8, 'jPalm', SP.NV_JENSEN_FACEPALM]], 0.82, { dir: -1 })
  } }),
  E('nvlink', 'E25', 3000, { band: k => {
    const x = k.x(0.3)
    const y = k.L.y + k.L.h * 0.5
    const cable = `<path d="M${k.L.x + 4} ${y}H${x}q8 0 10 14" fill="none" stroke="${k.P.ray}" stroke-width="2"/><rect x="${x + 6}" y="${y + 13}" width="8" height="5" fill="${k.P.silver}"/>`
    return k.show(cable, 0.1, 2.9, { still: true }) + k.cap('NVLINK DOWN', 0.4, 2.9, { xf: 0.62, still: true }) + k.foot('*the cable is in a drawer somewhere', 1.0, 2.9)
  } }),
  E('allocation', 'E26', 4500, { band: k => k.act.mv(`<rect x="0" y="-4" width="34" height="4" fill="#8C6A24"/><rect x="3" y="0" width="4" height="3" fill="#8C6A24"/><rect x="27" y="0" width="4" height="3" fill="#8C6A24"/>`, [[0, k.L.x + k.L.w, k.L.gy - 3], [0.2, k.L.x + k.L.w, k.L.gy - 3], [2.6, k.x(0.1), k.L.gy - 3]], { ease: 'linear' }) + k.cap('ALLOCATION EXHAUSTED · NEXT SHIPMENT: TOMORROW', 0.6, 4.4, { xf: 0.5, size: 10, still: true }) }),
  E('roadmap', 'E27', 4000, { pose: 'glint', band: k => {
    const names = ['HOPPER', 'BLACKWELL', 'RUBIN', 'FEYNMAN']
    let s = ''
    const cw = Math.min(70, (k.L.w - 20) / 4 - 6)
    names.forEach((n, i) => {
      const x = k.L.x + 8 + i * (cw + 6)
      const y = k.L.gy - 26
      const hot = i === 3
      s += k.show(`<rect x="${r1(x)}" y="${y}" width="${r1(cw)}" height="22" rx="2" fill="${k.P.tile2}" stroke="${hot ? k.P.a : k.P.line}"/>${D(x + 4, y + 15, n, Math.min(10, ((cw - 8) / Math.max(1, dinW(n, 10, 0.4))) * 10), hot ? k.P.a2 : '#FFFFFF', 'letter-spacing=".4"')}`, 0.2 + i * 0.35, 3.9, { still: true })
    })
    return s + k.cap('NEW ARCHITECTURE · NAMED AFTER A SCIENTIST', 1.8, 3.9, { xf: 0.5, size: 10, still: true })
  } }),
  E('roadmap-ok', 'E28', 4000, { slide: () => ({ title: 'ROADMAP APPROVED', cards: [{ label: 'STEP 1' }, { label: 'STEP 2' }, { label: 'STEP 3' }, { label: 'STEP 4', sub: 'annual cadence', hot: true }] }) }),
  E('slidecut', 'E29', 3000, { band: k => k.act.mv(capPlate('SLIDE CUT FOR TIME', 0, 0, k.P, 12), [[0, k.x(0.5), k.L.y + 10], [1.6, k.x(0.5), k.L.y + 10], [2.6, k.L.x + k.L.w + 140, k.L.y + 4]], { ease: 'cubic-bezier(.6,0,1,1)' }) + k.stand('j', [[0.1, 2.9, 'jPresent', SP.NV_JENSEN_PRESENT]], 0.2), slide: () => ({ title: 'SLIDE CUT FOR TIME', lines: ['(it was a good slide)'] }) }),
  E('poke', 'E31 20', 4000, { band: k => k.walk('r', [['rW1', CS.NV_ROBOT_WALK1], ['rW2', CS.NV_ROBOT_WALK2]], 0.04, 0.1, 2.2, [[2.2, 3.9, 'rBeep', CS.NV_ROBOT_BEEP]], { from: 'r', dir: -1 }) + k.bubble('*poke*', 0.08, 2.3, 3.6) }),
  E('benchmark', 'E34', 3500, { band: k => {
    let s = ''
    const x = k.x(0.3)
    ;[0.9, 0.6, 0.75].forEach((f, i) => { s += k.act.kf(`<rect x="${x + i * 14}" y="${k.L.gy - 40}" width="10" height="40" fill="${[k.P.a, k.P.done, k.P.ray][i]}"/>`, [[0, 'transform:scaleY(0)'], [0.3 + i * 0.2, 'transform:scaleY(0)'], [1.6 + i * 0.2, `transform:scaleY(${f})`]], { origin: `0px ${k.L.gy}px`, ease: 'steps(8,end)' }) })
    s += `<rect x="${x - 2}" y="${k.L.gy}" width="46" height="1" fill="${k.P.silver}"/>`
    return s + k.cap('BENCHMARK', 0.2, 3.4, { xf: 0.62, still: true }) + k.foot('*FPS: frames per suite', 1.2, 3.4)
  }, pane: o => (o.card === 'task' ? capOnSlide('nv-bench-s', o, 3500, 'BENCHMARK') : '') }),
]
/** A tag plate at the slide's top right (KEYNOTE card), for an event's few seconds. */
const capOnSlide = (id: string, o: NvActArgs, ms: number, text: string): string => {
  const k = new Kit(id, ms, o.start, o.W, o.H, o.m, { x: 8, y: 34, w: o.W - 16, h: 112, gy: 146, sc: 1 })
  const P = pal(o.m)
  const w = dinW(text, 10, 1) + 14
  const svg = `<rect x="${r1(o.W - 16 - w)}" y="42" width="${r1(w)}" height="16" rx="2" fill="${P.a}"/>${D(o.W - 9 - w, 53.5, text, 10, P.ink, 'letter-spacing="1"')}`
  return k.act.done(`<g data-egg="${id}">${k.act.on(svg, 0.2, ms / 1000 - 0.2, { fade: 0.1 })}</g>`, svg)
}
for (const row of EVENT_ROWS) {
  registerNvAct(row.id, actOfRow(row))
  registerNvPlay(row.id, `the ${row.src} event egg`, at => setNvTyped(row.id, at))
}
// The bible's replay names for the mechanics (§6.4): rtx-flash, license, dlss, plug (receipt and the rest are the acts' own ids).
for (const [name, kind, what] of [['rtx-flash', 'rtxoff', 'RTX FLASH: a failed test run (M2)'], ['dlss-compaction', 'dlss', 'DLSS COMPACTION (E9)']] as const) registerNvPlay(name, what, at => setNvTyped(kind, at))
export const EVENT_IDS = EVENT_ROWS.map(r => r.id)

// ---------------------------------------------------------------- the listeners (each returns its toast)
const says = (kind: NvEventKind, fn: (a: NvEventArgs) => string | void): void => onNvEvent(kind, fn)
const TEN = 10 * 60_000
const dayOf = (at: number): number => { const d = new Date(at); return d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate() }
says('resume', a => {
  // E1: the first prompt of the day (the register keeps the day across sessions); E33: on a weekend, DAY 7 OF 7.
  playEgg('firstprompt', a.at)
  const wd = new Date(a.at).getDay()
  if (wd === 0 || wd === 6) {
    beat('cred', 'DAY 7 OF 7', a.at, 3_600_000)
    return TOASTS.weekend
  }
})
says('session', a => { playEgg('jacketdrop', a.at) })
says('long-job', a => { playEgg('ding', a.at) })
says('job-done', a => { S.idleFrom = a.at; S.idle10 = false })
says('test-start', a => { playEgg('benchmark', a.at) })
says('test-fail', a => {
  S.fails++
  S.failing = true
  S.market = { kind: 'down', at: a.at }
  S.crawl = { kind: 'test-fail', at: a.at }
  playEgg('rtxoff', a.at)
  if (S.fails >= 3 && gap('fails3', a.at, 3_600_000)) {
    S.fails3At = a.at
    beat('task', 'CHARACTER: BUILDING', a.at, TEN)
    return TOASTS.fails3
  }
  if (gap('fail', a.at, TEN)) return TOASTS.fail
})
says('test-clean', a => {
  const fixed = S.failing
  S.fails = 0
  S.failing = false
  S.fails3At = 0
  S.market = { kind: 'up', at: a.at }
  if (fixed) {
    playEgg('rtxfix', a.at)
    if (gap('fixed', a.at, TEN)) return TOASTS.fixed
    return
  }
  playEgg('rtxon', a.at)
  if (gap('clean', a.at, TEN)) return TOASTS.clean
})
says('compact', a => { S.crawl = { kind: 'compact', at: a.at }; playEgg('dlss', a.at); return TOASTS.compact })
says('ctx85', a => { claimLabel('VRAM_8GB', a.at) })
says('ctx95', a => { claimLabel('PLUG_16P', a.at); playEgg('plug', a.at) })
says('turbo', a => { claimLabel('TOKENS_OUT', a.at) })
says('agent-spawn', a => {
  S.agents++
  beat('factory', 'ALLOCATED: 1', a.at)
})
says('agent-done', a => {
  if (S.firstDone) return
  S.firstDone = true
  beat('factory', 'SIGNED · HAND-DELIVERED', a.at)
  return TOASTS.handDelivered
})
/** The register reports how many sub-agents run (E14: 5 or more queue up behind the gamer). */
export const nvAgents = (running: number, at: number): string | undefined => {
  if (running >= 5 && gap('shortage', at, 30 * 60_000)) {
    // asked from inside the band draw: the act starts on the next clock tick, so the routes hush before it is drawn
    S.pending = [...S.pending, 'shortage']
    return TOASTS.shortage
  }
  return undefined
}
says('cost1', a => { playEgg('receipt1', a.at); return TOASTS.cost1 })
says('cost5', a => { playEgg('receipt5', a.at); return TOASTS.cost5 })
says('cost20', a => { S.crawl = { kind: 'cost20', at: a.at }; playEgg('receipt20', a.at); return TOASTS.cost20 })
says('cost50', a => { playEgg('receipt50', a.at); return TOASTS.cost50 })
says('permission', a => {
  S.refused.set(a.tool ?? 'tool', a.at)
  S.crawl = { kind: 'permission', at: a.at }
  if (!gap('permission', a.at, 60_000)) return
  playEgg('license', a.at)
  return TOASTS.permission
})
/** A tool that succeeded: the LICENSE DESK grants it when it was refused within 10 min (E19). */
export const nvToolOk = (tool: string, at: number): string | undefined => {
  S.errRun = 0
  const was = S.refused.get(tool)
  if (was === undefined || at - was > TEN) return undefined
  S.refused.delete(tool)
  if (!gap('granted', at, TEN)) return undefined
  playEgg('granted', at)
  return TOASTS.granted
}
says('push', a => { if (gap('push', a.at, 180_000)) { playEgg('cleared', a.at); return TOASTS.push } })
says('force-push', a => { S.crawl = { kind: 'force-push', at: a.at }; if (gap('force', a.at, 180_000)) { playEgg('forcepush', a.at); return TOASTS.forcePush } })
says('tool-error', a => {
  S.errRun++
  beat('log', 'DRIVER CRASHED · 640×480', a.at)
  if (gap('toolerr', a.at, 180_000)) return TOASTS.toolError
})
says('errors3', a => { if (gap('errors3', a.at, 300_000)) playEgg('safemode', a.at) })
says('lint-fixed', a => { if (gap('lint', a.at, TEN)) return TOASTS.lintFixed })
says('net-error', a => { if (gap('net', a.at, TEN)) { playEgg('nvlink', a.at); return TOASTS.net } })
says('cap', a => { if (gap('cap', a.at, 20 * 3_600_000)) { playEgg('allocation', a.at); return TOASTS.cap } })
says('model', a => { S.crawl = { kind: 'model', at: a.at }; if (gap('model', a.at, TEN)) { playEgg('roadmap', a.at); return TOASTS.model } })
says('plan', a => { playEgg('roadmap-ok', a.at); return TOASTS.plan })
says('cancel', a => { if (gap('cancel', a.at, 180_000)) { playEgg('slidecut', a.at); return TOASTS.cancel } })
says('new-file', a => {
  if (!gap('newfile', a.at, 120_000)) return
  claimLabel('NEW_DIE', a.at)
  nvFx('route', a.at)
  beat('log', 'NEW DIE', a.at)
})
says('idle10', a => { playEgg('nightmarket', a.at) })
says('idle20', a => { playEgg('poke', a.at); return TOASTS.idle20 })
says('midnight', () => undefined)
says('weekend', a => { beat('cred', 'DAY 7 OF 7', a.at, 3_600_000); return TOASTS.weekend })

// ---------------------------------------------------------------- the clock (once a second while worn): idle, midnight, cost, model
/** E31 idle 10 / 20 min, E32 after midnight, E16/E17 the session cost passing $1 / $5 / $20 / $50, E27 the model changing.
 *  Returns the events to raise (the register raises them through nvEvent, so their toasts come back the usual way). */
export const nvClock = (at: number, o: { busy: boolean; usd: number; model?: string }): NvEventKind[] => {
  const out: NvEventKind[] = []
  for (const k of S.pending.splice(0)) playEgg(k, at)
  if (o.busy || S.idleFrom === 0) { S.idleFrom = at; S.idle10 = false; S.idle20 = false }
  else if (at - S.idleFrom >= 10 * 60_000 && !S.idle10) { S.idle10 = true; out.push('idle10') }
  else if (at - S.idleFrom >= 20 * 60_000 && !S.idle20) { S.idle20 = true; out.push('idle20') }
  const h = new Date(at).getHours()
  if (h < 5 && S.night !== dayOf(at)) { S.night = dayOf(at); out.push('midnight') }
  const steps: [number, NvEventKind][] = [[1, 'cost1'], [5, 'cost5'], [20, 'cost20'], [50, 'cost50']]
  // only the highest step crossed speaks (a session resumed past $5 gets one receipt, not two)
  const crossed = steps.filter(([s]) => o.usd >= s && S.cost < s).pop()
  if (crossed) out.push(crossed[1])
  S.cost = Math.max(S.cost, o.usd)
  if (o.model) {
    if (S.model && o.model !== S.model) out.push('model')
    S.model = o.model
  }
  return out
}
/** The context, as the register follows it: a drop like a compaction, or a crossing of 85 / 95 going up. */
export const nvContext = (ctx: number): NvEventKind | undefined => {
  const was = S.ctx
  S.ctx = ctx
  if (was >= 40 && ctx <= was - 25) return 'compact'
  if (ctx >= 95 && was < 95) return 'ctx95'
  if (ctx >= 85 && was < 85) return 'ctx85'
  return undefined
}
/** A Bash command's kind for the eggs: a test run, a lint, a git push (force or not). */
export const nvCmd = (command: string): 'test' | 'lint' | 'push' | 'force' | undefined => {
  const c = String(command ?? '').toLowerCase()
  if (/\bgit\s+push\b[^|;&]*(--force\b|--force-with-lease\b|\s-f\b)/.test(c)) return 'force'
  if (/\bgit\s+push\b/.test(c)) return 'push'
  if (/(^|[\s;&|])(jest|vitest|pytest|go test|cargo test|bun test|npm (run )?test|yarn test|pnpm test|npx (jest|vitest))\b|(^|\s)test(\s|$)|plugin test\b/.test(c)) return 'test'
  if (/\b(tsc|eslint|ruff|flake8|mypy|biome|lint|typecheck|type-check)\b/.test(c)) return 'lint'
  return undefined
}
/** A finished lint: true when it passed after one failed (E24). */
export const nvLint = (failed: boolean): boolean => {
  const fixed = !failed && S.lint
  S.lint = failed
  return fixed
}
/** The long tool call (E3): started / ended. */
export const nvToolStart = (id: string, tool: string, at: number): void => { if (!S.tool) S.tool = { id, tool, at } }
export const nvToolEnd = (id: string): void => { if (S.tool?.id === id) S.tool = undefined }

// ---------------------------------------------------------------- the light layer (no act): small pane beats and band garnish
export type LayerArgs = { W: number; H: number; at: number; m: NvMode; surface: 'band' | 'pane'; card?: string; working?: boolean }
/** Band: the oven ticking beside a tool call over 90 s (E3), the flat bust after 3 failed runs (E8), the night's work light (E32).
 *  Pane: the event beats (a plate for a few seconds), 8GB WAS ENOUGH* at 85% (M5). Shapes only on the band (no words). */
export const nvEggLayer = (o: LayerArgs): string => {
  const P = pal(o.m)
  const out: string[] = []
  if (o.surface === 'band') {
    const busy = Boolean(nvActAt(o.at))
    if (S.tool && o.at - S.tool.at >= 90_000 && !busy) {
      const x = 62
      const y = 79
      out.push(`<g data-egg="nv-ovenlight" pointer-events="none"><rect x="${x}" y="${y}" width="9" height="4" rx="1" fill="#FFB627" opacity=".8"/><rect x="${x + 10}" y="${y}" width="2" height="4" fill="#9AA3A8" class="nv-run"/></g>`)
    }
    if (S.fails3At && !busy) out.push(`<rect data-egg="nv-flatbust" x="18" y="36" width="38" height="42" fill="#3A403C" opacity=".45" pointer-events="none"/>`)
    if (new Date(o.at).getHours() < 5 && !busy) out.push(`<g data-egg="nv-worklight" pointer-events="none"><rect x="18" y="36" width="38" height="42" fill="#050705" opacity=".35"/><path d="M50 37l-8 14h16z" fill="#FFE8A0" opacity=".25"/><circle cx="50" cy="37" r="1.5" fill="#FFE8A0"/></g>`)
    return out.join('')
  }
  const card = o.card ?? ''
  for (const b of S.beats) {
    if (b.card !== card || o.at < b.at - 500 || o.at > b.at + b.ms) continue
    const text = b.text
    const w = dinW(text, 10.5, 0.8) + 18
    const cx = o.W - 16 - w / 2
    const y = card === 'task' ? 40 : card === 'factory' ? o.H - 40 : o.H - 30
    const svg = b.card === 'factory' && /SIGNED/.test(text) ? `${capPlate(text, cx, y, P, 10.5)}<path d="M${r1(cx - 24)} ${y + 26}c4 -6 6 6 10 0s6 6 10 0s5 4 8 -2" fill="none" stroke="#DCE3E6" stroke-width="1.4"/>` : capPlate(text, cx, y, P, 10.5)
    out.push(`<g data-egg="nv-beat" pointer-events="none" class="nv-beat" style="animation-delay:calc(${pin(b.at)} + 0s)">${svg}</g>`)
  }
  // the footnote sits bottom left, under the wafer, clear of the disclaimer bottom right (a card too narrow for both leaves it out)
  if (card === 'cred' && S.ctx >= 85 && 16 + monoW('*8GB WAS ENOUGH', 7.5) + 12 + sansW('unofficial fan parody · not affiliated', 9) + 14 <= o.W) out.push(M(16, o.H - 10, '*8GB WAS ENOUGH', 7.5, P.sub))
  return out.length ? `<style>.nv-beat{animation:nvbeat .3s ease-out both}@keyframes nvbeat{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion: reduce){.nv-beat{animation:none}}</style>${out.join('')}` : ''
}

// ---------------------------------------------------------------- M8: the KEYNOTE lower third's crawl
/** The crawl: the look's session line, then one headline seeded by the hour; a failed run says ▼17% · A MONDAY* for 10 min, a clean
 *  one ▲5%; an event takes the crawl over for 6 s. The look's "*cents · not a real stock" stays in its line. */
export const nvCrawl = (line: string, at: number): string => {
  if (S.crawl && at >= S.crawl.at && at - S.crawl.at < 6_000) return `${CRAWL_TAKEOVER[S.crawl.kind] ?? 'LIVE'} · ${line}`
  const mk = S.market && at - S.market.at < TEN ? (S.market.kind === 'down' ? '▼17% · A MONDAY* · ' : '▲5% · ') : ''
  return `${mk}${line} · ${pick(HEADLINES, `h${Math.floor(at / 3_600_000)}`)}`
}

// ---------------------------------------------------------------- M3: the net labels
/** The net name a route carries on its bus: an event's claim (VRAM_8GB, TOKENS_OUT, NEW_DIE, PLUG_16P) for the route that starts
 *  with it, else seeded by the route's id (the same on every redraw). */
export const netLabel = (id: string, start = 0): string => S.label.find(c => Math.abs(c.at - start) < 3_000)?.label ?? pick(NET_LABELS, id)
// A 3 by 5 pixel font for the silkscreen on the bus (paths, not text: the band's text and readouts stay its own).
const GLYPH: Record<string, string> = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101', L: '100100100100111', M: '101111111101101',
  N: '110101101101101', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', W: '101101111111101', X: '101101010101101', Y: '101101010010010', Z: '111001010100111',
  '0': '111101101101111', '1': '010110010010111', '2': '110001010100111', '3': '110001010001110', '4': '101101111001001', '5': '111100110001110', '6': '011100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001110', _: '000000000000111',
}
/** The label as one path of 1 px cells at (x, y top), 4 px a glyph. */
export const netLabelPath = (label: string, x: number, y: number): string => {
  let d = ''
  ;[...label.toUpperCase()].forEach((ch, i) => {
    const g = GLYPH[ch]
    if (!g) return
    for (let k = 0; k < 15; k++) if (g[k] === '1') d += `M${r1(x + i * 4 + (k % 3))} ${r1(y + Math.floor(k / 3))}h1v1h-1z`
  })
  return d
}
void VERIFIED
void stampSvg
void labelSvg
void captionRun
