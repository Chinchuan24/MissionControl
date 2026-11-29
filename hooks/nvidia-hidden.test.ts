// NVIDIA phase 2B: the three hidden skins (THE BOOTH 1993, KITCHEN KEYNOTE, COMPLIANT EDITION), RTX ON's gloss and the pane's route
// events. Each hidden skin: its own unlock phrase on NVIDIA, its own way back (only while it is worn), its own secret flag and badge
// (independent of every other skin's), its own turn (pinned). RTX ON: glossier, cheap at rest, AA contrast. Pane routes: pinned to
// the feed's beats, along the header rule and the right gutter only.
import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import type { Engine } from 'claude-code/testing'
import { BLANK_CRED, SKIN_BADGES, anySecret, award, foundOf, secretFoundFor, withFound } from './extras'
import { contrast } from './invincible'
import { BOOTH, COMPLIANT, KITCHEN, RTX } from './nvidia'
import { NV_HIDDEN, NV_TURN_MS, nvHiddenAsk, resetNvTurn, setNvTurn, turnLayer } from './nvidia-turns'
import { capOverlay } from './nvidia-hidden'
import { bandGloss, paneGloss, rtxLayer } from './nvidia-rtx'
import { RULE_Y, paneRoute, paneRouteLayer } from './nvidia-panetrace'
import { nvFx, resetNv, setNvFeed } from './nvidia-show'
import { keynoteCard } from './nvidia-cards'
import { THEMES } from './themes'
import { CASTS } from './cast'
import { groupOf } from './skinslook'
import { audit, chars } from './stage/budget'
import type { BandStage } from './stage/keep'
import type { ExtraArgs } from './themes'

const NOW = Date.parse('2026-11-29T10:00:00Z')
const STAGE: BandStage = { x1: 794, keep: [[259, 39, 84, 22], [12, 88, 102, 21]], wide: { x2: 842, keep: [[1090, 34, 1247, 50], [1000, 79, 1247, 31], [793.9, 110, 1247, 24]] }, title: [61, 39, 192, 22], text: [[140, 90, 120, 16], [30, 112, 700, 16]] }

// ---------------------------------------------------------------- the palettes
test('nvidia hidden: every hidden look and RTX ON pass WCAG AA for text on their surfaces; filled pills use dark ink', () => {
  for (const [name, P] of [['booth', BOOTH], ['kitchen', KITCHEN], ['compliant', COMPLIANT], ['rtx', RTX]] as const) {
    for (const f of ['text', 'sub', 'muted', 'a', 'a2', 'done', 'warn', 'alert'] as const) for (const g of ['bg', 'tile', 'tile2'] as const) {
      expect(contrast(P[f], P[g]) ?? 0, `${name} ${f} on ${g}`).toBeGreaterThanOrEqual(4.5)
    }
    expect(contrast(P.ink, P.a) ?? 0, `${name} ink on accent`).toBeGreaterThanOrEqual(4.5)
  }
})

test('nvidia hidden: each is its own skin, cast, theme and parody card; distinct palettes', () => {
  for (const h of NV_HIDDEN) {
    const th = THEMES[h.cast as keyof typeof THEMES]
    expect(th, h.cast).toBeTruthy()
    expect(th.slimBand).toBe(true)
    expect(CASTS[h.cast]?.crew.length).toBe(3)
    expect(groupOf(h.cast, true)).toBe('parody')
    expect(h.id.startsWith('nv-')).toBe(true)
    expect(h.words.length).toBeGreaterThanOrEqual(4)
  }
  expect(new Set([BOOTH.a, KITCHEN.a, COMPLIANT.a, RTX.a]).size).toBe(4)
  expect(THEMES.nvcompliant.greeting).toBe('FILED.')
})

// ---------------------------------------------------------------- the phrases
test('nvidia hidden: unlock phrases act on NVIDIA only; each way back only on its own hidden skin; never a bare word', () => {
  expect(nvHiddenAsk('nvidia', 'founders booth')).toEqual({ from: 'nvidia', to: 'nv-booth' })
  expect(nvHiddenAsk('nvidia', 'Kitchen keynote, please')).toEqual({ from: 'nvidia', to: 'nv-kitchen' })
  expect(nvHiddenAsk('nvidia', 'compliant edition')).toEqual({ from: 'nvidia', to: 'nv-compliant' })
  expect(nvHiddenAsk('nvidia', 'H20 mode!')).toEqual({ from: 'nvidia', to: 'nv-compliant' })
  expect(nvHiddenAsk('nv-booth', 'check please')).toEqual({ from: 'nv-booth', to: 'nvidia' })
  expect(nvHiddenAsk('nv-kitchen', 'back to the stage')).toEqual({ from: 'nv-kitchen', to: 'nvidia' })
  expect(nvHiddenAsk('nv-compliant', 'license granted')).toEqual({ from: 'nv-compliant', to: 'nvidia' })
  // a way back only on its own skin; never on NVIDIA or another skin
  expect(nvHiddenAsk('nvidia', 'check please')).toBeUndefined()
  expect(nvHiddenAsk('nv-kitchen', 'license granted')).toBeUndefined()
  expect(nvHiddenAsk('nv-booth', 'back to the stage')).toBeUndefined()
  expect(nvHiddenAsk('the-boys', 'founders booth')).toBeUndefined()
  expect(nvHiddenAsk('default', 'kitchen keynote')).toBeUndefined()
  // a hidden look already worn: its own phrase does nothing; another's moves across
  expect(nvHiddenAsk('nv-booth', 'founders booth')).toBeUndefined()
  expect(nvHiddenAsk('nv-booth', 'kitchen keynote')).toEqual({ from: 'nv-booth', to: 'nv-kitchen' })
  // normal prompts never trip them (bare words, near misses)
  for (const p of ['booth', 'kitchen', 'keynote', 'compliant', 'the booth layout', 'h200 mode', 'compliance edition', 'licensed granted', 'check the kitchen code', 'refactor the keynote card', 'is it compliant? edit the tests', 'founders of the booth', 'mode h20x']) {
    expect(nvHiddenAsk('nvidia', p), p).toBeUndefined()
  }
})

// ---------------------------------------------------------------- the flags
test('nvidia hidden: each find sets its own flag only; no other skin\'s secret, badge or the shared one lights', () => {
  const ids = NV_HIDDEN.map(h => h.id)
  for (const id of ids) {
    const c = award(withFound(BLANK_CRED, id)).cred
    expect(c.found).toEqual([id])
    for (const other of [...ids, 'solidgold', 'noir', 'samurai', 'capricorn', 'invincible2', 'red-john', 'heisenberg', 'gene']) if (other !== id) expect(foundOf(c, other), `${id} -> ${other}`).toBe(false)
    expect(anySecret(c)).toBe(false)
    expect(secretFoundFor(c, 'edgerunners2')).toBe(false)
    expect(c.skinBadges).toEqual([id])
    expect(c.badges.includes('samurai')).toBe(false)
  }
  for (const h of NV_HIDDEN) expect(SKIN_BADGES.find(b => b.id === h.id)?.name).toBe(h.badge.name)
  // The Boys' own (by index) are untouched
  expect(SKIN_BADGES.slice(0, 3).map(b => b.id)).toEqual(['lateedition', 'solidgold', 'noir'])
})

// ---------------------------------------------------------------- the turns
test('nvidia hidden: each unlock turn is pinned and plays only in its own look; the way back plays on the look; a still frame', () => {
  for (const h of NV_HIDDEN) {
    setNvTurn('nvidia', h.id, NOW)
    const b = turnLayer(h.mode, { W: 1247, H: 140, at: NOW + 500, surface: 'band' })
    expect(b).toContain(`data-turn="${h.mode}"`)
    expect(turnLayer(h.mode, { W: 1247, H: 140, at: NOW + 1500, surface: 'band' })).toBe(b)
    expect(turnLayer('keynote', { W: 1247, H: 140, at: NOW + 500, surface: 'band' })).toBe('')
    expect(turnLayer(h.mode, { W: 1247, H: 140, at: NOW + NV_TURN_MS + 10, surface: 'band' })).toBe('')
    const p = turnLayer(h.mode, { W: 480, H: 200, at: NOW + 100, surface: 'pane', card: 'task' })
    expect(p).toContain('data-turn')
    expect(audit(b).dupes).toEqual([])
    expect(audit(p).dupes).toEqual([])
    expect(chars(b)).toBeLessThan(8_000 - 1_000)
    expect(b).toContain('prefers-reduced-motion')
    setNvTurn(h.id, 'nvidia', NOW)
    const back = turnLayer('rtx', { W: 1247, H: 140, at: NOW + 300, surface: 'band' })
    expect(back).toContain(`data-turn="back-${h.mode}"`)
    expect(turnLayer(h.mode, { W: 1247, H: 140, at: NOW + 300, surface: 'band' })).toBe('')
  }
  setNvTurn('nv-compliant', 'nvidia', NOW)
  expect(turnLayer('keynote', { W: 1247, H: 140, at: NOW + 300, surface: 'band', stage: STAGE })).toContain('GRANTED')
  setNvTurn('nv-booth', 'nvidia', NOW)
  expect(turnLayer('keynote', { W: 1247, H: 140, at: NOW + 300, surface: 'band', stage: STAGE })).toContain('CHECK, PLEASE.')
  // the title card stands only in a free rect of the task row: never over the title, the chip or a readout; none on a narrow band
  setNvTurn('nvidia', 'nv-booth', NOW)
  const card = turnLayer('booth', { W: 1247, H: 140, at: NOW + 900, surface: 'band', stage: STAGE })
  const plate = /<rect x="([\d.]+)" y="([\d.]+)" width="(\d+)" height="(\d+)" fill="#1E120C"/.exec(card)
  expect(plate, 'the title card is drawn at 1250').not.toBeNull()
  const [px0, py0, pw, ph] = [1, 2, 3, 4].map(i => Number((plate as RegExpExecArray)[i]))
  for (const h of [STAGE.title, ...STAGE.keep, ...(STAGE.text ?? []), ...(STAGE.wide?.keep ?? [])]) {
    const [x, y, w, hh] = h as [number, number, number, number]
    const meet = (px0 as number) < x + w && x < (px0 as number) + (pw as number) && (py0 as number) < y + hh && y < (py0 as number) + (ph as number)
    expect(meet, `the card meets ${h}`).toBe(false)
  }
  const narrow: BandStage = { x1: 245, keep: [[178, 39, 84, 22], [12, 88, 102, 21]], wide: { x2: 308, keep: [[308, 34, 601, 50], [245, 79, 601, 31], [296.9, 110, 601, 24]] }, title: [61, 39, 111, 22] }
  expect(turnLayer('booth', { W: 601, H: 140, at: NOW + 900, surface: 'band', stage: narrow })).not.toContain('THE BOOTH')
  resetNvTurn()
})

test('nvidia hidden: COMPLIANT EDITION lights 1 in 4 cores (3 of every 12), the rest covered', () => {
  const s = capOverlay(64, 1000)
  const covered = (s.match(/h3v11h-3z/g) ?? []).length
  const cols = covered / 0.75
  expect(Math.abs(covered / cols - 0.75)).toBeLessThan(0.01)
  expect(s).toContain('DISABLED FOR COMPLIANCE')
})

// ---------------------------------------------------------------- RTX ON's gloss
test('nvidia rtx: RTX ON draws a reflection, speculars and one stepped sweep; KEYNOTE draws none; cheap; stops under reduced motion', () => {
  resetNvTurn()
  const o: ExtraArgs = { W: 1247, H: 140, surface: 'band', at: NOW, ctxPct: 40, working: true, stage: STAGE }
  // the gloss alone (rtxLayer also carries the glitch bursts, nvidia-glitch.test.ts)
  const g = bandGloss({ W: 1247, H: 140, stage: STAGE })
  expect(rtxLayer('rtx', o)).toContain('data-nv="gloss"')
  expect(g).toContain('data-nv="reflection"')
  expect(g).toContain('data-nv="gloss"')
  expect(rtxLayer('keynote', o)).toBe('')
  expect(chars(g)).toBeLessThan(6_000)
  expect(audit(g).dupes).toEqual([])
  // every animation is stepped (no smooth loop at rest), and reduced motion stops it
  for (const m of g.matchAll(/animation:[^;}]+/g)) if (m[0] !== 'animation:none') expect(m[0]).toContain('steps(')
  expect(g).toContain('prefers-reduced-motion')
  expect(g).not.toMatch(/filter=|mix-blend/)
  // the sweep is clipped to the band's free rects, the rails and the die: never the readout column
  const clip = /<clipPath id="nvxcl">([\s\S]*?)<\/clipPath>/.exec(g)?.[1] ?? ''
  for (const r of clip.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g)) {
    const [x, y, w, h] = [1, 2, 3, 4].map(i => Number(r[i]))
    // the rails (4 px strips) run the band's width; the die's glass stops at the percent; every free rect left of the readouts
    if ((h as number) <= 4) continue
    if (y === 62) expect((x as number) + (w as number), 'the die stops at the percent').toBeLessThanOrEqual(1090)
    else expect((x as number) + (w as number), 'a free rect stays left of the readouts').toBeLessThanOrEqual(842)
  }
  const p = paneGloss({ W: 480, H: 220, card: 'task' })
  expect(chars(p), "a card's sheen: under 1.8 k (three cards: about 5 k of the pane's 220 k aim)").toBeLessThan(1_800)
  expect(rtxLayer('rtx', { W: 480, H: 220, surface: 'pane', at: NOW, ctxPct: 40, card: 'cred' })).toContain('data-nv="sheen"')
  expect(bandGloss({ W: 600, H: 140 })).toContain('nvxsw')
})

// ---------------------------------------------------------------- the pane's route events
test('nvidia pane routes: a beat sends a route along the header rule and down the right gutter, pinned; none without one', () => {
  resetNv()
  const o = (card: 'cred' | 'task' | 'log', at: number): ExtraArgs => ({ W: 480, H: 220, surface: 'pane', at, ctxPct: 40, card })
  expect(paneRouteLayer('keynote', o('task', NOW))).toBe('')
  nvFx('step', NOW)
  const a = paneRouteLayer('keynote', o('task', NOW + 200))
  expect(a).toContain('data-nv="route"')
  // pinned: a redraw inside the route draws the same source
  expect(paneRouteLayer('keynote', o('task', NOW + 1200))).toBe(a)
  // gone after it ends; YOUR SILICON does not hear a step
  expect(paneRouteLayer('keynote', o('task', NOW + 2_400))).toBe('')
  expect(paneRouteLayer('keynote', o('cred', NOW + 200))).toBe('')
  nvFx('done', NOW + 5_000)
  expect(paneRouteLayer('rtx', o('cred', NOW + 5_300))).toContain('data-k="done"')
  expect(paneRouteLayer('keynote', { ...o('task', NOW + 200), surface: 'band' })).toBe('')
  expect(chars(a)).toBeLessThan(2_500)
  expect(audit(a).dupes).toEqual([])
  // the geometry: horizontal only on the rule (y 26.5, under the title's baseline at 18), vertical only in the right gutter
  const r = paneRoute(480, 220, 'route', NOW)
  for (let i = 1; i < r.pts.length; i++) {
    const [x0, y0] = r.pts[i - 1] as [number, number]
    const [x1, y1] = r.pts[i] as [number, number]
    if (y0 === y1) expect(y0).toBe(RULE_Y)
    else if (x0 === x1) expect(x0).toBeGreaterThanOrEqual(480 - 10)
    else expect(Math.abs(x1 - x0)).toBe(Math.abs(y1 - y0))
  }
  resetNv()
})

// ---------------------------------------------------------------- through the engine
const toasts: string[] = []
const base = (on: On) => {
  const clock = mock.clock(on, { now: NOW })
  mock.env(on, { LANG: 'en_US.UTF-8' })
  mock.store(on)
  on('fs.exists', async () => ({ value: false }) as never)
  on('settings.read', async () => ({ value: {} }) as never)
  on('tool.register', async () => ({ value: undefined }) as never)
  on('command.register', async () => ({ value: undefined }) as never)
  on('command.run', async () => ({ text: '' }) as never)
  on('ui.open', async () => ({ value: { isPlaced: true } }) as never)
  on('ui.panes', async () => ({ value: [] }) as never)
  on('ui.toast', async (_$, e) => { toasts.push(String((e as { text?: string }).text ?? '')); return { value: undefined } as never })
  on('audio.play', async () => ({ value: undefined }) as never)
  on('tool.call', async () => ({ result: 'ok' }) as never)
  on('turn.complete', async () => ({ text: '' }) as never)
  on('prompt.submit', async (_$, e) => ({ text: (e as { text: string }).text }) as never)
  let n = 0
  on('agent.spawn', () => ({ model: 'claude-opus-5-5', agentId: `a${++n}` }) as never)
  on('session.usage', async () => ({ value: { startedAt: 0, context: { window: 1_000_000, tokens: 400_000 }, rateLimits: [], cost: { usd: 3.21 } } }) as never)
  on('session.start', async () => ({ cwd: '/repo' }) as never)
  return clock
}
const bandSvg = async ($: Engine, cols = 173): Promise<string> => {
  const ui = await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: true, maxRows: 14, bodyColumns: cols } as never })
  const svg = (await ui.findAll({ type: 'Svg' })).map(el => String(el.props.source))[0] ?? ''
  await ui.unmount()
  return svg
}
const paneSvg = async ($: Engine): Promise<string> => {
  const ui = await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'Pane', requestId: 'crab-agents', props: { title: '', isFocused: false, bodyColumns: 100, placement: 'dock', scroll: { offset: 0, bodyRows: 60 }, view: {} } as never })
  const svg = (await ui.findAll({ type: 'Svg' })).map(el => String(el.props.source)).join('')
  await ui.unmount()
  return svg
}
const say = ($: Engine, text: string) => $.prompt.submit({ text, cursor: 0 } as never)

test('nvidia hidden (engine): each phrase puts its look on with its turn, finds its own flag only, and its way back returns', { timeoutMs: 120_000 }, async ($, on) => {
  const clock = base(on)
  toasts.length = 0
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await $.command.run({ command: 'skin', args: 'nvidia' } as never)
  await clock.advance(5_000)
  // a way-back phrase on NVIDIA does nothing
  await say($, 'check please')
  await clock.advance(500)
  expect(await bandSvg($)).not.toContain('data-turn')
  const steps: [string, string, string, string][] = [['founders booth', 'booth', 'check please', 'CHECK, PLEASE.'], ['kitchen keynote', 'kitchen', 'back to the stage', 'BACK TO THE STAGE'], ['h20 mode', 'compliant', 'license granted', 'GRANTED']]
  const found: string[] = []
  for (const [unlock, mode, back, backWord] of steps) {
    toasts.length = 0
    await say($, unlock)
    await clock.advance(400)
    const b = await bandSvg($)
    expect(b, `${mode}: its turn`).toContain(`data-turn="${mode}"`)
    expect(b).toContain(`data-nv="decor"`)
    expect(toasts.join('\n'), `${mode}: its badge`).toContain('Badge unlocked')
    found.push(mode)
    // its own die lit on YOUR SILICON, the others still veiled
    await clock.advance(3_000)
    const p = await paneSvg($)
    const dies = [...(/<g data-h="dies"[^>]*>([\s\S]*?)<\/g><\/g>(?!<g><title>)/.exec(p)?.[0] ?? '').matchAll(/<title>([^<]*)<\/title>/g)].map(m => m[1] as string)
    expect(dies.length, 'three hidden dies').toBe(3)
    expect(dies.filter(d => d !== 'A hidden die. Keep exploring.').length, `${mode}: lit dies`).toBe(found.length)
    // COMPLIANT EDITION: the tag, no routes; the others keep ROUTING
    const settled = await bandSvg($)
    if (mode === 'compliant') {
      expect(settled).toContain('PERFORMANCE CAPPED FOR COMPLIANCE')
      expect(settled).not.toContain('data-nv="trace"')
      expect(settled).toContain('data-nv="capped"')
    }
    expect(chars(settled), `${mode}: band budget`).toBeLessThan(70_000 - 1_000)
    // the way back
    await say($, back)
    await clock.advance(300)
    const r = await bandSvg($)
    expect(r, `${mode}: the way back`).toContain(backWord)
    expect(r).not.toContain(`data-nv="decor"`)
    await clock.advance(3_000)
  }
  // the replay of an unlock turn while it is worn
  await say($, 'founders booth')
  await clock.advance(4_000)
  expect(await bandSvg($)).not.toContain('data-turn')
  expect(String(((await $.command.run({ command: 'missioncontrol', args: 'play booth' } as never)) as { text?: string }).text)).toBe('▶ booth')
  await clock.advance(300)
  expect(await bandSvg($)).toContain('data-turn="booth"')
})

test('nvidia rtx (engine): RTX ON\'s band and pane carry the gloss and stay under budget; KEYNOTE has none', { timeoutMs: 60_000 }, async ($, on) => {
  const clock = base(on)
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await $.command.run({ command: 'skin', args: 'nvidia' } as never)
  await say($, 'Integrate wave 2 of the overnight migration')
  for (const [i, d] of ['Lead: run it', 'Researcher: map the API', 'Engineer: wire it', 'Tester: break it'].entries()) await $.agent.spawn({ tool_use_id: `t${i}`, prompt: 'p', description: d, subagentType: 'general-purpose', provider: 'engine', parentModel: 'x', background: false, fork: false } as never)
  await clock.advance(5_000)
  const k = await bandSvg($)
  expect(k).not.toContain('data-nv="gloss"')
  await say($, 'rtx on')
  await clock.advance(5_000)
  for (const cols of [66, 86, 106, 126, 173]) {
    const r = await bandSvg($, cols)
    expect(r, `${cols}`).toContain('data-nv="gloss"')
    expect(chars(r), `${cols}: band budget`).toBeLessThan(70_000 - 1_000)
    expect(audit(r).dupes).toEqual([])
  }
  const p = await paneSvg($)
  expect(p).toContain('data-nv="sheen"')
})

test('nvidia hidden (engine): one job of 10+ min on NVIDIA finds KITCHEN KEYNOTE (a toast says how to wear it), once; a short job does not', { timeoutMs: 60_000 }, async ($, on) => {
  const clock = base(on)
  on('classic.Stop', async () => ({}) as never)
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await $.command.run({ command: 'skin', args: 'nvidia' } as never)
  const job = async (min: number): Promise<string[]> => {
    toasts.length = 0
    await say($, 'Integrate wave 2 of the overnight migration')
    await clock.advance(min * 60_000)
    await $.turn.complete({ reason: 'answer', answer: 'done', text: 'done' } as never)
    await $.classic.Stop({ stop_hook_active: false, background_tasks: [], session_crons: [] } as never)
    await clock.advance(2_000)
    return toasts.filter(t => /KITCHEN KEYNOTE found/.test(t))
  }
  expect(await job(4), 'a 4-minute job').toEqual([])
  expect((await job(11)).length, 'an 11-minute job').toBe(1)
  // the skin stays NVIDIA (it never switches by itself), and the find is once
  expect(await bandSvg($)).not.toContain('data-nv="decor"')
  expect(await job(12), 'found already').toEqual([])
})

test('nvidia hidden: COMPLIANT EDITION, the quiet one, keeps its KEYNOTE crawl still; the look\'s own crawl moves', () => {
  setNvFeed({ at: NOW, ctxPct: 40, totalUsd: 1.23, inFlight: 2 })
  expect(keynoteCard(480, 'Ship it', true, 2, 5, [], 'compliant')).not.toContain('class="nvcr"')
  expect(keynoteCard(480, 'Ship it', true, 2, 5, [], 'keynote')).toContain('class="nvcr"')
})
