// NVIDIA (unofficial fan parody), phase 2B: the three hidden skins' table and their turns (the unlock and the way-back
// transitions). Pure data and pure SVG; the only state is the turn under way (set by the register when a hidden skin is put on
// or taken off, or by a replay), pinned to its start, so a redraw resumes it. Kept apart from nvidia-hidden.ts (the themes) so
// the look's own layers (nvidia-rtx.ts, called by every NVIDIA panel) can draw a way-back turn without an import cycle.
//
//   THE BOOTH, 1993   `founders booth` · back: `check please`        a checkered tablecloth wipes down, "THE BOOTH · 1993"
//   KITCHEN KEYNOTE   `kitchen keynote` · back: `back to the stage`   the oven door drops (an amber veil), DING., the title
//   COMPLIANT EDITION `compliant edition` / `h20 mode` · back: `license granted`   the colour drains; COMPLIANT is stamped;
//                     the way back stamps GRANTED and one glint crosses the panel as the full skin returns
// Content rules (NVIDIA-CREW.md): our own words; the 1993 booth is "the diner" (no restaurant, no logo); nothing from 2026.
import { D, KEYNOTE, M, dinW, pal, r1 } from './nvidia'
import { detourRects } from './nvidia-trace'
import type { BandStage } from './stage/keep'
import type { NvMode } from './nvidia'
import { Act } from './stage/timeline'
import * as wipe from './stage/wipe'
import * as light from './stage/light'

export type NvHiddenMode = 'booth' | 'kitchen' | 'compliant'
export type NvHidden = {
  /** The skin id, which is also its secret flag (`withFound(c, id)`; the `nv-` namespace of nvidia-eggs.ts `nvSecret`). */
  id: string
  mode: NvHiddenMode
  /** Its cast and theme key. */
  cast: string
  name: string
  /** Typed while wearing NVIDIA (either mode): puts it on. Whole phrases only. */
  unlock: string[]
  /** Typed while wearing it: back to NVIDIA. */
  back: string[]
  /** `/missioncontrol play <play>` while it is worn: its unlock turn again. */
  play: string
  badge: { name: string; icon: string; how: string }
  description: string
  /** The spinner pool (nvidia-EGGS.md §9), ahead of a few of the look's own words. */
  words: string[]
}
export const NV_HIDDEN: NvHidden[] = [
  {
    id: 'nv-booth', mode: 'booth', cast: 'nvbooth', name: 'THE BOOTH, 1993', unlock: ['founders booth'], back: ['check please'], play: 'booth',
    badge: { name: 'THE BOOTH, 1993', icon: '☕', how: 'Found where it started.' },
    description: 'The hidden one: a diner booth, 1993. Vinyl red, mustard, coffee and cream. Unofficial fan parody, not affiliated with NVIDIA.',
    words: ['Refilling the coffee', 'Sketching on a napkin', 'Clearing table 3', 'Balancing plates'],
  },
  {
    id: 'nv-kitchen', mode: 'kitchen', cast: 'nvkitchen', name: 'KITCHEN KEYNOTE', unlock: ['kitchen keynote'], back: ['back to the stage'], play: 'kitchen',
    badge: { name: 'KITCHEN KEYNOTE', icon: '♨', how: 'Found the spatulas.' },
    description: 'The hidden one: the keynote from the kitchen. Oven glow, copper and herb green. Unofficial fan parody, not affiliated with NVIDIA.',
    words: ['Preheating', 'Stirring the shaders', 'Plating the frames', 'Checking the timer', 'Garnishing the slides'],
  },
  {
    id: 'nv-compliant', mode: 'compliant', cast: 'nvcompliant', name: 'COMPLIANT EDITION', unlock: ['compliant edition', 'h20 mode'], back: ['license granted'], play: 'compliant',
    badge: { name: 'COMPLIANT EDITION', icon: '▤', how: 'Found the paperwork.' },
    description: 'The hidden quiet one: performance capped for compliance. Sage and greys, no routes. Unofficial fan parody, not affiliated with NVIDIA.',
    words: ['Filing in triplicate', 'Awaiting a licence', 'Stamping', 'Reading the fine print', 'Capping performance'],
  },
]
export const NV_HIDDEN_IDS = NV_HIDDEN.map(h => h.id)
export const nvHiddenOf = (skinId: string | undefined): NvHidden | undefined => NV_HIDDEN.find(h => h.id === skinId)
export const nvHiddenByMode = (m: NvMode): NvHidden | undefined => NV_HIDDEN.find(h => h.mode === m)

// ---------------------------------------------------------------- the phrases (whole phrases, like nvidia-eggs.ts phraseRe)
const escRe = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
const phrase = (p: string): RegExp => new RegExp(`(?:^|[^a-z0-9])${p.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map(escRe).join('[\\s,.:;!?\'"-]+')}(?![a-z0-9])`, 'i')
const UNLOCK = NV_HIDDEN.map(h => ({ h, res: h.unlock.map(phrase) }))
const BACK = NV_HIDDEN.map(h => ({ h, res: h.back.map(phrase) }))
/**
 * What a prompt asks while wearing `skinId`: on NVIDIA an unlock phrase puts that hidden skin on; on a hidden skin its own way-back
 * phrase takes it off (another hidden skin's unlock phrase moves across to it). Anything else: undefined.
 */
export const nvHiddenAsk = (skinId: string, text: string): { to: string; from: string } | undefined => {
  const t = String(text ?? '')
  const worn = nvHiddenOf(skinId)
  if (skinId !== 'nvidia' && !worn) return undefined
  if (worn && BACK.find(b => b.h.id === worn.id)?.res.some(r => r.test(t))) return { from: worn.id, to: 'nvidia' }
  const u = UNLOCK.find(x => x.res.some(r => r.test(t)))
  return u && u.h.id !== skinId ? { from: skinId, to: u.h.id } : undefined
}

// ---------------------------------------------------------------- the turn under way (pinned)
export const NV_TURN_MS = 2_400
let TURN: { from: string; to: string; at: number } | undefined
/** The register (or a replay) starts a turn: from one skin id to another, pinned to `at`. */
export const setNvTurn = (from: string, to: string, at: number): void => { TURN = { from, to, at } }
export const nvTurnAt = (at: number): { from: string; to: string; at: number } | undefined => (TURN && at >= TURN.at - 1000 && at < TURN.at + NV_TURN_MS ? TURN : undefined)
export const resetNvTurn = (): void => { TURN = undefined }

/**
 * The turn's layer for a panel drawn in mode `m` (W by H): the hidden skin's unlock turn when `m` is that skin's look, its way-back
 * turn when `m` is the look's own (KEYNOTE or RTX ON) and the turn goes to NVIDIA. '' otherwise. Pinned (an `Act`); reduced motion:
 * a 2 px rule in the new look's accent.
 */
export const turnLayer = (m: NvMode, o: TurnArgs): string => {
  const t = nvTurnAt(o.at)
  if (!t) return ''
  const into = nvHiddenOf(t.to)
  const out = t.to === 'nvidia' ? nvHiddenOf(t.from) : undefined
  if (into && into.mode === m) return turnIn(into, m, o, t.at, t.from)
  if (out && (m === 'keynote' || m === 'rtx')) return turnOut(out, m, o, t.at)
  return ''
}

type TurnArgs = { W: number; H: number; at: number; surface: 'band' | 'pane'; card?: string; stage?: BandStage }
const veilOf = (from: string): string => (nvHiddenOf(from) ? pal(nvHiddenOf(from)?.mode as NvMode).bg : KEYNOTE.bg)
/**
 * Where a turn's title card may stand (the longest of its words, `chars` letters): on the band, the task row's largest free rect
 * (clear of the title, the chip, every word and readout); on a pane card, the middle of its header row, between the card's title
 * and its right label. Undefined when it does not fit: the turn plays its veil and bar alone.
 */
const placeOf = (o: TurnArgs, chars: number): { x: number; y: number; size: number } | undefined => {
  if (o.surface === 'band') {
    if (!o.stage) return undefined
    // the largest size (12 to 15) the rect's height allows, and wide enough for the words
    for (const r of detourRects(o.W, o.H, o.stage).filter(q => q[1] < 62).sort((p, q) => q[2] - p[2])) {
      const size = Math.min(15, Math.floor(r[3] / 1.5))
      if (size >= 12 && r[2] >= chars * size * 0.62 + size + 6) return { x: r[0] + r[2] / 2, y: r[1] + r[3] / 2, size }
    }
    return undefined
  }
  const size = 12
  const w = chars * size * 0.62 + size
  const room = o.W - 150 - 140
  return room >= w + 8 ? { x: 140 + room / 2, y: 13, size } : undefined
}

const turnIn = (h: NvHidden, m: NvMode, o: TurnArgs, start: number, from: string): string => {
  const P = pal(m)
  const { W, H } = o
  const act = new Act({ id: `nvturn-${h.mode}-${o.surface}${o.card ?? ''}`, ms: NV_TURN_MS, at: start, W, H })
  const c = placeOf(o, h.mode === 'kitchen' ? 15 : 16)
  const veil = `<rect width="${W}" height="${H}" fill="${veilOf(from)}" opacity=".6"/>`
  let body = ''
  if (h.mode === 'booth') {
    // a checkered tablecloth wipes down over the old look, its red and cream edge riding the wipe
    const id = `${act.p}ck`
    const cloth = `<defs><pattern id="${id}" width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill="${P.text}" opacity=".9"/><path d="M0 0h8v8H0zM8 8h8v8H8z" fill="${P.a}"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#${id})" opacity=".35"/>`
    body += wipe.clip(act, 0.1, 0.9, `${veil}${cloth}`, { dir: 'd', mode: 'out', ease: 'settle' })
    body += wipe.bar(act, 0.1, 0.9, { dir: 'd', color: P.a2, core: P.a, ease: 'settle' })
    if (c) body += wipe.titleCard(act, 0.55, 2.1, { text: 'THE BOOTH · 1993', x: c.x, y: c.y, size: c.size, fill: P.text, plate: P.tile, ink: P.a })
  } else if (h.mode === 'kitchen') {
    // the oven door drops: an amber glow veil falls away downward, then DING.
    const glow = `<rect width="${W}" height="${H}" fill="${P.a}" opacity=".18"/>`
    body += wipe.clip(act, 0.15, 0.85, `${veil}${glow}`, { dir: 'd', mode: 'out', ease: 'anticipate' })
    body += wipe.bar(act, 0.15, 0.85, { dir: 'd', color: P.a, core: P.hot, ease: 'anticipate' })
    if (c) body += wipe.titleCard(act, 0.5, 1.3, { text: 'DING.', x: c.x, y: c.y, size: c.size, fill: P.ink, plate: P.a2 }) + wipe.titleCard(act, 1.3, 2.2, { text: 'KITCHEN KEYNOTE', x: c.x, y: c.y, size: c.size, fill: P.text, plate: P.tile, ink: P.a })
  } else {
    // the colour drains: a grey veil wipes across, and COMPLIANT is stamped (an outlined stamp, slightly tilted)
    body += wipe.clip(act, 0.1, 0.8, veil, { dir: 'r', mode: 'out', ease: 'settle' })
    body += wipe.bar(act, 0.1, 0.8, { dir: 'r', color: P.muted, core: P.text, ease: 'settle' })
    if (c) body += wipe.titleCard(act, 0.6, 2.2, { text: 'COMPLIANT', x: c.x, y: c.y, size: c.size, fill: P.text, plate: P.tile, ink: P.alert, tilt: -4 })
  }
  return act.done(`<g data-nv="turn" data-turn="${h.mode}" pointer-events="none">${body}</g>`, `<rect y="${H - 2}" width="${W}" height="2" fill="${P.a}"/>`)
}

const turnOut = (h: NvHidden, m: NvMode, o: TurnArgs, start: number): string => {
  const P = pal(m)
  const { W, H } = o
  const act = new Act({ id: `nvback-${h.mode}-${o.surface}${o.card ?? ''}`, ms: NV_TURN_MS, at: start, W, H })
  const c = placeOf(o, h.mode === 'booth' ? 14 : h.mode === 'kitchen' ? 17 : 8)
  const veil = `<rect width="${W}" height="${H}" fill="${pal(h.mode).bg}" opacity=".6"/>`
  let body = wipe.clip(act, 0.5, 1.3, veil, { dir: h.mode === 'compliant' ? 'r' : 'u', mode: 'out', ease: 'settle' })
  body += wipe.bar(act, 0.5, 1.3, { dir: h.mode === 'compliant' ? 'r' : 'u', color: P.a, core: P.hot, ease: 'settle' })
  if (h.mode === 'compliant') {
    // the inspector's stamp: GRANTED (outlined, in the look's done colour), then one glint across the whole panel
    if (c) body += wipe.titleCard(act, 0.05, 1.6, { text: 'GRANTED', x: c.x, y: c.y, size: c.size, fill: P.text, plate: P.tile, ink: P.done, tilt: -4 })
    const g = light.sweep({ id: `${act.p}gl`, x: 0, y: 0, w: W, h: H, act, t0: 1.3, t1: 2.1, color: '#FFFFFF', op: 0.35 })
    body += g.svg
  } else {
    if (c) body += wipe.titleCard(act, 0.05, 1.6, { text: h.mode === 'booth' ? 'CHECK, PLEASE.' : 'BACK TO THE STAGE', x: c.x, y: c.y, size: c.size, fill: P.text, plate: P.tile, ink: P.a })
  }
  return act.done(`<g data-nv="turn" data-turn="back-${h.mode}" pointer-events="none">${body}</g>`, `<rect y="${H - 2}" width="${W}" height="2" fill="${P.a}"/>`)
}

/** The compliant tag's words (a free corner of the band, under 9 px so the keep-out reader treats it as a prop). */
export const CAP_TAG = 'PERFORMANCE CAPPED FOR COMPLIANCE'
/** A small mono tag at (x, y): an outlined plate and the words. */
export const tag = (x: number, y: number, text: string, color: string, ground: string): string => {
  const w = text.length * 7 * 0.602 + 8
  return `<g data-nv="captag"><rect x="${r1(x)}" y="${r1(y - 8)}" width="${r1(w)}" height="11" rx="1.5" fill="${ground}" stroke="${color}" stroke-width=".8"/>${M(x + 4, y, text, 7, color, 'letter-spacing="0"')}</g>`
}
export { D, dinW }
