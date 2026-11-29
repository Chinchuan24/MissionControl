// NVIDIA (unofficial fan parody): the skin's state, kept apart from the drawers so every module can read it without a cycle.
// The mode (KEYNOTE / RTX ON, mirrored from the register's store), the live feed the register fills on each draw (`nvFeed`), the
// event feed (`nvFx`: a sub-agent spawned, a step done, the bus saturated, throttling, a job done), the typed act or replay now
// playing, and the one director every rare thing goes through (`NV_DIR`). Pure module state; no `$`.
import { Director, localOffsetMs } from './stage/director'
import { fightLane } from './stage/choreo'

export type NvModeName = 'keynote' | 'rtx'

// ---------------------------------------------------------------- the mode
let MODE: { mode: NvModeName; since: number } = { mode: 'keynote', since: 0 }
export const nvMode = (): NvModeName => MODE.mode
/** When the last swap started (0: none since the start; no replay after a restart). */
export const nvSince = (): number => MODE.since
export const setNvModeState = (mode: NvModeName, since: number): void => { MODE = { mode, since } }
/** The meme, typed as the WHOLE prompt: `rtx on` / `rtx off` (any case, a trailing `.` or `!` allowed). Anchored, so a normal
 *  prompt that mentions RTX never trips it. */
export const RTX_RE = /^\s*rtx\s+(on|off)\s*[.!]*\s*$/i
export const rtxWord = (text: string): NvModeName | undefined => {
  const m = RTX_RE.exec(String(text ?? ''))
  return m ? ((m[1] as string).toLowerCase() === 'on' ? 'rtx' : 'keynote') : undefined
}
/** The comparison-slider swap's length (pinned to `since`). */
export const NV_SWAP_MS = 2_200
export const swapLive = (since: number | undefined, at: number): since is number => since !== undefined && since > 0 && at >= since - 1000 && at < since + NV_SWAP_MS
/** A mode asked by a replay (`/missioncontrol play rtx-on`): the register takes it (it owns the store) and switches. */
let PENDING: NvModeName | undefined
export const askNvMode = (m: NvModeName): void => { PENDING = m }
export const takeNvMode = (): NvModeName | undefined => {
  const p = PENDING
  PENDING = undefined
  return p
}

// ---------------------------------------------------------------- the live feed (the register fills it on each band draw)
export type NvFeed = { ctxPct: number; limitPct: number; burn: number; inFlight: number; totalUsd: number; at: number; /** The job's progress, 0-100. */ pct: number }
let FEED: NvFeed = { ctxPct: 0, limitPct: 0, burn: 0, inFlight: 0, totalUsd: 0, at: 0, pct: 0 }
export const nvFeed = (): NvFeed => FEED
export const setNvFeed = (f: Partial<NvFeed>): void => { FEED = { ...FEED, ...f } }

// ---------------------------------------------------------------- the event feed (what the routes and the eggs key off)
export type NvFxKind = 'spawn' | 'step' | 'saturated' | 'throttle' | 'hot' | 'done' | 'route'
export type NvFx = { kind: NvFxKind; at: number; data?: { x?: number; i?: number; n?: number } }
const FX: NvFx[] = []
const LISTENERS: ((e: NvFx) => void)[] = []
/** Records an event (kept: the last 16). Listeners (nvidia-eggs.ts `onNvEvent`) hear it at once. */
export const nvFx = (kind: NvFxKind, at: number, data?: NvFx['data']): void => {
  const e: NvFx = { kind, at, ...(data ? { data } : {}) }
  FX.push(e)
  if (FX.length > 16) FX.shift()
  for (const fn of LISTENERS) {
    try { fn(e) } catch { /* an egg's listener never breaks the band */ }
  }
}
/** Events in [t0, t1). */
export const nvFxIn = (t0: number, t1: number): NvFx[] => FX.filter(e => e.at >= t0 && e.at < t1)
export const listenNv = (fn: (e: NvFx) => void): (() => void) => {
  LISTENERS.push(fn)
  return () => { const i = LISTENERS.indexOf(fn); if (i >= 0) LISTENERS.splice(i, 1) }
}
/** Tests: forget the events and the typed act. */
export const resetNv = (): void => { FX.length = 0; TYPED = undefined; PENDING = undefined; MODE = { mode: 'keynote', since: 0 }; FEED = { ctxPct: 0, limitPct: 0, burn: 0, inFlight: 0, totalUsd: 0, at: 0, pct: 0 }; LAST = { ctx: 0, inFlight: 0 } }

// ---------------------------------------------------------------- crossings the register reports once (85%, 95%, 4+ in flight)
let LAST = { ctx: 0, inFlight: 0 }
/** Follows the context and the tools in flight; records `hot`, `throttle` and `saturated` on the way up (once each crossing). */
export const noteNv = (ctxPct: number, inFlight: number, at: number): NvFxKind[] => {
  const out: NvFxKind[] = []
  if (ctxPct >= 95 && LAST.ctx < 95) out.push('throttle')
  else if (ctxPct >= 85 && LAST.ctx < 85) out.push('hot')
  if (inFlight >= 4 && LAST.inFlight < 4) out.push('saturated')
  LAST = { ctx: ctxPct, inFlight }
  for (const k of out) nvFx(k, at)
  return out
}

// ---------------------------------------------------------------- the typed act (a replay, or an egg phase 2 adds)
let TYPED: { kind: string; at: number; ms?: number } | undefined
/** `ms` (phase 2B): the act's own length, so a long act (a fight, 9-12 s) holds the director and hushes the routes all through. */
export const setNvTyped = (kind: string, at: number, ms?: number): void => { TYPED = { kind, at, ...(ms ? { ms } : {}) } }
/** The typed act playing at `at` for `ms` (the act's own length), or undefined. */
export const nvTyped = (at: number, ms = 6_000): { kind: string; at: number } | undefined => (TYPED && at >= TYPED.at - 1000 && at < TYPED.at + ms ? TYPED : undefined)
export const nvTypedRaw = (): { kind: string; at: number } | undefined => TYPED

// ---------------------------------------------------------------- the director
/**
 * One scheduler for every rare thing on this skin (stage/director.ts). Lanes in priority order: `fight` (follows
 * `/missioncontrol fights`; phase 2 adds the fights), `piece` (daily set pieces), `roam` (cameos), and lowest `trace` (reserved:
 * the ambient routes keep their own stateless plan in nvidia-trace.ts and ask `nvBusy` to stay out of a higher lane's act).
 * Phase 2 adds bits with `NV_DIR.add(lane, { id, ms, replay })` and registers them with `playsFrom`.
 */
export const NV_DIR = fightLane(new Director('nvidia', { dayOffsetMs: localOffsetMs(Date.now()) }), [])
NV_DIR.lane('piece', { daily: [9, 18] })
// phase 2B: the daily set pieces, one daily lane each at its own local hours (nvidia-pieces.ts adds the bits and gates the
// month and weekday ones); after the fights, before the roamers.
export const NV_PIECE_HOURS: [string, number, number][] = [['opener', 8, 11], ['oven', 11.5, 13.5], ['inspection', 14, 17], ['night-market', 18, 22], ['chimaek', 17, 21], ['gtc', 10, 18], ['ces', 10, 18], ['computex', 10, 18]]
for (const [id, h0, h1] of NV_PIECE_HOURS) NV_DIR.lane(`piece-${id}`, { daily: [h0, h1] })
NV_DIR.lane('roam', { gap: 'sometimes', chance: 0.65 })
/** A held window: the mode swap and a typed act own the panels while they play (nothing scheduled starts near them). */
export const nvHeld = (at: number): { startAt: number; endAt: number; id?: string }[] => {
  const out: { startAt: number; endAt: number; id?: string }[] = []
  if (MODE.since > 0 && at < MODE.since + NV_SWAP_MS + 60_000) out.push({ startAt: MODE.since, endAt: MODE.since + NV_SWAP_MS, id: 'swap' })
  if (TYPED) out.push({ startAt: TYPED.at, endAt: TYPED.at + (TYPED.ms ?? 6_000), id: TYPED.kind })
  return out
}
/** What the director plays at `at` (drawn up to `ahead` ms early), or undefined. */
export const nvSlot = (at: number, working: boolean, ahead = 75_000) => NV_DIR.at(at, { working, held: nvHeld(at) }, ahead)
/** Does a fight or a big act own the band anywhere in [t0, t1)? The routes and packets hush then (frees ~8 k for the act). */
/** The look's own short beats: they never hush the routes (a replayed route, the 85/95 plates, the card turn, the boot strip). */
const LIGHT = new Set(['route', 'hot', 'throttle', 'turn', 'post'])
export const nvBusy = (t0: number, t1: number, working: boolean): boolean => {
  if (TYPED && !LIGHT.has(TYPED.kind) && TYPED.at < t1 && TYPED.at + (TYPED.ms ?? 6_000) > t0) return true
  if (swapLive(MODE.since, t0) || swapLive(MODE.since, t1)) return true
  const s = NV_DIR.at(t0, { working, held: [] }, Math.max(0, t1 - t0))
  return Boolean(s && s.startAt < t1 && s.endAt > t0)
}
/** True while a fight or big act owns a panel at `at`: routes, packets, the talk and present beats and the crawl check it. */
export const nvHush = (at: number, working = true): boolean => nvBusy(at, at + 1, working)
