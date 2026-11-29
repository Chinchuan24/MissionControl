// NVIDIA phase 2B: the GPU glitch (nvidia-glitch.ts) and the bolder ROUTING. Bursts are seeded per slot, pinned, more often in
// RTX ON and as the context rises, rare at rest; hushed while an act owns the band; off on the hidden looks (COMPLIANT included);
// every burst stands in a free rect, on the board's edge or over the presenter's box (never over a number, label or chip, at the
// five band-fit widths); hidden under reduced motion; no filters; inside the band's budget.
import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import { GLITCH_AHEAD, bandGlitch, glitchChance, glitchPlan, paneGlitch, startSurge } from './nvidia-glitch'
import { hiddenExtras } from './nvidia-hidden'
import { routeSvg } from './nvidia-trace'
import { bandGloss } from './nvidia-rtx'
import { resetNv, setNvTyped } from './nvidia-show'
import { audit, chars } from './stage/budget'
import { meets, readouts, wordsOf } from './stage/keep'
import type { BandStage, Rect } from './stage/keep'
import type { ExtraArgs } from './themes'

const NOW = Date.parse('2026-11-29T10:00:00Z')
const DAY = 86_400_000
const STAGE: BandStage = { x1: 794, keep: [[259, 39, 84, 22], [12, 88, 102, 21]], wide: { x2: 842, keep: [[1090, 34, 1247, 50], [1000, 79, 1247, 31], [793.9, 110, 1247, 24]] }, title: [61, 39, 192, 22], text: [[140, 90, 120, 16], [30, 112, 700, 16]] }
const band = (at: number, o: Partial<ExtraArgs> = {}): ExtraArgs => ({ W: 1247, H: 140, surface: 'band', at, ctxPct: 40, working: true, stage: STAGE, ...o })
const rectsOf = (svg: string): Rect[] => [...svg.matchAll(/<rect x="([-\d.]+)" y="([-\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)].map(m => [1, 2, 3, 4].map(i => Number(m[i])) as Rect)
const groups = (svg: string): string[] => [...svg.matchAll(/<g data-nv="glitch" data-k="\w+" style="--g:[^"]+">[\s\S]*?<\/g><\/g>(?=<g data-nv="glitch"|<\/g>$|$)/g)].map(m => m[0])

test('nvidia glitch: the plan is seeded and stateless; RTX ON and a hot context come more often; rare at rest', () => {
  const n = (w: boolean, c: number, m: 'keynote' | 'rtx') => glitchPlan(NOW, NOW + DAY, glitchChance(w, c, m)).length
  expect(glitchPlan(NOW, NOW + DAY, 0.3)).toEqual(glitchPlan(NOW, NOW + DAY, 0.3))
  // working: about one in 7 s (KEYNOTE) and one in 4.6 s (RTX ON); at rest about one in 33 s and 19 s (the review doubled them)
  expect(n(true, 40, 'keynote')).toBeGreaterThan(10_500)
  expect(n(true, 40, 'keynote')).toBeLessThan(13_800)
  expect(n(true, 40, 'rtx')).toBeGreaterThan(n(true, 40, 'keynote') * 1.4)
  expect(n(false, 40, 'keynote')).toBeLessThan(3_400)
  expect(n(false, 40, 'keynote')).toBeLessThan(n(true, 40, 'keynote') / 3)
  expect(n(true, 90, 'keynote')).toBeGreaterThan(n(true, 40, 'keynote'))
  expect(n(true, 97, 'keynote')).toBeGreaterThan(n(true, 90, 'keynote'))
  // RTX ON at a hot context is at the cap already (0.9 a slot)
  expect(n(true, 97, 'rtx')).toBeGreaterThanOrEqual(n(true, 90, 'rtx'))
  // every burst is short (0.3-0.5 s) and bursts never start closer than one per 3 s slot
  const p = glitchPlan(NOW, NOW + 3_600_000, 0.9)
  for (let i = 1; i < p.length; i++) expect((p[i] as { start: number }).start - (p[i - 1] as { start: number }).start).toBeGreaterThan(700)
})

test('nvidia glitch: each burst is pinned (a redraw draws the same burst), stands clear of every word, readout and chip', () => {
  resetNv()
  let seen = 0
  const kinds = new Set<string>()
  for (let k = 0; k < 40; k++) {
    const at = NOW + k * 37_000
    const a = bandGlitch('rtx', band(at, { ctxPct: 90 }))
    const b = bandGlitch('rtx', band(at + 400, { ctxPct: 90 }))
    for (const g of groups(a)) {
      seen++
      kinds.add(/data-k="(\w+)"/.exec(g)?.[1] ?? '')
      // the same burst (pinned to its start) is in the later draw too, unless it ended before it
      const start = /--g:(@@T\d+@@)/.exec(g)?.[1] as string
      if (Number(start.slice(3, -2)) > at + 1000) expect(b.includes(g), 'pinned').toBe(true)
      for (const r of rectsOf(g)) {
        // the board's edges and the presenter's box are free; elsewhere, never a word, a readout or a chip
        if (r[1] < 4 || r[1] > 135) continue
        if (r[0] >= 19 && r[0] + r[2] <= 61 && r[1] >= 35) continue
        for (const h of wordsOf(STAGE)) expect(meets(r, h), `${g.slice(0, 60)} ${r} meets ${h}`).toBe(false)
      }
    }
    expect(audit(a).dupes).toEqual([])
  }
  expect(seen).toBeGreaterThan(40)
  expect(kinds.size).toBeGreaterThanOrEqual(5)
})

test('nvidia glitch: hushed while an act owns the band; off on the hidden looks; no filters; hidden under reduced motion; cheap', () => {
  resetNv()
  // an act owns the band from T for 6 s: no burst starts inside it
  const T = NOW + 5 * 60_000
  setNvTyped('nv-test-act', T)
  const s = bandGlitch('rtx', band(T - 500, { ctxPct: 97 }))
  for (const g of groups(s)) {
    const at = Number(/--g:@@T(\d+)@@/.exec(g)?.[1])
    expect(at >= T && at < T + 5_500, `a burst at ${at - T} ms inside the act`).toBe(false)
  }
  resetNv()
  // the hidden looks draw none (COMPLIANT EDITION included); a party draws none
  for (const m of ['booth', 'kitchen', 'compliant'] as const) {
    expect(bandGlitch(m, band(NOW, { ctxPct: 97 }))).toBe('')
    expect(hiddenExtras(m)(band(NOW, { ctxPct: 97 }))).not.toContain('data-nv="glitches"')
  }
  expect(bandGlitch('rtx', band(NOW, { party: true }))).toBe('')
  // the worst case (RTX ON, 97%, working): cheap, clean, no filters, every loop finite, hidden under reduced motion
  let worst = 0
  for (let k = 0; k < 30; k++) {
    const g = bandGlitch('rtx', band(NOW + k * 41_000, { ctxPct: 97 }))
    worst = Math.max(worst, chars(g))
    if (!g) continue
    expect(g).not.toMatch(/filter|mix-blend|infinite/)
    expect(g).toContain('@media (prefers-reduced-motion: reduce){.nvGf,.nvGs{animation:none;display:none}}')
  }
  expect(worst, 'the band glitch stays under 7 k (at most 4 bursts drawn ahead)').toBeLessThan(7_000)
  expect(GLITCH_AHEAD).toBe(24_000)
})

test('nvidia rtx: while an act owns the band the gloss goes lite (no reflection, no sweep): room for a fight', () => {
  const full = bandGloss({ W: 1247, H: 140, stage: STAGE })
  const lite = bandGloss({ W: 1247, H: 140, stage: STAGE, lite: true })
  expect(lite).not.toContain('data-nv="reflection"')
  expect(lite).not.toContain('nvxsw')
  expect(chars(full) - chars(lite)).toBeGreaterThan(2_500)
})

test('nvidia glitch: a pane card glitches on its frame only (the header row\'s middle, the rule\'s channel, the edges)', () => {
  resetNv()
  let seen = 0
  for (let k = 0; k < 60; k++) {
    for (const card of ['cred', 'task', 'log'] as const) {
      const g = paneGlitch('rtx', { W: 480, H: 220, surface: 'pane', at: NOW + k * 41_000, ctxPct: 90, working: true, card })
      if (!g) continue
      seen++
      expect(chars(g), 'a card glitch: at most 2 bursts, under 3.5 k').toBeLessThan(3_500)
      for (const r of rectsOf(g)) expect(r[1] + r[3] <= 31.5 || r[0] + r[2] <= 3.5, `${card} ${r}`).toBe(true)
      // the header's middle: right of the card's title, left of its right label
      for (const r of rectsOf(g)) if (r[1] >= 4 && r[1] < 20) expect(r[0] >= 140 && r[0] + r[2] <= 480 - 140).toBe(true)
    }
  }
  expect(seen).toBeGreaterThan(5)
  expect(paneGlitch('compliant', { W: 480, H: 220, surface: 'pane', at: NOW, ctxPct: 90, card: 'task' })).toBe('')
})

test('nvidia ROUTING, bolder: the job-start surge runs both buses for 2.2 s; a route\'s turns get vias that flash with its head', () => {
  resetNv()
  const job = { at: NOW, n: 1 }
  const s = startSurge('keynote', band(NOW + 300, { job }))
  expect((s.match(/data-k="surge"/g) ?? []).length).toBe(2)
  expect(startSurge('keynote', band(NOW + 2_300, { job }))).toBe('')
  expect(startSurge('compliant', band(NOW + 300, { job }))).toBe('')
  const r = routeSvg({ id: 't', start: NOW, kind: 'ambient', hot: false, pts: [[20, 32.5], [100, 32.5], [110, 42.5], [200, 42.5], [210, 32.5], [400, 32.5]] }, 'rtx')
  expect((r.match(/class="nvRv"/g) ?? []).length).toBe(4)
  expect(r).toContain('stroke-width="8"')
  // each via flashes later than the one before it (the head passes them in order)
  const d = [...r.matchAll(/class="nvRv"[^>]*animation-delay:calc\(@@T\d+@@ \+ ([\d.]+)s\)/g)].map(m => Number(m[1]))
  expect(d).toEqual([...d].sort((a, b) => a - b))
})

// ---------------------------------------------------------------- on the real band, at the five band-fit widths
const COLS = [66, 86, 106, 126, 173]
const base = (on: On, ctxTokens: number) => {
  const clock = mock.clock(on, { now: NOW })
  mock.env(on, { LANG: 'en_US.UTF-8' })
  mock.store(on, { skin: 'nvidia', nvMode: 'rtx' })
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
  on('session.usage', async () => ({ value: { startedAt: 0, context: { window: 1_000_000, tokens: ctxTokens }, rateLimits: [{ kind: 'five_hour', percentUsed: 60, resetsAt: '2026-11-29T13:30:00Z' }], cost: { usd: 3.21 } } }) as never)
  on('session.start', async () => ({ cwd: '/repo' }) as never)
  return clock
}
const bandAt = async ($: Engine, cols: number): Promise<string> => {
  const ui = await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: true, maxRows: 14, bodyColumns: cols } as never })
  const svg = (await ui.findAll({ type: 'Svg' })).map(el => String(el.props.source))[0] ?? ''
  await ui.unmount()
  return svg
}
// Every text on the band, generously (0.66 em a glyph), with <defs>/<title> left out.
const texts = (svg: string): Rect[] => {
  const body = svg.replace(/<defs>[\s\S]*?<\/defs>/g, '').replace(/<title>[\s\S]*?<\/title>/g, '').replace(/<g data-nv="glitch"[\s\S]*?<\/g><\/g>/g, '')
  const out: Rect[] = []
  for (const m of body.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1] as string
    const s = (m[2] as string).replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim()
    const x = Number(/\sx="([-\d.]+)"/.exec(a)?.[1])
    const y = Number(/\sy="([-\d.]+)"/.exec(a)?.[1])
    if (!s || !Number.isFinite(x) || !Number.isFinite(y)) continue
    const size = Number(/font-size="([\d.]+)"/.exec(a)?.[1] ?? 12)
    if (size < 9) continue
    const w = s.length * size * 0.66
    const anchor = /text-anchor="(\w+)"/.exec(a)?.[1]
    out.push([anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x, y - size * 0.8, w, size])
  }
  return out
}
test('nvidia glitch keep-out: RTX ON busy at 87%: no burst meets a text, a readout or a chip at any band-fit width', { timeoutMs: 120_000 }, async ($, on) => {
  const clock = base(on, 870_000)
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await $.prompt.submit({ text: 'Integrate wave 2 of the overnight migration across every service', cursor: 0 } as never)
  // @ts-ignore TS2589: the plugin's tool-name types are deep
  await $.tool.call({ tool: 'mcp__crab-progress__progress', title: 'Integrate wave 2 of the overnight migration', total: 6, done: 2, phase: 'delegate', tasks: [{ title: 'Lead: run it', tier: 'fable' }, { title: 'Researcher: map the API', tier: 'medium' }] } as never).catch(() => undefined)
  for (const [i, d] of ['Lead: run it', 'Researcher: map the API', 'Engineer: wire the parser', 'Tester: break it'].entries()) await $.agent.spawn({ tool_use_id: `t${i}`, prompt: 'p', description: d, subagentType: 'general-purpose', provider: 'engine', parentModel: 'x', background: false, fork: false } as never)
  const found: string[] = []
  let bursts = 0
  for (let k = 0; k < 8; k++) {
    await clock.advance(43_000)
    for (const cols of COLS) {
      const svg = await bandAt($, cols)
      const boxes = [...texts(svg), ...readouts(svg)]
      for (const g of svg.match(/<g data-nv="glitch"[\s\S]*?<\/g><\/g>/g) ?? []) {
        bursts++
        const kind = /data-k="(\w+)"/.exec(g)?.[1]
        if (kind === 'framegen') continue // over the presenter's box (no text there)
        for (const r of rectsOf(g)) for (const t of boxes) if (meets(r, t)) found.push(`${cols} cols @${k}: ${kind} ${r.map(Math.round)} meets ${t.map(Math.round)}`)
      }
      // the glitch's own share: with no act drawn the band stays 1 k under 70 k; with one drawn, no burst and no surge at all
      if (/data-nv="fight|<!--dl-->/.test(svg)) expect(svg.includes('data-nv="glitches"'), `${cols}: an act has the room`).toBe(false)
      else expect(chars(svg), `${cols}: the band stays 1 k under 70 k`).toBeLessThan(69_000)
    }
  }
  expect(bursts).toBeGreaterThan(20)
  expect(found.slice(0, 10)).toEqual([])
})
