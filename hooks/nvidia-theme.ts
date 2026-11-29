// NVIDIA (unofficial fan parody): the theme entries. One skin, two modes: `nvTheme('keynote')` (cast `nvidia`, the default) and
// `nvTheme('rtx')` (cast `nvidia2`), switched by typing `rtx on` / `rtx off` as the whole prompt, with the comparison-slider swap.
// The band is the slim band in the theme's own hand (nvidia.ts), ROUTING rides it (nvidia-trace.ts), the cards are in
// nvidia-cards.ts, the state in nvidia-show.ts and the egg hooks in nvidia-eggs.ts.
import { BAND_H, BOOT, BOSS, CSS, D, GREETINGS, ROLES, TOOLS, WARNING, WORDS, chip, credToast, crew, die, dinW, ep, epW, figure, foot, gauge, idle, name, pal, pip, r1, rail, rankOf, sansW, ticker } from './nvidia'
import type { NvMode } from './nvidia'
import { BADGES, CRED_WORDS, backdrop, credCard, factoryCard, heat, keynoteAlt, keynoteCard, postStrip, profilerAlt, profilerCard } from './nvidia-cards'
import type { NvOrg } from './nvidia-cards'
import { detourRects, traceLayer } from './nvidia-trace'
import { nvActAt } from './nvidia-eggs'
// Phase 2A (the eggs): the typed and event eggs register themselves on load; their light layer and the playing act's bust pose.
import { nvEggLayer } from './nvidia-eggevents'
// phase 2B (nvidia-fights branch): the director's acts, RTX ON's gloss, the pane's route events
import { noteNvWorking, nvSlotAct } from './nvidia-pieces'
import { rtxLayer } from './nvidia-rtx'
import { glitchLayer } from './nvidia-glitch'
import { paneRouteLayer } from './nvidia-panetrace'
import { NV_SWAP_MS, noteNv, nvFeed, nvMode, nvSince, nvTyped, setNvFeed, swapLive } from './nvidia-show'
import { Act } from './stage/timeline'
import * as fx from './stage/fx'
import * as light from './stage/light'
import type { BandStage } from './stage/keep'
import type { ExtraArgs, ThemeEggs } from './themes'

export { BOSS, ROLES }
/** Characters the pane keeps free for phase 2's eggs and fights while a job works (as The Boys). */
export const NV_PANE_RESERVE = 80_000

// ---------------------------------------------------------------- the mode swap: the comparison slider (2.2 s, pinned)
/**
 * The meme's side-by-side slider over a panel already drawn in the new mode. RTX OFF is always on the left, RTX ON on the right:
 * into RTX ON the white divider sweeps right to left (RTX ON is revealed on the right), back to KEYNOTE left to right. In front
 * of the divider a see-through veil (.5) of the old ground. A held window in the director: nothing else plays across it.
 */
export const swapLayer = (W: number, H: number, to: NvMode, since: number, surface: 'band' | 'pane', card = ''): string => {
  const P = pal(to)
  const old = pal(to === 'rtx' ? 'keynote' : 'rtx')
  const act = new Act({ id: `nv-swap-${surface}${card}`, ms: NV_SWAP_MS, at: since, W, H })
  const toRtx = to === 'rtx'
  const tab = (x: number, label: string, anchor: 'start' | 'end') => {
    const w = dinW(label, 11, 1) + 12
    const x0 = anchor === 'end' ? x - w - 3 : x + 3
    return `<rect x="${r1(x0)}" y="4" width="${r1(w)}" height="16" rx="2" fill="#000000"/>${D(x0 + 6, 16, label, 11, label === 'RTX ON' ? P.a2 : '#FFFFFF', 'letter-spacing="1"')}`
  }
  // the moving group: the veil of the old ground on the old side, the divider, the two tabs either side of it
  const veil = toRtx ? `<rect x="${-W}" y="0" width="${W}" height="${H}" fill="${old.bg}" opacity=".5"/>` : `<rect x="0" y="0" width="${W}" height="${H}" fill="${old.bg}" opacity=".5"/>`
  const div = `<rect x="-1" y="0" width="2" height="${H}" fill="${P.ray}"/><rect x="-.5" y="0" width="1" height="${H}" fill="#FFFFFF"/>`
  const g = `<g data-nv="slider">${veil}${div}${tab(0, 'RTX OFF', 'end')}${tab(0, 'RTX ON', 'start')}</g>`
  const a = toRtx ? W + 60 : -60
  const b = toRtx ? -60 : W + 60
  let body = act.kf(g, [[0, `transform:translateX(${a}px)`], [0.15, `transform:translateX(${a}px)`], [1.9, `transform:translateX(${b}px)`]], { ease: 'cubic-bezier(.45,0,.55,1)' })
  body = act.on(body, 0, 2.1, { fade: 0.15 })
  return act.done(`<g data-egg="nvswap" pointer-events="none">${body}</g>`, `<rect y="${H - 2}" width="${W}" height="2" fill="${P.ray}"/>`)
}

// ---------------------------------------------------------------- the job-done cheer (2.6 s band act, pinned to the party)
/** All lanes light left to right, the die fills and the specular sweep crosses it, the presenter cheers (the figure's party
 *  pose), square "cores" burst from the die's end, and SHIPPED. sits on a tiny slide in the task row's largest free rect, never
 *  over a number. Reduced motion: the still frame (the die full, the caption). */
export const cheerAct = (W: number, H: number, m: NvMode, start: number, stage?: BandStage): string => {
  const P = pal(m)
  const act = new Act({ id: 'nv-cheer-band', ms: 2_600, at: start, W, H })
  const dieEnd = stage?.wide?.keep[0]?.[0] ?? Math.round(W * 0.55)
  let body = ''
  for (const y of [32.5, 84.5]) body += act.kf(`<path d="M14 ${y}H${W - 14}" fill="none" stroke="${P.a}" stroke-width="2" stroke-dasharray="${W} ${W}"/>`, [[0, `stroke-dashoffset:${W};opacity:1`], [0.5, 'stroke-dashoffset:0'], [2.1, 'opacity:1'], [2.6, 'opacity:0']])
  const dw = Math.max(0, dieEnd - 68)
  const fill = `<rect x="68" y="65" width="${r1(dw)}" height="11" fill="${P.a}"/>`
  body += act.kf(`<g>${fill}</g>`, [[0, 'transform:scaleX(0)'], [0.3, 'transform:scaleX(0)'], [0.8, 'transform:scaleX(1)'], [2.2, 'opacity:1'], [2.6, 'opacity:0']], { origin: '68px 70px' })
  const sw = light.sweep({ id: 'nvchs', x: 64, y: 62, w: Math.max(20, dw + 8), h: 16, act, t0: 0.8, t1: 1.4, color: '#FFFFFF', op: 0.7 })
  body += sw.svg
  body += fx.confetti(act, 0.8, Math.max(80, dieEnd - 12), 60, { n: 10, seed: 'nvship', colors: [P.a, '#FFFFFF', P.done], px: 3 })
  // the caption, in the largest free rect of the task row (never over a number)
  let cap = ''
  const rects = stage ? detourRects(W, H, stage).filter(r => r[1] < 62) : []
  const best = rects.sort((p, q) => q[2] * q[3] - p[2] * p[3])[0]
  const cw = dinW('SHIPPED.', 16, 1.2) + 20
  if (best && best[2] >= cw + 4 && best[3] >= 20) {
    const cx = best[0] + (best[2] - cw) / 2
    const cy = best[1] + (best[3] - 20) / 2
    cap = `<g data-nv="shipped"><rect x="${r1(cx)}" y="${r1(cy)}" width="${r1(cw)}" height="20" rx="2" fill="#000000" stroke="${P.line}"/><rect x="${r1(cx + 10)}" y="${r1(cy + 16)}" width="${r1(cw - 20)}" height="1.5" fill="${P.a}"/>${D(cx + 10, cy + 14.5, 'SHIPPED.', 16, '#FFFFFF', 'letter-spacing="1.2"')}</g>`
    body += act.on(cap, 0.9, 2.2, { fade: 0.1 })
  }
  return act.done(`<g data-egg="nvcheer" pointer-events="none">${body}</g>`, `<rect x="68" y="65" width="${r1(dw)}" height="11" fill="${P.a}"/>${cap}`)
}

// ---------------------------------------------------------------- RTX ON's idle specular sweep (every 20 s, over the chrome only)
const chromeSweep = (W: number, H: number, m: NvMode, dieEnd: number): { svg: string; css: string } => {
  const clip = `<clipPath id="nvchr"><rect x="14" y="30" width="${W - 28}" height="5"/><rect x="14" y="82" width="${W - 28}" height="5"/><rect x="64" y="62" width="${Math.max(0, dieEnd - 64)}" height="16"/><rect x="${W - 5}" y="12" width="3" height="${H - 32}"/><rect x="44" y="${H - 9}" width="${W - 88}" height="7"/></clipPath>`
  const sw = light.sweep({ id: 'nvsw', x: 0, y: 0, w: W, h: H, clip: 'nvchr', period: 20, pass: 0.035, fps: 12, color: pal(m).ray, op: 0.5, band: 60 })
  return { svg: `<defs>${clip}</defs>${sw.svg}`, css: sw.css }
}

// ---------------------------------------------------------------- the look's own short acts (replays `hot` / `throttle`)
const alertAct = (W: number, H: number, m: NvMode, kind: 'hot' | 'throttle', start: number, stage?: BandStage): string => {
  const P = pal(m)
  const act = new Act({ id: `nv-${kind}-band`, ms: 3_000, at: start, W, H })
  const label = kind === 'hot' ? 'RUNNING HOT' : 'THROTTLING'
  const w = dinW(label, 13, 1.4) + 20
  const rects = stage ? detourRects(W, H, stage).filter(r => r[2] >= w && r[3] >= 18) : []
  const r = rects[0]
  if (!r) return ''
  const x = r[0] + 4
  const y = r[1] + (r[3] - 18) / 2
  const plate = `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="18" rx="2" fill="${kind === 'hot' ? P.warn : P.alert}"/>${D(x + 10, y + 13.5, label, 13, P.ink, 'letter-spacing="1.4"')}`
  return act.done(`<g data-egg="nv${kind}" pointer-events="none">${act.on(plate, 0.1, 2.7, { fade: 0.1 })}</g>`, '')
}

/** The scheduled and live layers: the swap, ROUTING (packets, routes, the fuse), RTX ON's sweep, the look's replays, and the act a
 *  phase-2 egg registered (nvidia-eggs.ts `registerNvAct`). */
export const nvExtras = (m: NvMode) => (o: ExtraArgs): string => {
  const out: string[] = []
  const since = nvSince()
  const swapping = swapLive(since, o.at) && nvMode() === m
  if (o.surface === 'band') {
    setNvFeed({ at: o.at, ctxPct: o.ctxPct })
    noteNv(o.ctxPct, nvFeed().inFlight, o.at)
  }
  if (swapping) out.push(swapLayer(o.W, o.H, m, since, o.surface, o.card ?? ''))
  // phase 2B: RTX ON's gloss and the pane's route events (under every act)
  if (o.surface === 'band') noteNvWorking(Boolean(o.working))
  out.push(rtxLayer(m, o), glitchLayer(m, o), paneRouteLayer(m, o))
  if (o.surface === 'band' && o.stage) {
    if (!o.party) out.push(traceLayer({ W: o.W, H: o.H, at: o.at, m, working: Boolean(o.working), ctxPct: o.ctxPct, stage: o.stage }))
    if (m === 'rtx' && !o.party && !swapping) {
      const sw = chromeSweep(o.W, o.H, m, o.stage.wide?.keep[0]?.[0] ?? o.W * 0.5)
      out.push(`<g pointer-events="none"><style>${sw.css}</style>${sw.svg}</g>`)
    }
    const t = nvTyped(o.at, 3_000)
    if (t && !o.party && (t.kind === 'shipped')) out.push(cheerAct(o.W, o.H, m, t.at, o.stage))
    if (t && (t.kind === 'hot' || t.kind === 'throttle')) out.push(alertAct(o.W, o.H, m, t.kind, t.at, o.stage))
  }
  // Phase 2A: the eggs' light layer (pane beats, the long-tool oven, the flat bust, the night's work light). The merge keeps it to
  // NVIDIA's own two modes, as 2B keeps the director's acts: the hidden skins draw their own looks.
  const own = m === 'keynote' || m === 'rtx'
  const egg = own ? nvEggLayer({ W: o.W, H: o.H, at: o.at, m, surface: o.surface, ...(o.card ? { card: o.card } : {}), working: Boolean(o.working) }) : ''
  if (egg) out.push(egg)
  const a = nvActAt(o.at) ?? (own ? nvSlotAct(o.at) : undefined)
  if (a) {
    const args = { W: o.W, H: o.H, at: o.at, start: a.start, m: m === 'rtx' ? 'rtx' as const : 'keynote' as const, surface: o.surface, ...(o.card ? { card: o.card } : {}), ...(o.stage ? { stage: o.stage } : {}), ...(o.task ? { task: o.task } : {}) }
    const s = o.surface === 'band' ? a.act.band?.(args) : a.act.pane?.(args)
    if (s) out.push(o.surface === 'band' ? s : `<!--dl-->${s}<!--/dl-->`)
  }
  return out.join('')
}
/** The AI FACTORY with a phase-2 act's floor layer (`card: 'factory'`). The org drawer has no clock: it reads the feed's. */
export const withFactoryAct = (svg: string, m: NvMode): string => {
  const at = nvFeed().at || Date.now()
  const a = nvActAt(at) ?? (m === 'keynote' || m === 'rtx' ? nvSlotAct(at) : undefined)
  const root = /^<svg\b[^>]*>/.exec(svg)?.[0]
  if (!a?.act.pane || !root) return svg
  const W = Number(/\bwidth="([\d.]+)"/.exec(root)?.[1])
  const H = Number(/\bheight="([\d.]+)"/.exec(root)?.[1])
  const s = a.act.pane({ W, H, at, start: a.start, m: m === 'rtx' ? 'rtx' : 'keynote', surface: 'pane', card: 'factory' })
  return s ? `${svg.slice(0, svg.lastIndexOf('</svg>'))}<!--dl-->${s}<!--/dl--></svg>` : svg
}
/** Phase 2A: the AI FACTORY's egg beats (ALLOCATED, SIGNED) on top of the act layer. */
const withFactoryEggs = (svg: string, m: NvMode): string => {
  const root = /^<svg\b[^>]*>/.exec(svg)?.[0]
  if (!root) return svg
  const at = nvFeed().at || Date.now()
  const W = Number(/\bwidth="([\d.]+)"/.exec(root)?.[1])
  const H = Number(/\bheight="([\d.]+)"/.exec(root)?.[1])
  const s = nvEggLayer({ W, H, at, m, surface: 'pane', card: 'factory' })
  return s ? `${svg.slice(0, svg.lastIndexOf('</svg>'))}${s}</svg>` : svg
}

/** A PCB label pill: a 1 px outline (or fill) with 2 px chamfered corners. */
const pill = (x: number, y: number, w: number, h: number, fill: string, op: number, stroke?: string): string => {
  const c = 2
  const d = `M${r1(x + c)} ${y}h${r1(w - 2 * c)}l${c} ${c}v${h - 2 * c}l${-c} ${c}h${r1(-(w - 2 * c))}l${-c} ${-c}v${-(h - 2 * c)}z`
  return `<path d="${d}" fill="${fill}" fill-opacity="${op}"${stroke ? ` stroke="${stroke}" stroke-opacity=".6"` : ''}/>`
}

export const nvTheme = (m: NvMode): ThemeEggs => {
  const P = pal(m)
  return {
    ticker,
    css: CSS,
    readout: { w: 0, draw: () => '' },
    chip: (x, y, ctxPct, _t, _f, W) => chip(x, y, ctxPct, m, W),
    slimBand: true,
    slim: {
      h: BAND_H,
      sw: (s, size, ls = 0, bold = false) => sansW(s, size, ls, bold),
      head: () => ({ svg: '', w: 0 }),
      name: (x, y, W, _t, _f, ctx) => name(x, y, W, m, ctx?.totalUsd ?? 0, Boolean(ctx?.isWorking)),
      ownsTotal: true,
      ep: { w: epW, draw: (xr, y, code, title, full) => ep(xr, y, code, title, full, m) },
      tear: (x, y, w, pct, _t, ctx) => {
        setNvFeed({ pct })
        return die(x, y, w, pct, m, { working: Boolean(ctx?.isWorking), ctxPct: ctx?.ctxPct ?? 0, ...(ctx?.at !== undefined ? { at: ctx.at } : {}), present: Boolean(ctx?.isWorking) })
      },
      pill,
      ownEdge: true,
      cache: { fill: P.a, core: '#E8FFC2' },
      // the bust's pose: the engine's fx, else the playing egg act's (phase 2A)
      figure: ctx => { const pose = ctx?.fx?.kind ?? nvActAt(ctx?.at ?? 0)?.act.pose; return figure(m, { at: ctx?.at ?? 0, working: Boolean(ctx?.working), ctxPct: ctx?.ctxPct ?? 0, party: Boolean(ctx?.party), ...(pose ? { pose } : {}) }) },
      crew: (x, y, color, live) => crew(x, y, color, m, live),
      pip: (st, cx, cy) => pip(st, cx, cy, m),
      gauge: (xr, y, isWorking) => gauge(xr, y, isWorking, m),
      foot: (W, H, _t, ctx) => foot(W, H, m, ctx),
      rule: (x1, y1, x2, y2) => rail(x1, y1, x2, y2, m),
    },
    idle: (x, y) => idle(x, y, m),
    warning: WARNING,
    cheer: (W, H, _font, _t, startAt, stage) => cheerAct(W, H, m, startAt ?? nvFeed().at ?? Date.now(), stage),
    cred: { title: 'YOUR SILICON', ranks: rankOf, words: CRED_WORDS, badges: BADGES, toast: credToast, card: (W, c) => credCard(W, c, m) },
    card: {
      draw: (W, task, isWorking, done, total, _t, _font, _frame, legends, steps) => keynoteCard(W, task, isWorking, done, total, legends, m, steps),
      alt: keynoteAlt,
    },
    legends: { title: 'PAST KEYNOTES', empty: 'No keynotes yet. A job of 3+ minutes gets one.', icon: '▣', alt: 'Past keynotes', toast: task => `Keynote archived: ${task}`, hidden: true },
    log: { draw: (W, beats, pick, _t, _f, _fr, now) => profilerCard(W, beats, pick, m, now ? now.working !== false : true), hasControls: true, alt: profilerAlt },
    org: (W, root) => withFactoryEggs(withFactoryAct(factoryCard(W, root as NvOrg, m), m), m),
    boot: BOOT,
    bootDraw: W => postStrip(W, m),
    greeting: GREETINGS[m],
    words: WORDS,
    tools: TOOLS,
    extras: nvExtras(m),
    paneReserve: NV_PANE_RESERVE,
    pane: { backdrop: (W, H) => backdrop(W, H, m), heat: (x, y, level) => heat(x, y, level, m), heatW: 46 },
  }
}
