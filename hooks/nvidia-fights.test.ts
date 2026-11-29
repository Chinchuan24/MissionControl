// NVIDIA phase 2B: the five fights (nvidia-fights.ts), the set pieces and the roamers (nvidia-pieces.ts).
// - pure: budgets with the real band's stages at the five band-fit widths and on the pane cards, no duplicate attributes or ids,
//   a reduced-motion still, a lane clear of every hole, fighters drawn large enough, the fight lane's cadence at each level;
// - engine: each fight replays by name on NVIDIA only, draws through a keep-out clip that covers no readout and never the task title
//   (none at 600 and under: the pane echo plays), its pane echo fills its card; the director draws a fight when its slot comes and
//   none at `off`.
import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import { audit, chars } from './stage/budget'
import { allHoles, meets, overlaps, readouts } from './stage/keep'
import type { BandStage, Rect } from './stage/keep'
import { FIGHT_GAPS, setFightLevel } from './stage/director'
import { BUILD, FIGHT_CARD, FIGHT_MS, NV_FIGHTS, bandLane, fightBand, fighterPx, fightPane, nvSlotAct } from './nvidia-fights'
import { NV_DIR } from './nvidia-show'
import { nvActOf } from './nvidia-eggs'
import './nvidia-pieces'
import { pal } from './nvidia'

// The real band's stages (register.tsx hands them; dumped from the mounted NVIDIA band, a 4-agent job, 2/5 tasks).
const ST: Record<number, BandStage> = {
  450: { x1: 200, keep: [[211, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 368, keep: [[368, 34, 452, 50], [200, 79, 452, 31], [257.5, 110, 452, 24]] }, title: [61, 39, 144, 22], text: [[89, 92, 66, 14], [18, 112, 225, 14]] },
  600: { x1: 178, keep: [[178, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 308, keep: [[308, 34, 601, 50], [178, 79, 601, 31], [296.9, 110, 601, 24]] }, title: [61, 39, 111, 22], text: [[89, 92, 66, 14], [18, 112, 269, 14]] },
  750: { x1: 296, keep: [[259, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 458, keep: [[458, 34, 749, 50], [326, 79, 749, 31], [295.9, 110, 749, 24]] }, title: [61, 39, 192, 22], text: [[89, 92, 66, 14], [18, 112, 269, 14]] },
  900: { x1: 445, keep: [[259, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 608, keep: [[608, 34, 898, 50], [475, 79, 898, 31], [444.9, 110, 898, 24]] }, title: [61, 39, 192, 22], text: [[89, 92, 66, 14], [18, 112, 417, 14]] },
  1250: { x1: 794, keep: [[259, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 842, keep: [[842, 34, 1247, 50], [824, 79, 1247, 31], [793.9, 110, 1247, 24]] }, title: [61, 39, 192, 22], text: [[89, 92, 66, 14], [18, 112, 608, 14]] },
}
const BW: Record<number, number> = { 450: 452, 600: 601, 750: 749, 900: 898, 1250: 1247 }
const WIDTHS = [450, 600, 750, 900, 1250] as const
const NOW = Date.parse('2026-10-20T10:00:00Z')
/** The band cut's cap: 1 k of headroom under stage/budget's 32 k fight band cut. */
const BAND_CAP = 31_000
const PANE_CAP = 34_500

test('nvidia fights: a lane at 1250 (tall), 900 (low, fighters on R3) and 750 (short), none at 600 and under; clear of every hole', () => {
  for (const W of WIDTHS) {
    const s = ST[W] as BandStage
    const l = bandLane(140, s)
    if (W <= 600) { expect(l, `${W}: no lane`).toBeUndefined(); continue }
    expect(l, `${W}: a lane`).toBeTruthy()
    const lane = l as { r: Rect; tall: boolean }
    // fighters stand on R3 in the tall lane (1250) and in the low one under the title row (900); 750 draws them to its 45 px
    expect(lane.tall).toBe(W >= 900)
    if (W === 900) expect(lane.r[1], '900: the low lane starts under the title row').toBeGreaterThanOrEqual(63)
    for (const h of allHoles(s)) expect(meets(lane.r, h), `${W}: lane ${lane.r} meets hole ${h}`).toBe(false)
    expect(lane.r[1]).toBeGreaterThanOrEqual(33)
    expect(fighterPx(lane), `${W}: fighters drawn large`).toBeGreaterThanOrEqual(W === 1250 ? 80 : W === 900 ? 52 : 36)
  }
})

test('nvidia fights: every band cut under 31 k at 750, 900 and 1250 (both modes), every pane echo under 34.5 k; no dupes; a still', () => {
  for (const kind of NV_FIGHTS) {
    for (const m of ['keynote', 'rtx'] as const) {
      for (const W of [750, 900, 1250]) {
        const svg = fightBand(kind, { W: BW[W] as number, H: 140, at: NOW + 3_000, start: NOW, m, surface: 'band', stage: ST[W] as BandStage })
        expect(svg.length, `${kind} ${W} drawn`).toBeGreaterThan(1000)
        const a = audit(`<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`)
        expect(a.dupes, `${kind} ${W}`).toEqual([])
        expect(a.dupeIds, `${kind} ${W}`).toEqual([])
        expect(a.badText, `${kind} ${W}`).toEqual([])
        expect(chars(svg), `${kind} ${m} band ${W}`).toBeLessThan(BAND_CAP)
        expect(svg).toContain('prefers-reduced-motion')
        expect(svg.startsWith('<!--dl-->')).toBe(true)
      }
      for (const W of [300, 480, 720]) {
        const card = FIGHT_CARD[kind]
        const H = card === 'task' ? 214 : 150
        const svg = fightPane(kind, { W, H, at: NOW + 3_000, start: NOW, m, surface: 'pane', card })
        expect(chars(svg), `${kind} ${m} pane ${W}`).toBeLessThan(PANE_CAP)
        expect(audit(`<svg xmlns="http://www.w3.org/2000/svg">${svg}</svg>`).dupes).toEqual([])
        // only on its own card
        expect(fightPane(kind, { W, H, at: NOW, start: NOW, m, surface: 'pane', card: card === 'task' ? 'factory' : 'task' })).toBe('')
      }
    }
  }
})

test('nvidia fights: each fight hits (hit-stop, impact frame, a cut-in) where the bible calls for them', () => {
  const g = { at: NOW, w: 443, h: 103, gy: 95.5, sc: 1.8, id: 'nv-t', P: pal('keynote'), pane: false }
  for (const kind of NV_FIGHTS) {
    const b = BUILD[kind]({ ...g, id: `nv-t-${kind}` })
    expect(b.layer.length, kind).toBeGreaterThan(1000)
    if (kind !== 'highlight-reel') expect(b.fight?.hits.length ?? 0, `${kind} hits`).toBeGreaterThanOrEqual(1)
    expect(b.fight?.script.some(([n]) => n === 'freeze' || n === 'hit') || kind === 'highlight-reel', kind).toBe(true)
  }
  expect(BUILD.customs({ ...g, id: 'nv-t-c2' }).fight?.script.some(([n]) => n === 'impact')).toBe(true)
  expect(BUILD['rtx-duel']({ ...g, id: 'nv-t-d2' }).fight?.script.some(([n]) => n === 'impact')).toBe(true)
})

test('nvidia fights: the fight lane follows /missioncontrol fights (often 7-10 min at work, 15-20 at rest; off: none), in turns', () => {
  const day = 86_400_000
  const t0 = NOW
  try {
    for (const lvl of ['often', 'normal', 'rare', 'off'] as const) {
      setFightLevel(lvl)
      const work = NV_DIR.plan(t0, t0 + 8 * 3_600_000, { working: true }).filter(s => s.lane === 'fight')
      const rest = NV_DIR.plan(t0, t0 + day, { working: false }).filter(s => s.lane === 'fight')
      const gaps = FIGHT_GAPS[lvl]
      if (!gaps.work) { expect(work.length, lvl).toBe(0); continue }
      const [a, b] = gaps.work
      // 8 hours: about one per mean gap, a few dropped near a held window or a set piece at most
      expect(work.length, `${lvl} working`).toBeGreaterThanOrEqual(Math.floor((8 * 60) / b) - 3)
      expect(work.length, `${lvl} working`).toBeLessThanOrEqual(Math.ceil((8 * 60) / a) + 1)
      for (let i = 1; i < work.length; i++) expect((work[i] as { startAt: number }).startAt - (work[i - 1] as { startAt: number }).startAt).toBeGreaterThanOrEqual(a * 60_000 - 20_000)
      if (gaps.idle) expect(rest.length, `${lvl} at rest`).toBeGreaterThan(0)
      else expect(rest.length, `${lvl} at rest`).toBe(0)
      // all five come up, customs most
      if (lvl === 'often') {
        const ids = new Set(work.map(s => s.id.replace(/-b$/, '')))
        for (const k of NV_FIGHTS) expect(ids.has(k), k).toBe(true)
      }
    }
  } finally { setFightLevel('rare') }
})

test('nvidia fights: a slot draws its fight; the slot act is the registered one; one act at a time (no two director acts overlap)', () => {
  setFightLevel('often')
  try {
    const s = NV_DIR.next(NOW, { working: true }, 'fight') as { id: string; startAt: number; endAt: number }
    expect(s).toBeTruthy()
    const a = nvSlotAct(s.startAt + 1_000, true)
    expect(a?.kind).toBe(s.id.replace(/-b$/, ''))
    expect(a?.act).toBe(nvActOf(a?.kind as string))
    const plan = NV_DIR.plan(NOW, NOW + 86_400_000, { working: true })
    for (let i = 1; i < plan.length; i++) expect((plan[i] as { startAt: number }).startAt, `${plan[i - 1]?.id} then ${plan[i]?.id}`).toBeGreaterThanOrEqual((plan[i - 1] as { endAt: number }).endAt)
  } finally { setFightLevel('rare') }
})

// ---------------------------------------------------------------- engine: the real band and pane
const COLS: Record<number, number> = { 450: 66, 600: 86, 750: 106, 900: 126, 1250: 173 }
const TITLE = 'GDA HQ incident report'
const base = (on: On, store: Record<string, unknown> = {}, tokens = 120_000) => {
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
  let n = 0
  on('agent.spawn', () => ({ model: 'claude-opus-5-5', agentId: `a${++n}` }) as never)
  on('session.usage', async () => ({ value: { startedAt: 0, context: { window: 1_000_000, tokens }, rateLimits: [], cost: { usd: 12.34 } } }) as never)
  on('session.start', async () => ({ cwd: '/repo' }) as never)
  return clock
}
const band = async ($: Engine, W: number): Promise<string> => {
  const ui = await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: true, maxRows: 14, bodyColumns: COLS[W] } as never })
  const all = (await ui.findAll({ type: 'Svg' })).map(el => String(el.props.source)).join('')
  await ui.unmount()
  return all
}
const pane = async ($: Engine): Promise<string[]> => {
  const ui = await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'Pane', requestId: 'crab-agents', props: { title: '', isFocused: false, bodyColumns: 120, placement: 'dock', scroll: { offset: 0, bodyRows: 45 }, view: {} } as never })
  const all = (await ui.findAll({ type: 'Svg' })).map(el => String(el.props.source))
  await ui.unmount()
  return all
}
const work = async ($: Engine) => {
  await $.prompt.submit({ text: TITLE, cursor: 0 } as never)
  await $.tool.call({ tool: 'mcp__crab-progress__progress', title: TITLE, total: 5, done: 2, phase: 'delegate', tasks: [{ title: 'Lead: run it', tier: 'fable' }, { title: 'Researcher: map the API', tier: 'medium' }, { title: 'Engineer: rewrite the parser', tier: 'careful' }, { title: 'Tester: break it', tier: 'heavy' }, { title: 'Writer: the report', tier: 'light' }] } as never).catch(() => undefined)
  for (const [i, d] of ['Lead: run it', 'Researcher: map the API', 'Engineer: rewrite the parser', 'Tester: break it'].entries()) await $.agent.spawn({ tool_use_id: `t${i}`, prompt: 'p', description: d, subagentType: 'general-purpose', provider: 'engine', parentModel: 'x', background: false, fork: false } as never)
}
const titleBox = (svg: string): Rect => {
  const m = new RegExp(`<text[^>]* x="([-\\d.]+)" y="([-\\d.]+)"[^>]* font-size="([\\d.]+)"[^>]*>${TITLE}</text>`).exec(svg)
  expect(m, 'the task title is on the band').not.toBeNull()
  const fs = Number((m as RegExpExecArray)[3])
  return [Number((m as RegExpExecArray)[1]), Number((m as RegExpExecArray)[2]) - fs * 0.8, TITLE.length * fs * 0.62, fs]
}

for (const [mode, store, tokens] of [['KEYNOTE 12%', { skin: 'nvidia' }, 120_000], ['RTX ON 87%', { skin: 'nvidia', nvMode: 'rtx' }, 870_000]] as const) {
  for (const kind of NV_FIGHTS) {
    test(`nvidia fights (engine, ${mode}): ${kind} replays by name, never over a readout or the title at all five widths, fills its pane card`, { timeoutMs: 120_000 }, async ($, on) => {
      const clock = base(on, store, tokens)
      await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
      await clock.advance(5_000)
      await work($)
      await clock.advance(4_000)
      const calm: Record<number, string> = {}
      for (const W of WIDTHS) calm[W] = await band($, W)
      expect(String(((await $.command.run({ command: 'missioncontrol', args: `play ${kind}` } as never)) as { text?: string }).text)).toBe(`▶ ${kind}`)
      for (const t of [400, 3_000]) {
        await clock.advance(t === 400 ? 400 : 2_600)
        for (const W of WIDTHS) {
          const b = await band($, W)
          const cut = /<!--dl--><defs><clipPath id="[\w-]+"><path clip-rule="evenodd" d="([^"]+)"/.exec(b)
          // none at 600 and under; at 750 only when the band leaves a short lane (a crew that fills the step row leaves none)
          const drawn = b.includes(`data-nv="fight-${kind}"`)
          if (W <= 600 || (W === 750 && !drawn)) { expect(drawn, `${kind} ${W}: no band cut`).toBe(false); continue }
          expect(cut, `${kind} ${W}: drawn through a keep-out clip`).not.toBeNull()
          const d = (cut as RegExpExecArray)[1] as string
          const boxes = readouts((calm[W] as string).replace(/<!--dl-->[\s\S]*?<!--\/dl-->/g, ''))
          expect(boxes.length).toBeGreaterThanOrEqual(6)
          expect(overlaps(boxes, d), `${kind} ${W}: readouts`).toEqual([])
          expect(overlaps([titleBox(calm[W] as string)], d), `${kind} ${W}: the title`).toEqual([])
          expect(Number(/^M[-\d.]+ ([-\d.]+)/.exec(d)?.[1])).toBeGreaterThanOrEqual(33)
          // the band stays under its cap with 1 k of headroom while the fight draws
          expect(chars(b), `${kind} ${W}: band total`).toBeLessThan(69_000)
        }
      }
      const cards = await pane($)
      expect(cards.some(s => s.includes(`data-nv="fight-${kind}"`)), `${kind}: the pane echo`).toBe(true)
      for (const s of cards) expect(chars(s), 'a card under the per-Svg cap').toBeLessThan(130_000)
    })
  }
}

test('nvidia fights (engine): the replays are NVIDIA\'s only; another skin has none of them', { timeoutMs: 60_000 }, async ($, on) => {
  base(on, { skin: 'the-boys' })
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  for (const kind of NV_FIGHTS) expect(String(((await $.command.run({ command: 'missioncontrol', args: `play ${kind}` } as never)) as { text?: string }).text)).not.toBe(`▶ ${kind}`)
})

test('nvidia fights (engine): at `often` the director draws a fight on the band when its slot comes; at `off`, none', { timeoutMs: 120_000 }, async ($, on) => {
  const clock = base(on, { skin: 'nvidia' })
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await work($)
  await clock.advance(100_000)
  setFightLevel('often')
  const s = NV_DIR.next(NOW + 100_000, { working: true }, 'fight') as { id: string; startAt: number }
  setFightLevel('rare')
  await $.command.run({ command: 'missioncontrol', args: 'fights often' } as never)
  await clock.advance(Math.max(0, s.startAt + 1_500 - (NOW + 100_000)))
  const kind = s.id.replace(/-b$/, '')
  expect((await band($, 1250)).includes(`data-nv="fight-${kind}"`), `${kind} drawn at its slot`).toBe(true)
  await $.command.run({ command: 'missioncontrol', args: 'fights off' } as never)
  expect((await band($, 1250)).includes(`data-nv="fight-${kind}"`), 'none at off').toBe(false)
})

test('nvidia fights: every fight is 9-12 s and holds the director for its whole length when replayed', () => {
  for (const kind of NV_FIGHTS) {
    expect(FIGHT_MS[kind]).toBeGreaterThanOrEqual(9_000)
    expect(FIGHT_MS[kind]).toBeLessThanOrEqual(12_000)
    expect(nvActOf(kind)?.ms).toBe(FIGHT_MS[kind])
  }
})

// ---------------------------------------------------------------- the set pieces and the roamers (nvidia-pieces.ts)
import { NV_PIECES, NV_ROAMERS, PIECE_MS, ROAM, clueOn } from './nvidia-pieces'
import { gateOk } from './nvidia-fights'

test('nvidia pieces: every set piece and roamer draws small (under 12 k a surface), no dupes, a reduced-motion rule', () => {
  for (const id of [...NV_PIECES, ...NV_ROAMERS]) {
    const a = nvActOf(id)
    expect(a, id).toBeTruthy()
    const outs = [
      a?.band?.({ W: 1247, H: 140, at: NOW + 1_000, start: NOW, m: 'keynote', surface: 'band', stage: ST[1250] as BandStage }) ?? '',
      a?.band?.({ W: 898, H: 140, at: NOW + 1_000, start: NOW, m: 'rtx', surface: 'band', stage: ST[900] as BandStage }) ?? '',
      a?.pane?.({ W: 480, H: 214, at: NOW + 1_000, start: NOW, m: 'keynote', surface: 'pane', card: 'task' }) ?? '',
      a?.pane?.({ W: 480, H: 150, at: NOW + 1_000, start: NOW, m: 'rtx', surface: 'pane', card: 'factory' }) ?? '',
    ]
    expect(outs.some(s => s.length > 500), `${id} draws somewhere`).toBe(true)
    for (const s of outs.filter(Boolean)) {
      expect(chars(s), id).toBeLessThan(12_000)
      const au = audit(`<svg xmlns="http://www.w3.org/2000/svg">${s}</svg>`)
      expect(au.dupes, id).toEqual([])
      expect(au.dupeIds, id).toEqual([])
      expect(s).toContain('prefers-reduced-motion')
    }
    // nothing on the band at 600 and under (no lane)
    expect(a?.band?.({ W: 601, H: 140, at: NOW + 1_000, start: NOW, m: 'keynote', surface: 'band', stage: ST[600] as BandStage }) ?? '').toBe('')
  }
  expect(Object.keys(PIECE_MS).length).toBe(8)
  expect(Object.keys(ROAM).length).toBe(10)
})

test('nvidia pieces: the calendar ones keep to their days (GTC March, shield January, JENSANITY 20 May-10 Jun, CHIMAEK Fridays)', () => {
  const at = (iso: string) => Date.parse(iso)
  expect(gateOk('gtc', at('2027-03-10T12:00:00'))).toBe(true)
  expect(gateOk('gtc', at('2027-04-10T12:00:00'))).toBe(false)
  expect(gateOk('ces', at('2027-01-08T12:00:00'))).toBe(true)
  expect(gateOk('ces', at('2027-02-08T12:00:00'))).toBe(false)
  expect(gateOk('computex', at('2027-05-25T12:00:00'))).toBe(true)
  expect(gateOk('computex', at('2027-06-09T12:00:00'))).toBe(true)
  expect(gateOk('computex', at('2027-06-20T12:00:00'))).toBe(false)
  expect(gateOk('chimaek', at('2026-11-27T19:00:00'))).toBe(true) // a Friday
  expect(gateOk('chimaek', at('2026-11-28T19:00:00'))).toBe(false)
  expect(gateOk('oven', at('2026-11-28T12:00:00'))).toBe(true)
})

test('nvidia pieces: each set piece at most once a day in its hours; roamers now and then, never during another act; the clues are rare', () => {
  const week = 7 * 86_400_000
  const plan = NV_DIR.plan(NOW, NOW + week, { working: false })
  for (const id of NV_PIECES) {
    const hits = plan.filter(s => s.id === id)
    expect(hits.length, id).toBeLessThanOrEqual(7)
  }
  expect(plan.filter(s => s.id === 'oven').length).toBeGreaterThanOrEqual(5)
  const roam = NV_DIR.plan(NOW, NOW + 8 * 3_600_000, { working: true }).filter(s => s.lane === 'roam')
  expect(roam.length).toBeGreaterThan(20)
  expect(roam.length).toBeLessThan(70)
  const all = NV_DIR.plan(NOW, NOW + week, { working: true })
  for (let i = 1; i < all.length; i++) expect((all[i] as { startAt: number }).startAt).toBeGreaterThanOrEqual((all[i - 1] as { endAt: number }).endAt)
  let h20 = 0
  for (let i = 0; i < 400; i++) if (clueOn('r-peek', NOW + i * 37_000)) h20++
  expect(h20).toBeGreaterThan(40)
  expect(h20).toBeLessThan(130)
})

test('nvidia pieces (engine): the set pieces and roamers replay by name on NVIDIA', { timeoutMs: 60_000 }, async ($, on) => {
  const clock = base(on, { skin: 'nvidia' })
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await work($)
  for (const name of ['opener', 'oven', 'inspection', 'night-market', 'chimaek', 'gtc', 'ces', 'computex', 'robot', 'peek', 'jacket', 'gamer', 'inspector', 'truck', 'spatula', 'coffee', 'rocket', 'wafer']) {
    expect(String(((await $.command.run({ command: 'missioncontrol', args: `play ${name}` } as never)) as { text?: string }).text), name).toBe(`▶ ${name}`)
    await clock.advance(13_000)
  }
  expect(String(((await $.command.run({ command: 'missioncontrol', args: 'play oven' } as never)) as { text?: string }).text)).toBe('▶ oven')
  await clock.advance(1_000)
  expect((await band($, 1250)).includes('data-nv="piece-oven"')).toBe(true)
})
