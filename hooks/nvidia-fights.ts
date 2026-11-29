// NVIDIA (unofficial fan parody), phase 2B: the five fights and stand-offs (nvidia-EGGS.md §5), written as beats with the shared
// choreographer (stage/choreo.ts), scheduled by the skin's one director (`NV_DIR`'s fight lane: it follows `/missioncontrol fights`)
// and replayable by name (`customs`, `rtx-duel`, `highlight-reel`, `auction`, `slop-shield`).
//
//   band  a full-height LANE right of the task title and the Tasks chip (stage/keep.ts `laneIn` over every hole), the fighters
//         standing on R3 at 1.8x (about 83 px) on a wide band; on a 900 px band a LOW lane under the title row, the fighters still
//         on R3 (about 55 px); at 750 a short lane above the tip line (drawn to its 45 px); narrower, no band cut (the pane's echo
//         plays). Clipped to the lane minus every hole: never over a number,
//         label or chip. Wrapped in `<!--dl-->` so the skin-switch wipe never stacks on a fight.
//   pane  the same fight pushed in on one card: CUSTOMS and the AUCTION on the AI FACTORY floor, the rest on the KEYNOTE slide;
//         the card's header and its numbers stay clear.
//
// Content (NVIDIA-CREW.md): the trench coat is a faceless silhouette and turns out to be three graphics cards; nobody real is
// accused of anything; the red cap and the black tee only appear in THE HIGHLIGHT REEL, at dated, verified public moments, and
// never fight or touch anyone; real people say only verified quotes under 15 words, attributed on screen. No real prices.
import type { Sprite } from './cast'
import * as C from './nvidia-egg-sprites'
import * as SP from './nvidia-sprites'
import * as PR from './nvidia-props'
import { DIN, MONO, R3, pal, r1 } from './nvidia'
import type { Pal } from './nvidia'
import { registerNvAct, nvActOf } from './nvidia-eggs'
import type { NvAct, NvActArgs } from './nvidia-eggs'
import { NV_DIR, nvSlot, setNvTyped } from './nvidia-show'
import { esc } from './stage/budget'
import { Camera } from './stage/camera'
import { Fight } from './stage/choreo'
import type { FightLook } from './stage/choreo'
import * as fx from './stage/fx'
import * as light from './stage/light'
import * as wipe from './stage/wipe'
import { allHoles, keepClip, laneIn } from './stage/keep'
import type { BandStage, Rect } from './stage/keep'
import { playsFrom } from './stage/replay'
import { Act } from './stage/timeline'

let WORKING = false
/** The band tells the fights whether a job works (the org drawer has no flag of its own). */
export const noteNvWorking = (w: boolean): void => { WORKING = w }
export const nvWorking = (): boolean => WORKING

// ---------------------------------------------------------------- the fights
export const NV_FIGHTS = ['customs', 'rtx-duel', 'highlight-reel', 'auction', 'slop-shield'] as const
export type NvFightId = (typeof NV_FIGHTS)[number]
export const FIGHT_MS: Record<NvFightId, number> = { customs: 11_000, 'rtx-duel': 10_000, 'highlight-reel': 12_000, auction: 9_000, 'slop-shield': 9_000 }
/** Which pane card each fight's echo plays on. */
export const FIGHT_CARD: Record<NvFightId, 'factory' | 'task'> = { customs: 'factory', 'rtx-duel': 'task', 'highlight-reel': 'task', auction: 'factory', 'slop-shield': 'task' }
/** The turn order (the bible: customs comes up most); `customs-b` is CUSTOMS again (one director bit per turn). */
export const FIGHT_TURNS = ['customs', 'rtx-duel', 'highlight-reel', 'customs-b', 'auction', 'slop-shield'] as const
const ALIAS: Record<string, string> = { 'customs-b': 'customs' }

/** A fight's region: its size, ground line, scale, pinned start, mode and whether it is the pane's (pushed-in) echo. */
export type Geo = { at: number; w: number; h: number; gy: number; sc: number; id: string; P: Pal; pane: boolean }
export type Built = { layer: string; act: Act; fight?: Fight }

export const INK = '#050705'
export const WHITE = '#FFFFFF'
export { look }
/** Pads a sprite at the top to `h` rows, so a character's poses share one foot line. */
export const padTo = (sp: Sprite, h: number): Sprite => (sp.rows.length >= h ? sp : { ...sp, rows: [...Array.from({ length: h - sp.rows.length }, () => '.'.repeat((sp.rows[0] ?? '').length)), ...sp.rows] })
/** "The 2018 build": a pose quantised to four flat tones (greens kept as one flat green), no shading. */
export const flat = (sp: Sprite): Sprite => {
  const pal2: Record<string, string> = {}
  for (const [k, v] of Object.entries(sp.pal)) {
    const n = parseInt(String(v).replace('#', '').slice(0, 6), 16)
    const r = (n >> 16) & 255
    const g = (n >> 8) & 255
    const b = n & 255
    const l = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
    pal2[k] = g > r + 40 && g > b + 40 ? '#5A7A2A' : l < 0.16 ? '#262A26' : l < 0.42 ? '#4E564A' : l < 0.7 ? '#8C968A' : '#CDD3C8'
  }
  return { ...sp, pal: pal2 }
}
const look = (P: Pal, sc: number): FightLook => ({ sc, ink: INK, star: { core: '#E8FFC2', star: P.a, ring: P.ray }, spark: P.a2, dust: P.silver, lines: P.a2, smear: '#E8FFC2', word: P.a2, impactBg: INK, impactFg: P.a, flash: 0.35, textClass: 'nvq', ghosts: false })

// ---------------------------------------------------------------- shared pieces (all act-bound, all escaped)
/** The acts' two faces as classes (a few chars a text instead of the whole font stack): DIN bold and the mono. */
export const FACE_CSS = `.nvq{font-family:${DIN};font-weight:700}.nvm{font-family:${MONO};font-weight:700}`
export const txt = (x: number, y: number, s: string, size: number, fill: string, o: { anchor?: string; ls?: number; ink?: boolean; mono?: boolean } = {}): string =>
  `<text x="${r1(x)}" y="${r1(y)}"${o.anchor ? ` text-anchor="${o.anchor}"` : ''} class="${o.mono ? 'nvm' : 'nvq'}" font-size="${size}" fill="${fill}"${o.ls ? ` letter-spacing="${o.ls}"` : ''}${o.ink ? ` stroke="${INK}" stroke-width="${r1(size * 0.22)}" paint-order="stroke"` : ''}>${esc(s)}</text>`
export const textW = (s: string, size: number, ls = 0): number => s.length * (size * 0.6 + ls)
/** The lane's ground: a scrim (the band dims inside the lane only), the stage floor (a lit trace on the ground line). */
export const stageOf = (act: Act, g: Geo, op?: number): string => {
  act.extraCss.add(FACE_CSS)
  // a backlight rising from the floor, so the dark costumes read on the dark board
  const floor = `<defs><linearGradient id="${act.p}bl" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${g.P.a}" stop-opacity=".2"/><stop offset=".7" stop-color="${g.P.a}" stop-opacity="0"/></linearGradient></defs><rect width="${g.w}" height="${r1(g.gy)}" fill="url(#${act.p}bl)"/><path d="M0 ${r1(g.gy + 0.5)}H${g.w}" stroke="${g.P.a}" stroke-width="1.5" opacity=".75"/>`
  return act.on(`<rect width="${g.w}" height="${g.h}" fill="${INK}"/>`, 0, act.T - 0.25, { fade: 0.25, op: op ?? (g.pane ? 0.93 : 0.8) }) + act.on(floor, 0.1, act.T - 0.3, { fade: 0.2 })
}
/** A slate: a black plate with a green top line and DIN caps, top left (`x`, `y`), from t0 to t1. */
export const slate = (act: Act, t0: number, t1: number, s: string, g: Geo, x = 6, y = 6): string => {
  const size = g.pane ? 11 : 9.5
  const w = textW(s, size, 0.8) + 12
  return act.win(t0, t1, `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(size + 7)}" fill="${INK}" stroke="${g.P.line}"/><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="1.5" fill="${g.P.a}"/>${txt(x + 6, y + size + 2.5, s, size, WHITE, { ls: 0.8 })}`)
}
/** A caption centred on the lane, at `y` (default the top quarter), outlined. */
export const caption = (act: Act, t0: number, t1: number, s: string, g: Geo, o: { y?: number; size?: number; fill?: string } = {}): string => {
  const size = o.size ?? (g.pane ? 15 : g.h < 60 ? 9.5 : 12.5)
  return act.win(t0, t1, txt(g.w / 2, o.y ?? Math.max(size + 4, g.h * 0.22), s, size, o.fill ?? WHITE, { anchor: 'middle', ls: 0.6, ink: true }))
}
/** A short line beside a speaker's head (inside the lane: a bubble above a head would leave it), tail toward the speaker. */
export const line = (act: Act, t0: number, t1: number, s: string, x: number, y: number, g: Geo, dir: 1 | -1): string => {
  const size = g.pane ? 12 : 10
  const w = textW(s, size, 0.4) + 12
  const x0 = dir > 0 ? x + 6 : x - 6 - w
  const tail = dir > 0 ? `M${r1(x0)} ${r1(y - 3)}l-6 4 6 1z` : `M${r1(x0 + w)} ${r1(y - 3)}l6 4-6 1z`
  return act.win(t0, t1, `<rect x="${r1(x0)}" y="${r1(y - size)}" width="${r1(w)}" height="${r1(size + 6)}" rx="3" fill="${WHITE}" stroke="${INK}" stroke-width="1.2"/><path d="${tail}" fill="${WHITE}" stroke="${INK}" stroke-width="1.2" stroke-linejoin="round"/>${txt(x0 + 6, y + 1, s, size, INK, { ls: 0.4 })}`)
}
/** A subtitle centred low in the lane (a reel's words: real quotes only, verified, under 15 words). */
export const subtitle = (act: Act, t0: number, t1: number, s: string, g: Geo): string => act.win(t0, t1, txt(g.w / 2, g.h - (g.pane ? 14 : 11), s, g.pane ? 13 : 10.5, WHITE, { anchor: 'middle', ink: true }))
/** A small attribution line (real words only, verified, under 15 words), bottom right. */
export const credit = (act: Act, t0: number, t1: number, s: string, g: Geo): string => act.win(t0, t1, txt(g.w - 6, g.h - 3, s, g.pane ? 8 : 7, g.P.sub, { anchor: 'end', mono: true }))
/** A CUT-IN close-up: a letterbox across the lane with a strip pose (80 x 20) as large as it fits, from t0 to t1. */
export const cutIn = (act: Act, t0: number, t1: number, key: string, g: Geo, label: string, extra = ''): string => {
  const ksc = r1(Math.min((g.h * 0.74) / 20, (g.w * 0.92) / 80))
  const bh = r1((g.h - 20 * ksc) / 2)
  return act.win(t0, t1, `<rect width="${g.w}" height="${g.h}" fill="${INK}"/>${act.bank.use(key, g.w / 2, g.h / 2, 1, ksc)}${extra}<rect width="${g.w}" height="${bh}" fill="${INK}"/><rect y="${r1(g.h - bh)}" width="${g.w}" height="${bh}" fill="${INK}"/><rect y="${r1(bh - 2)}" width="${g.w}" height="2" fill="${g.P.a}"/><rect y="${r1(g.h - bh)}" width="${g.w}" height="2" fill="${g.P.a}"/>${txt(8, r1(g.h - bh + 11), label, 8, g.P.a2, { mono: true })}`)
}
/** A graphics card drawn in code (24 x 10 at 1x, centred): our own card, never a product's art. */
export const cardDef = (id: string, P: Pal): string =>
  `<g id="${id}"><rect x="-12" y="-5" width="24" height="10" rx="1" fill="#16191A" stroke="${P.silver}" stroke-width=".6"/><rect x="-12" y="-5" width="24" height="1.6" fill="${P.a}"/><circle cx="-5.5" cy=".8" r="3.1" fill="#0B0E0A" stroke="${P.silver}" stroke-width=".6"/><circle cx="5.5" cy=".8" r="3.1" fill="#0B0E0A" stroke="${P.silver}" stroke-width=".6"/><path d="M-5.5 -1.5v4.6M-7.8 .8h4.6M5.5 -1.5v4.6M3.2 .8h4.6" stroke="${P.silver}" stroke-width=".5"/><rect x="-9" y="5" width="13" height="1.4" fill="${P.gold}"/></g>`
export const useAt = (id: string, x: number, y: number, s: number, extra = ''): string => `<use href="#${id}" transform="translate(${r1(x)} ${r1(y)}) scale(${r1(s * 100) / 100})"${extra ? ` ${extra}` : ''}/>`
/** A stamp (outlined DIN caps in a frame), slammed at t, held to t1. */
export const stamp = (act: Act, t: number, t1: number, s: string, x: number, y: number, color: string, size: number, tilt = -7): string => {
  const w = textW(s, size, 1) + 14
  return act.slam(`<g transform="rotate(${tilt} ${r1(x)} ${r1(y)})"><rect x="${r1(x - w / 2)}" y="${r1(y - size * 0.95)}" width="${r1(w)}" height="${r1(size * 1.5)}" fill="${INK}" fill-opacity=".75" stroke="${color}" stroke-width="2"/>${txt(x, y + size * 0.35, s, size, color, { anchor: 'middle', ls: 1 })}</g>`, t, t1)
}
/** A silicon wafer in code (a disc with a die grid and a notch, 40 px across at 1x): the shield. */
export const waferAt = (x: number, y: number, s: number, P: Pal): string => `<g transform="translate(${r1(x)} ${r1(y)}) scale(${r1(s * 100) / 100})"><circle r="20" fill="#2A3524" stroke="${P.silver}" stroke-width="1.2"/><circle r="17" fill="none" stroke="${P.a}" stroke-width="10" stroke-dasharray="2 3" opacity=".55"/><path d="M-14 -6h28M-15 0h30M-14 6h28M-6 -14v28M0 -15v30M6 -14v28" stroke="#11140F" stroke-width=".8"/><path d="M-8 -16a18 18 0 0 1 10 -3" stroke="#FFFFFF" stroke-width="1.6" fill="none" opacity=".7"/><rect x="-2" y="18" width="4" height="2" fill="#11140F"/></g>`

// ---------------------------------------------------------------- F1 · CUSTOMS CHASE (11 s)
/**
 * Inspection lane 3: the faceless trench coat pushes a crate in; the customs inspector asks for papers; the coat bolts, the
 * inspector catches it with a LICENSE REQUIRED stamp (hit-stop, impact frame); CUT-IN on the coat's empty collar; the coat flies
 * up and it was three graphics cards all along; the cards hop into the crate (DETAINED: PAPERWORK); the presenter facepalms;
 * the inspector tips his cap. Nobody real is accused: the coat is cards, and the presenter never helps it.
 */
export const customsAct = (g: Geo): Built => {
  const { P, w, sc } = g
  const act = new Act({ id: g.id, ms: FIGHT_MS.customs, at: g.at, W: w, H: g.h, K: 4, dp: 2 })
  // the coat and the inspector are near-monochrome: three colours a pose (the band cut's budget)
  act.cast('cRun', C.NV_COAT_RUN1, 0.62, 3)
    .cast('iStand', C.NV_INSP_STAND, 0.44, 3).cast('iRun', padTo(C.NV_INSP_RUN1, 46), 0.8, 3).cast('iStamp', padTo(C.NV_INSP_STAMP, 46), 0.46, 3)
    .cast('jFace', padTo(SP.NV_JENSEN_FACEPALM, 46), 0.57).cast('crate', PR.NV_CRATE_0, 0.5).cast('cut', C.NV_COAT_CUTIN, 0.5, 3)
  const cam = new Camera(act)
  const f = new Fight(act, look(P, sc), cam)
  const yc = g.gy - 22.5 * sc
  const yi = g.gy - 23 * sc
  const ix = w * 0.2
  const cx = w * 0.66
  const crx = w * 0.47
  const csc = sc * 0.8
  const cry = g.gy - 14 * csc
  f.fighter('i', 'iStand', ix, yi, 1).fighter('c', 'cRun', w + 40 * sc, yc, -1)
  f.at(0.3).approach('c', cx, 1.1, { ease: 'settle', lines: false })
  f.at(2.0).stare('c', 'i', 0.4).flinch('c', { px: 4 })
  f.at(2.5).pose('c', 'cRun', 1).approach('c', w * 0.88, 0.55, { lines: false })
  f.with().pose('i', 'iRun').approach('i', w * 0.62, 0.65, { lines: false })
  f.at(3.2).strike('i', 'c', { pose: 'iStamp', reach: 15 * sc }).hit('c', { word: 'STAMP!', freeze: 0.09, shake: 2, impact: true })
  f.at(4.9).pose('c', 'cRun', -1)
  f.at(5.2).approach('c', w * 0.92, 0.5, { y: -40 * sc, ease: 'ease-in', lines: false })
  f.at(5.4).pose('i', 'iStand')
  const id = `${act.p}gpu`
  let body = stageOf(act, g)
  body += `<defs>${cardDef(id, P)}</defs>`
  body += slate(act, 0, 2.4, 'INSPECTION LANE 3', g, w * 0.36)
  body += line(act, 1.4, 2.2, 'PAPERS?', ix + 6 * sc, yi - 14 * sc, g, 1)
  // the crate, pushed in ahead of the coat, then left at the checkpoint
  body += act.mv(act.bank.use('crate', 0, 0, 1, csc), [[0, w + 10 * sc, cry], [0.3, w + 10 * sc, cry], [1.4, crx, cry]], { ease: 'settle' })
  body += cam.wrap(f.body())
  // the stamp lands on the coat's back
  const ss = g.pane ? 1.3 : g.h < 60 ? 0.72 : 1
  body += stamp(act, 3.25, 4.9, 'LICENSE REQUIRED', Math.min(w * 0.8, w - 60 * ss), Math.max(12, yc - 8 * sc), P.alert, r1(10 * ss))
  // CUT-IN: the empty collar, two lenses, no face (the beat before the reveal)
  body += cutIn(act, 4.0, 4.85, 'cut', g, 'CLOSE-UP')
  // the reveal: three graphics cards stacked where the coat stood; one line; they hop into the crate
  const ks = sc * 1.15
  const sx = w * 0.88
  for (let i = 0; i < 3; i++) {
    const y0 = g.gy - 6 * ks - i * 11 * ks
    body += act.on(act.mv(useAt(id, 0, 0, ks), [[0, sx, y0], [6.0 + i * 0.25, sx, y0], [6.2 + i * 0.25, (sx + crx) / 2, y0 - 22 * sc], [6.42 + i * 0.25, crx, cry - 4 * sc]]), 5.2, 6.44 + i * 0.25)
  }
  body += stamp(act, 7.0, 10.2, 'DETAINED: PAPERWORK', crx, Math.max(12, cry - 24 * csc), P.done, r1(9.5 * ss), -5)
  // the coat comes back down, folded, onto the crate; the forms fly
  const fold = `<path d="M${r1(-12 * csc)} 0h${r1(24 * csc)}l${r1(-3 * csc)} ${r1(-5 * csc)}h${r1(-18 * csc)}z" fill="#2B2E26" stroke="#11130F"/><path d="M${r1(-6 * csc)} ${r1(-5 * csc)}l${r1(3 * csc)} ${r1(-3 * csc)}h${r1(6 * csc)}l${r1(3 * csc)} ${r1(3 * csc)}" fill="#3A3E33"/>`
  body += act.mv(fold, [[0, crx, -20, 0], [9.0, crx, -20, 1], [9.35, crx, cry - 14 * csc, 1]], { ease: 'snap' })
  // the presenter walks on at the lane's edge and facepalms (no fighter: he never takes part)
  body += act.mv(act.bank.use('jFace', 0, 0, 1, sc), [[0, -30 * sc, yi, 0], [7.2, -30 * sc, yi, 1], [7.7, w * 0.07 + 6 * sc, yi, 1]], { ease: 'settle' })
  // a short lane (900 px) has room for the stamp or the caption: the stamp tells it
  if (g.h >= 60) body += caption(act, 7.4, 10.2, 'PAPERWORK 1 · TRENCH COAT 0', g)
  body += wipe.iris(act, 10.2, 10.9, { cx: crx, cy: cry, mode: 'out', color: INK })
  const still = `<rect width="${w}" height="${g.h}" fill="${INK}" opacity=".85"/>${f.still()}${act.still('crate', crx, cry, 1, csc)}${act.still('jFace', w * 0.07 + 6 * sc, yi, 1, sc)}${txt(w / 2, Math.max(16, g.h * 0.22), 'PAPERWORK 1 · TRENCH COAT 0', g.pane ? 15 : 12.5, WHITE, { anchor: 'middle', ink: true })}`
  return { layer: act.done(`<g data-nv="fight-customs">${body}</g>`, still), act, fight: f }
}

// ---------------------------------------------------------------- F2 · THE HIGHLIGHT REEL (12 s)
/**
 * An unofficial fan highlight reel (sprockets, a date slate on every beat): nothing claims these moments happened together.
 * JUL 2025, the AI summit: the red cap squints at our emblem ("What the hell is Nvidia?"), then a thumbs-up ("What a job you've
 * done."). SEP 2024: racks stack in 19 days; the black tee in a hard hat ("Superhuman." the presenter said). OCT 2025: a tiny box
 * handed over beside a big rocket. APR 2025: the build-here pledge. Curtain call: all three, the crowd cheers. Nobody fights.
 */
export const reelAct = (g: Geo): Built => {
  const { P, w, sc } = g
  const act = new Act({ id: g.id, ms: FIGHT_MS['highlight-reel'], at: g.at, W: w, H: g.h, K: 4, dp: 2 })
  act.cast('jPres', padTo(SP.NV_JENSEN_PRESENT, 46), 0.32).cast('rcSquint', padTo(C.NV_RC_SQUINT, 46), 0.4).cast('rcThumbs', C.NV_RC_THUMBS, 0.39)
    .cast('btHat', padTo(C.NV_BT_HARDHAT, 47), 0.38).cast('btRecv', padTo(C.NV_BT_RECEIVE, 47), 0.43).cast('rcBust', C.NV_RC_BUST_GRIN, 0.5).cast('emblem', PR.NV_EMBLEM, 0.5)
  const cam = new Camera(act)
  const f = new Fight(act, look(P, sc), cam)
  const gy = Math.min(g.gy, g.h - 10)
  const y46 = gy - 23 * sc
  const y47 = gy - 23.5 * sc
  const off = -60 * sc
  // a reel CUTS between shots: everyone is simply there when a shot starts
  f.fighter('rc', 'rcSquint', off, y46, 1).fighter('j', 'jPres', w + 60 * sc, y46, -1).fighter('bt', 'btHat', off, y47, 1)
  // JUL 2025
  f.at(1.0).approach('rc', w * 0.45, 0.02, { lines: false })
  f.with().approach('j', w * 0.86, 0.02, { lines: false })
  f.at(1.4).step('rc', 6 * sc, 0.3)
  f.at(2.75).pose('rc', 'rcThumbs')
  f.at(4.0).exit('rc', { dir: -1, d: 0.02 })
  // SEP 2024
  f.at(4.3).approach('bt', w * 0.42, 0.02, { lines: false })
  f.with().approach('j', w + 60 * sc, 0.02, { lines: false })
  // OCT 2025
  f.at(6.9).pose('bt', 'btRecv').approach('bt', w * 0.42, 0.02, { lines: false })
  f.with().approach('j', w * 0.62, 0.02, { lines: false })
  // APR 2025: the presenter alone
  f.at(8.75).exit('bt', { dir: -1, d: 0.02 })
  f.with().approach('j', w * 0.42, 0.02, { lines: false })
  // CURTAIN CALL
  f.at(10.0).pose('rc', 'rcThumbs', 1).approach('rc', w * 0.42, 0.02, { lines: false })
  f.with().pose('bt', 'btHat').approach('bt', w * 0.62, 0.02, { lines: false })
  f.with().approach('j', w * 0.82, 0.02, { lines: false })
  const box = `${act.p}box`
  let body = stageOf(act, g, g.pane ? 0.95 : 0.85)
  // slates, captions, subtitles, cut-ins and wipes go over the figures
  let over = ''
  // sprockets top and bottom: one pattern
  body += `<defs><pattern id="${act.p}sp" width="12" height="7" patternUnits="userSpaceOnUse"><rect width="12" height="7" fill="#151915"/><rect x="3" y="1.5" width="6" height="4" rx="1" fill="${INK}"/></pattern><g id="${box}"><rect x="-4" y="-2.5" width="8" height="5" rx=".6" fill="${P.gold}"/><rect x="-4" y="-2.5" width="8" height="1.2" fill="#FFE7A8"/></g></defs>`
  body += act.on(`<rect width="${w}" height="7" fill="url(#${act.p}sp)"/><rect y="${g.h - 7}" width="${w}" height="7" fill="url(#${act.p}sp)"/>`, 0, act.T - 0.3)
  // the leader: 3, 2, 1
  const lx = w / 2
  const ly = g.h / 2
  const lr = Math.min(g.h * 0.36, 40)
  body += act.win(0, 0.6, `<circle cx="${r1(lx)}" cy="${r1(ly)}" r="${r1(lr)}" fill="none" stroke="${P.silver}" stroke-width="2"/><path d="M${r1(lx - lr - 8)} ${r1(ly)}h${r1(lr * 2 + 16)}M${r1(lx)} ${r1(ly - lr - 8)}v${r1(lr * 2 + 16)}" stroke="${P.silver}" stroke-width=".8"/>`)
  for (const [i, n] of ['3', '2', '1'].entries()) body += act.win(i * 0.2, i * 0.2 + 0.2, txt(lx, ly + lr * 0.4, n, r1(lr * 1.1), WHITE, { anchor: 'middle' }))
  over += caption(act, 0.6, 1.0, 'KEYNOTE HIGHLIGHTS · AN UNOFFICIAL FAN REEL', g, { y: g.h * 0.55, size: g.pane ? 14 : 11 })
  // JUL 2025 · AI SUMMIT: our emblem on a stand
  over += slate(act, 1.0, 4.0, 'JUL 2025 · AI SUMMIT', g, 6, 10)
  body += act.on(`<rect x="${r1(w * 0.66 - 2)}" y="${r1(gy - 26 * sc)}" width="4" height="${r1(26 * sc)}" fill="${P.silver}"/>${act.bank.use('emblem', w * 0.66, gy - 34 * sc, 1, sc * 0.55)}`, 1.0, 4.0)
  over += credit(act, 1.6, 4.1, '— D. TRUMP, AI SUMMIT, JUL 2025', g)
  over += cutIn(act, 2.75, 3.2, 'rcBust', g, 'JUL 2025 · THUMBS UP', '')
  // SEP 2024 · THE 19-DAY BUILD: racks stack up, the day counter runs
  over += wipe.bar(act, 4.0, 4.3, { dir: 'r', color: P.a })
  over += slate(act, 4.3, 6.6, 'SEP 2024 · THE 19-DAY BUILD', g, 6, 10)
  const rsc = sc * 0.75
  const rack = `${act.p}rk`
  body += `<defs><g id="${rack}"><rect x="-12" y="-48" width="24" height="48" fill="#11140F" stroke="${P.silver}" stroke-width=".8"/><path d="M-9 -42h18M-9 -34h18M-9 -26h18M-9 -18h18M-9 -10h18" stroke="${P.line}" stroke-width="5"/><path d="M6 -42h2M6 -34h2M6 -26h2M6 -18h2M6 -10h2" stroke="${P.a}" stroke-width="2"/></g></defs>`
  for (let i = 0; i < 5; i++) body += act.win(4.4 + i * 0.22, 6.6, useAt(rack, w * (0.56 + i * 0.09), gy, rsc))
  for (const [i, d] of [1, 4, 9, 13, 16, 19].entries()) body += act.win(4.4 + i * 0.2, i === 5 ? 6.6 : 4.6 + i * 0.2, txt(w - 8, 24, `DAY ${d}`, g.pane ? 14 : 11, P.a2, { anchor: 'end', ls: 1 }))
  over += subtitle(act, 5.8, 6.6, '"Superhuman." — J. Huang, 2024', g)
  // OCT 2025 · STARBASE: a tiny box handed over beside a big rocket (clipped to the lane)
  over += wipe.bar(act, 6.6, 6.9, { dir: 'r', color: P.a })
  over += slate(act, 6.9, 8.6, 'OCT 2025 · STARBASE', g, 6, 10)
  const rk = (g.h * 0.85) / 110
  const rocket = `<g transform="scale(${r1(rk * 100) / 100})"><path d="M0 -110c7 10 10 24 10 40v58l6 10v6H-16v-6l6-10v-58c0-16 3-30 10-40z" fill="#D9DED6" stroke="#5E6B5A"/><rect x="-10" y="-60" width="20" height="3" fill="#5E6B5A"/><path d="M-8 4l8 18 8-18z" fill="${P.warn}"/><path d="M-4 4l4 10 4-10z" fill="#FFF3C4"/></g>`
  body += act.on(act.kf(`<g transform="translate(${r1(w * 0.9)} ${r1(gy - 4)})">${rocket}</g>`, [[0, 'transform:translateY(0px)'], [7.6, 'transform:translateY(0px)'], [8.6, `transform:translateY(${r1(-g.h * 0.5)}px)`]], { ease: 'ease-in' }), 6.9, 8.6)
  body += act.on(act.mv(useAt(box, 0, 0, sc * 1.1), [[0, w * 0.62 - 8 * sc, y46 - 2 * sc], [7.2, w * 0.62 - 8 * sc, y46 - 2 * sc], [7.6, w * 0.42 + 9 * sc, y46 + 2 * sc]], { ease: 'settle' }), 6.9, 8.6)
  over += subtitle(act, 7.6, 8.6, 'SMALLEST SUPERCOMPUTER · BIGGEST ROCKET', g)
  // APR 2025 · THE PLEDGE: a sign rises (no figures)
  over += wipe.bar(act, 8.6, 8.9, { dir: 'r', color: P.a })
  over += slate(act, 8.9, 10.0, 'APR 2025 · THE PLEDGE', g, 6, 10)
  const signW = Math.min(w * 0.5, 260)
  const sign = `<rect x="${r1(w * 0.74 - signW / 2)}" y="${r1(gy - 52 * sc * 0.9)}" width="${r1(signW)}" height="${r1(26 * sc * 0.9)}" fill="${INK}" stroke="${P.a}" stroke-width="2"/>${txt(w * 0.74, gy - 37 * sc * 0.9, 'AI SUPERCOMPUTERS, BUILT HERE*', g.pane ? 13 : 10, WHITE, { anchor: 'middle', ls: 0.6 })}${txt(w * 0.74, gy - 30 * sc * 0.9, '*AS ANNOUNCED, APR 2025', g.pane ? 8 : 7, P.sub, { anchor: 'middle', mono: true })}`
  body += act.on(act.kf(sign, [[0, `transform:translateY(${r1(g.h)}px)`], [9.0, `transform:translateY(${r1(g.h)}px)`], [9.5, 'transform:translateY(0px)']], { ease: 'settle' }), 8.9, 10.0)
  // CURTAIN CALL: a crowd row (code silhouettes with glowing phones), green tokens, flashbulbs
  over += slate(act, 10.0, 11.4, 'CURTAIN CALL', g, 6, 10)
  // the crowd row: one pattern tile (a head and shoulders with a glowing phone), repeated
  const cs = r1(sc * 0.6)
  const tw = r1(15 * cs)
  const th = r1(20 * cs)
  const crowd = `<defs><pattern id="${act.p}cw" width="${tw}" height="${th}" patternUnits="userSpaceOnUse" x="6" y="${r1(g.h - 7 - th)}"><path d="M0 ${th}v${r1(-7 * cs)}q0 ${r1(-4 * cs)} ${r1(4 * cs)} ${r1(-4 * cs)}h${r1(4 * cs)}q${r1(4 * cs)} 0 ${r1(4 * cs)} ${r1(4 * cs)}v${r1(7 * cs)}z" fill="#11140F"/><circle cx="${r1(6 * cs)}" cy="${r1(th - 13 * cs)}" r="${r1(3.4 * cs)}" fill="#11140F"/><rect x="${r1(10 * cs)}" y="${r1(th - 18 * cs)}" width="${r1(2.4 * cs)}" height="${r1(3.6 * cs)}" fill="${P.ray}"/></pattern></defs><rect y="${r1(g.h - 7 - th)}" width="${w}" height="${th}" fill="url(#${act.p}cw)"/>`
  body += act.on(act.kf(crowd, [[0, 'transform:translateY(0px)'], [10.4, 'transform:translateY(0px)'], [10.6, 'transform:translateY(-3px)'], [10.8, 'transform:translateY(0px)'], [11.0, 'transform:translateY(-3px)'], [11.2, 'transform:translateY(0px)']]), 10.0, 11.4)
  body += fx.confetti(act, 10.3, w * 0.5, g.h * 0.3, { n: 10, seed: 'tok1', colors: [P.a, P.a2, WHITE], px: 3 })
  for (const t of [10.2, 10.9]) body += fx.flash(act, t, { a: 0.22, d: 0.1 })
  over += subtitle(act, 1.6, 2.7, 'What the hell is Nvidia?', g) + subtitle(act, 3.2, 4.0, "What a job you've done.", g)
  body += cam.wrap(f.body()) + over
  body += credit(act, 10.2, 11.4, '"WHAT A JOB YOU\'VE DONE." — D. TRUMP, JUL 2025', g)
  // the reel's tail flaps out
  body += wipe.clip(act, 11.3, 11.9, `<rect width="${w}" height="${g.h}" fill="${INK}"/>`, { dir: 'l', mode: 'in' })
  const still = `<rect width="${w}" height="${g.h}" fill="${INK}" opacity=".88"/><rect width="${w}" height="7" fill="url(#${act.p}sp)"/>${act.still('rcThumbs', w * 0.42, y46, 1, sc)}${act.still('btHat', w * 0.62, y47, 1, sc)}${act.still('jPres', w * 0.82, y46, -1, sc)}${txt(w / 2, Math.max(16, g.h * 0.22), 'KEYNOTE HIGHLIGHTS · AN UNOFFICIAL FAN REEL', g.pane ? 13 : 10.5, WHITE, { anchor: 'middle', ink: true })}`
  return { layer: act.done(`<g data-nv="fight-highlight-reel">${body}</g>`, still), act, fight: f }
}

// ---------------------------------------------------------------- F3 · RTX DUEL (10 s)
/**
 * The presenter vs "the 2018 build": his own poses flattened to four tones. The comparison slider stops mid-lane (RTX OFF | RTX
 * ON). The double throws a flat triangle (CLANG on the wafer); his ray turns part of it glossy; a split-screen CUT-IN (full colour |
 * flat); a second ray, a knock-back, and the double stands up fully lit: "IT WAS RAY TRACED ALL ALONG." Slapstick, against himself.
 */
export const duelAct = (g: Geo): Built => {
  const { P, w, sc } = g
  const act = new Act({ id: g.id, ms: FIGHT_MS['rtx-duel'], at: g.at, W: w, H: g.h, K: 4, dp: 2 })
  const J = { idle: padTo(SP.NV_JENSEN_IDLE, 46), pres: padTo(SP.NV_JENSEN_PRESENT, 46), laugh: padTo(SP.NV_JENSEN_LAUGH, 46), shrug: padTo(SP.NV_JENSEN_SHRUG, 46) }
  act.cast('jIdle', J.idle, 0.47).cast('jPres', J.pres, 0.32).cast('jShrug', J.shrug, 0.52)
    .cast('dIdle', flat(J.idle), 0.47, 4).cast('dPres', flat(J.pres), 0.32, 4).cast('cut', SP.NV_JENSEN_CUTIN_SMIRK, 0.5)
  const cam = new Camera(act)
  const f = new Fight(act, look(P, sc), cam)
  const y = g.gy - 23 * sc
  const hx = w * 0.7
  const dx = w * 0.3
  f.fighter('h', 'jIdle', hx, y, -1).fighter('d', 'dIdle', dx, y, 1)
  // The double flickers to full colour on each ray (2.0, 4.4) and stays lit from 5.6: its pose windows swap flat <-> lit.
  f.at(0.4).stare('h', 'd', 0.6)
  f.at(1.0).strike('d', 'h', { pose: 'dPres', reach: 34 * sc })
  f.hit('h', { word: 'CLANG', shake: 1, freeze: 0.06, x: hx - 12 * sc, y: y - 4 * sc })
  f.at(1.35).backdown('d', 30 * sc, 0.4, { pose: 'dIdle' })
  f.at(2.0).strike('h', 'd', { pose: 'jPres', reach: 46 * sc }).hit('d', { word: 'RAY TRACED', freeze: 0.08, impact: true, shake: 2, pose: 'jIdle' })
  f.at(2.25).pose('d', 'dIdle')
  f.at(2.4).step('h', -14 * sc, 0.3, { pose: 'jIdle' })
  f.at(4.1).flinch('d', { px: 4 })
  f.at(4.4).strike('h', 'd', { pose: 'jPres', reach: 46 * sc }).hit('d', { word: 'BOUNCE', freeze: 0.07, shake: 2, pose: 'jIdle' })
  f.at(4.62).pose('d', 'dIdle')
  f.at(5.4).knockback('d', 26 * sc, { d: 0.4, land: 'skid', arc: 6, landPose: 'jIdle' })
  f.at(5.8).pose('h', 'jIdle')
  f.at(6.0).stare('h', 'd', 0.6)
  f.at(6.0).pose('d', 'jShrug').pose('h', 'jShrug')
  f.at(7.0).pose('d', 'jPres').pose('h', 'jPres')
  f.at(8.6).step('h', 6 * sc, 0.3).approach('d', dx - 10 * sc, 0.8, { y: y + 40 * sc, ease: 'ease-in', lines: false })
  let body = stageOf(act, g)
  // the slider: RTX OFF left (flat, grey), RTX ON right (a sheen), the divider mid-lane; it runs off left at 7.0
  const mid = w * 0.5
  const tab = (x: number, s: string, anchor: 'start' | 'end', fill: string): string => {
    const tw = textW(s, 9.5, 1) + 10
    const x0 = anchor === 'end' ? x - tw - 4 : x + 4
    return `<rect x="${r1(x0)}" y="4" width="${r1(tw)}" height="15" rx="2" fill="#000000"/>${txt(x0 + 5, 15.5, s, 9.5, fill, { ls: 1 })}`
  }
  const slider = `<rect x="${r1(-w)}" width="${r1(w)}" height="${g.h}" fill="#8C968A" opacity=".08"/><defs><linearGradient id="${act.p}sh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${P.ray}" stop-opacity=".16"/><stop offset=".5" stop-color="${P.ray}" stop-opacity="0"/><stop offset="1" stop-color="${P.a}" stop-opacity=".12"/></linearGradient></defs><rect width="${r1(w)}" height="${g.h}" fill="url(#${act.p}sh)"/><rect x="-1" width="2" height="${g.h}" fill="${P.ray}"/><rect x="-.5" width="1" height="${g.h}" fill="${WHITE}"/>${tab(0, 'RTX OFF', 'end', WHITE)}${tab(0, 'RTX ON', 'start', P.a2)}`
  body += act.on(act.kf(slider, [[0, `transform:translateX(${r1(w + 40)}px)`], [0.4, `transform:translateX(${r1(mid)}px)`], [7.0, `transform:translateX(${r1(mid)}px)`], [7.7, `transform:translateX(${r1(-w * 0.2)}px)`]], { ease: 'cubic-bezier(.45,0,.55,1)' }), 0, 7.7)
  body += line(act, 0.4, 1.2, '60 FPS*', dx + 6 * sc, y - 14 * sc, g, 1) + act.win(0.4, 1.4, txt(dx, g.h - 3, '*ON A GOOD DAY', 7, P.sub, { anchor: 'middle', mono: true }))
  // the flat triangle (1.0) and the wafer raised (1.0-1.6), the ray beams (2.0, 4.4)
  body += act.on(act.mv(`<path d="M0 -6l7 12h-14z" fill="#8C968A" stroke="#4E564A"/>`, [[0, dx + 10 * sc, y - 6 * sc], [1.0, dx + 10 * sc, y - 6 * sc], [1.12, hx - 12 * sc, y - 4 * sc]]), 1.0, 1.14)
  body += act.win(1.0, 1.6, waferAt(hx - 14 * sc, y - 4 * sc, sc * 0.55, P))
  const beam = (t: number, x0: number, x1: number): string => act.win(t, t + 0.18, `<rect x="${r1(Math.min(x0, x1))}" y="${r1(y - 10 * sc)}" width="${r1(Math.abs(x1 - x0))}" height="${r1(3 * sc)}" fill="${P.ray}" opacity=".85"/><rect x="${r1(Math.min(x0, x1))}" y="${r1(y - 9.4 * sc)}" width="${r1(Math.abs(x1 - x0))}" height="${r1(sc)}" fill="${WHITE}"/>`)
  body += beam(2.02, hx - 12 * sc, dx + 6 * sc) + beam(4.42, hx - 12 * sc, dx - 4 * sc)
  body += cam.wrap(f.body())
  // CUT-IN: the meme as a close-up, split screen: flat | full colour
  const ksc = r1(Math.min((g.h * 0.74) / 20, (w * 0.92) / 80))
  const half = `<defs><clipPath id="${act.p}hl"><rect width="${r1(mid)}" height="${g.h}"/></clipPath></defs><g clip-path="url(#${act.p}hl)" style="filter:grayscale(1) contrast(1.4)">${act.bank.use('cut', w / 2, g.h / 2, 1, ksc)}</g><rect x="${r1(mid - 1)}" width="2" height="${g.h}" fill="${WHITE}"/>${txt(mid - 6, g.h * 0.2, 'RTX OFF', 9.5, WHITE, { anchor: 'end', ls: 1, ink: true })}${txt(mid + 6, g.h * 0.2, 'RTX ON', 9.5, P.a2, { ls: 1, ink: true })}`
  body += cutIn(act, 3.1, 4.0, 'cut', g, 'RTX OFF | RTX ON', half)
  body += caption(act, 6.0, 7.6, 'IT WAS RAY TRACED ALL ALONG.', g)
  const sw = light.sweep({ id: `${act.p}sw`, x: 0, y: 0, w, h: g.h, act, t0: 7.0, t1: 7.6, color: WHITE, op: 0.35 })
  body += sw.svg
  const still = `<rect width="${w}" height="${g.h}" fill="${INK}" opacity=".85"/>${f.still()}${txt(w / 2, Math.max(16, g.h * 0.22), 'IT WAS RAY TRACED ALL ALONG.', g.pane ? 15 : 12.5, WHITE, { anchor: 'middle', ink: true })}`
  return { layer: act.done(`<g data-nv="fight-rtx-duel">${body}</g>`, still), act, fight: f }
}

// ---------------------------------------------------------------- F4 · ALLOCATION AUCTION (9 s)
/**
 * LOT 1: ONE (1) GPU. A hoodie buyer (a generic AI-lab buyer, nobody real) bids a data centre, a truck rolls in and honks ten, the
 * tiny gamer lifts a piggy bank. SOLD! on the spatula gavel (hit-stop, CUT-IN grin); the card splits by frame generation into
 * four (three dotted, tagged GEN); the generated ones pop; the gamer gets the real one. "SOLD. TO EVERYONE. EVENTUALLY."
 */
export const auctionAct = (g: Geo): Built => {
  const { P, w, sc } = g
  const act = new Act({ id: g.id, ms: FIGHT_MS.auction, at: g.at, W: w, H: g.h, K: 4, dp: 2 })
  act.cast('jPres', padTo(SP.NV_JENSEN_PRESENT, 46), 0.32).cast('jLaugh', padTo(SP.NV_JENSEN_LAUGH, 46), 0.57)
    .cast('hPad', C.NV_HOODIE_PADDLE, 0.33).cast('hTap', padTo(C.NV_HOODIE_TAP, 44), 0.4).cast('gPig', C.NV_GAMER_PIGGY, 0.5).cast('gCheer', padTo(C.NV_GAMER_CHEER, 25), 0.38)
    .cast('cut', SP.NV_JENSEN_CUTIN_GRIN, 0.5)
  const cam = new Camera(act)
  const f = new Fight(act, look(P, sc), cam)
  const yj = g.gy - 23 * sc
  const yh = g.gy - 22 * sc
  const yg = g.gy - 12.5 * sc
  const jx = w * 0.88
  const bx = w * 0.76
  const hx = w * 0.07
  const gx = w * 0.2
  const tx = w * 0.4
  f.fighter('j', 'jPres', jx, yj, -1).fighter('h', 'hPad', hx, yh, 1).fighter('g', 'gPig', gx, yg, 1)
  f.at(0.4).pose('h', 'hPad').step('h', 6 * sc, 0.2)
  f.at(2.8).stare('h', 'g', 0.5)
  f.at(3.3).step('h', 4 * sc, 0.15).step('h', -4 * sc, 0.15)
  f.at(4.0).hit('j', { x: bx, y: g.gy - 13 * sc, word: 'SOLD!', freeze: 0.08, shake: 2, flash: 0.25 })
  f.at(5.9).pose('h', 'hTap')
  f.at(7.0).pose('g', 'gCheer').pose('j', 'jLaugh')
  const id = `${act.p}gpu`
  let body = stageOf(act, g)
  body += `<defs>${cardDef(id, P)}</defs>`
  body += slate(act, 0, 2.6, 'LOT 1: ONE (1) GPU', g, w * 0.42)
  // the auction block and the pallet
  const blk = `<rect x="${r1(bx - 9 * sc)}" y="${r1(g.gy - 12 * sc)}" width="${r1(18 * sc)}" height="${r1(12 * sc)}" fill="#1B2317" stroke="${P.line}"/><rect x="${r1(bx - 9 * sc)}" y="${r1(g.gy - 12 * sc)}" width="${r1(18 * sc)}" height="${r1(1.2 * sc)}" fill="${P.a}"/>`
  const pal0 = `<rect x="${r1(w * 0.6 - 16 * sc)}" y="${r1(g.gy - 3 * sc)}" width="${r1(32 * sc)}" height="${r1(3 * sc)}" fill="#6A4A2A"/>`
  body += act.on(blk + pal0, 0, act.T - 0.3)
  // the gavel: a spatula, raised then down at 4.0
  const gav = `<g><rect x="0" y="${r1(-1 * sc)}" width="${r1(11 * sc)}" height="${r1(2 * sc)}" fill="${P.silver}"/><rect x="${r1(-6 * sc)}" y="${r1(-3 * sc)}" width="${r1(7 * sc)}" height="${r1(6 * sc)}" rx="1" fill="${P.a}"/></g>`
  body += act.kf(`<g transform="translate(${r1(bx + 4 * sc)} ${r1(g.gy - 16 * sc)})">${act.kf(gav, [[0, 'transform:rotate(-40deg)'], [3.7, 'transform:rotate(-40deg)'], [4.0, 'transform:rotate(10deg)'], [4.3, 'transform:rotate(0deg)']], { origin: `${r1(11 * sc)}px 0px` })}</g>`, [[0, 'opacity:1'], [act.T - 0.3, 'opacity:1'], [act.T, 'opacity:0']])
  // the bids: plates over the bidders
  const plate = (t0: number, t1: number, s: string, x: number, y0: number): string => {
    const size = g.pane ? 12 : 10
    const pw = textW(s, size, 0.5) + 12
    return act.slam(`<rect x="${r1(x - pw / 2)}" y="${r1(y0 - size - 6)}" width="${r1(pw)}" height="${r1(size + 8)}" rx="2" fill="${WHITE}" stroke="${INK}" stroke-width="1.5"/>${txt(x, y0 - 3, s, size, INK, { anchor: 'middle', ls: 0.5 })}`, t0, t1)
  }
  body += plate(0.4, 1.9, '+1 DATA CENTRE', hx + 6 * sc, yh - 24 * sc)
  body += act.cue('pop', 0.45, txt(0, 0, 'BID', r1(6 * sc), P.a2, { anchor: 'middle', ink: true }), { x: hx + 18 * sc, y: yh - 8 * sc })
  // the truck rolls in along the floor and honks
  const ts = sc * 0.9
  const truck = `<g transform="scale(${r1(ts * 100) / 100})"><rect x="-30" y="-24" width="40" height="20" fill="#D6DCD2" stroke="#5E6B5A"/><rect x="-28" y="-20" width="36" height="3" fill="${P.a}"/><path d="M10 -18h12l8 8v6H10z" fill="#4E564A" stroke="#262A26"/><rect x="14" y="-15" width="7" height="5" fill="${P.ray}"/><circle cx="-20" cy="-3" r="4" fill="#11140F" stroke="${P.silver}"/><circle cx="20" cy="-3" r="4" fill="#11140F" stroke="${P.silver}"/></g>`
  body += act.mv(truck, [[0, -40 * ts, g.gy], [1.2, -40 * ts, g.gy], [1.8, tx, g.gy]], { ease: 'settle' })
  body += plate(1.8, 3.2, '+10 DATA CENTRES', tx, g.gy - 30 * ts)
  body += act.cue('pop', 1.85, txt(0, 0, 'HONK', r1(6 * sc), P.a2, { anchor: 'middle', ink: true }), { x: tx + 26 * ts, y: g.gy - 22 * ts })
  body += plate(2.0, 3.4, '+$11.42', gx, yg - 16 * sc)
  for (const t of [3.0, 3.3]) body += fx.flash(act, t, { a: 0.2, d: 0.08 })
  // CUT-IN: the gavel and the grin
  // the card on the pallet; it splits into four (three generated, dotted), each flies to a bidder
  const cy = g.gy - 9 * sc
  const ks = sc * 1.2
  const to = [[gx, yg - 6 * sc], [hx + 4 * sc, yh - 6 * sc], [tx, g.gy - 30 * ts], [tx + 10 * sc, g.gy - 30 * ts]] as const
  for (let i = 0; i < 4; i++) {
    const real = i === 0
    const fan = w * 0.6 + (i - 1.5) * 14 * sc
    const [x1, y1] = to[i] as readonly [number, number]
    const c = real ? useAt(id, 0, 0, ks) : `<g opacity=".8">${useAt(id, 0, 0, ks, `opacity=".35"`)}<rect x="${r1(-12 * ks)}" y="${r1(-5 * ks)}" width="${r1(24 * ks)}" height="${r1(10 * ks)}" fill="none" stroke="${P.ray}" stroke-dasharray="3 2"/>${txt(0, -6 * ks, 'GEN', 7, P.ray, { anchor: 'middle', mono: true })}</g>`
    const end = real ? act.T - 0.3 : 6.3 + i * 0.1
    body += act.mv(c, [[0, w * 0.6, cy, real ? 1 : 0], [4.79, w * 0.6, cy, real ? 1 : 0], [4.8, w * 0.6, cy, 1], [5.3, fan, cy - 8 * sc, 1], [5.6 + i * 0.15, fan, cy - 8 * sc, 1], [5.95 + i * 0.15, x1, y1, 1], [end, x1, y1, 1], [end + 0.02, x1, y1, 0]], { ease: 'settle' })
    if (!real) body += fx.puff(act, 6.3 + i * 0.1, x1, y1, { s: sc * 0.6, fill: WHITE })
  }
  body += act.cue('pop', 6.4, txt(0, 0, 'POP', r1(6 * sc), WHITE, { anchor: 'middle', ink: true }), { x: hx + 10 * sc, y: yh - 16 * sc }) + act.cue('pop', 6.6, txt(0, 0, 'POP', r1(6 * sc), WHITE, { anchor: 'middle', ink: true }), { x: tx, y: g.gy - 40 * ts })
  body += fx.star3(act, 6.2, gx, yg - 6 * sc, 6 * sc, { core: '#E8FFC2', star: P.gold, ring: P.ray, ink: INK })
  body += cam.wrap(f.body())
  body += cutIn(act, 4.1, 4.7, 'cut', g, 'SOLD!')
  body += caption(act, 7.0, 8.7, 'SOLD. TO EVERYONE. EVENTUALLY.', g)
  body += fx.confetti(act, 7.1, gx, yg - 10 * sc, { n: 10, seed: 'sold', colors: [P.a, P.gold, WHITE], px: 3 })
  const still = `<rect width="${w}" height="${g.h}" fill="${INK}" opacity=".85"/>${blk}${pal0}${f.still()}${txt(w / 2, Math.max(16, g.h * 0.22), 'SOLD. TO EVERYONE. EVENTUALLY.', g.pane ? 15 : 12.5, WHITE, { anchor: 'middle', ink: true })}`
  return { layer: act.done(`<g data-nv="fight-auction">${body}</g>`, still), act, fight: f }
}

// ---------------------------------------------------------------- F5 · THE SLOP SHIELD (9 s)
/**
 * DLSS 5 · INCOMING: over-glossy "slop" blobs bounce in to make the band shinier; the presenter raises the wafer as a shield
 * (BOING, a reflected beam: POP, POP); CUT-IN on the wafer with a blob's surprised face in it; a giant blob deflates to a drop.
 * "ARTIST INTENT: PRESERVED*" and his own verified line, attributed.
 */
export const slopAct = (g: Geo): Built => {
  const { P, w, sc } = g
  const act = new Act({ id: g.id, ms: FIGHT_MS['slop-shield'], at: g.at, W: w, H: g.h, K: 4, dp: 2 })
  act.cast('jChip', padTo(SP.NV_JENSEN_CHIP, 47), 0.53).cast('jPres', padTo(SP.NV_JENSEN_PRESENT, 47), 0.32).cast('jLaugh', padTo(SP.NV_JENSEN_LAUGH, 47), 0.57).cast('wafer', PR.NV_WAFER_0, 0.5)
  const cam = new Camera(act)
  const f = new Fight(act, look(P, sc), cam)
  const y = g.gy - 23.5 * sc
  const hx = w * 0.3
  f.fighter('h', 'jPres', -40 * sc, y, 1)
  f.at(1.0).approach('h', hx, 0.4, { ease: 'settle', lines: false }).pose('h', 'jChip')
  const wx = hx + 16 * sc
  const wy = y - 6 * sc
  const ws = sc * 0.6
  f.at(1.6).hit('h', { x: wx + 8 * sc, y: wy, word: 'BOING', shake: 1, freeze: 0.06 })
  f.at(2.75).hit('h', { x: wx + 8 * sc, y: wy, word: 'POP', shake: 1, freeze: 0.05, star: false })
  cam.push(4.6, 5.3, 1.06, w * 0.55, g.gy - 20 * sc).reset(5.3, 5.45, 'snap')
  f.at(5.4).pose('h', 'jChip').hit('h', { x: wx + 10 * sc, y: wy - 4 * sc, freeze: 0.08, shake: 2, impact: true, word: 'SHIELD UP' })
  f.at(8.2).pose('h', 'jLaugh')
  const blobDef = `${act.p}blob`
  let body = stageOf(act, g)
  body += `<defs><radialGradient id="${act.p}bg" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#FFFFFF"/><stop offset=".25" stop-color="#FFC9F0"/><stop offset=".7" stop-color="#C77DFF"/><stop offset="1" stop-color="#6B3FA0"/></radialGradient><g id="${blobDef}"><ellipse rx="10" ry="8" fill="url(#${act.p}bg)" stroke="#3A2259" stroke-width=".8"/><circle cx="-3" cy="-1" r="1.4" fill="${INK}"/><circle cx="3" cy="-1" r="1.4" fill="${INK}"/><ellipse cx="-3" cy="-5" rx="3" ry="1.2" fill="#FFFFFF" opacity=".8"/></g></defs>`
  body += caption(act, 0, 1.3, 'DLSS 5 · INCOMING', g, { fill: P.a2 })
  // god rays behind the shield (1.0-2.2, then x3 at 5.4)
  const ray = (id: string, ang: number, len: number) => light.godRay({ id, x: wx, y: wy, len, spread: len * 0.5, angle: ang, color: '#F4FFE8', op: 0.3 })
  body += act.on(ray(`${act.p}r0`, 180, g.h).svg, 1.0, 2.2, { fade: 0.15 })
  body += act.on(ray(`${act.p}r1`, 150, g.h * 1.1).svg + ray(`${act.p}r2`, 180, g.h * 1.2).svg + ray(`${act.p}r3`, 210, g.h * 1.1).svg, 5.4, 6.8, { fade: 0.2 })
  // the blobs: three bounce in along the floor (two frames: squash), the first rebounds off the shield and pops (1.6), the other two
  // pop on the reflected beam (2.75)
  const bs = [0.9, 0.7, 0.75].map(v => v * sc)
  const lands = [w * 0.62, w * 0.74, w * 0.86]
  const bounce = (i: number, t0: number, t1: number): [number, number, number][] => {
    const s = bs[i] as number
    const by = g.gy - 8 * s
    const x0 = w + 20 * sc
    const x1 = lands[i] as number
    return [[0, x0, by], [t0, x0, by], [t0 + (t1 - t0) * 0.33, x0 + (x1 - x0) * 0.4, by - 16 * s], [t0 + (t1 - t0) * 0.66, x0 + (x1 - x0) * 0.75, by], [t1, x1, by - 6 * s], [t1 + 0.12, x1, by]]
  }
  body += act.on(act.mv(useAt(blobDef, 0, 0, bs[0] as number), [...bounce(0, 0.1, 1.0), [1.3, lands[0] as number, g.gy - 8 * (bs[0] as number)], [1.6, wx + 10 * sc, wy]] as [number, number, number][]), 0, 1.62)
  body += fx.debris(act, 1.62, wx + 10 * sc, wy, { seed: 'slop1', colors: [P.silver, '#C77DFF'] })
  for (const i of [1, 2]) body += act.on(act.mv(useAt(blobDef, 0, 0, bs[i] as number), bounce(i, 0.2 + i * 0.1, 1.1 + i * 0.1)), 0, 2.78)
  body += act.win(2.6, 2.8, `<path d="M${r1(wx + 4 * sc)} ${r1(wy)}L${r1(lands[1] as number)} ${r1(g.gy - 10 * sc)}M${r1(wx + 4 * sc)} ${r1(wy)}L${r1(lands[2] as number)} ${r1(g.gy - 10 * sc)}" stroke="${P.ray}" stroke-width="${r1(1.4 * sc)}"/>`)
  for (const i of [1, 2]) body += fx.puff(act, 2.78, lands[i] as number, g.gy - 10 * sc, { s: sc * 0.6, fill: '#FFC9F0' }) + act.cue('pop', 2.8 + (i - 1) * 0.1, txt(0, 0, 'POP', r1(6 * sc), WHITE, { anchor: 'middle', ink: true }), { x: lands[i] as number, y: g.gy - 22 * sc })
  // the shield (the wafer), raised from 1.0 to 8.4, one spin (a squash), held higher at 5.4
  const shield = act.kf(act.bank.use('wafer', 0, 0, 1, ws), [[0, 'transform:scaleX(1)'], [1.0, 'transform:scaleX(.1)'], [1.3, 'transform:scaleX(1)']], { origin: '0px 0px' })
  body += act.on(act.mv(shield, [[0, wx, wy], [1.0, wx, wy], [5.3, wx, wy], [5.5, wx + 2 * sc, wy - 6 * sc]]), 1.0, 8.4)
  // the giant blob: bounces in at 4.6, deflates to a drop (5.6-6.6)
  const gs = sc * 2.2
  const giant = act.kf(useAt(blobDef, 0, 0, gs), [[0, 'transform:scale(1)'], [5.6, 'transform:scale(1)'], [6.6, 'transform:scale(.18)']], { origin: '0px 0px', ease: 'ease-in' })
  body += act.on(act.mv(giant, [[0, w + 40 * sc, g.gy - 8 * gs], [4.6, w + 40 * sc, g.gy - 8 * gs], [5.1, w * 0.72, g.gy - 8 * gs], [5.6, w * 0.72, g.gy - 8 * gs], [6.6, w * 0.72, g.gy - 3 * sc]]), 4.6, 7.4)
  body += cam.wrap(f.body())
  // CUT-IN: the wafer up close, a blob's surprised face reflected in it
  const cs = Math.min(g.h * 0.7, w * 0.5) / 40
  const face = `<g transform="translate(${r1(w / 2 + 6 * cs)} ${r1(g.h / 2 - 2 * cs)}) scale(${r1(cs * 0.5 * 100) / 100})" opacity=".85"><use href="#${blobDef}"/><ellipse cy="4" rx="2" ry="2.6" fill="${INK}"/></g>`
  body += act.win(3.8, 4.5, `<rect width="${w}" height="${g.h}" fill="${INK}"/>${act.bank.use('wafer', w / 2, g.h / 2, 1, cs)}${face}${txt(8, g.h - 6, 'THE SHIELD · CLOSE-UP', 8, P.a2, { mono: true })}`)
  body += caption(act, 7.0, 8.8, 'ARTIST INTENT: PRESERVED*', g)
  body += act.on(txt(w / 2, Math.max(16, g.h * 0.22) + 11, '*MOSTLY', 7.5, P.sub, { anchor: 'middle', mono: true }), 7.0, 8.8)
  body += credit(act, 7.0, 8.8, '"I DON\'T LOVE AI SLOP MYSELF." — J. HUANG, 2026', g)
  const still = `<rect width="${w}" height="${g.h}" fill="${INK}" opacity=".85"/>${act.still('jChip', hx, y, 1, sc)}${act.still('wafer', wx, wy, 1, ws)}${txt(w / 2, Math.max(16, g.h * 0.22), 'ARTIST INTENT: PRESERVED*', g.pane ? 15 : 12.5, WHITE, { anchor: 'middle', ink: true })}`
  return { layer: act.done(`<g data-nv="fight-slop-shield">${body}</g>`, still), act, fight: f }
}

export const BUILD: Record<NvFightId, (g: Geo) => Built> = { customs: customsAct, 'highlight-reel': reelAct, 'rtx-duel': duelAct, auction: auctionAct, 'slop-shield': slopAct }

// ---------------------------------------------------------------- placing a fight
/** The tall lane's narrowest and widest; the low lane's top and narrowest; the short lane's height and narrowest. */
export const LANE_MIN = 380
export const LANE_MAX = 560
export const LOW_TOP = 63
export const LOW_MIN = 300
export const SHORT_H = 45
export const SHORT_MIN = 240
/** The low short lane (750): under the title row and above the tip line, right of the step count, drawn to its 45 px. */
export const LOW_SHORT_MIN = 200
/** The band's lane for a fight, as wave 4's fights pick theirs (the wide window, `BandStage.wide`, to each row's first readout):
 *  - TALL (1250): the title row to the floor, right of the title and the Tasks chip; fighters on R3 at up to 1.8x (about 83 px);
 *  - LOW (900): under the title row (y 63) to the floor, right of the step count and left of the step row's crew and the totals;
 *    the fighters still stand on R3, about 55 px (the short lane above it drew them at 37);
 *  - SHORT: the title row right of the Tasks chip, drawn to its 45 px, when neither fits; none narrower (the pane echo plays).
 *  Every lane is clipped to itself minus every hole (numbers, labels, chips, the title): `placeBand`. */
export const bandLane = (H: number, stage: BandStage): { r: Rect; tall: boolean } | undefined => {
  const holes = allHoles(stage)
  const x2 = Math.max(0, (stage.wide?.x2 ?? stage.x1) - 8)
  const tall = laneIn([8, 34, x2, H - 37], holes, LANE_MIN) ?? laneIn([8, LOW_TOP, x2, H - 3 - LOW_TOP], holes, LOW_MIN)
  if (tall) return { r: [tall[0], tall[1], Math.min(LANE_MAX, tall[2]), tall[3]], tall: true }
  const short = laneIn([8, 34, x2, SHORT_H], holes, SHORT_MIN) ?? laneIn([8, LOW_TOP, x2, SHORT_H], holes, LOW_SHORT_MIN)
  return short ? { r: [short[0], short[1], Math.min(LANE_MAX, short[2]), short[3]], tall: false } : undefined
}
/** A fighter's drawn height (px) in a lane: what the tests hold to a minimum. */
export const fighterPx = (lane: { r: Rect; tall: boolean }): number => r1(46 * laneSc(lane))
export const laneSc = (lane: { r: Rect; tall: boolean }): number => (lane.tall ? Math.min(1.8, (R3 - lane.r[1] - 4) / 50) : r1((lane.r[3] - 3) / 50))
/** The band cut of fight `kind`, pinned to `start`: clipped to its lane minus every hole, or '' when the band has no lane. */
export const fightBand = (kind: NvFightId, o: NvActArgs): string => placeBand(kind, o, BUILD[kind])
/** Any director act's band cut (a fight, a set piece, a roamer): built in the lane, clipped to it minus every hole. */
export const placeBand = (kind: string, o: NvActArgs, build: (g: Geo) => Built): string => {
  if (!o.stage) return ''
  const lane = bandLane(o.H, o.stage)
  if (!lane) return ''
  const [x, y, w, h] = lane.r
  const sc = laneSc(lane)
  const gy = lane.tall ? R3 - y : h - 2
  const a = build({ at: o.start, w, h, gy, sc, id: `nv-${kind}-band-${w}x${h}`, P: pal(o.m), pane: false })
  const id = `${a.act.p}rg`
  return `<!--dl--><defs>${keepClip(id, [x, y, w, h], allHoles(o.stage))}</defs><g clip-path="url(#${id})" pointer-events="none"><g transform="translate(${r1(x)} ${r1(y)})">${a.layer}</g></g><!--/dl-->`
}
/** The pane echo: the same fight pushed in on its card (the AI FACTORY floor or the KEYNOTE slide), the header kept clear. */
export const paneRegion = (card: 'factory' | 'task', W: number, H: number): Rect => (card === 'task' ? [8, 34, W - 16, Math.max(100, Math.min(H - 58, 156))] : [8, 30, W - 16, Math.max(96, H - 34)])
export const fightPane = (kind: NvFightId, o: NvActArgs): string => placePane(kind, FIGHT_CARD[kind], o, BUILD[kind])
/** Any director act's pane echo, pushed in on its card's region. */
export const placePane = (kind: string, card: 'factory' | 'task', o: NvActArgs, build: (g: Geo) => Built, region?: (W: number, H: number) => Rect): string => {
  if (o.card !== card || !(o.W > 0) || !(o.H > 0)) return ''
  const [x, y, w, h] = (region ?? ((W: number, H: number) => paneRegion(card, W, H)))(o.W, o.H)
  const sc = r1(Math.max(1.4, Math.min(2.4, (h - 10) / 50)))
  const a = build({ at: o.start, w, h, gy: h - 5, sc, id: `nv-${kind}-pane-${w}x${h}`, P: pal(o.m), pane: true })
  const id = `${a.act.p}rg`
  return `<defs><clipPath id="${id}"><rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="3"/></clipPath></defs><g clip-path="url(#${id})" pointer-events="none"><g transform="translate(${r1(x)} ${r1(y)})">${a.layer}</g></g>`
}

for (const kind of NV_FIGHTS) registerNvAct(kind, { ms: FIGHT_MS[kind], band: o => fightBand(kind, o), pane: o => fightPane(kind, o) })

// ---------------------------------------------------------------- the director: the fight lane, in turns, and the replays
for (const id of FIGHT_TURNS) {
  const kind = (ALIAS[id] ?? id) as NvFightId
  NV_DIR.add('fight', { id, ms: FIGHT_MS[kind], ...(ALIAS[id] ? {} : { replay: id }) })
}
/** Every director bit's replay (fights, set pieces): stored as the typed act, pinned to now, held for its own length. */
export const playNvSlot = (id: string, at: number): void => {
  const kind = ALIAS[id] ?? id
  setNvTyped(kind, at, nvActOf(kind)?.ms)
}
/** Gates a scheduled bit by the calendar (a month's set piece, Fridays): drawn only when its day is right (set pieces add theirs). */
const GATES = new Map<string, (startAt: number) => boolean>()
export const gateNvBit = (id: string, ok: (startAt: number) => boolean): void => { GATES.set(id, ok) }
/** Is bit `id` allowed on the day of `startAt` (true when it has no gate)? */
export const gateOk = (id: string, startAt: number): boolean => GATES.get(id)?.(startAt) ?? true
/** The director's act playing (or drawn ahead) at `at`: a fight, a set piece or a roamer. Working, it is drawn 20 s ahead at most
 *  (the busy band redraws often and is the full one); at rest up to 75 s ahead (an idle band redraws about once a minute). */
export const nvSlotAct = (at: number, working = WORKING): { kind: string; start: number; act: NvAct } | undefined => {
  const s = nvSlot(at, working, working ? 20_000 : 75_000)
  if (!s || s.src === 'held') return undefined
  const kind = ALIAS[s.id] ?? s.id
  const act = nvActOf(kind)
  if (!act || at >= s.startAt + act.ms) return undefined
  const gate = GATES.get(s.id)
  if (gate && !gate(s.startAt)) return undefined
  return { kind, start: s.startAt, act }
}
/** Registers every director bit with a replay name on this skin (call once, after the set pieces add theirs). */
let OFFERED = false
export const offerNvPlays = (): void => {
  if (OFFERED) return
  OFFERED = true
  playsFrom(['nvidia'], NV_DIR, s => playNvSlot(s.id, s.startAt), n => (NV_FIGHTS as readonly string[]).includes(n) ? `fight: ${n}` : n)
}
