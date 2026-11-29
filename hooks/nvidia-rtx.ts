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
import { nvHush } from './nvidia-show'
import { nvActDrawn } from './nvidia-room'
import * as light from './stage/light'
import type { ExtraArgs } from './themes'

/** The y the board mirrors about (the bust's foot, on the stage edge). */
const MIRROR = 76.5

/** The presenter's reflection: rows 20-34 of the bust flipped about the stage edge, faded by a mask from .42 to nothing by y 91. */
export const reflection = (): string => {
  const x = bustX()
  const y = BUST_Y + 20 * BUST_S
  return `<defs><linearGradient id="nvxrg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".6"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient><mask id="nvxrm" maskUnits="userSpaceOnUse" x="14" y="${MIRROR}" width="46" height="15"><rect x="14" y="${MIRROR}" width="46" height="15" fill="url(#nvxrg)"/></mask></defs><g mask="url(#nvxrm)" data-nv="reflection"><g transform="translate(0 ${2 * MIRROR}) scale(1 -1)">${px(NV_JENSEN_BUST, x, y, BUST_S, { rows: [20, 34] })}</g></g>`
}

/** The band's gloss for RTX ON (W by H): a glass sheen over the board, lit rails and gutters, the die's glass and glare, the
 *  reflection, a ray-tinted rim along the top edge, and the stepped sweep through the clear parts only. All static but the sweep. */
export const bandGloss = (o: { W: number; H: number; stage?: ExtraArgs['stage']; lite?: boolean }): string => {
  const P = pal('rtx')
  const { W, H } = o
  const dieEnd = o.stage?.wide?.keep[0]?.[0] ?? Math.round(W * 0.55)
  const spec = `<linearGradient id="nvxsp"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/><stop offset=".3" stop-color="#FFFFFF" stop-opacity=".6"/><stop offset=".7" stop-color="${P.ray}" stop-opacity=".45"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>`
  const glass = `<linearGradient id="nvxgl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".42"/><stop offset=".45" stop-color="#FFFFFF" stop-opacity=".08"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/></linearGradient>`
  const sheen = `<linearGradient id="nvxsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity=".09"/><stop offset=".22" stop-color="#FFFFFF" stop-opacity=".02"/><stop offset=".6" stop-color="#FFFFFF" stop-opacity="0"/><stop offset="1" stop-color="${P.a}" stop-opacity=".07"/></linearGradient>`
  const rimG = `<linearGradient id="nvxrm2"><stop offset="0" stop-color="${P.a}" stop-opacity=".9"/><stop offset=".25" stop-color="${P.ray}" stop-opacity=".8"/><stop offset=".6" stop-color="#FFFFFF" stop-opacity=".25"/><stop offset="1" stop-color="${P.a}" stop-opacity=".6"/></linearGradient>`
  let s = `<defs>${spec}${glass}${sheen}${rimG}</defs>`
  // the board is glass: a lit top fading out, a lime bounce at the foot (a wash, never over the readouts' contrast: 9% at most)
  s += `<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="9" fill="url(#nvxsh)"/>`
  // the top edge's rim light, ray-tinted
  s += `<rect x="10" y="1" width="${W - 20}" height="1.2" fill="url(#nvxrm2)"/>`
  // the rails' specular lines (R1, R2), the gutters' lit edges (left gutter, the I/O bracket)
  for (const y of [R1, R2]) s += `<rect x="16" y="${r1(y - 1.1)}" width="${W - 32}" height="1" fill="url(#nvxsp)"/>`
  s += `<rect x="7.6" y="16" width=".9" height="${H - 32}" fill="${P.ray}" opacity=".35"/><rect x="${W - 5}" y="12" width="1" height="${H - 32}" fill="#FFFFFF" opacity=".45"/>`
  // the die's glass: a ray rim, a lit top third, and two static diagonal glare stripes
  const dw = Math.max(0, dieEnd - 64)
  if (dw > 20) s += `<rect x="64.5" y="62.3" width="${r1(dw - 1)}" height=".8" fill="${P.ray}" opacity=".7"/><rect x="64.5" y="63" width="${r1(dw - 1)}" height="6" fill="url(#nvxgl)"/><path d="M${r1(64 + dw * 0.16)} 62.5h12l-6 15h-12zM${r1(64 + dw * 0.16 + 22)} 62.5h4l-6 15h-4z" fill="#FFFFFF" opacity=".12"/>`
  // the stage edge under the bust turns to a glossy floor line, and the reflection under it
  s += `<rect x="17" y="76" width="40" height="1" fill="url(#nvxsp)"/>${o.lite ? '' : reflection()}`
  // `lite`: while a fight or a big act owns the band or is drawn ahead on it, the reflection and the sweep step aside (~3.5 k)
  if (o.lite) return `<g pointer-events="none" data-nv="gloss">${s}</g>`
  // the sweep: a wide ray-tinted glint every 40 s through the band's free rects, the rails and the die only
  const rects = o.stage ? detourRects(W, H, o.stage) : []
  const clip = `<clipPath id="nvxcl">${rects.map(([x, y, w, h]) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"/>`).join('')}<rect x="14" y="${R1 - 3}" width="${W - 28}" height="4"/><rect x="14" y="${R2 - 3}" width="${W - 28}" height="4"/>${dw > 20 ? `<rect x="64" y="62" width="${r1(dw)}" height="16"/>` : ''}</clipPath>`
  const sw = light.sweep({ id: 'nvxsw', x: 0, y: 0, w: W, h: H, clip: 'nvxcl', period: 40, pass: 0.05, fps: 12, color: P.ray, op: 0.3, band: 110, skew: -24 })
  return `<g pointer-events="none" data-nv="gloss"><style>${sw.css}</style>${s}<defs>${clip}</defs>${sw.svg}</g>`
}

/** A pane card's sheen for RTX ON: a glass wash (lit top, lime bounce at the foot), a lit top edge and a ray rim down the left
 *  edge, one static glare across the card's right, and a stepped glint along the top and left edges (every 30-43 s). */
export const paneGloss = (o: { W: number; H: number; card?: string }): string => {
  const P = pal('rtx')
  const { W, H } = o
  const k = o.card ?? 'c'
  const id = `nvxp${k}`
  const fall = `<linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF" stop-opacity=".09"/><stop offset=".3" stop-color="#FFF" stop-opacity="0"/><stop offset="1" stop-color="${P.a}" stop-opacity=".06"/></linearGradient><linearGradient id="${id}t"><stop offset="0" stop-color="${P.a}" stop-opacity=".5"/><stop offset=".4" stop-color="#FFF" stop-opacity=".75"/><stop offset="1" stop-color="${P.ray}" stop-opacity=".3"/></linearGradient>`
  const clip = `<clipPath id="${id}c"><rect width="${W}" height="2"/><rect width="2" height="${H}"/></clipPath>`
  const period = 30 + (k === 'cred' ? 0 : k === 'task' ? 7 : 13)
  const sw = light.sweep({ id: `${id}s`, x: 0, y: 0, w: W, h: H, clip: `${id}c`, period, pass: 0.06, fps: 12, color: '#FFFFFF', op: 0.8, band: 80, skew: 0 })
  const gx = Math.round(W * 0.68)
  return `<g pointer-events="none" data-nv="sheen"><style>${sw.css}</style><defs>${fall}${clip}</defs><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="9" fill="url(#${id}f)"/><rect x="8" y=".6" width="${W - 16}" height="1.2" fill="url(#${id}t)"/><rect x=".6" y="8" width="1.2" height="${r1(Math.max(0, H / 2))}" fill="${P.ray}" opacity=".45"/><path d="M${gx} 1h${r1(W * 0.08)}l-${r1(H * 0.35)} ${H - 2}h-${r1(W * 0.08)}z" fill="#FFF" opacity=".025"/>${sw.svg}</g>`
}

/**
 * The look's extra layer (nvExtras pushes it under every act, both surfaces): RTX ON's gloss, and the way-back turn when a hidden
 * look hands back to NVIDIA. '' in KEYNOTE at rest.
 */
export const rtxLayer = (m: NvMode, o: ExtraArgs): string => {
  const look = m === 'keynote' || m === 'rtx'
  // the way-back turn of a hidden look, both modes (the GPU glitch is its own call in nvExtras: nvidia-glitch.ts glitchLayer)
  const turn = look ? turnLayer(m, { W: o.W, H: o.H, at: o.at, surface: o.surface, ...(o.card ? { card: o.card } : {}), ...(o.stage ? { stage: o.stage } : {}) }) : ''
  if (m !== 'rtx') return turn
  const gloss = o.surface === 'band' ? (o.party ? '' : bandGloss({ W: o.W, H: o.H, ...(o.stage ? { stage: o.stage } : {}), lite: nvHush(o.at, Boolean(o.working)) || nvActDrawn(o.at, Boolean(o.working)) })) : paneGloss({ W: o.W, H: o.H, ...(o.card ? { card: o.card } : {}) })
  return gloss + turn
}
