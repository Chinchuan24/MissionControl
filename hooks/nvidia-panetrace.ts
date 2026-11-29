// NVIDIA (unofficial fan parody), phase 2B: ROUTING on the pane cards (nvidia-look.md §3.5 brought to the pane). When the band's
// event feed records a beat (nvidia-show.ts `nvFx`: a sub-agent spawned, a step done, the bus saturated, a job done, a replayed
// route), a route runs along the card's copper header rule (y 26.5, between its title and its first row), bends 45° at the right
// via and drops down the card's right gutter: the same bus, white-hot head and pads as the band's routes (nvidia-trace.ts
// `routeSvg`), pinned to the event, 2.2 s. It never crosses the card's title or its numbers: the rule and the gutter are copper
// channels the card keeps clear. Which card hears which beat:
//   YOUR SILICON (cred)  a job done, a replayed route          KEYNOTE (task)  a step done, a spawn, a replayed route
//   PROFILER (log)       a spawn, a step, the bus saturated, a replayed route
import type { NvMode } from './nvidia'
import { ROUTE_MS, TRACE_CSS, routeSvg } from './nvidia-trace'
import type { Route } from './nvidia-trace'
import { nvFxIn } from './nvidia-show'
import type { NvFxKind } from './nvidia-show'
import type { ExtraArgs } from './themes'

/** The header rule's y on every NVIDIA card (nvidia-cards.ts `frame`). */
export const RULE_Y = 26.5
const HEARS: Record<string, NvFxKind[]> = { cred: ['done', 'route'], task: ['step', 'spawn', 'route'], log: ['spawn', 'step', 'saturated', 'route'] }

/** One pane route on a card W by H, for a beat of `kind` at `at`: along the header rule, a 45° mitre, down the right gutter. */
export const paneRoute = (W: number, H: number, kind: NvFxKind, at: number, i = 0): Route => {
  const gx = W - 7
  const drop = Math.max(RULE_Y + 14, Math.min(H - 16, RULE_Y + 30 + i * 18))
  // a spawn or a step is a single trace from the left via; a done, a saturated bus or a replay is the full bus from the left edge
  const x0 = kind === 'spawn' || kind === 'step' ? 12 : 4
  return { id: `pr${kind}${at}`, start: at, kind, hot: kind === 'saturated', pts: [[x0, RULE_Y], [gx - 7, RULE_Y], [gx, RULE_Y + 7], [gx, drop]] }
}

/** The pane's route events for a card (`o.card`): every beat this card hears in the last 2.2 s (at most 2), pinned. */
export const paneRouteLayer = (m: NvMode, o: ExtraArgs): string => {
  if (o.surface !== 'pane' || !o.card) return ''
  const hears = HEARS[o.card]
  if (!hears || o.W < 200 || o.H < 60) return ''
  const evs = nvFxIn(o.at - ROUTE_MS, o.at + 1000).filter(e => hears.includes(e.kind)).slice(-2)
  if (!evs.length) return ''
  const s = evs.map((e, i) => routeSvg(paneRoute(o.W, o.H, e.kind, e.at, i), m)).join('')
  return `<g data-nv="pane-trace" pointer-events="none"><style>${TRACE_CSS}</style>${s}</g>`
}
