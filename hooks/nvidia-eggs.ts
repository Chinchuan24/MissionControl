// NVIDIA (unofficial fan parody): the egg registry and its API. Phase 1 ships the hooks, nearly empty; phase 2 fills them from
// the egg bible (nvidia-EGGS.md in the crew's notes). Everything an egg needs goes through here:
//   - typed triggers (`registerNvTrigger`): whole phrases only, never a bare word from BANNED_BARE; `solo` ones only as the WHOLE
//     prompt (`rtx on` / `rtx off` are the mode switch, handled by the register before this table);
//   - event hooks (`onNvEvent`): the register raises `nvEvent(kind, args)` at the same moments it raises The Boys' events;
//   - acts (`registerNvAct`): a band layer, a pane card layer, the AI FACTORY floor and the KEYNOTE slide, by kind, pinned to the
//     act's start (the theme draws whatever `nvActAt` says is playing);
//   - puppet poses for the hero (`NV_BUST_POSES`), the secret flags' namespace (`nvSecret`), and replays (`registerNvPlay`).
// Content rules (NVIDIA-CREW.md): the export-desk eggs use props and a faceless graphite silhouette only; nothing from the November
// 2026 scandal; no fabricated quotes; no real logos; no real prices.
import type { Sprite } from './cast'
import type { BandStage } from './stage/keep'
import { registerPlay } from './stage/replay'
import { NV_JENSEN_BUST_GLINT, NV_JENSEN_BUST_GRIN, NV_JENSEN_BUST_THUMBS } from './nvidia-sprites'
import { askNvMode, listenNv, nvFeed, nvFx, nvTyped, nvTypedRaw, setNvTyped } from './nvidia-show'
import type { NvFx, NvModeName } from './nvidia-show'

export const NV_SKIN_IDS = ['nvidia'] as const

// ---------------------------------------------------------------- typed triggers
/** Words that are never a trigger alone (the bible's §3 list): too common in real prompts. */
export const BANNED_BARE = ['cuda', 'rtx', 'dlss', 'gpu', 'gpus', 'tensor', 'nvlink', 'nvidia', 'jensen', 'jacket', 'chip', 'chips', 'wafer', 'rack', 'oven', 'spatula', 'customs', 'license', 'licence', 'smuggler', 'export', 'colossus', 'feynman', 'rubin', 'blackwell', 'hopper', 'robot', 'factory', 'keynote', 'receipt', 'crate', 'trench', 'coat']
export type NvTrigger = {
  /** The act kind it plays (registerNvAct), or a mode/flag word the register knows. */
  id: string
  /** Whole phrases (any case; spaces and punctuation between words optional). */
  phrases: string[]
  /** Only when the prompt is this phrase and nothing else (a trailing `.` or `!` allowed). */
  solo?: boolean
  /** Between two firings (default 2 min). */
  cooldownMs?: number
  /** A toast as it fires. */
  toast?: string
  /** A hidden skin this unlocks (its secret id, `nvSecret(name)`). */
  unlocks?: string
  /** Phase 2A: every one of these phrases must ALSO be in the prompt (T46: `hairdryer` + `serial number`). */
  all?: string[]
}
const esc = (s: string): string => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
/** A phrase as a regex: its words joined by any run of spaces or punctuation, whole words, any case. `solo`: the whole prompt. */
export const phraseRe = (phrase: string, solo = false): RegExp => {
  const words = phrase.toLowerCase().split(/[^a-z0-9%$]+/).filter(Boolean).map(esc)
  const body = words.join('[\\s,.:;!?\'"-]+')
  return solo ? new RegExp(`^\\s*${body}\\s*[.!]*\\s*$`, 'i') : new RegExp(`(?:^|[^a-z0-9])${body}(?![a-z0-9])`, 'i')
}
const TRIGGERS: { t: NvTrigger; res: RegExp[]; all?: RegExp[] }[] = []
const FIRED = new Map<string, number>()
/** Adds a typed trigger. Throws on a bare banned word (a phrase of one banned word) so a bad row fails its test, not a user. */
export const registerNvTrigger = (t: NvTrigger): void => {
  for (const p of t.phrases) {
    const words = p.toLowerCase().split(/[^a-z0-9%$]+/).filter(Boolean)
    if (!t.solo && words.length === 1 && BANNED_BARE.includes(words[0] as string)) throw new Error(`nvidia-eggs: "${p}" is a banned bare word`)
    if (!words.length) throw new Error(`nvidia-eggs: empty phrase in ${t.id}`)
  }
  const i = TRIGGERS.findIndex(x => x.t.id === t.id)
  const row = { t, res: t.phrases.map(p => phraseRe(p, t.solo)), ...(t.all?.length ? { all: t.all.map(p => phraseRe(p)) } : {}) }
  if (i >= 0) TRIGGERS[i] = row
  else TRIGGERS.push(row)
}
export const nvTriggers = (): NvTrigger[] => TRIGGERS.map(x => x.t)
/** The first trigger a prompt matches (the table's order), or undefined. */
export const matchNvTyped = (text: string): NvTrigger | undefined => TRIGGERS.find(x => x.res.some(r => r.test(String(text ?? ''))) && (x.all ?? []).every(r => r.test(String(text ?? ''))))?.t
/** Fires a matched trigger at `at` unless it is cooling down: stores its act as the typed act. Returns what to toast. */
export const fireNvTyped = (t: NvTrigger, at: number): { toast?: string; unlocks?: string } | undefined => {
  const last = FIRED.get(t.id)
  if (last !== undefined && at - last < (t.cooldownMs ?? 120_000)) return undefined
  FIRED.set(t.id, at)
  if (ACTS.has(t.id)) setNvTyped(t.id, at, ACTS.get(t.id)?.ms)
  return { ...(t.toast ? { toast: t.toast } : {}), ...(t.unlocks ? { unlocks: t.unlocks } : {}) }
}

// ---------------------------------------------------------------- event hooks
/** The moments the register raises (the same ones as The Boys' `boysEvent`, plus the routing feed's). */
export type NvEventKind = 'resume' | 'session' | 'agent-spawn' | 'agent-done' | 'long-job' | 'job-done' | 'test-start' | 'test-fail' | 'test-clean' | 'test-fixed' | 'compact' | 'ctx85' | 'ctx95' | 'turbo' | 'cost1' | 'cost5' | 'cost20' | 'cost50' | 'permission' | 'push' | 'force-push' | 'tool-error' | 'errors3' | 'lint-fixed' | 'net-error' | 'cap' | 'model' | 'plan' | 'cancel' | 'new-file' | 'idle10' | 'idle20' | 'midnight' | 'weekend'
export type NvEventArgs = { at: number; mode: NvModeName; task?: string; tool?: string; text?: string; n?: number }
const ON = new Map<NvEventKind, ((a: NvEventArgs) => string | void)[]>()
/** Listens for a moment; return a string to toast it. Phase 2's eggs hang here. */
export const onNvEvent = (kind: NvEventKind, fn: (a: NvEventArgs) => string | void): void => { ON.set(kind, [...(ON.get(kind) ?? []), fn]) }
let SAID = { spawn: false, turbo: 0 }
/** The phase-1 voice for a moment (the look's toasts), then every listener's. Returns the toasts to show. */
export const nvEvent = (kind: NvEventKind, a: NvEventArgs): string[] => {
  const out: string[] = []
  if (kind === 'agent-spawn' && !SAID.spawn) { SAID = { ...SAID, spawn: true }; out.push('Cluster online: your first GPU joined.') }
  if (kind === 'turbo' && a.at - SAID.turbo > 10 * 60_000) { SAID = { ...SAID, turbo: a.at }; out.push(`Bus saturated: ${a.n ?? nvFeed().inFlight} GPUs running.`) }
  for (const fn of ON.get(kind) ?? []) {
    try {
      const r = fn(a)
      if (r) out.push(r)
    } catch { /* an egg never breaks the register */ }
  }
  return out
}
/** The routing feed's events (spawn, step, saturated, throttle, hot, done, route), for an egg that keys off the same beats. */
export const onNvFx = (fn: (e: NvFx) => void): (() => void) => listenNv(fn)

// ---------------------------------------------------------------- acts
export type NvActArgs = { W: number; H: number; at: number; start: number; m: NvModeName; surface: 'band' | 'pane'; card?: 'cred' | 'task' | 'log' | 'factory' | 'slide'; stage?: BandStage; task?: string }
export type NvAct = {
  /** Its length (ms): the typed act holds the panels this long. */
  ms: number
  /** The band layer (inside the stage's span, clear of its words: stage/keep.ts). */
  band?: (o: NvActArgs) => string
  /** A pane card's layer, by card (`factory` is the AI FACTORY floor, `slide` the KEYNOTE slide: the meme slide). */
  pane?: (o: NvActArgs) => string
  /** The hero's pose while it plays (a key of NV_BUST_POSES). */
  pose?: string
}
const ACTS = new Map<string, NvAct>()
export const registerNvAct = (kind: string, a: NvAct): void => { ACTS.set(kind, a) }
export const nvActOf = (kind: string): NvAct | undefined => ACTS.get(kind)
/** The registered act playing at `at` (a typed act or a replay), with its start. */
export const nvActAt = (at: number): { kind: string; start: number; act: NvAct } | undefined => {
  const raw = nvTypedRaw()
  const act = raw ? ACTS.get(raw.kind) : undefined
  const t = act && raw ? nvTyped(at, act.ms) : undefined
  return t && act ? { kind: t.kind, start: t.at, act } : undefined
}

// ---------------------------------------------------------------- the hero's poses (puppet him in place: FigureCtx.fx)
/** Patches over the band bust, by pose name: the look ships `grin`, `glint` and `cheer` (grin + thumbs); phase 2 adds `shrug`,
 *  `facepalm`… as patches cut from the same model sheet. */
export const NV_BUST_POSES: Record<string, Sprite[]> = { grin: [NV_JENSEN_BUST_GRIN], glint: [NV_JENSEN_BUST_GLINT], cheer: [NV_JENSEN_BUST_GRIN, NV_JENSEN_BUST_THUMBS] }
export const registerNvPose = (name: string, patches: Sprite[]): void => { NV_BUST_POSES[name] = patches }

// ---------------------------------------------------------------- secret flags (this skin's own namespace)
/** Every hidden skin of this skin gets its own flag in this namespace (`withFound(c, nvSecret('booth'))`): finding one never
 *  lights another skin's secret. The three hidden skins' flags (their skin ids, nvidia-turns.ts `NV_HIDDEN`). RTX ON is a mode of
 *  the look (`rtx on` / `rtx off`), not a hidden skin, so it has no flag. */
export const NV_SECRET_PREFIX = 'nv-'
export const nvSecret = (name: string): string => `${NV_SECRET_PREFIX}${name.replace(/[^a-z0-9-]/g, '')}`
export const NV_SECRETS = [nvSecret('booth'), nvSecret('kitchen'), nvSecret('compliant')] as const
/** The flag the YOUR SILICON wafer's last (veiled) die stands for: any of this skin's own secrets. */
export const nvSecretFound = (found: string[] | undefined): boolean => (found ?? []).some(id => id.startsWith(NV_SECRET_PREFIX))

// ---------------------------------------------------------------- replays (`/missioncontrol play <name>`)
/** Offers a replay on this skin: `run` stores the act, pinned to `at` (or answers with a string). */
export const registerNvPlay = (name: string, what: string, run: (at: number) => void | string): void => registerPlay([...NV_SKIN_IDS], { name, what, run })
/** The look's own replays. The mode swaps go through the register (it owns the store): askNvMode. */
const LOOK_PLAYS: [string, string, (at: number) => void | string][] = [
  ['rtx-on', 'RTX ON: the comparison slider', () => { askNvMode('rtx') }],
  ['rtx-off', 'RTX OFF: back to the keynote', () => { askNvMode('keynote') }],
  ['shipped', 'the job-done cheer (SHIPPED.)', at => setNvTyped('shipped', at)],
  ['route', 'a route across the board', at => { nvFx('route', at) }],
  ['hot', 'RUNNING HOT (85%)', at => { setNvTyped('hot', at); nvFx('hot', at) }],
  ['throttle', 'THROTTLING (95%)', at => { setNvTyped('throttle', at); nvFx('throttle', at) }],
  ['turn', 'the graphics card turns on YOUR SILICON', at => setNvTyped('turn', at)],
  ['post', 'the POST boot strip', at => setNvTyped('post', at)],
]
for (const [n, w, r] of LOOK_PLAYS) registerNvPlay(n, w, r)
export const LOOK_PLAY_NAMES = LOOK_PLAYS.map(p => p[0])
/** Tests: forget the cooldowns and the one-time toasts. */
export const resetNvEggs = (): void => { FIRED.clear(); SAID = { spawn: false, turbo: 0 } }
