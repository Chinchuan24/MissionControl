import type { On } from 'claude-code'
import { expect, mock, test } from 'claude-code/testing'
import { THEMES } from './themes'
import { CASTS } from './cast'
import { contrast } from './invincible'
import { BAND_H, CSS, DISCLAIMER, KEYNOTE, RTX, ARCHS, archOf, chip, colX, colsIn, die, ep, epW, figure, foot, name, rankOf, slideAt, ticker } from './nvidia'
import { RTX_RE, nvFeed, noteNv, resetNv, rtxWord, setNvFeed, setNvModeState, setNvTyped } from './nvidia-show'
import { BADGES, capLine, credCard, factoryCard, keynoteCard, postStrip, profilerCard, turnDue } from './nvidia-cards'
import { BANNED_BARE, LOOK_PLAY_NAMES, NV_SECRETS, fireNvTyped, matchNvTyped, nvSecret, phraseRe, registerNvAct, registerNvTrigger, resetNvEggs } from './nvidia-eggs'
import { NV_HIDDEN_IDS } from './nvidia-turns'
import { cheerAct, swapLayer } from './nvidia-theme'
import { switchFlavour } from './switch-flavours'
import { TRACE_CSS } from './nvidia-trace'
import { groupOf, skinTagline, GROUP_TITLE, GROUP_TAGLINE, SKIN_GROUPS } from './skinslook'
import { audit, BUDGET, chars } from './stage/budget'
import { playsOf } from './stage/replay'
import { BLANK_CRED } from './extras'

const NOW = Date.parse('2026-11-29T10:00:00Z')

// ---------------------------------------------------------------- the theme and its two modes
test('nvidia: KEYNOTE and RTX ON are two theme entries of one skin, with the cast and the parody group', () => {
  expect(THEMES.nvidia.slimBand).toBe(true)
  expect(THEMES.nvidia2.slimBand).toBe(true)
  expect(THEMES.nvidia.slim?.h).toBe(BAND_H)
  expect(THEMES.nvidia.greeting).toContain('keynote')
  expect(THEMES.nvidia2.greeting).toContain('RTX ON')
  expect(CASTS.nvidia?.bossName).toBe('Jensen')
  expect(CASTS.nvidia2?.crew.length).toBe(3)
  expect(groupOf('nvidia', true)).toBe('parody')
  expect(groupOf('nvidia2', true)).toBe('parody')
  expect(groupOf('nvidia', false)).toBe('yours')
  expect(SKIN_GROUPS).toEqual(['classics', 'tv', 'parody', 'city', 'yours'])
  expect(GROUP_TITLE.parody).toBe('Parodies')
  expect(GROUP_TAGLINE.parody).toBe('unofficial, not affiliated')
  expect(skinTagline('nvidia', '')).toBe('Unofficial parody: green silicon, black leather, RTX ON')
  expect(skinTagline('nvidia', '').length).toBeLessThanOrEqual(56)
})

// WCAG 2.x, unrounded.
const lum = (hex: string): number => {
  const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
  return 0.2126 * (c[0] as number) + 0.7152 * (c[1] as number) + 0.0722 * (c[2] as number)
}
const ratio = (a: string, b: string): number => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
test('nvidia: every text-on-surface pair passes WCAG AA (4.5:1) in both modes; filled pills use dark ink', () => {
  for (const P of [KEYNOTE, RTX]) {
    for (const fg of [P.text, P.sub, P.muted, P.a, P.a2, P.done, P.warn, P.alert, P.ray]) for (const bg of [P.bg, P.tile, P.tile2, P.track]) expect(ratio(fg, bg)).toBeGreaterThanOrEqual(4.5)
    expect(ratio(P.silk, P.bg)).toBeGreaterThanOrEqual(4.5)
    for (const fill of [P.a, P.done, P.warn, P.alert, P.gold]) expect(ratio(P.ink, fill)).toBeGreaterThanOrEqual(4.5)
    // white on green is not allowed: the pills use the dark ink
    expect(ratio('#FFFFFF', P.a)).toBeLessThan(4.5)
  }
  expect(contrast(KEYNOTE.text, KEYNOTE.tile)).toBeGreaterThan(17)
})

// ---------------------------------------------------------------- the mode switch: whole prompt only
const NORMAL = [
  'fix the rtx on/off toggle in settings', 'turn rtx on for the benchmark run please', 'rtx on is broken in the renderer', 'Add an "RTX on" badge to the store page',
  'why does rtx off crash the game?', 'write a test for rtx_on', 'rtx', 'rtx onboarding flow', 'rtx offline mode', 'set RTX ON=true in the env file and rerun',
  'can you check the gpu driver version', 'refactor the nvidia-smi parser', 'the keynote slides need a new layout', 'bump cuda to 12.4',
  'run the tests', 'Please review my PR', 'deploy to staging', 'what does this error mean: rtx on failed', 'rtx on rtx off', 'toggle rtx on',
  'rtx on, then rerun the profiler', 'the jacket component renders twice', 'optimize the tensor kernel', 'list the files in src', 'explain this regex',
  'make the chip component smaller', 'is ray tracing on by default?', 'rtx 4090 vs 5090 benchmark script', 'rename RtxOn to RayTracingOn', 'update README for rtx-on flag',
  'git commit -m "rtx on"', 'rtx  onn', '# rtx on', 'echo rtx on', '"rtx on"', 'rtx on?',
]
test('nvidia: `rtx on` / `rtx off` switch only as the whole prompt (no false positives on 36 realistic prompts)', () => {
  for (const p of ['rtx on', 'RTX ON', ' Rtx On. ', 'rtx on!', 'rtx  on', 'rtx on!!']) expect(rtxWord(p)).toBe('rtx')
  for (const p of ['rtx off', 'RTX OFF', 'rtx off.', ' rtx off! ']) expect(rtxWord(p)).toBe('keynote')
  for (const p of NORMAL) expect([p, rtxWord(p)]).toEqual([p, undefined])
  expect(RTX_RE.source.startsWith('^')).toBe(true)
  expect(NORMAL.length).toBeGreaterThanOrEqual(30)
})

// ---------------------------------------------------------------- the band pieces
test('nvidia: the name keeps the Total at every width and gives up its parts in order', () => {
  const at = (W: number) => name(20, 22, W, 'keynote', 1.23, true).svg
  expect(at(1250)).toContain('KEYNOTE')
  expect(at(1250)).toContain('MISSION CONTROL')
  expect(at(1000)).not.toContain('KEYNOTE')
  expect(at(1000)).toContain('LIVE')
  expect(at(800)).not.toContain('LIVE')
  expect(at(800)).toContain('MISSION CONTROL')
  expect(at(600)).not.toContain('MISSION CONTROL')
  for (const W of [450, 600, 900, 1250]) expect(at(W)).toContain('$1.23')
  expect(name(20, 22, 1250, 'rtx', 0, false).svg).toContain('RTX ON')
  expect(name(20, 22, 1250, 'keynote', 0, false).svg).toContain('STANDBY')
})
test('nvidia: the context chip reads RUNNING HOT at 85% and THROTTLING at 95%, short forms under 750, dark ink on the fill', () => {
  expect(chip(0, 22, 80, 'keynote').w).toBe(0)
  expect(chip(0, 22, 87, 'keynote').svg).toContain('RUNNING HOT 87%')
  expect(chip(0, 22, 96, 'keynote').svg).toContain('THROTTLING 96%')
  expect(chip(0, 22, 96, 'keynote').svg).toContain('nv-hot')
  expect(chip(0, 22, 87, 'rtx', 600).svg).toContain('HOT 87%')
  expect(chip(0, 22, 96, 'rtx', 600).svg).toContain('THROTTLE 96%')
  expect(chip(0, 22, 87, 'keynote').svg).toContain(`fill="${KEYNOTE.ink}"`)
})
test('nvidia: the slide ticker parses as an episode and draws as a 07/10 counter', () => {
  const t = ticker(NOW)
  expect(/^EP \d\d .+/.test(t)).toBe(true)
  const [n, title] = slideAt(NOW)
  expect(t).toContain(title)
  expect(ep(400, 22, `EP ${n}`, title, true, 'keynote')).toContain(`${String(n).padStart(2, '0')}/10`)
  expect(epW('EP 7', title, true)).toBeGreaterThan(epW('EP 7', title, false))
})
test('nvidia: the die lights cores by progress, SM by SM, in three flat rects and one gap pattern', () => {
  expect(colX(6)).toBe(26)
  expect(colsIn(560)).toBeGreaterThan(120)
  const half = die(64, 64, 400, 50, 'keynote', { working: true })
  const full = die(64, 64, 400, 100, 'keynote', { working: false })
  expect(half).toContain('<pattern')
  expect(full).toContain('opacity=".7"')
  expect(chars(half)).toBeLessThan(2_600)
  // 85%: tensor tiles and amber; 95%: red, the checkerboard and the heat wisps
  expect(die(64, 64, 400, 50, 'keynote', { working: true, ctxPct: 87 })).toContain(KEYNOTE.warn)
  const hot = die(64, 64, 400, 50, 'keynote', { working: true, ctxPct: 96 })
  expect(hot).toContain(KEYNOTE.alert)
  expect(hot).toContain('nv-wisp')
  expect(hot).toContain('nv-chk')
})
test('nvidia: the bust lives (blink, talk, present) and puppets to a pose; the board foot brightens by spend', () => {
  const f = figure('keynote', { working: true })
  expect(f).toContain('nv-lid')
  expect(f).toContain('nv-talk')
  expect(f).toContain('nv-pres')
  expect(figure('rtx', {})).toContain('nvrf')
  expect(figure('keynote', { pose: 'cheer' })).toContain('data-nv="pose"')
  expect(figure('keynote', { ctxPct: 90 })).toContain('sweat')
  const cheap = foot(1250, BAND_H, 'keynote', { totalUsd: 0 })
  const rich = foot(1250, BAND_H, 'keynote', { totalUsd: 5 })
  expect(rich.length).toBeGreaterThan(cheap.length)
  expect(cheap).toContain('MC-GT1 REV A')
  expect(foot(600, BAND_H, 'keynote', {})).not.toContain('MC-GT1')
})
test('nvidia: the level ranks are the architecture codenames', () => {
  expect(ARCHS[0]).toBe('FERMI')
  expect(rankOf(1)).toBe('FERMI-class')
  expect(rankOf(5)).toBe('VOLTA-class')
  expect(archOf(11)).toBe('FEYNMAN')
  expect(archOf(40)).toBe('FEYNMAN')
  expect(THEMES.nvidia.cred.toast(6)).toBe('Level 6: TURING-class. More cores unlocked.')
})

// ---------------------------------------------------------------- the cards
const BEATS = Array.from({ length: 40 }, (_, i) => ({ at: NOW + i * 4000, tool: ['Read', 'Edit', 'Bash', 'Agent', 'WebFetch', 'Grep'][i % 6] as string, text: `file${i}.ts`, who: ['lead', 'Researcher', 'Engineer'][i % 3] as string }))
const ORG = { label: 'Manager', color: '#76B900', kind: 'manager', children: [{ label: 'Engineers', color: '#B4F03C', kind: 'role', children: [1, 2, 3].map(i => ({ label: `Engineer ${i}: wire it`, color: '#B4F03C', kind: 'agent', status: i === 1 ? 'running' : 'done', children: [] })) }, { label: 'Researchers', color: '#7FE7FF', kind: 'role', children: [{ label: 'Researcher: map it', color: '#7FE7FF', kind: 'agent', status: 'failed', children: [] }] }] }
test('nvidia: the five cards draw clean (no dupes, no bad text), under their budgets, in both modes and at narrow widths', () => {
  setNvFeed({ at: NOW + 30 * 60_000, ctxPct: 88, limitPct: 40, burn: 4200, inFlight: 3, totalUsd: 1.23 })
  for (const m of ['keynote', 'rtx'] as const) for (const W of [320, 480, 720]) {
    const cards: [string, string, number][] = [
      ['post', postStrip(W, m), 3_000],
      ['cred', credCard(W, { ...BLANK_CRED, xp: 420, jobs: 31, longJobs: 6, agents: 14, nightJobs: 3, badges: ['choom', 'merc'] }, m), 16_000],
      ['keynote', keynoteCard(W, 'Integrate wave 2 of the overnight migration across every service', true, 2, 5, [{ task: 'Old job', costUsd: 1, at: NOW, ms: 600_000 }], m, [{ title: 'Map it', state: 'done' }, { title: 'Wire it', state: 'running', note: 'the parser' }, { title: 'Test it', state: 'pending' }]), 14_000],
      ['keynote idle', keynoteCard(W, '', false, 0, 0, [], m), 14_000],
      ['profiler', profilerCard(W, BEATS, 39, m), 12_000],
      ['factory', factoryCard(W, ORG, m, 88), 18_000],
    ]
    for (const [k, svg, cap] of cards) {
      const a = audit(svg)
      expect([k, W, a.dupes, a.badText, a.dupeIds]).toEqual([k, W, [], [], []])
      expect([k, W, a.chars <= cap - 1000]).toEqual([k, W, true])
    }
  }
})
test('nvidia: KEYNOTE\'s market-cap line is an obvious joke from the session\'s own numbers, never a real ticker or price', () => {
  const l = capLine(1.23, 4, 7)
  expect(l).toContain('not a real stock')
  expect(l).toContain('not financial advice')
  expect(l).toContain('*cents')
  expect(/\bNVDA\b|NASDAQ|share price|\bbuy\b|\bsell\b/i.test(l)).toBe(false)
  const card = keynoteCard(600, 'Ship it', true, 1, 2, [], 'keynote')
  expect(card).toContain('not a real stock')
  expect(keynoteCard(600, 'Ship it', false, 1, 2, [], 'keynote')).not.toContain('market cap')
})
test('nvidia: YOUR SILICON turns its card only near the top of the hour (all 8 views), else the still view; the secret die is ours', () => {
  const hour = Date.parse('2026-11-29T10:00:00Z')
  expect(turnDue(hour + 1_000)).toBeTruthy()
  expect(turnDue(hour + 20 * 60_000)).toBe(undefined)
  expect(turnDue(hour + 3_600_000 - 30_000)).toBeTruthy()
  setNvFeed({ at: hour + 20 * 60_000 })
  const still = credCard(480, BLANK_CRED, 'keynote')
  setNvFeed({ at: hour + 1_000 })
  const turning = credCard(480, BLANK_CRED, 'keynote')
  expect(turning.length).toBeGreaterThan(still.length + 4_000)
  expect(chars(turning)).toBeLessThan(30_000 - 1_000)
  expect(BADGES.length).toBe(9)
  expect(credCard(480, { ...BLANK_CRED, found: ['heisenberg'] }, 'keynote')).toContain('???')
  expect(credCard(480, { ...BLANK_CRED, found: [nvSecret('booth')] }, 'keynote')).not.toContain('???')
  expect(NV_SECRETS.every(s => s.startsWith('nv-'))).toBe(true)
  // the secrets are exactly the three hidden skins' flags (RTX ON is a mode, never a flag)
  expect([...NV_SECRETS].sort()).toEqual([...NV_HIDDEN_IDS].sort())
  expect(NV_SECRETS).not.toContain(nvSecret('rtxon'))
})
test('nvidia: the boot strip carries the parody disclaimer as its hover title; the disclaimer says not affiliated', () => {
  expect(postStrip(480, 'keynote')).toContain('<title>')
  expect(DISCLAIMER).toContain('unofficial fan parody')
  expect(DISCLAIMER).toContain('Not affiliated')
})

// ---------------------------------------------------------------- moments: the swap, the cheer, the switch
test('nvidia: the comparison slider and the cheer are pinned acts with a still frame, under their budgets', () => {
  const sw = swapLayer(1250, BAND_H, 'rtx', NOW, 'band')
  const back = swapLayer(1250, BAND_H, 'keynote', NOW, 'band')
  for (const s of [sw, back]) {
    const a = audit(s)
    expect(a.dupes).toEqual([])
    expect(a.reduced).toBe(true)
    expect(s).toContain('RTX OFF')
    expect(s).toContain('RTX ON')
    expect(a.chars).toBeLessThan(6_000 - 1_000)
  }
  expect(chars(swapLayer(480, 300, 'rtx', NOW, 'pane', 'cred'))).toBeLessThan(3_000 - 500)
  const stage = { x1: 700, keep: [[180, 39, 70, 22], [12, 88, 80, 21]] as [number, number, number, number][], wide: { x2: 900, keep: [[640, 34, 1250, 50], [800, 79, 1250, 31], [700, 110, 1250, 24]] as [number, number, number, number][] }, title: [61, 39, 120, 22] as [number, number, number, number], text: [[262, 43, 120, 14]] as [number, number, number, number][] }
  const ch = cheerAct(1250, BAND_H, 'keynote', NOW, stage)
  expect(ch).toContain('SHIPPED.')
  expect(audit(ch).reduced).toBe(true)
  expect(chars(ch)).toBeLessThan(10_000 - 1_000)
  const f = switchFlavour('nvidia')
  expect(f?.dir).toBe('r')
  expect(f?.shards).toBe(0)
})

// ---------------------------------------------------------------- the egg registry (phase 2 fills it)
test('nvidia eggs: whole phrases only; a bare banned word is refused; cooldowns hold; acts and replays register', () => {
  resetNvEggs()
  expect(() => registerNvTrigger({ id: 'bad', phrases: ['jacket'] })).toThrow()
  expect(BANNED_BARE).toContain('rtx')
  registerNvTrigger({ id: 't-test', phrases: ['four test cards in a lab coat'], toast: 'Whistle.' })
  expect(phraseRe('papers, please').test('ok, papers please!')).toBe(true)
  expect(phraseRe('papers, please').test('newspapers pleased')).toBe(false)
  expect(phraseRe('i am ai', true).test('i am ai.')).toBe(true)
  expect(phraseRe('i am ai', true).test('i am aiming for this')).toBe(false)
  expect(matchNvTyped('look: four test-cards in a lab coat')?.id).toBe('t-test')
  expect(matchNvTyped('my trench coat is green')).toBe(undefined)
  expect(matchNvTyped('my lab coat is green')).toBe(undefined)
  for (const p of NORMAL) expect([p, matchNvTyped(p)?.id]).toEqual([p, undefined])
  registerNvAct('t-test', { ms: 4000, band: () => '<g data-egg="t"/>' })
  expect(fireNvTyped(matchNvTyped('four test cards in a lab coat')!, NOW)?.toast).toBe('Whistle.')
  expect(fireNvTyped(matchNvTyped('four test cards in a lab coat')!, NOW + 1000)).toBe(undefined)
  for (const n of ['rtx-on', 'rtx-off', 'shipped', 'route', 'hot', 'throttle', 'turn', 'post']) expect(LOOK_PLAY_NAMES).toContain(n)
  expect(playsOf('nvidia').map(p => p.name)).toContain('rtx-on')
})
test('nvidia show: crossings fire once on the way up; the feed and typed act are module state', () => {
  resetNv()
  expect(noteNv(50, 1, NOW)).toEqual([])
  expect(noteNv(86, 1, NOW + 1)).toEqual(['hot'])
  expect(noteNv(87, 4, NOW + 2)).toEqual(['saturated'])
  expect(noteNv(96, 4, NOW + 3)).toEqual(['throttle'])
  expect(noteNv(97, 5, NOW + 4)).toEqual([])
  setNvFeed({ inFlight: 2 })
  expect(nvFeed().inFlight).toBe(2)
  setNvModeState('rtx', NOW)
  setNvTyped('shipped', NOW)
  resetNv()
})

// ---------------------------------------------------------------- mounted: the band in both modes, the mode switch typed
const base = (on: On, store: Record<string, unknown>, toasts: string[] = []) => {
  const clock = mock.clock(on, { now: NOW })
  mock.env(on, { LANG: 'en_US.UTF-8' })
  mock.store(on, store)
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
  on('classic.Stop', async () => ({}) as never)
  on('session.usage', async () => ({ value: { startedAt: 0, context: { window: 1_000_000, tokens: 300_000 }, rateLimits: [], cost: { usd: 1.23 } } }) as never)
  on('session.start', async () => ({ cwd: '/repo' }) as never)
  return clock
}
const band = async ($: any, cols = 173): Promise<string> => {
  const ui = await $.ui.mount({ plugin: 'crab-progress', surface: 'desktop', component: 'AbovePrompt', props: { hasSurvey: false, isWorking: true, maxRows: 14, bodyColumns: cols } as never })
  const svg = (await ui.findAll({ type: 'Svg' })).map((el: any) => String(el.props.source))[0] ?? ''
  await ui.unmount()
  return svg
}
test('nvidia mounted: the band wears KEYNOTE, `rtx on` as the whole prompt swaps to RTX ON with the slider, `rtx off` swaps back', { timeoutMs: 60_000 }, async ($, on) => {
  const toasts: string[] = []
  const clock = base(on, { skin: 'nvidia' }, toasts)
  await $.session.start({ source: 'startup', cwd: '/repo', surface: 'desktop', isInteractive: true } as never)
  await $.prompt.submit({ text: 'fix the rtx on toggle', cursor: 0 } as never)
  let svg = await band($)
  expect(svg).toContain('MISSION CONTROL')
  expect(svg).toContain(KEYNOTE.a)
  expect(svg).toContain('data-nv="die"')
  expect(svg).toContain('data-nv="hero"')
  expect(svg).not.toContain('data-egg="nvswap"')
  await $.prompt.submit({ text: 'rtx on', cursor: 0 } as never)
  await clock.advance(500)
  svg = await band($)
  expect(svg).toContain('data-egg="nvswap"')
  expect(svg).toContain(RTX.a)
  expect(toasts).toContain('RTX ON.')
  await clock.advance(5_000)
  svg = await band($)
  expect(svg).not.toContain('data-egg="nvswap"')
  expect(svg).toContain('RTX ON')
  await $.prompt.submit({ text: 'RTX OFF', cursor: 0 } as never)
  await clock.advance(500)
  svg = await band($)
  expect(svg).toContain('data-egg="nvswap"')
  expect(toasts).toContain('RTX OFF. Back to the keynote.')
  // the band's size at rest and at work, in both modes: well under the 70 k motion budget
  expect(chars(svg)).toBeLessThan(BUDGET.total.band - 1_000)
})

// ---------------------------------------------------------------- reduced motion: every loop stops, every act has a still frame
test('nvidia: under reduced motion every looping class stops or hides; nothing animates a filter at rest', () => {
  for (const css of [CSS, TRACE_CSS]) {
    const [loops, reduced] = css.split('@media (prefers-reduced-motion: reduce)') as [string, string]
    for (const m of loops.matchAll(/\.(nv[\w-]+)\{[^}]*animation/g)) {
      const c = m[1] as string
      // a class inside a route group (.nvR .nvRd) stops with its group
      const ok = [c, c.replace(/\d+$/, ''), c.slice(0, 3)].some(k => new RegExp(`\\.${k}[,{]`).test(reduced))
      expect([c, ok]).toEqual([c, true])
    }
    expect(/filter/.test(loops)).toBe(false)
  }
  // the band pieces at rest carry no filter at all
  expect(/filter/.test(figure('rtx', {}) + die(64, 64, 400, 60, 'rtx', {}) + foot(1250, BAND_H, 'rtx', {}))).toBe(false)
})
