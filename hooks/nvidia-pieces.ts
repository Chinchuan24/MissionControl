// NVIDIA (unofficial fan parody), phase 2B: the daily set pieces and the rare roamers (nvidia-EGGS.md §6), on the skin's one
// director (nvidia-show.ts `NV_DIR`): each set piece has its own daily lane at its local hours (the month and weekday ones are
// gated here: GTC in March, the shield in January, JENSANITY 20 May-10 Jun, CHIMAEK on Fridays); the roamers share the `roam`
// lane (`sometimes`, .65), by weight. All replayable (`/missioncontrol play <name>`), pinned, with a reduced-motion still; small
// (a few k), never inside another act (the director's breath), never over a number, label or chip (the fights' lane and clip, or
// a pane card's free corner).
// Content: the red cap and the black tee never roam (THE HIGHLIGHT REEL only). The trench coat is a faceless silhouette. Clues to
// the hidden skins ride on three roamers: the coffee cup's sleeve (BOOTH 1993), the spatula's recipe card (KITCHEN KEYNOTE), the
// coat's tag (H20, COMPLIANT EDITION).
import * as C from './nvidia-cast-sprites'
import * as SP from './nvidia-sprites'
import * as PR from './nvidia-props'
import { registerNvAct } from './nvidia-eggs'
import type { NvActArgs } from './nvidia-eggs'
import { NV_DIR } from './nvidia-show'
import { INK, WHITE, caption, cardDef, gateNvBit, noteNvWorking, nvSlotAct, offerNvPlays, padTo, placeBand, placePane, slate, stageOf, txt, useAt, waferAt } from './nvidia-fights'
import type { Built, Geo } from './nvidia-fights'
import { r1 } from './nvidia'
import { localOffsetMs, u01 } from './stage/director'
import * as fx from './stage/fx'
import * as light from './stage/light'
import type { Rect } from './stage/keep'
import { Act } from './stage/timeline'

export { noteNvWorking, nvSlotAct }

const actOf = (g: Geo, ms: number): Act => new Act({ id: g.id, ms, at: g.at, W: g.w, H: g.h, K: 4, dp: 2 })
const done = (act: Act, kind: string, body: string, still: string): Built => ({ layer: act.done(`<g data-nv="piece-${kind}">${body}</g>`, still), act })
/** A walker: two frames swapped every quarter second (stepped), crossing from x0 to x1 between t0 and t1, standing at y. */
const walk = (act: Act, keys: [string, string], x0: number, x1: number, t0: number, t1: number, y: number, sc: number, dir: 1 | -1): string => {
  const [a, b] = keys
  const ka = act.k()
  const kb = act.k()
  const ra: [number, string][] = [[0, 'opacity:1']]
  const rb: [number, string][] = [[0, 'opacity:0']]
  for (let t = t0; t < t1; t += 0.5) { ra.push([act.pc(t), 'opacity:1'], [act.pc(t + 0.25), 'opacity:0']); rb.push([act.pc(t), 'opacity:0'], [act.pc(t + 0.25), 'opacity:1']) }
  ra.push([act.pc(t1), 'opacity:1'], [100, 'opacity:1'])
  rb.push([act.pc(t1), 'opacity:0'], [100, 'opacity:0'])
  act.rows(ka, ra)
  act.rows(kb, rb)
  const st = (k: string) => `class="${act.p}k" style="animation-name:${k};animation-timing-function:steps(1,end)"`
  return act.mv(`<g ${st(ka)}>${act.bank.use(a, 0, 0, dir, sc)}</g><g ${st(kb)}>${act.bank.use(b, 0, 0, dir, sc)}</g>`, [[0, x0, y], [t0, x0, y], [t1, x1, y], [act.T, x1, y]])
}
const oven = (x: number, gy: number, s: number, P: Geo['P'], lit: boolean): string => `<g transform="translate(${r1(x)} ${r1(gy)}) scale(${r1(s * 100) / 100})"><rect x="-20" y="-34" width="40" height="34" rx="2" fill="#2A2F2A" stroke="${P.silver}"/><rect x="-15" y="-24" width="30" height="16" rx="1" fill="${lit ? '#FFB627' : '#11140F'}" opacity="${lit ? 0.85 : 1}" stroke="#11140F"/><circle cx="-12" cy="-29" r="2" fill="${P.silver}"/><circle cx="-5" cy="-29" r="2" fill="${P.silver}"/><rect x="2" y="-30" width="14" height="2" fill="${P.a}"/></g>`
const jar = (x: number, gy: number, s: number): string => {
  const cols = ['#FF5B4A', '#FFB627', '#4FE3C5', '#C9A7FF', '#76B900']
  let sp = ''
  cols.forEach((c, i) => { const a = (i - 2) * 12; sp += `<g transform="rotate(${a} 0 -10)"><rect x="-1" y="-30" width="2" height="20" fill="#B7C3AD"/><rect x="-3.5" y="-36" width="7" height="8" rx="1.5" fill="${c}"/></g>` })
  return `<g transform="translate(${r1(x)} ${r1(gy)}) scale(${r1(s * 100) / 100})">${sp}<rect x="-8" y="-14" width="16" height="14" rx="2" fill="#DCE3D6" opacity=".85" stroke="#8C9A83"/></g>`
}

// ---------------------------------------------------------------- the daily set pieces
type PieceId = 'opener' | 'oven' | 'inspection' | 'night-market' | 'chimaek' | 'gtc' | 'ces' | 'computex'
export const PIECE_MS: Record<PieceId, number> = { opener: 5_000, oven: 6_000, inspection: 6_000, 'night-market': 6_000, chimaek: 5_000, gtc: 7_000, ces: 5_000, computex: 6_000 }
const PIECE_BUILD: Record<PieceId, (g: Geo) => Built> = {
  // KEYNOTE OPENER: two curtains part, a spotlight, the presenter walks to the mark: THE KEYNOTE BEGINS.
  opener: g => {
    const act = actOf(g, PIECE_MS.opener)
    act.cast('j', padTo(SP.NV_JENSEN_PRESENT, 46), 0.32).cast('w1', SP.NV_JENSEN_WALK1, 0.4).cast('w2', SP.NV_JENSEN_WALK2, 0.55)
    const y = g.gy - 23 * g.sc
    let body = stageOf(act, g)
    const ray = light.godRay({ id: `${act.p}sp`, x: g.w * 0.5, y: 0, len: g.h, spread: g.h * 0.9, color: '#F4FFE8', op: 0.28 })
    body += act.on(ray.svg, 0.6, 4.6, { fade: 0.3 })
    body += walk(act, ['w1', 'w2'], -20 * g.sc, g.w * 0.5, 0.8, 2.6, y, g.sc, 1)
    body += act.win(2.6, 4.7, act.bank.use('j', g.w * 0.5, y, 1, g.sc))
    const cur = (dir: 1 | -1) => act.kf(`<rect x="${dir < 0 ? 0 : g.w / 2}" width="${r1(g.w / 2)}" height="${g.h}" fill="#1B2317"/><path d="M${dir < 0 ? g.w / 2 - 2 : g.w / 2 + 2} 0v${g.h}" stroke="${g.P.a}" stroke-width="2"/>`, [[0, 'transform:translateX(0px)'], [0.2, 'transform:translateX(0px)'], [0.9, `transform:translateX(${r1(dir * g.w * 0.52)}px)`]], { ease: 'cubic-bezier(.6,0,.4,1)' })
    body += cur(-1) + cur(1)
    body += caption(act, 2.8, 4.7, 'THE KEYNOTE BEGINS.', g)
    return done(act, 'opener', body, `${act.bank.use('j', g.w * 0.5, y, 1, g.sc)}${txt(g.w / 2, Math.max(16, g.h * 0.22), 'THE KEYNOTE BEGINS.', 12.5, WHITE, { anchor: 'middle', ink: true })}`)
  },
  // KITCHEN LUNCH: the oven dings on R3; the presenter lifts out a steaming board; the spatula bouquet sways.
  oven: g => {
    const act = actOf(g, PIECE_MS.oven)
    act.cast('pres', padTo(SP.NV_JENSEN_PRESENT, 46), 0.32)
    const y = g.gy - 23 * g.sc
    const ox = g.w * 0.62
    let body = stageOf(act, g) + `<defs>${cardDef(`${act.p}gpu`, g.P)}</defs>`
    body += act.on(oven(ox, g.gy, g.sc * 0.9, g.P, false), 0, 2.0) + act.on(oven(ox, g.gy, g.sc * 0.9, g.P, true), 0.4, 2.0) + act.on(oven(ox, g.gy, g.sc * 0.9, g.P, false), 2.0, 5.8)
    body += act.kf(jar(g.w * 0.82, g.gy, g.sc * 0.8), [[0, 'transform:rotate(0deg)'], [2.0, 'transform:rotate(-4deg)'], [2.4, 'transform:rotate(3deg)'], [2.8, 'transform:rotate(0deg)']], { origin: `${r1(g.w * 0.82)}px ${r1(g.gy)}px` })
    body += act.cue('pop', 1.9, txt(0, 0, 'DING', r1(7 * g.sc), g.P.warn, { anchor: 'middle', ink: true }), { x: ox, y: g.gy - 40 * g.sc })
    body += act.win(2.2, 5.8, act.bank.use('pres', g.w * 0.4, y, 1, g.sc) + useAt(`${act.p}gpu`, g.w * 0.4 + 17 * g.sc, y - 4 * g.sc, g.sc * 1.2))
    body += fx.smoke(act, 2.3, g.w * 0.4 + 17 * g.sc, y - 12 * g.sc, { n: 3, seed: 'steam', colors: ['#DCE3D6'] })
    body += caption(act, 2.6, 5.6, 'LUNCH IS SERVED: ONE (1) GPU', g)
    return done(act, 'oven', body, `${oven(ox, g.gy, g.sc * 0.9, g.P, false)}${jar(g.w * 0.82, g.gy, g.sc * 0.8)}${act.bank.use('pres', g.w * 0.4, y, 1, g.sc)}`)
  },
  // INSPECTION HOUR: a crate rolls to the checkpoint; three stamps; the trench coat peeks from behind the desk and leaves.
  inspection: g => {
    const act = actOf(g, PIECE_MS.inspection)
    act.cast('crate', PR.NV_CRATE_0, 0.5).cast('peek', C.NV_COAT_PEEK, 0.4, 3).cast('insp', C.NV_INSP_STAMP, 0.46, 3)
    const cs = g.sc * 0.8
    const cy = g.gy - 14 * cs
    const dx = g.w * 0.6
    let body = stageOf(act, g, 0.7)
    body += act.mv(act.bank.use('crate', 0, 0, 1, cs), [[0, -30 * cs, cy], [0.2, -30 * cs, cy], [1.6, g.w * 0.42, cy]], { ease: 'settle' })
    body += `<rect x="${r1(dx - 2)}" y="${r1(g.gy - 22 * g.sc)}" width="4" height="${r1(22 * g.sc)}" fill="${g.P.silver}"/><rect x="${r1(dx - 26 * g.sc)}" y="${r1(g.gy - 20 * g.sc)}" width="${r1(26 * g.sc)}" height="${r1(3 * g.sc)}" fill="${g.P.warn}"/>`
    body += act.win(1.8, 4.2, act.bank.use('insp', g.w * 0.52, g.gy - 18 * g.sc, -1, g.sc))
    for (const [i, t] of [1.9, 2.5, 3.1].entries()) body += act.slam(`<g transform="rotate(-6 ${r1(g.w * 0.42)} ${r1(cy - 10 - i * 9)})">${txt(g.w * 0.42, cy - 10 - i * 9, 'INSPECTED ✓', 9, g.P.done, { anchor: 'middle', ink: true })}</g>`, t, 5.6)
    body += act.mv(act.bank.use('peek', 0, 0, -1, g.sc), [[0, dx + 8 * g.sc, g.gy - 6 * g.sc, 0], [3.6, dx + 8 * g.sc, g.gy - 6 * g.sc, 0], [3.8, dx + 8 * g.sc, g.gy - 18 * g.sc, 1], [4.6, dx + 8 * g.sc, g.gy - 18 * g.sc, 1], [4.8, dx + 8 * g.sc, g.gy - 6 * g.sc, 0]])
    body += slate(act, 0, 5.6, 'INSPECTION HOUR', g, g.w * 0.36)
    return done(act, 'inspection', body, `${act.bank.use('crate', g.w * 0.42, cy, 1, cs)}${txt(g.w * 0.42, cy - 10, 'INSPECTED ✓', 9, g.P.done, { anchor: 'middle', ink: true })}`)
  },
  // NIGHT MARKET: a lantern string, the presenter signs a card for a small crowd.
  'night-market': g => {
    const act = actOf(g, PIECE_MS['night-market'])
    act.cast('sign', C.NV_JENSEN_SIGN, 0.41)
    const y = g.gy - 22.5 * g.sc
    let body = stageOf(act, g) + `<defs>${cardDef(`${act.p}gpu`, g.P)}</defs>`
    let lan = `<path d="M0 6Q${r1(g.w / 2)} 22 ${g.w} 6" stroke="${g.P.silver}" fill="none"/>`
    for (let i = 1; i < 8; i++) { const x = (g.w * i) / 8; const yy = 6 + 16 * (1 - Math.pow((x - g.w / 2) / (g.w / 2), 2)); lan += `<rect x="${r1(x - 3)}" y="${r1(yy)}" width="6" height="8" rx="2" fill="${i % 2 ? '#FF5B4A' : '#FFB627'}"/>` }
    body += act.on(lan, 0.2, 5.8, { fade: 0.3 })
    body += act.win(0.6, 5.8, act.bank.use('sign', g.w * 0.45, y, 1, g.sc) + useAt(`${act.p}gpu`, g.w * 0.45 + 16 * g.sc, y - 4 * g.sc, g.sc))
    body += act.win(2.0, 2.6, `<path d="M${r1(g.w * 0.45 + 10 * g.sc)} ${r1(y - 6 * g.sc)}q4 -3 8 0t8 0" stroke="${g.P.silver}" stroke-width="2" fill="none"/>`)
    body += caption(act, 2.2, 5.6, 'NIGHT MARKET · SIGNED, WHILE YOU WAIT', g)
    return done(act, 'night-market', body, `${lan}${act.bank.use('sign', g.w * 0.45, y, 1, g.sc)}`)
  },
  // CHIMAEK FRIDAY: a chicken bucket, three mugs, the MY TREAT bell.
  chimaek: g => {
    const act = actOf(g, PIECE_MS.chimaek)
    act.cast('laugh', padTo(SP.NV_JENSEN_LAUGH, 46), 0.57)
    const y = g.gy - 23 * g.sc
    const s = g.sc
    const table = `<rect x="${r1(g.w * 0.52)}" y="${r1(g.gy - 16 * s)}" width="${r1(44 * s)}" height="${r1(3 * s)}" fill="#6A4A2A"/><path d="M${r1(g.w * 0.52 + 6 * s)} ${r1(g.gy - 30 * s)}h${r1(12 * s)}l${r1(-2 * s)} ${r1(14 * s)}h${r1(-8 * s)}z" fill="#FF5B4A" stroke="#7A1E15"/>${[0, 1, 2].map(i => `<rect x="${r1(g.w * 0.52 + (22 + i * 7) * s)}" y="${r1(g.gy - 24 * s)}" width="${r1(5 * s)}" height="${r1(8 * s)}" fill="#FFB627" stroke="#8C6A24"/><rect x="${r1(g.w * 0.52 + (22 + i * 7) * s)}" y="${r1(g.gy - 24 * s)}" width="${r1(5 * s)}" height="${r1(2 * s)}" fill="#FFFFFF"/>`).join('')}`
    let body = stageOf(act, g) + act.on(table, 0.2, 4.8, { fade: 0.2 })
    body += act.win(0.4, 4.8, act.bank.use('laugh', g.w * 0.4, y, 1, s))
    body += act.kf(`<g transform="translate(${r1(g.w * 0.86)} ${r1(g.gy - 10 * s)})"><path d="M-8 0a8 8 0 0 1 16 0z" fill="${g.P.gold}"/><rect x="-1" y="-11" width="2" height="3" fill="${g.P.gold}"/></g>`, [[0, 'transform:rotate(0deg)'], [1.4, 'transform:rotate(0deg)'], [1.6, 'transform:rotate(-14deg)'], [1.8, 'transform:rotate(12deg)'], [2.0, 'transform:rotate(0deg)']], { origin: `${r1(g.w * 0.86)}px ${r1(g.gy - 21 * s)}px` })
    body += act.cue('pop', 1.6, txt(0, 0, 'MY TREAT', r1(6 * s), g.P.gold, { anchor: 'middle', ink: true }), { x: g.w * 0.86, y: g.gy - 30 * s })
    body += caption(act, 2.2, 4.8, 'CHIMAEK FRIDAY', g)
    return done(act, 'chimaek', body, `${table}${act.bank.use('laugh', g.w * 0.4, y, 1, s)}`)
  },
  // GTC MONTH: the "SUPER BOWL OF AI": god rays, the crowd, the presenter with the giant chip, the robot waddles on.
  gtc: g => {
    const act = actOf(g, PIECE_MS.gtc)
    act.cast('chip', padTo(SP.NV_JENSEN_CHIP, 47), 0.53).cast('trophy', PR.NV_TROPHY_CHIP_0, 0.5).cast('r1', C.NV_ROBOT_WALK1, 0.47).cast('r2', padTo(C.NV_ROBOT_WALK2, 20), 0.47)
    const y = g.gy - 23.5 * g.sc
    let body = stageOf(act, g)
    for (const [i, a] of [160, 180, 200].entries()) body += act.on(light.godRay({ id: `${act.p}g${i}`, x: g.w * 0.45, y: 0, len: g.h, spread: g.h * 0.6, angle: a + 180, color: '#F4FFE8', op: 0.22 }).svg, 0.3 + i * 0.2, 6.6, { fade: 0.3 })
    body += act.win(0.5, 6.7, act.bank.use('chip', g.w * 0.45, y, 1, g.sc) + act.bank.use('trophy', g.w * 0.45 + 4 * g.sc, y - 26 * g.sc, 1, g.sc * 0.7))
    body += walk(act, ['r1', 'r2'], g.w + 20 * g.sc, g.w * 0.68, 2.0, 4.4, g.gy - 10 * g.sc, g.sc, -1)
    body += caption(act, 0.8, 6.6, 'SUPER BOWL OF AI · GTC MONTH', g)
    body += fx.confetti(act, 4.6, g.w * 0.45, g.h * 0.3, { n: 8, seed: 'gtc', colors: [g.P.a, WHITE], px: 3 })
    return done(act, 'gtc', body, `${act.bank.use('chip', g.w * 0.45, y, 1, g.sc)}${act.bank.use('trophy', g.w * 0.45 + 4 * g.sc, y - 26 * g.sc, 1, g.sc * 0.7)}`)
  },
  // SHIELD DAY (January): the wafer held up like a shield, god rays.
  ces: g => {
    const act = actOf(g, PIECE_MS.ces)
    act.cast('chip', padTo(SP.NV_JENSEN_CHIP, 47), 0.53)
    const y = g.gy - 23.5 * g.sc
    let body = stageOf(act, g)
    body += act.on(light.godRay({ id: `${act.p}g`, x: g.w * 0.48, y: y - 10 * g.sc, len: g.h, spread: g.h * 0.8, angle: 180, color: '#F4FFE8', op: 0.3 }).svg, 0.8, 4.6, { fade: 0.3 })
    body += act.win(0.3, 4.8, act.bank.use('chip', g.w * 0.42, y, 1, g.sc) + waferAt(g.w * 0.42 + 16 * g.sc, y - 6 * g.sc, g.sc * 0.6, g.P))
    body += caption(act, 1.0, 4.6, 'SHIELD DAY', g)
    return done(act, 'ces', body, `${act.bank.use('chip', g.w * 0.42, y, 1, g.sc)}${waferAt(g.w * 0.42 + 16 * g.sc, y - 6 * g.sc, g.sc * 0.6, g.P)}`)
  },
  // JENSANITY SEASON (20 May - 10 Jun): the crowd follows the presenter; he signs the last GPU-bot.
  computex: g => {
    const act = actOf(g, PIECE_MS.computex)
    act.cast('sign', C.NV_JENSEN_SIGN, 0.41).cast('bot', SP.NV_BOT, 0.5)
    const y = g.gy - 22.5 * g.sc
    const cs = r1(g.sc * 0.6)
    const tw = r1(15 * cs)
    const th = r1(20 * cs)
    let body = stageOf(act, g)
    const crowd = `<defs><pattern id="${act.p}cw" width="${tw}" height="${th}" patternUnits="userSpaceOnUse" y="${r1(g.gy - th)}"><path d="M0 ${th}v${r1(-7 * cs)}q0 ${r1(-4 * cs)} ${r1(4 * cs)} ${r1(-4 * cs)}h${r1(4 * cs)}q${r1(4 * cs)} 0 ${r1(4 * cs)} ${r1(4 * cs)}v${r1(7 * cs)}z" fill="#1B2317"/><circle cx="${r1(6 * cs)}" cy="${r1(th - 13 * cs)}" r="${r1(3.4 * cs)}" fill="#1B2317"/><rect x="${r1(10 * cs)}" y="${r1(th - 18 * cs)}" width="${r1(2.4 * cs)}" height="${r1(3.6 * cs)}" fill="${g.P.ray}"/></pattern></defs><rect y="${r1(g.gy - th)}" width="${r1(g.w * 0.4)}" height="${th}" fill="url(#${act.p}cw)"/>`
    body += act.mv(crowd, [[0, -g.w * 0.4, 0], [0.4, -g.w * 0.4, 0], [2.4, 0, 0]], { ease: 'settle' })
    body += act.mv(act.bank.use('sign', 0, 0, 1, g.sc), [[0, -20 * g.sc, y], [0.2, -20 * g.sc, y], [2.0, g.w * 0.55, y]], { ease: 'settle' })
    body += act.win(0, 5.8, act.bank.use('bot', g.w * 0.55 + 22 * g.sc, g.gy - 7 * g.sc, -1, g.sc))
    body += act.win(2.4, 3.0, `<path d="M${r1(g.w * 0.55 + 16 * g.sc)} ${r1(g.gy - 10 * g.sc)}q3 -3 6 0t6 0" stroke="${g.P.silver}" stroke-width="2" fill="none"/>`)
    body += caption(act, 2.6, 5.6, 'JENSANITY SEASON', g)
    return done(act, 'computex', body, `${act.bank.use('sign', g.w * 0.55, y, 1, g.sc)}${act.bank.use('bot', g.w * 0.55 + 22 * g.sc, g.gy - 7 * g.sc, -1, g.sc)}`)
  },
}
/** Which set pieces also play on the KEYNOTE slide (the bible's "B + slide" and "B + AI FACTORY"). */
const PIECE_CARD: Partial<Record<PieceId, 'task' | 'factory'>> = { opener: 'task', gtc: 'task', computex: 'task', inspection: 'factory' }
const localDay = (at: number): Date => new Date(at + localOffsetMs(at))
const GATE: Partial<Record<PieceId, (at: number) => boolean>> = {
  chimaek: at => localDay(at).getUTCDay() === 5,
  gtc: at => localDay(at).getUTCMonth() === 2,
  ces: at => localDay(at).getUTCMonth() === 0,
  computex: at => { const d = localDay(at); const m = d.getUTCMonth(); const day = d.getUTCDate(); return (m === 4 && day >= 20) || (m === 5 && day <= 10) },
}
for (const id of Object.keys(PIECE_BUILD) as PieceId[]) {
  NV_DIR.add(`piece-${id}`, { id, ms: PIECE_MS[id], replay: id })
  const gate = GATE[id]
  if (gate) gateNvBit(id, gate)
  const card = PIECE_CARD[id]
  registerNvAct(id, { ms: PIECE_MS[id], band: o => placeBand(id, o, PIECE_BUILD[id]), ...(card ? { pane: (o: NvActArgs) => placePane(id, card, o, PIECE_BUILD[id]) } : {}) })
}

// ---------------------------------------------------------------- the rare roamers (the `roam` lane: `sometimes`, .65, by weight)
type RoamId = 'r-robot' | 'r-peek' | 'r-jacket' | 'r-gamer' | 'r-inspector' | 'r-truck' | 'r-spatula' | 'r-coffee' | 'r-rocket' | 'r-wafer'
export const ROAM: Record<RoamId, { ms: number; weight: number; where: 'band' | 'factory' | 'task' }> = {
  'r-robot': { ms: 5_000, weight: 25, where: 'band' },
  'r-peek': { ms: 4_000, weight: 10, where: 'factory' },
  'r-jacket': { ms: 5_000, weight: 10, where: 'factory' },
  'r-gamer': { ms: 4_500, weight: 10, where: 'band' },
  'r-inspector': { ms: 4_000, weight: 10, where: 'factory' },
  'r-truck': { ms: 4_000, weight: 8, where: 'band' },
  'r-spatula': { ms: 4_500, weight: 8, where: 'task' },
  'r-coffee': { ms: 4_500, weight: 6, where: 'task' },
  'r-rocket': { ms: 4_000, weight: 5, where: 'band' },
  'r-wafer': { ms: 4_000, weight: 4, where: 'band' },
}
/** One in five trench-coat peeks carries a tiny H20 tag; one in four spatulas a KITCHEN KEYNOTE recipe card (the hidden skins' clues). */
export const clueOn = (id: RoamId, startAt: number): boolean => u01(`${id}|${startAt}`) < (id === 'r-peek' ? 0.2 : id === 'r-spatula' ? 0.25 : 1)
const ROAM_BUILD: Record<RoamId, (g: Geo) => Built> = {
  'r-robot': g => {
    const act = actOf(g, ROAM['r-robot'].ms)
    act.cast('a', C.NV_ROBOT_WALK1, 0.47).cast('b', padTo(C.NV_ROBOT_WALK2, 20), 0.47).cast('w', C.NV_ROBOT_WAVE, 0.25)
    const y = g.gy - 10 * g.sc
    let body = stageOf(act, g, 0.55) + walk(act, ['a', 'b'], g.w + 12 * g.sc, g.w * 0.3, 0.1, 3.4, y, g.sc, -1)
    body += act.win(3.4, 4.8, act.bank.use('w', g.w * 0.3, y, -1, g.sc)) + act.cue('pop', 3.5, txt(0, 0, 'BEEP', r1(5 * g.sc), g.P.a2, { anchor: 'middle', ink: true }), { x: g.w * 0.3, y: y - 14 * g.sc })
    return done(act, 'r-robot', body, act.bank.use('w', g.w * 0.3, y, -1, g.sc))
  },
  'r-gamer': g => {
    const act = actOf(g, ROAM['r-gamer'].ms)
    act.cast('g', C.NV_GAMER_SIGH, 0.25)
    const y = g.gy - 11.5 * g.sc
    const mon = `<rect x="${r1(g.w * 0.5)}" y="${r1(g.gy - 22 * g.sc)}" width="${r1(30 * g.sc)}" height="${r1(18 * g.sc)}" fill="#11140F" stroke="${g.P.silver}"/>${txt(g.w * 0.5 + 15 * g.sc, g.gy - 11 * g.sc, 'OUT OF STOCK', r1(3.2 * g.sc), g.P.alert, { anchor: 'middle' })}`
    let body = stageOf(act, g, 0.55) + act.on(mon, 0.2, 4.3, { fade: 0.15 })
    body += act.win(0.2, 4.3, act.bank.use('g', g.w * 0.5 - 8 * g.sc, y, 1, g.sc))
    body += act.cue('pop', 1.2, txt(0, 0, 'F5', r1(5 * g.sc), WHITE, { anchor: 'middle', ink: true }), { x: g.w * 0.5 - 8 * g.sc, y: y - 16 * g.sc }) + act.cue('pop', 2.2, txt(0, 0, 'F5', r1(5 * g.sc), WHITE, { anchor: 'middle', ink: true }), { x: g.w * 0.5 - 4 * g.sc, y: y - 18 * g.sc })
    return done(act, 'r-gamer', body, `${mon}${act.bank.use('g', g.w * 0.5 - 8 * g.sc, y, 1, g.sc)}`)
  },
  'r-truck': g => {
    const act = actOf(g, ROAM['r-truck'].ms)
    const ts = g.sc * 0.9
    const truck = `<g transform="scale(${r1(ts * 100) / 100})"><rect x="-30" y="-24" width="40" height="20" fill="#D6DCD2" stroke="#5E6B5A"/><rect x="-28" y="-20" width="36" height="3" fill="${g.P.a}"/><path d="M10 -18h12l8 8v6H10z" fill="#4E564A" stroke="#262A26"/><rect x="14" y="-15" width="7" height="5" fill="${g.P.ray}"/><circle cx="-20" cy="-3" r="4" fill="#11140F" stroke="${g.P.silver}"/><circle cx="20" cy="-3" r="4" fill="#11140F" stroke="${g.P.silver}"/></g>`
    let body = stageOf(act, g, 0.55) + act.mv(truck, [[0, -40 * ts, g.gy], [3.8, g.w + 40 * ts, g.gy]])
    body += act.cue('pop', 1.8, txt(0, 0, 'HONK', r1(5 * g.sc), g.P.a2, { anchor: 'middle', ink: true }), { x: g.w * 0.5, y: g.gy - 30 * ts })
    return done(act, 'r-truck', body, '')
  },
  'r-rocket': g => {
    const act = actOf(g, ROAM['r-rocket'].ms)
    const k = (g.h * 0.5) / 110
    const rocket = `<g transform="scale(${r1(k * 100) / 100})" opacity=".55"><path d="M0 -110c7 10 10 24 10 40v58l6 10v6H-16v-6l6-10v-58c0-16 3-30 10-40z" fill="#8C968A"/><path d="M-8 4l8 18 8-18z" fill="${g.P.warn}"/></g>`
    const body = stageOf(act, g, 0.45) + act.kf(`<g transform="translate(${r1(g.w * 0.75)} ${r1(g.gy)})">${rocket}</g>`, [[0, 'transform:translateY(0px)'], [0.8, 'transform:translateY(0px)'], [3.8, `transform:translateY(${r1(-g.h * 1.2)}px)`]], { ease: 'ease-in' })
    return done(act, 'r-rocket', body, '')
  },
  'r-wafer': g => {
    const act = actOf(g, ROAM['r-wafer'].ms)
    const s = g.sc * 0.4
    const body = stageOf(act, g, 0.45) + act.mv(act.kf(waferAt(0, 0, s, g.P), [[0, 'transform:rotate(0deg)'], [3.8, 'transform:rotate(720deg)']], { origin: '0px 0px' }), [[0, -24 * s, g.gy - 20 * s], [3.8, g.w + 24 * s, g.gy - 20 * s]])
    return done(act, 'r-wafer', body, '')
  },
  // pane roamers: small, in a card's free strip (the AI FACTORY's cable tray and floor; the KEYNOTE stage strip)
  'r-peek': g => {
    const act = actOf(g, ROAM['r-peek'].ms)
    act.cast('p', C.NV_COAT_PEEK, 0.4, 3)
    const x = g.w - 22
    const tag = clueOn('r-peek', g.at) ? `<rect x="${r1(x + 4)}" y="${r1(g.h - 30)}" width="16" height="8" fill="${WHITE}"/>${txt(x + 12, g.h - 24, 'H20', 6, INK, { anchor: 'middle', mono: true })}` : ''
    const body = act.mv(`${act.bank.use('p', 0, 0, -1, 1.6)}`, [[0, x, g.h, 0], [0.4, x, g.h - 14, 1], [2.8, x, g.h - 14, 1], [3.4, x, g.h + 4, 0]]) + act.win(0.6, 2.8, tag)
    return done(act, 'r-peek', body, '')
  },
  'r-jacket': g => {
    const act = actOf(g, ROAM['r-jacket'].ms)
    act.cast('j', PR.NV_JACKET_0, 0.5)
    const body = act.mv(act.bank.use('j', 0, 0, 1, 0.8), [[0, -20, 22], [4.8, g.w + 20, 22]])
    return done(act, 'r-jacket', body, '')
  },
  'r-inspector': g => {
    const act = actOf(g, ROAM['r-inspector'].ms)
    act.cast('i', C.NV_INSP_STAMP, 0.46, 3)
    const x = g.w * 0.62
    const body = act.win(0.2, 3.6, act.bank.use('i', x, g.h - 20, -1, 0.9)) + act.slam(`<g transform="rotate(-6 ${r1(x - 34)} ${r1(g.h * 0.45)})">${txt(x - 34, g.h * 0.45, 'INSPECTED ✓', 10, g.P.done, { anchor: 'middle', ink: true })}</g>`, 1.0, 3.7)
    return done(act, 'r-inspector', body, '')
  },
  'r-spatula': g => {
    const act = actOf(g, ROAM['r-spatula'].ms)
    const card = clueOn('r-spatula', g.at) ? `<rect x="${r1(g.w - 92)}" y="${r1(g.h - 30)}" width="62" height="14" rx="1" fill="#F1F5EC"/>${txt(g.w - 61, g.h - 20, 'KITCHEN KEYNOTE', 6, INK, { anchor: 'middle', mono: true })}` : ''
    const body = act.on(act.kf(jar(g.w - 18, g.h - 4, 1), [[0, 'transform:rotate(0deg)'], [1, 'transform:rotate(-5deg)'], [2, 'transform:rotate(4deg)'], [3, 'transform:rotate(0deg)']], { origin: `${r1(g.w - 18)}px ${r1(g.h - 4)}px` }) + card, 0, 4.3, { fade: 0.3 })
    return done(act, 'r-spatula', body, '')
  },
  'r-coffee': g => {
    const act = actOf(g, ROAM['r-coffee'].ms)
    const cup = `<rect x="-6" y="-14" width="12" height="14" rx="1.5" fill="#F1F5EC"/><rect x="-6.5" y="-10" width="13" height="5" fill="#6A4A2A"/>${txt(0, -6.3, 'BOOTH 1993', 2.6, '#F1F5EC', { anchor: 'middle', mono: true })}<path d="M-2 -17q2 -3 0 -6M2 -17q2 -3 0 -6" stroke="#B7C3AD" fill="none"/>`
    const body = act.mv(`<g transform="scale(1.6)">${cup}</g>`, [[0, g.w + 20, g.h - 4], [0.8, g.w - 40, g.h - 4], [3.8, g.w - 40, g.h - 4], [4.4, g.w + 20, g.h - 4]], { ease: 'settle' })
    return done(act, 'r-coffee', body, '')
  },
}
/** A pane roamer's region: the AI FACTORY's band under its header (the cable tray to the floor's right end), the KEYNOTE stage strip. */
const roamRegion = (where: 'factory' | 'task') => (W: number, H: number): Rect => (where === 'task' ? [8, Math.min(H - 60, 146), W - 16, 44] : [8, 28, W - 16, Math.max(60, H - 32)])
for (const id of Object.keys(ROAM_BUILD) as RoamId[]) {
  const r = ROAM[id]
  NV_DIR.add('roam', { id, ms: r.ms, weight: r.weight, replay: id.replace(/^r-/, '') })
  const build = ROAM_BUILD[id]
  const where = r.where
  registerNvAct(id, where === 'band' ? { ms: r.ms, band: o => placeBand(id, o, build) } : { ms: r.ms, pane: o => placePane(id, where, o, build, roamRegion(where)) })
}

// The roamers' replay names are their ids without `r-` (`robot`, `peek`, `jacket`…): the bible's §6.4 list.
offerNvPlays()

/** Tests: every set piece and roamer by id. */
export const NV_PIECES = Object.keys(PIECE_BUILD) as PieceId[]
export const NV_ROAMERS = Object.keys(ROAM_BUILD) as RoamId[]
