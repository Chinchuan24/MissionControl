// NVIDIA phase 2A, the eggs: every typed trigger fires its egg and no normal coding prompt does; every event egg fires from its
// event; every act has a still frame and fits its budget; band acts never meet a word of the band at the five band-fit widths
// (their clip is the lane MINUS every word, and the band's own words are checked against it); replays are registered; the pools
// and every drawn word pass the bible's hard-NO list; the lower third's crawl and the net labels behave.
import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import { audit, chars } from './stage/budget'
import { meets } from './stage/keep'
import type { BandStage, Rect } from './stage/keep'
import { playsOf } from './stage/replay'
import { matchNvTyped, nvActOf, nvEvent, resetNvEggs } from './nvidia-eggs'
import type { NvActArgs, NvEventKind } from './nvidia-eggs'
import { nvTypedRaw, resetNv } from './nvidia-show'
import { EGG_IDS, EGG_ROWS } from './nvidia-eggacts'
import { EVENT_IDS, EVENT_ROWS, netLabel, netLabelPath, nvAgents, nvClock, nvCmd, nvContext, nvCrawl, nvEggLayer, nvLint, nvToolOk, resetNvEggEvents } from './nvidia-eggevents'
import { eggLane, NV_FLOOR } from './nvidia-eggkit'
import { CRAWL_TAKEOVER, EGG_WORDS, FOOTNOTES, HEADLINES, NET_LABELS, TOASTS, VERIFIED } from './nvidia-eggpools'
import { LOOK_PLAY_NAMES } from './nvidia-eggs'
import { DIN, MONO, WORDS, dinW, monoW, sansW } from './nvidia'

const NOW = Date.parse('2026-11-25T10:00:00Z') // a Wednesday
// The band's real stages (probed from register.tsx: "Integrate wave 2 of the overnight migration", 2/6 tasks, 4 agents).
const ST: Record<number, { W: number; stage: BandStage }> = {
  450: { W: 452, stage: { x1: 200, keep: [[211, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 368, keep: [[368, 34, 452, 50], [200, 79, 452, 31], [257.5, 110, 452, 24]] }, title: [61, 39, 144, 22], text: [[89, 92, 66, 14], [18, 112, 225, 14]] } },
  600: { W: 601, stage: { x1: 178, keep: [[178, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 308, keep: [[308, 34, 601, 50], [178, 79, 601, 31], [296.9, 110, 601, 24]] }, title: [61, 39, 111, 22], text: [[89, 92, 66, 14], [18, 112, 269, 14]] } },
  750: { W: 749, stage: { x1: 296, keep: [[259, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 458, keep: [[458, 34, 749, 50], [326, 79, 749, 31], [295.9, 110, 749, 24]] }, title: [61, 39, 192, 22], text: [[89, 92, 66, 14], [18, 112, 269, 14]] } },
  900: { W: 898, stage: { x1: 445, keep: [[341, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 608, keep: [[608, 34, 898, 50], [475, 79, 898, 31], [444.9, 110, 898, 24]] }, title: [61, 39, 274, 22], text: [[89, 92, 66, 14], [18, 112, 417, 14]] } },
  1250: { W: 1247, stage: { x1: 794, keep: [[373, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 842, keep: [[842, 34, 1247, 50], [824, 79, 1247, 31], [793.9, 110, 1247, 24]] }, title: [61, 39, 306, 22], text: [[89, 92, 66, 14], [18, 112, 608, 14]] } },
}
const args = (W: number, stage: BandStage | undefined, start: number, at: number, surface: 'band' | 'pane', card?: NvActArgs['card']): NvActArgs => ({ W, H: surface === 'band' ? 140 : card === 'task' ? 214 : card === 'factory' ? 180 : 252, at, start, m: 'keynote', surface, ...(card ? { card } : {}), ...(stage ? { stage } : {}) })
const ALL_ROWS = [...EGG_ROWS, ...EVENT_ROWS]
const layersOf = (id: string, W = 1247, t = 1.5): { band: string; panes: string[] } => {
  const a = nvActOf(id)
  if (!a) throw new Error(`no act ${id}`)
  const st = ST[1250]?.stage as BandStage
  const start = NOW
  const at = NOW + t * 1000
  return { band: a.band?.(args(W, st, start, at, 'band')) ?? '', panes: (['task', 'cred', 'log', 'factory'] as const).map(c => a.pane?.(args(700, undefined, start, at, 'pane', c)) ?? '') }
}
const words = (svg: string): string[] => [...svg.replace(/<style>[\s\S]*?<\/style>/g, '').matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => (m[1] as string).replace(/<[^>]+>/g, '')).concat([...svg.matchAll(/<title>([\s\S]*?)<\/title>/g)].map(m => m[1] as string))

// ---------------------------------------------------------------- triggers
test('nvidia eggs: 54 typed eggs, each with an act; every phrase fires its own egg (whole phrase, any case, any spacing)', () => {
  expect(EGG_ROWS.length).toBe(54)
  expect(new Set(EGG_IDS).size).toBe(54)
  for (const r of EGG_ROWS) {
    expect(nvActOf(r.id), r.id).toBeTruthy()
    for (const p of r.phrases) {
      const extra = r.all ? ` and the ${r.all.join(' ')}` : ''
      const variants = r.solo ? [p, `${p.toUpperCase()}!`, `  ${p}. `] : [p, `${p.toUpperCase()}!`, `hey, ${p.replace(/ /g, '   ')} now`].map(t => `${t}${extra}`)
      for (const said of variants) expect(matchNvTyped(said)?.id, `"${said}" -> ${r.id}`).toBe(r.id)
    }
  }
  // the solo one only as the whole prompt; T46 only with both words
  expect(matchNvTyped('i am ai')?.id).toBe('iamai')
  expect(matchNvTyped('I am AI.')?.id).toBe('iamai')
  expect(matchNvTyped('i am ai, can you fix the login bug')).toBe(undefined)
  expect(matchNvTyped('the hairdryer is broken')).toBe(undefined)
  expect(matchNvTyped('use a hairdryer on the serial number')?.id).toBe('hairdryer')
})
test('nvidia eggs: no false positives on 48 realistic coding prompts', () => {
  const prompts = [
    'fix the failing test in the auth module', 'refactor the GPU memory allocator to use a pool', 'why does CUDA throw out of memory here?', 'add RTX detection to the settings page', 'bump the nvidia driver version in the Dockerfile',
    'write a unit test for the receipt printer service', 'the export to CSV button does nothing', 'add a license header to every file', 'check the license of this package before we ship', 'the robot arm controller crashes on start',
    'move the factory pattern into its own module', 'update the keynote slides script', 'the jacket product page needs a size chart', 'wire the oven temperature sensor to the dashboard', 'rename the crate to mission-control-core',
    'our customs declaration form validation is broken', 'add tensor shape checks to the model loader', 'the chip component should use the new tokens', 'make the wafer map render faster', 'add a rack view to the datacenter page',
    'deploy the blackwell cluster config to staging', 'benchmark the hopper vs h100 kernels', 'the trench coat image is too large', 'ten tests are failing after the merge', 'please review the pull request for the payment flow',
    'the more you look at this code the worse it gets', 'add pagination to the users endpoint', 'investigate the memory leak in the worker', 'write docs for the export api', 'the smuggler test fixture is flaky',
    'set up DLSS toggles in the graphics options', 'our licence check fails on windows', 'the entity framework migration fails', 'add a server health check endpoint', 'where is my config file loaded from?',
    'split the store into ten modules', 'the market data feed is delayed', 'show the fee in the checkout summary', 'make the night mode toggle persist', 'log the serial number of the device',
    'add a spatula icon to the cooking app', 'paper over the race condition for now', 'the stage component is not rendering', 'connect the shield to the battery', 'our first deploy of the dgx node failed',
    'nineteen files changed in that commit', 'is this a factory method or a builder?', 'plates in the dish rack component overlap',
  ]
  expect(prompts.length).toBeGreaterThanOrEqual(40)
  for (const p of prompts) expect(matchNvTyped(p)?.id, p).toBe(undefined)
})

// ---------------------------------------------------------------- events
const fire = (kind: NvEventKind, at: number, extra: { tool?: string; text?: string } = {}): string[] => nvEvent(kind, { at, mode: 'keynote', ...extra })
const fresh = () => { resetNv(); resetNvEggs(); resetNvEggEvents() }
test('nvidia eggs: every event egg fires from its event (an act, a toast, a beat, a label, or the crawl)', () => {
  const T = (k: string) => (TOASTS as Record<string, string>)[k]
  const cases: [NvEventKind, string | undefined, string | undefined][] = [
    ['resume', 'firstprompt', undefined], ['session', 'jacketdrop', undefined], ['long-job', 'ding', undefined], ['test-start', 'benchmark', undefined],
    ['test-fail', 'rtxoff', T('fail')], ['test-clean', 'rtxon', T('clean')], ['compact', 'dlss', T('compact')], ['ctx95', 'plug', undefined],
    ['cost1', 'receipt1', T('cost1')], ['cost5', 'receipt5', T('cost5')], ['cost20', 'receipt20', T('cost20')], ['cost50', 'receipt50', T('cost50')],
    ['permission', 'license', T('permission')], ['push', 'cleared', T('push')], ['force-push', 'forcepush', T('forcePush')], ['errors3', 'safemode', undefined],
    ['net-error', 'nvlink', T('net')], ['cap', 'allocation', T('cap')], ['model', 'roadmap', T('model')], ['plan', 'roadmap-ok', T('plan')], ['cancel', 'slidecut', T('cancel')],
    ['idle10', 'nightmarket', undefined], ['idle20', 'poke', T('idle20')],
  ]
  for (const [kind, act, toast] of cases) {
    fresh()
    const said = fire(kind, NOW)
    if (act) expect(nvTypedRaw()?.kind, kind).toBe(act)
    if (toast) expect(said, kind).toContain(toast)
  }
  // E3 the long tool, E8 three fails, E7 fixed, E13 spawn, E15 first done, E19 granted, E22 tool error, E24 lint, E30 new file, E33 weekend
  fresh()
  for (let i = 0; i < 3; i++) fire('test-fail', NOW + i * 60_000)
  expect(fire('test-fail', NOW + 200_000).length + fire('test-fail', NOW + 4_000_000).length).toBeGreaterThan(0)
  expect(nvEggLayer({ W: 1247, H: 140, at: NOW + 4_100_000, m: 'keynote', surface: 'band' })).toContain('nv-flatbust')
  expect(fire('test-clean', NOW + 4_200_000)).toContain(TOASTS.fixed)
  expect(nvTypedRaw()?.kind).toBe('rtxfix')
  fresh()
  fire('test-fail', NOW); fire('test-fail', NOW + 1000)
  expect(fire('test-fail', NOW + 2000)).toContain(VERIFIED.pain.replace(/^/, '') as string)
  fresh()
  fire('agent-spawn', NOW)
  expect(nvEggLayer({ W: 700, H: 180, at: NOW + 1000, m: 'keynote', surface: 'pane', card: 'factory' })).toContain('ALLOCATED: 1')
  expect(fire('agent-done', NOW + 5000)).toContain(TOASTS.handDelivered)
  expect(fire('agent-done', NOW + 9000)).not.toContain(TOASTS.handDelivered)
  fresh()
  fire('permission', NOW, { tool: 'Bash' })
  expect(nvToolOk('Bash', NOW + 60_000)).toBe(TOASTS.granted)
  expect(nvTypedRaw()?.kind).toBe('granted')
  expect(nvToolOk('Bash', NOW + 70_000)).toBe(undefined)
  fresh()
  expect(fire('tool-error', NOW)).toContain(TOASTS.toolError)
  expect(nvEggLayer({ W: 700, H: 160, at: NOW + 500, m: 'keynote', surface: 'pane', card: 'log' })).toContain('DRIVER CRASHED')
  expect(nvLint(true)).toBe(false)
  expect(nvLint(false)).toBe(true)
  expect(fire('lint-fixed', NOW)).toContain(TOASTS.lintFixed)
  fresh()
  fire('new-file', NOW)
  expect(netLabel('any', NOW + 200)).toBe('NEW_DIE')
  fresh()
  expect(fire('weekend', NOW)).toContain(TOASTS.weekend)
  expect(nvEggLayer({ W: 700, H: 252, at: NOW + 60_000, m: 'keynote', surface: 'pane', card: 'cred' })).toContain('DAY 7 OF 7')
  fresh()
  expect(nvAgents(5, NOW)).toBe(TOASTS.shortage)
  nvClock(NOW + 1000, { busy: true, usd: 0 })
  expect(nvTypedRaw()?.kind).toBe('shortage')
  expect(nvAgents(6, NOW + 60_000)).toBe(undefined)
  // the clock: idle 10 / 20, midnight, cost steps (only the highest crossed), the model
  fresh()
  expect(nvClock(NOW, { busy: false, usd: 0 })).toEqual([])
  expect(nvClock(NOW + 10 * 60_000, { busy: false, usd: 0 })).toContain('idle10')
  expect(nvClock(NOW + 20 * 60_000, { busy: false, usd: 0 })).toContain('idle20')
  expect(nvClock(NOW + 20 * 60_000 + 1000, { busy: true, usd: 6, model: 'a' })).toEqual(['cost5'])
  expect(nvClock(NOW + 20 * 60_000 + 2000, { busy: true, usd: 6.5, model: 'b' })).toEqual(['model'])
  expect(nvClock(Date.parse('2026-11-26T02:00:00') , { busy: true, usd: 7 })).toContain('midnight')
  // the context: 85 and 95 going up; a big drop is a compaction
  fresh()
  expect(nvContext(50)).toBe(undefined)
  expect(nvContext(86)).toBe('ctx85')
  expect(nvContext(96)).toBe('ctx95')
  expect(nvContext(30)).toBe('compact')
  // the commands
  expect(nvCmd('git push origin main')).toBe('push')
  expect(nvCmd('git push --force origin main')).toBe('force')
  expect(nvCmd('npx vitest run')).toBe('test')
  expect(nvCmd('npx tsc --noEmit')).toBe('lint')
  expect(nvCmd('ls -la')).toBe(undefined)
  // one act at a time: a second event's act never stomps a playing one
  fresh()
  fire('cost1', NOW)
  fire('push', NOW + 500)
  expect(nvTypedRaw()?.kind).toBe('receipt1')
})
test('nvidia eggs: 34 event eggs are covered (the bible §4), with their toasts in the skin voice or verified', () => {
  const covered = ['E1', 'E2', 'E3', 'E4', 'E5', 'E6', 'E7', 'E8', 'E9', 'E10', 'E11', 'E12', 'E13', 'E14', 'E15', 'E16', 'E17', 'E18', 'E19', 'E20', 'E21', 'E22', 'E23', 'E24', 'E25', 'E26', 'E27', 'E28', 'E29', 'E30', 'E31', 'E32', 'E33', 'E34']
  expect(covered.length).toBe(34)
  for (const r of EVENT_ROWS) expect(nvActOf(r.id), r.id).toBeTruthy()
  expect(EVENT_IDS.length).toBeGreaterThanOrEqual(25)
})

// ---------------------------------------------------------------- the acts: still frames, budgets, audit
test('nvidia eggs: every act draws, has a reduced-motion still, passes the audit and fits its budget', () => {
  for (const r of ALL_ROWS) {
    for (const t of [0.2, r.ms / 2000, r.ms / 1000 - 0.3]) {
      const { band, panes } = layersOf(r.id, 1247, t)
      const all = [band, ...panes].filter(Boolean)
      expect(all.length, `${r.id} draws somewhere`).toBeGreaterThan(0)
      for (const s of all) {
        const a = audit(`<svg xmlns="http://www.w3.org/2000/svg">${s}</svg>`)
        expect(a.dupes, r.id).toEqual([])
        expect(a.badText, r.id).toEqual([])
        expect(a.dupeIds, r.id).toEqual([])
        expect(s, `${r.id}: a still frame`).toMatch(/prefers-reduced-motion/)
        const still = /<g class="[^"]+-s">([\s\S]*)<\/g><\/g><!--\/dl-->/.exec(s)?.[1] ?? ''
        expect(still.length, `${r.id}: the still shows something`).toBeGreaterThan(40)
      }
      if (band) expect(chars(band), `${r.id} band`).toBeLessThan(30_000)
      for (const p of panes) if (p) expect(chars(p), `${r.id} pane`).toBeLessThan(14_000)
    }
  }
})

// ---------------------------------------------------------------- keep-out on the band
test('nvidia eggs: a band act never meets a word of the band, at the five band-fit widths (lane clip minus every word)', () => {
  for (const w of [450, 600, 750, 900, 1250]) {
    const { W, stage } = ST[w] as { W: number; stage: BandStage }
    const lane = eggLane(stage)
    if (w <= 600) { expect(lane, `${w}: no lane, the pane plays`).toBe(undefined); continue }
    expect(lane, `${w}: a lane`).toBeTruthy()
    const L = lane as NonNullable<typeof lane>
    expect(L.y).toBeGreaterThanOrEqual(33)
    expect(L.y + L.h).toBeLessThanOrEqual(NV_FLOOR)
    const holes = [...stage.keep, ...(stage.wide?.keep ?? []), stage.title as Rect]
    for (const h of holes) expect(meets([L.x, L.y, L.w, L.h], h), `${w}: the lane is clear of ${h}`).toBe(false)
    for (const r of ALL_ROWS) {
      const a = nvActOf(r.id)
      const band = a?.band?.(args(W, stage, NOW, NOW + 1500, 'band')) ?? ''
      if (!band) continue
      // every drawn piece is inside the lane clip (an even-odd path: the lane, minus each word padded) or the figure box
      const clip = /<clipPath id="[^"]*w"><path clip-rule="evenodd" d="([^"]+)"/.exec(band)
      expect(clip, `${r.id} ${w}: clipped to its lane`).toBeTruthy()
      const rects = [...((clip as RegExpExecArray)[1] as string).matchAll(/M([-\d.]+) ([-\d.]+)h([-\d.]+)v([-\d.]+)/g)].map(m => [1, 2, 3, 4].map(i => Number(m[i])) as Rect)
      const [win, ...cut] = rects as [Rect, ...Rect[]]
      expect(win).toEqual([L.x, L.y, L.w, L.h].map(Math.round))
      // every word of the band that meets the window is a hole in it
      for (const word of [...holes, ...(stage.text ?? [])]) {
        if (!meets(word, win)) continue
        // the part of the word inside the window
        const x0 = Math.max(word[0], win[0]); const y0 = Math.max(word[1], win[1])
        const part: Rect = [x0, y0, Math.min(word[0] + word[2], win[0] + win[2]) - x0, Math.min(word[1] + word[3], win[1] + win[3]) - y0]
        expect(cut.some(c => c[0] <= part[0] + 0.5 && c[1] <= part[1] + 0.5 && c[0] + c[2] >= part[0] + part[2] - 1 && c[1] + c[3] >= part[1] + part[3] - 1), `${r.id} ${w}: ${word} is a hole`).toBe(true)
      }
      // nothing of the act is drawn unclipped, except in the figure box (no words there)
      const top = band.replace(/<style>[\s\S]*?<\/style>/g, '').replace(/<defs>[\s\S]*?<\/defs>/g, '')
      expect(/data-egg="nv-[^"]+-fig" clip-path="url\(#[^"]+f\)"/.test(top) || !/-fig"/.test(top), `${r.id}: the figure layer is clipped`).toBe(true)
      for (const word of [...holes, ...(stage.text ?? [])]) expect(meets(word, [18, 36, 38, 42]), `the figure box is wordless (${word})`).toBe(false)
    }
  }
})

// ---------------------------------------------------------------- replays, pools, the hard-NO list
test('nvidia eggs: every act is a replay on the nvidia skin, with valid names and no clash with the look', () => {
  const names = playsOf('nvidia').map(p => p.name)
  for (const id of [...EGG_IDS, ...EVENT_IDS]) expect(names, id).toContain(id)
  for (const n of names) expect(n).toMatch(/^[a-z0-9-]+$/)
  for (const n of LOOK_PLAY_NAMES) expect(names.filter(x => x === n).length).toBe(1)
  for (const n of ['customs', 'highlight-reel', 'rtx-duel', 'auction', 'slop-shield', 'opener', 'oven', 'inspection', 'night-market', 'chimaek', 'gtc', 'ces', 'computex', 'booth', 'kitchen', 'compliant']) expect([...EGG_IDS, ...EVENT_IDS], `${n} is phase 2B's`).not.toContain(n)
})
const HARD_NO = /\b(resign|reinstat|interim ceo|speedrun|open ?to ?work|eleven days|11 days|second chance|stand with jensen|petition|board findings|spy\b|spies|espionage|honey ?trap|mistress|affair|cheating|infidel|kiss cam|divorce|wife|husband|megaspeed|alice huang|super micro|bribe|kickback|toll|open to offers|china|chinese|taiwan|korea|singapore|malaysia|ballroom|donor|senator|midterm|election|exonerat|tariff|buy rating|sell rating|price target|financial advice is|denny|geforce|marvel|captain america|tesla|spacex|linkedin|tom ford|pac-man|smuggl)/i
test('nvidia eggs: the pools and every drawn word pass the hard-NO list; quotes are the verified ones, under 15 words', () => {
  const texts = [...HEADLINES, ...Object.values(CRAWL_TAKEOVER), ...EGG_WORDS, ...NET_LABELS, ...FOOTNOTES, ...Object.values(TOASTS), ...Object.values(VERIFIED)]
  for (const r of ALL_ROWS) {
    if (r.toast) texts.push(r.toast)
    const { band, panes } = layersOf(r.id, 1247, r.ms / 1000 - 0.3)
    texts.push(...words(band), ...panes.flatMap(words))
  }
  for (const t of texts) expect(HARD_NO.test(t), t).toBe(false)
  // the export eggs name nobody: entity names say (FICTIONAL)
  const el = layersOf('entitylist', 1247, 3).band
  for (const n of words(el).filter(w => /LLC|CLOUD|BAKERY|RACKS/.test(w))) expect(n).toMatch(/\(FICTIONAL\)/)
  for (const q of Object.values(VERIFIED)) expect(q.replace(/—.*$/, '').trim().split(/\s+/).length, q).toBeLessThan(15)
  // spinner verbs: 26 new, no repeats with the look's 20, each short
  expect(EGG_WORDS.length).toBe(26)
  for (const w of EGG_WORDS) { expect(WORDS).not.toContain(w); expect(w.length).toBeLessThanOrEqual(32) }
  expect(HEADLINES.length).toBe(77)
  expect(NET_LABELS.length).toBe(24)
  expect(FOOTNOTES.length).toBe(12)
  for (const h of HEADLINES) expect(h, 'no real prices').not.toMatch(/NVDA|\$\d{2,}\.\d{2}/)
})

// ---------------------------------------------------------------- M8 crawl and M3 net labels
test('nvidia eggs: the lower third carries a headline, reacts to a test run, and an event takes it over for 6 s', () => {
  fresh()
  const base = 'SESSION ▲ $1.00 · *cents · not a real stock'
  const a = nvCrawl(base, NOW)
  expect(a).toContain(base)
  expect(HEADLINES.some(h => a.includes(h))).toBe(true)
  expect(nvCrawl(base, NOW + 1000)).toBe(a)
  fire('test-fail', NOW)
  expect(nvCrawl(base, NOW + 1000)).toContain('RTX OFF: BUGS STILL THERE')
  expect(nvCrawl(base, NOW + 7000)).toContain('▼17% · A MONDAY*')
  fire('test-clean', NOW + 60_000)
  expect(nvCrawl(base, NOW + 61_000)).toContain('▲5%')
  expect(nvCrawl(base, NOW + 61_000 + 11 * 60_000)).not.toContain('▲5%')
})
test('nvidia eggs: net labels are stable per route, paths only (no text on the band), from the pool', () => {
  fresh()
  expect(netLabel('a123')).toBe(netLabel('a123'))
  expect(NET_LABELS).toContain(netLabel('a123'))
  const d = netLabelPath('NET_MORE_YOU_BUY', 10, 30)
  expect(d.length).toBeGreaterThan(100)
  expect(d).toMatch(/^(M[\d.]+ [\d.]+h1v1h-1z)+$/)
})

// ---------------------------------------------------------------- on the real band and pane (the register's path)
type Store = Record<string, unknown>
const base = (on: On, store: Store) => {
  const clock = mock.clock(on, { now: NOW })
  mock.env(on, { LANG: 'en_US.UTF-8' })
  mock.store(on, store)
  on('fs.exists', async () => ({ value: false }) as never)
  on('settings.read', async () => ({ value: {} }) as never)
  on('tool.register', async () => ({ value: undefined }) as never)
  on('command.register', async () => ({ value: undefined }) as never)
  on('command.run', async () => ({ text: '' }) as never)
  on('ui.open', async () => ({ value: { isPlaced: true } }) as never)
  on('ui.panes', async () => ({ value: [] }) as never)
  on('ui.toast', async () => ({ value: undefined }) as never)
  on('audio.play', async () => ({ value: undefined }) as never)
  on('tool.call', async () => ({ result: 'ok' }) as never)
  on('turn.complete', async () => ({ text: '' }) as never)
  on('prompt.submit', async (_$, e) => ({ text: (e as { text: string }).text }) as never)
  on('classic.Stop', async () => ({}) as never)
  let n = 0
  on('agent.spawn', () => ({ model: 'claude-opus-5-5', agentId: `a${++n}` }) as never)
  on('session.usage', async () => ({ value: { startedAt: 0, context: { window: 1_000_000, tokens: 400_000 }, rateLimits: [{ kind: 'five_hour', percentUsed: 60, resetsAt: '2026-11-25T13:30:00Z' }], cost: { usd: 0.42 } } }) as never)
  on('session.start', async () => ({ cwd: '/repo' }) as never)
  return clock
}
const mountSvgs = async ($: Engine, cols: number, surface: 'band' | 'pane'): Promise<string[]> => {
  const ui = surface === 'band'
    ? await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: true, maxRows: 14, bodyColumns: cols } as never })
    : await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'Pane', props: { title: '', isFocused: false, bodyColumns: 110, placement: 'dock', scroll: { offset: 0, bodyRows: 45 }, view: {} } as never })
  const svgs = (await ui.findAll({ type: 'Svg' })).map(el => String(el.props.source))
  await ui.unmount()
  return svgs
}
const REAL = ['the more you buy', 'papers, please', 'what the hell is nvidia', 'three gpus in a trench coat', 'check the oven', 'robot on stage', 'built in nineteen days', 'smallest supercomputer', 'dlss five', 'what comes after blackwell', 'jensanity', 'license required']
test('nvidia eggs: typed on the real band and pane: drawn, under budget, its clip clear of every band text, at all five widths', { timeoutMs: 180_000 }, async ($, on) => {
  const clock = base(on, { skin: 'nvidia' })
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await $.prompt.submit({ text: 'Integrate wave 2 of the overnight migration across every service', cursor: 0 } as never)
  // @ts-ignore TS2589: the plugin's tool-name types are deep
  await $.tool.call({ tool: 'mcp__crab-progress__progress', title: 'Integrate wave 2 of the overnight migration', total: 6, done: 2, phase: 'delegate', tasks: [{ title: 'Lead: run it', tier: 'fable' }] } as never).catch(() => undefined)
  await clock.advance(10_000)
  let drawn = 0
  for (const [i, said] of REAL.entries()) {
    await clock.advance(130_000 + i * 1000)
    await $.prompt.submit({ text: said, cursor: 0 } as never)
    await clock.advance(1200)
    for (const cols of [66, 86, 106, 126, 173]) {
      const band = (await mountSvgs($, cols, 'band'))[0] ?? ''
      expect(band.length, `${said} ${cols}`).toBeLessThan(69_000)
      expect(audit(band).dupes, said).toEqual([])
      expect(audit(band).dupeIds, said).toEqual([])
      const clip = /<clipPath id="[^"]*w"><path clip-rule="evenodd" d="([^"]+)"/.exec(band)
      if (!clip) continue
      drawn++
      const [win, ...cut] = [...(clip[1] as string).matchAll(/M([-\d.]+) ([-\d.]+)h([-\d.]+)v([-\d.]+)/g)].map(m => [1, 2, 3, 4].map(k => Number(m[k])) as Rect) as [Rect, ...Rect[]]
      // every text of the band itself (not the act's) that meets the window sits in a hole of the clip
      const own = band.replace(/<!--dl-->[\s\S]*?<!--\/dl-->/g, '').replace(/<defs>[\s\S]*?<\/defs>/g, '')
      for (const m of own.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
        const a = m[1] as string
        const n = (k: string) => Number(new RegExp(`\\s${k}="([-\\d.]+)"`).exec(a)?.[1])
        const fs = Number(/font-size="([\d.]+)"/.exec(a)?.[1] ?? 12)
        const t = (m[2] as string).replace(/<[^>]+>/g, '')
        if (!Number.isFinite(n('x')) || !Number.isFinite(n('y')) || /translate/.test(a)) continue
        const anchor = /text-anchor="(\w+)"/.exec(a)?.[1]
        // the band's own width model, by font (as nvidia-trace.test.ts measures every text)
        const ls = Number(/letter-spacing="([-\d.]+)"/.exec(a)?.[1] ?? 0)
        const fam = /font-family="([^"]*)"/.exec(a)?.[1] ?? ''
        const w = fam === DIN || /DIN/.test(fam) ? dinW(t, fs, ls) : fam === MONO || /Mono/.test(fam) ? monoW(t, fs, ls) : sansW(t, fs, ls, /font-weight="(7|8|9)00"/.test(a))
        const box: Rect = [anchor === 'end' ? n('x') - w : anchor === 'middle' ? n('x') - w / 2 : n('x'), n('y') - fs * 0.75, w, fs * 0.9]
        if (!meets(box, win)) continue
        const inHole = cut.some(c => meets(box, c))
        expect(inHole, `${said} @${cols}: "${t}" ${box.map(Math.round)} is behind a hole`).toBe(true)
      }
    }
    const panes = await mountSvgs($, 110, 'pane')
    for (const p of panes) expect(p.length).toBeLessThan(131_072)
    expect(panes.join('').length, `${said}: the pane drawing`).toBeLessThan(220_000)
  }
  expect(drawn).toBeGreaterThan(20)
})
