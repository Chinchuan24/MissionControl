import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import { readouts, meets } from './stage/keep'
import type { Rect } from './stage/keep'
import { audit } from './stage/budget'
import { DIN, MONO, dinW, monoW, sansW } from './nvidia'
import { detour, detourRects, routeAlong, routeChance, routePlan, segBox, traceSegs } from './nvidia-trace'
import { R1, R2 } from './nvidia'

// ROUTING never crosses a number, a label or a chip (nvidia-look.md §3.6): at every band-fit width (about 450, 600, 750, 900 and
// 1250 px), both modes, quiet and busy, at 40%, 87% and 96% context, over many sampled moments (ambient routes, spawn routes, the
// BUS SATURATED burst, a replayed route), every route, packet and pad segment (its stroke plus 2 px) is boxed up and checked
// against every text drawn on the band, the readouts (keep.ts, generous widths) and the step pips.
const NOW = Date.parse('2026-11-29T10:00:00Z')
const COLS = [66, 86, 106, 126, 173]
type Store = Record<string, unknown>

const base = (on: On, store: Store, ctxTokens: number) => {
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
  on('session.usage', async () => ({ value: { startedAt: 0, context: { window: 1_000_000, tokens: ctxTokens }, rateLimits: [{ kind: 'five_hour', percentUsed: 60, resetsAt: '2026-11-29T13:30:00Z' }], cost: { usd: 3.21 } } }) as never)
  on('session.start', async () => ({ cwd: '/repo' }) as never)
  return clock
}
const spawn = ($: Engine, d: string, i: number) => $.agent.spawn({ tool_use_id: `t${i}`, prompt: 'p', description: d, subagentType: 'general-purpose', provider: 'engine', parentModel: 'x', background: false, fork: false } as never)
const bandAt = async ($: Engine, cols: number): Promise<string> => {
  const ui = await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: true, maxRows: 14, bodyColumns: cols } as never })
  const svg = (await ui.findAll({ type: 'Svg' })).map(el => String(el.props.source))[0] ?? ''
  await ui.unmount()
  return svg
}

// Every text on the band as a box (its own font's width model; translate()d groups and <defs>/<title> left out, as band fit does).
const textBoxes = (svg: string): { r: Rect; s: string }[] => {
  const out: { r: Rect; s: string }[] = []
  const body = svg.replace(/<defs>[\s\S]*?<\/defs>/g, '').replace(/<title>[\s\S]*?<\/title>/g, '')
  for (const m of body.matchAll(/<text\b([^>]*)>([\s\S]*?)<\/text>/g)) {
    const a = m[1] as string
    const s = (m[2] as string).replace(/<[^>]+>/g, '').replace(/&[a-z#0-9]+;/g, 'x').trim()
    const n = (k: string) => Number(new RegExp(`\\s${k}="([-\\d.]+)"`).exec(a)?.[1])
    const x = n('x')
    const y = n('y')
    if (!s || !Number.isFinite(x) || !Number.isFinite(y)) continue
    const size = Number(/font-size="([\d.]+)"/.exec(a)?.[1] ?? 12)
    const ls = Number(/letter-spacing="([-\d.]+)"/.exec(a)?.[1] ?? 0)
    const fam = /font-family="([^"]*)"/.exec(a)?.[1] ?? ''
    const w = fam === DIN || /DIN/.test(fam) ? dinW(s, size, ls) : fam === MONO || /Mono/.test(fam) ? monoW(s, size, ls) : sansW(s, size, ls, /font-weight="(7|8|9)00"/.test(a))
    const anchor = /text-anchor="(\w+)"/.exec(a)?.[1]
    const l = anchor === 'end' ? x - w : anchor === 'middle' ? x - w / 2 : x
    out.push({ r: [l, y - size * 0.75, w, size * 0.95], s })
  }
  return out
}
const pips = (svg: string): Rect[] => (/data-nv="die"/.test(svg) ? Array.from({ length: 8 }, (_, i) => [22 + i * 13, 96, 6, 6] as Rect) : [])
const clashes = (svg: string): string[] => {
  const segs = traceSegs(svg)
  const boxes = [...textBoxes(svg), ...readouts(svg).map(r => ({ r, s: 'readout' })), ...pips(svg).map(r => ({ r, s: 'pip' }))]
  const out: string[] = []
  for (const g of segs) {
    const b = segBox(g, 2)
    for (const t of boxes) if (meets(b, t.r)) out.push(`${g.what} [${b.map(v => Math.round(v)).join(',')}] meets "${t.s}" [${t.r.map(v => Math.round(v)).join(',')}]`)
  }
  return out
}

// The plan is stateless and seeded: the same clock gives the same routes; the chances follow the state and the mode.
test('nvidia trace: the ambient plan is seeded and rare (about one in 2.5 min working, 10 min at rest; RTX ON 1.5x)', () => {
  const day = 86_400_000
  const work = routePlan(NOW, NOW + day, routeChance(true, 40, 'keynote')).length
  const rest = routePlan(NOW, NOW + day, routeChance(false, 40, 'keynote')).length
  const rtx = routePlan(NOW, NOW + day, routeChance(true, 40, 'rtx')).length
  expect(work).toBeGreaterThan(400)
  expect(work).toBeLessThan(800)
  expect(rest).toBeGreaterThan(90)
  expect(rest).toBeLessThan(200)
  expect(rtx).toBeGreaterThan(work)
  expect(routePlan(NOW, NOW + day, 0.2)).toEqual(routePlan(NOW, NOW + day, 0.2))
})
test('nvidia trace: a detour leaves the rail at 45°, stays inside its free rect and rejoins; routes only run on rails between detours', () => {
  const r: Rect = [400, 35, 200, 25]
  const d = detour(R1, r)
  expect(d).toBeTruthy()
  const [a, b, c, e] = d as [number, number][]
  expect(a?.[1]).toBe(R1)
  expect(e?.[1]).toBe(R1)
  expect(Math.abs(Math.abs((b?.[0] ?? 0) - (a?.[0] ?? 0)) - Math.abs((b?.[1] ?? 0) - R1)) < 1e-6).toBe(true)
  expect(b?.[1]).toBe(c?.[1])
  expect(detour(R2, [400, 35, 200, 25])).toBe(undefined)
  const pts = routeAlong(R1, 20, 1000, [r], 2, 's')
  expect(pts.length).toBe(6)
  for (const p of pts) expect(p[1] === R1 || (p[0] >= r[0] && p[0] <= r[0] + r[2] && p[1] >= r[1] && p[1] <= r[1] + r[3])).toBe(true)
  const stage = { x1: 700, keep: [[180, 39, 70, 22]] as Rect[], wide: { x2: 900, keep: [[640, 34, 1250, 50], [800, 79, 1250, 31], [700, 110, 1250, 24]] as Rect[] }, title: [61, 39, 120, 22] as Rect, text: [[262, 43, 120, 14]] as Rect[] }
  for (const q of detourRects(1250, 140, stage)) expect(q[0] + q[2] <= 900).toBe(true)
  void R2
})

const CASES: [string, Store, number, boolean][] = [
  ['KEYNOTE busy 40%', { skin: 'nvidia' }, 400_000, true],
  ['RTX ON busy 87%', { skin: 'nvidia', nvMode: 'rtx' }, 870_000, true],
  ['KEYNOTE quiet 96%', { skin: 'nvidia' }, 960_000, false],
  ['RTX ON quiet 40%', { skin: 'nvidia', nvMode: 'rtx' }, 400_000, false],
]
for (const [label, store, tokens, busy] of CASES)
  test(`nvidia trace keep-out: ${label}: no route, packet or pad meets a text, a readout or a pip at any band-fit width`, { timeoutMs: 120_000 }, async ($, on) => {
    const clock = base(on, store, tokens)
    await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
    await $.prompt.submit({ text: busy ? 'Integrate wave 2 of the overnight migration across every service' : 'tidy the docs', cursor: 0 } as never)
    // @ts-ignore TS2589: the plugin's tool-name types are deep
    await $.tool.call({ tool: 'mcp__crab-progress__progress', title: busy ? 'Integrate wave 2 of the overnight migration' : 'Tidy the docs', total: 6, done: 2, phase: 'delegate', tasks: [{ title: 'Lead: run it', tier: 'fable' }, { title: 'Researcher: map the API', tier: 'medium' }] } as never).catch(() => undefined)
    const found: string[] = []
    let drawn = 0
    let routes = 0
    if (busy) for (const [i, d] of ['Lead: run it', 'Researcher: map the API', 'Engineer: wire the parser', 'Tester: break it', 'Writer: the notes'].entries()) await spawn($, d, i)
    for (let k = 0; k < 14; k++) {
      // a replayed route now and then (the whole width of R1, with detours), then the clock moves on through the ambient plan
      if (k % 4 === 1) await $.command.run({ command: 'missioncontrol', args: 'play route' } as never).catch(() => undefined)
      await clock.advance(k % 4 === 1 ? 900 : 41_000)
      if (busy && k === 6) await $.tool.call({ tool: 'mcp__crab-progress__progress', title: 'Integrate wave 2 of the overnight migration', total: 6, done: 3, phase: 'delegate' } as never).catch(() => undefined)
      for (const cols of COLS) {
        const svg = await bandAt($, cols)
        const segs = traceSegs(svg)
        if (segs.length) drawn++
        routes += (svg.match(/data-nv="route"/g) ?? []).length
        found.push(...clashes(svg).map(c => `${cols} cols @${k}: ${c}`))
        if (k === 0) expect(audit(svg).dupes).toEqual([])
      }
    }
    // the test is never vacuous: traces were drawn at most moments, and real route events among them
    expect(drawn).toBeGreaterThan(busy ? 50 : 10)
    expect(routes).toBeGreaterThan(10)
    expect(found.slice(0, 12)).toEqual([])
  })
test('nvidia trace keep-out: the measure sees a clash when there is one (a bus across a title, a packet over a percent)', () => {
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="140"><text x="100" y="54" font-size="15">Title 1</text><text x="300" y="73" font-size="13">40%</text><path data-nvt="route" d="M90 50H200" stroke-width="6.5"/><path data-nvt="packet" d="M306 60V90" stroke-width="1.8"/><path data-nvt="route" d="M14 32.5H380" stroke-width="6.5"/></svg>'
  const c = clashes(svg)
  expect(c.some(x => x.includes('"Title 1"'))).toBe(true)
  expect(c.some(x => x.includes('"40%"'))).toBe(true)
  expect(c.some(x => x.includes('[9,28'))).toBe(false)
})
