// NVIDIA (unofficial fan parody), phase 2B: RTX ON's gloss, so the second mode reads as clearly glossier than KEYNOTE. Cheap at
// rest: static gradients and a mask, plus one stepped sweep a surface (no filters, no blend modes).
//
//   band   the presenter's mirror reflection in the glossy board under him (his lower half, flipped, fading out through a mask);
//          a specular line along R1 and R2 and across the die's glass (static gradients); a wide ray-tinted sweep every 40 s,
//          clipped to the band's free rects, the rails and the die (never over a word, a number or a chip)
//   pane   every card gets a sheen (a lit top edge and a soft fall-off under it) and, every 30 s, a stepped glint along its top
//          and left edges only
// Also the way-back turn of NVIDIA's hidden looks (nvidia-turns.ts), which plays on the look itself (KEYNOTE or RTX ON).
// Reduced motion: the sweeps stop and hide (light.sweep); the static gloss stays.
import { BUST_S, BUST_Y, R1, R2, bustX, pal, r1 } from './nvidia'
import type { NvMode } from './nvidia'
import { px } from './invincible'
import { NV_JENSEN_BUST } from './nvidia-sprites'
import { detourRects } from './nvidia-trace'
import { turnLayer } from './nvidia-turns'
import * as light from './stage/light'
import type { ExtraArgs } from './themes'

/** The y the board mirrors about (the bust's foot, on the stage edge). */
const MIRROR = 76.5

/** The presenter's reflection: rows 20-34 of the bust flipped about the stage edge, faded by a mask from .42 to nothing by y 91. */
export const reflection = (): string => {
  const x = bustX()
  const y = BUST_Y + 20 * BUST_S
  return `<defs><linearGradient id="nvxrg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".42"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><mask id="nvxrm" maskUnits="userSpaceOnUse" x="14" y="${MIRROR}" width="46" height="15"><rect x="14" y="${MIRROR}" width="46" height="15" fill="url(#nvxrg)"/></mask></defs><g mask="url(#nvxrm)" data-nv="reflection"><g transform="translate(0 ${2 * MIRROR}) scale(1 -1)">${px(NV_JENSEN_BUST, x, y, BUST_S, { rows: [20, 34] })}</g></g>`
}

/** The band's gloss for RTX ON (W by H): reflection, speculars, and the stepped sweep through the clear parts only. */
export const bandGloss = (o: { W: number; H: number; stage?: ExtraArgs['stage'] }): string => {
  const P = pal('rtx')
  const { W, H } = o
  const dieEnd = o.stage?.wide?.keep[0]?.[0] ?? Math.round(W * 0.55)
  const spec = `<linearGradient id="nvxsp"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".35" stop-color="#FFFFFF" stop-opacity=".38"/><stop offset=".65" stop-color="${P.ray}" stop-opacity=".3"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>`
  const glass = `<linearGradient id="nvxgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".32"/><stop offset=".45" stop-color="#FFFFFF" stop-opacity=".05"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>`
  let s = `<defs>${spec}${glass}</defs>`
  // the rails' specular lines (R1, R2): a lit top edge on the copper, brightest left of centre
  for (const y of [R1, R2]) s += `<rect x="16" y="${r1(y - 0.9)}" width="${W - 32}" height=".7" fill="url(#nvxsp)"/>`
  // the die's glass: a lit top third and one static diagonal glare across it
  const dw = Math.max(0, dieEnd - 64)
  if (dw > 20) s += `<rect x="64.5" y="62.5" width="${r1(dw - 1)}" height="7" fill="url(#nvxgl)"/><path d="M${r1(64 + dw * 0.18)} 62.5h10l-6 15h-10z" fill="#FFFFFF" opacity=".07"/>`
  // the stage edge under the bust turns to a glossy floor line, and the reflection under it
  s += `<rect x="19" y="76" width="36" height=".8" fill="url(#nvxsp)"/>${reflection()}`
  // the sweep: a wide ray-tinted glint every 40 s through the band's free rects, the rails and the die only
  const rects = o.stage ? detourRects(W, H, o.stage) : []
  const clip = `<clipPath id="nvxcl">${rects.map(([x, y, w, h]) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"/>`).join('')}<rect x="14" y="${R1 - 3}" width="${W - 28}" height="4"/><rect x="14" y="${R2 - 3}" width="${W - 28}" height="4"/>${dw > 20 ? `<rect x="64" y="62" width="${r1(dw)}" height="16"/>` : ''}</clipPath>`
  const sw = light.sweep({ id: 'nvxsw', x: 0, y: 0, w: W, h: H, clip: 'nvxcl', period: 40, pass: 0.05, fps: 12, color: P.ray, op: 0.22, band: 110, skew: -24 })
  return `<g pointer-events="none" data-nv="gloss"><style>${sw.css}</style>${s}<defs>${clip}</defs>${sw.svg}</g>`
}

/** A pane card's sheen for RTX ON: a lit top edge, a soft fall-off, and a stepped glint along the top and left edges (30 s). */
export const paneGloss = (o: { W: number; H: number; card?: string }): string => {
  const P = pal('rtx')
  const { W, H } = o
  const k = o.card ?? 'c'
  const id = `nvxp${k}`
  const fall = `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".055"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><linearGradient id="${id}t"><stop offset="0" stop-color="${P.a}" stop-opacity=".1"/><stop offset=".3" stop-color="#FFFFFF" stop-opacity=".45"/><stop offset=".7" stop-color="${P.ray}" stop-opacity=".3"/><stop offset="1" stop-color="${P.a}" stop-opacity=".08"/></linearGradient>`
  const clip = `<clipPath id="${id}c"><rect width="${W}" height="2"/><rect width="2" height="${H}"/></clipPath>`
  const period = 30 + (k === 'cred' ? 0 : k === 'task' ? 7 : 13)
  const sw = light.sweep({ id: `${id}s`, x: 0, y: 0, w: W, h: H, clip: `${id}c`, period, pass: 0.06, fps: 12, color: '#FFFFFF', op: 0.7, band: 80, skew: 0 })
  return `<g pointer-events="none" data-nv="sheen"><style>${sw.css}</style><defs>${fall}${clip}</defs><rect width="${W}" height="${Math.min(22, H)}" fill="url(#${id}f)"/><rect x="2" width="${W - 4}" height="1" fill="url(#${id}t)"/>${sw.svg}</g>`
}

/**
 * The look's extra layer (nvExtras pushes it under every act, both surfaces): RTX ON's gloss, and the way-back turn when a hidden
 * look hands back to NVIDIA. '' in KEYNOTE at rest.
 */
export const rtxLayer = (m: NvMode, o: ExtraArgs): string => {
  const turn = m === 'keynote' || m === 'rtx' ? turnLayer(m, { W: o.W, H: o.H, at: o.at, surface: o.surface, ...(o.card ? { card: o.card } : {}) }) : ''
  if (m !== 'rtx') return turn
  const gloss = o.surface === 'band' ? (o.party ? '' : bandGloss({ W: o.W, H: o.H, ...(o.stage ? { stage: o.stage } : {}) })) : paneGloss({ W: o.W, H: o.H, ...(o.card ? { card: o.card } : {}) })
  return gloss + turn
}
