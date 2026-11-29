// NVIDIA (unofficial fan parody), phase 2B: the three hidden skins' themes (nvidia-EGGS.md §7). Each is the look's board in its own
// palette (nvidia.ts `BOOTH`, `KITCHEN`, `COMPLIANT`) with its own small set dressing on the band, and its own turn (nvidia-turns.ts).
//
//   THE BOOTH, 1993   a checkered table edge along R3; a coffee cup (its steam steps), a sugar jar and a plaque WHERE IT STARTED
//                     · 1993 in the task row's largest free rect. "The diner": no restaurant name or logo.
//   KITCHEN KEYNOTE   a tiled backsplash in the task row's free rect, a jar of colourful spatulas and an oven whose window glows
//                     while a job works (stepped), DING. on the cheer.
//   COMPLIANT EDITION the quiet one: no routes, no packets, 1 in 4 of the die's cores lit (the rest grey, DISABLED FOR COMPLIANCE),
//                     and a PERFORMANCE CAPPED FOR COMPLIANCE tag in a free corner. Its greeting is one word: FILED.
// Every piece sits in a free rect of the band's own (nvidia-trace.ts `detourRects`: clear of every word, readout and chip), and
// its lettering is under 9 px (a prop, not a readout). The scheduled fights and the typed eggs stay on NVIDIA itself: a hidden
// skin draws none of the director's acts.
import { GREETINGS, M, R3, WORDS, colX, colsIn, pal, r1 } from './nvidia'
import { nvTheme } from './nvidia-theme'
import { factoryCard } from './nvidia-cards'
import type { NvOrg } from './nvidia-cards'
import { detourRects, traceLayer } from './nvidia-trace'
import { noteNv, nvFeed, setNvFeed } from './nvidia-show'
import { paneRouteLayer } from './nvidia-panetrace'
import { CAP_TAG, NV_HIDDEN, nvHiddenByMode, setNvTurn, tag, turnLayer } from './nvidia-turns'
import type { NvHidden, NvHiddenMode } from './nvidia-turns'
import { registerPlay } from './stage/replay'
import { SKIN_BADGES } from './extras'
import type { BandStage, Rect } from './stage/keep'
import type { ExtraArgs, ThemeEggs } from './themes'

export { NV_HIDDEN }
export type { NvHidden, NvHiddenMode }

// ---------------------------------------------------------------- set dressing (static, a few hundred chars; one stepped loop)
/** The task row's largest free rect on the band (clear of every word, readout and chip), when it is at least `minW` wide. */
const roomOf = (W: number, H: number, stage: BandStage, minW: number): Rect | undefined => {
  const rects = detourRects(W, H, stage).filter(r => r[1] < 62 && r[2] >= minW && r[3] >= 16)
  return rects.sort((p, q) => q[2] * q[3] - p[2] * p[3])[0]
}
const CSS = '.nvh-st{animation:nvh-st 1.8s steps(3) infinite}@keyframes nvh-st{to{transform:translateY(-3px);opacity:.15}}.nvh-ov{animation:nvh-ov 1.6s steps(1) infinite}@keyframes nvh-ov{50%{opacity:.55}}@media (prefers-reduced-motion: reduce){.nvh-st,.nvh-ov{animation:none}}'

const boothDecor = (W: number, H: number, stage: BandStage): string => {
  const P = pal('booth')
  // the table edge along R3: red and cream checks, 4 px, between the tip line and the gold fingers
  let s = `<defs><pattern id="nvhck" width="8" height="4" patternUnits="userSpaceOnUse"><rect width="4" height="2" fill="${P.a}"/><rect x="4" y="2" width="4" height="2" fill="${P.a}"/><rect x="4" width="4" height="2" fill="${P.text}"/><rect y="2" width="4" height="2" fill="${P.text}"/></pattern></defs>`
  s += `<rect x="14" y="${R3 - 1.5}" width="${W - 28}" height="4" fill="url(#nvhck)" opacity=".5"/>`
  const r = roomOf(W, H, stage, 170)
  if (r) {
    const y = r[1] + r[3] - 3
    const x = r[0] + 8
    // a diner mug (handle on the right), two steps of steam, a sugar jar with its chrome lid
    s += `<g data-nv="booth"><path d="M${x} ${y - 11}h10v9q0 2-2 2h-6q-2 0-2-2z" fill="${P.text}"/><rect x="${x}" y="${y - 8}" width="10" height="2" fill="${P.a}"/><path d="M${x + 10} ${y - 9}h2q2 0 2 2v1q0 2-2 2h-2" fill="none" stroke="${P.text}" stroke-width="1.2"/>`
    s += `<path class="nvh-st" d="M${x + 3} ${y - 13}q-1.5-2 0-4M${x + 7} ${y - 13}q1.5-2 0-4" fill="none" stroke="${P.ray}" stroke-width="1" opacity=".7"/>`
    s += `<path d="M${x + 20} ${y - 9}h7v8q0 1-1 1h-5q-1 0-1-1z" fill="${P.sub}" opacity=".55"/><rect x="${x + 19}" y="${y - 12}" width="9" height="3" rx="1" fill="${P.silver}"/>`
    // the plaque, on the right of the room
    const pw = 'WHERE IT STARTED · 1993'.length * 7 * 0.602 + 10
    const px0 = r[0] + r[2] - pw - 6
    if (px0 > x + 36) s += `<rect x="${r1(px0)}" y="${y - 12}" width="${r1(pw)}" height="12" rx="1.5" fill="${P.tile2}" stroke="${P.gold}" stroke-width=".8"/>${M(px0 + 5, y - 3.5, 'WHERE IT STARTED · 1993', 7, P.gold)}`
    s += '</g>'
  }
  return `<g pointer-events="none" data-nv="decor"><style>${CSS}</style>${s}</g>`
}

const kitchenDecor = (W: number, H: number, stage: BandStage, working: boolean): string => {
  const P = pal('kitchen')
  const r = roomOf(W, H, stage, 110)
  if (!r) return ''
  const [rx, ry, rw, rh] = r
  const tw = Math.min(rw - 8, 150)
  const x0 = rx + rw - tw - 4
  // the backsplash: 8 px tiles, faint, only behind the jar and the oven
  let s = `<defs><pattern id="nvhtl" x="${r1(x0)}" y="${r1(ry)}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 .5H8M.5 0V8" stroke="${P.line}" stroke-width="1"/></pattern></defs><rect x="${r1(x0)}" y="${r1(ry + 1)}" width="${r1(tw)}" height="${r1(rh - 2)}" fill="url(#nvhtl)" opacity=".7"/>`
  const y = ry + rh - 2
  // a jar of colourful spatulas (four handles fanned out, each its own colour)
  const jx = x0 + 10
  const cols = [P.a, P.done, P.warn, P.alert]
  for (let i = 0; i < 4; i++) s += `<path d="M${r1(jx + 3 + i * 2)} ${y - 7}l${r1((i - 1.5) * 2)} -9" stroke="${cols[i]}" stroke-width="2" stroke-linecap="round"/>`
  s += `<rect x="${r1(jx)}" y="${y - 8}" width="12" height="8" rx="1.5" fill="${P.silver}" opacity=".8"/>`
  // the oven: a body, a door with a window (it glows while a job works, stepped), a dial
  const ox = x0 + 34
  const oh = Math.min(18, rh - 4)
  s += `<rect x="${r1(ox)}" y="${r1(y - oh)}" width="28" height="${r1(oh)}" rx="1.5" fill="${P.tile2}" stroke="${P.silver}" stroke-width=".8"/><rect x="${r1(ox + 3)}" y="${r1(y - oh + 5)}" width="16" height="${r1(oh - 8)}" fill="${P.bg}" stroke="${P.line}" stroke-width=".8"/>`
  s += `<rect${working ? ' class="nvh-ov"' : ''} x="${r1(ox + 4)}" y="${r1(y - oh + 6)}" width="14" height="${r1(oh - 10)}" fill="${P.a}" opacity="${working ? 0.9 : 0.2}"/><circle cx="${r1(ox + 23.5)}" cy="${r1(y - oh + 7)}" r="2" fill="none" stroke="${P.silver}" stroke-width=".8"/><path d="M${r1(ox + 3)} ${r1(y - oh + 2.5)}h22" stroke="${P.silver}" stroke-width=".8"/>`
  if (tw >= 130) s += M(ox + 34, y - 3, working ? 'ON THE STOVE' : 'PREHEATED', 7, P.a2)
  return `<g pointer-events="none" data-nv="decor"><style>${CSS}</style><g data-nv="kitchen">${s}</g></g>`
}

const compliantDecor = (W: number, H: number, stage: BandStage): string => {
  const P = pal('compliant')
  const r = roomOf(W, H, stage, CAP_TAG.length * 7 * 0.602 + 16)
  if (!r) return ''
  return `<g pointer-events="none" data-nv="decor">${tag(r[0] + r[2] - CAP_TAG.length * 7 * 0.602 - 12, r[1] + r[3] / 2 + 3.5, CAP_TAG, P.alert, P.tile)}</g>`
}

/** COMPLIANT EDITION's die: of every 12 cores (two SMs), 3 stay lit; the rest are covered grey (DISABLED FOR COMPLIANCE). */
export const capOverlay = (x: number, w: number): string => {
  const P = pal('compliant')
  const cx = x + 4
  const cols = colsIn(Math.max(0, w - 8))
  if (cols <= 0) return ''
  let d = ''
  for (let c = 0; c < cols; c++) if (![0, 4, 8].includes(c % 12)) d += `M${r1(cx + colX(c))} 65h3v11h-3z`
  return `<g data-nv="capped"><title>DISABLED FOR COMPLIANCE</title><path d="${d}" fill="${P.track}"/></g>`
}

/** The band's set dressing of a hidden look. */
export const decor = (m: NvHiddenMode, o: { W: number; H: number; at: number; stage: BandStage; working: boolean }): string =>
  m === 'booth' ? boothDecor(o.W, o.H, o.stage) : m === 'kitchen' ? kitchenDecor(o.W, o.H, o.stage, o.working) : compliantDecor(o.W, o.H, o.stage)

// ---------------------------------------------------------------- the theme
/**
 * A hidden look's scheduled and live layers: its set dressing and ROUTING on the band (none in COMPLIANT EDITION), the pane's route
 * events, and its turn. None of the director's acts (fights, set pieces, roamers): those stay on NVIDIA.
 */
export const hiddenExtras = (m: NvHiddenMode) => (o: ExtraArgs): string => {
  const out: string[] = []
  if (o.surface === 'band') {
    setNvFeed({ at: o.at, ctxPct: o.ctxPct })
    noteNv(o.ctxPct, nvFeed().inFlight, o.at)
    if (o.stage) {
      out.push(decor(m, { W: o.W, H: o.H, at: o.at, stage: o.stage, working: Boolean(o.working) }))
      if (m !== 'compliant' && !o.party) out.push(traceLayer({ W: o.W, H: o.H, at: o.at, m, working: Boolean(o.working), ctxPct: o.ctxPct, stage: o.stage }))
    }
  }
  if (m !== 'compliant') out.push(paneRouteLayer(m, o))
  out.push(turnLayer(m, o))
  return out.join('')
}

export const hiddenTheme = (m: NvHiddenMode): ThemeEggs => {
  const base = nvTheme(m)
  const h = nvHiddenByMode(m) as NvHidden
  const slim = base.slim as NonNullable<ThemeEggs['slim']>
  return {
    ...base,
    greeting: GREETINGS[m],
    words: [...h.words, ...WORDS.slice(0, 6)],
    // the AI FACTORY floor without the director's acts (they stay on NVIDIA)
    org: (W, root) => factoryCard(W, root as NvOrg, m),
    extras: hiddenExtras(m),
    // its own badge (extras.ts SKIN_BADGES, its own flag): listed here, so it is announced when found while worn
    cred: { ...base.cred, badges: [...base.cred.badges, ...SKIN_BADGES.filter(b => b.id === h.id)] },
    ...(m === 'compliant' && slim.tear ? { slim: { ...slim, tear: (x, y, w, pct, t, ctx) => `${(slim.tear as NonNullable<typeof slim.tear>)(x, y, w, pct, t, ctx)}${capOverlay(x, w)}` } } : {}),
  }
}

// ---------------------------------------------------------------- replays: each hidden skin replays its unlock turn while worn
for (const h of NV_HIDDEN) registerPlay([h.id], { name: h.play, what: `${h.name}: the unlock`, run: at => { setNvTurn('nvidia', h.id, at) } })
