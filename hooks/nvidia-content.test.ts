// NVIDIA (unofficial fan parody): the content gate for EVERY word the skin can show, in one place. It draws every act (the 54 typed
// eggs, the event eggs, the 5 fights, the 8 set pieces, the 10 roamers) on the band at 900 and 1250 and on every pane card at five
// moments, the five cards in all five looks, the hidden skins' set dressing and turns, and reads the pools, toasts, greetings,
// spinner words, tool words, badges and descriptions. Then:
//   - nothing from the November 2026 news story about the company's CEO: its names and phrases are checked as FNV-1a hashes of
//     lower-case word n-grams (1 to 3 words), on purpose never spelled out in this public repo;
//   - none of the generic hard-NO words (espionage figures, countries, party politics, real-stock words, other brands, body jokes);
//   - every quoted line attributed to a real person (`"…" — J. Huang`) is one of the verified quotes (nvidia-eggpools.ts VERIFIED,
//     checked in nvidia-research.md), under 15 words; only the three people the skin may quote are ever attributed;
//   - the parody disclaimer is in every NVIDIA skin's description.
import { expect, test } from 'claude-code/testing'
import type { BandStage } from './stage/keep'
import { nvActOf } from './nvidia-eggs'
import type { NvActArgs } from './nvidia-eggs'
import { EGG_IDS, EGG_ROWS } from './nvidia-eggacts'
import { EVENT_IDS, EVENT_ROWS, nvCrawl } from './nvidia-eggevents'
import { CRAWL_TAKEOVER, EGG_WORDS, FOOTNOTES, HEADLINES, NET_LABELS, TOASTS, VERIFIED } from './nvidia-eggpools'
import { FIGHT_MS, NV_FIGHTS } from './nvidia-fights'
import { NV_PIECES, NV_ROAMERS, PIECE_MS, ROAM } from './nvidia-pieces'
import { NV_HIDDEN, setNvTurn, turnLayer, resetNvTurn } from './nvidia-turns'
import { decor } from './nvidia-hidden'
import { capLine, credCard, factoryCard, keynoteCard, postStrip, profilerCard } from './nvidia-cards'
import { DISCLAIMER, GREETINGS, TOOLS, WORDS } from './nvidia'
import type { NvMode } from './nvidia'
import { setNvFeed } from './nvidia-show'
import { BLANK_CRED, SKIN_BADGES } from './extras'
import { THEMES } from './themes'
import type { ThemeKey } from './themes'

const NOW = Date.parse('2026-11-25T10:00:00Z')
// the real band's stages at 900 and 1250 (as nvidia-fights.test.ts)
const ST: Record<number, { W: number; stage: BandStage }> = {
  900: { W: 898, stage: { x1: 445, keep: [[259, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 608, keep: [[608, 34, 898, 50], [475, 79, 898, 31], [444.9, 110, 898, 24]] }, title: [61, 39, 192, 22], text: [[89, 92, 66, 14], [18, 112, 417, 14]] } },
  1250: { W: 1247, stage: { x1: 794, keep: [[259, 39, 84, 22], [12, 88, 75.7, 21]], wide: { x2: 842, keep: [[842, 34, 1247, 50], [824, 79, 1247, 31], [793.9, 110, 1247, 24]] }, title: [61, 39, 192, 22], text: [[89, 92, 66, 14], [18, 112, 608, 14]] } },
}
const CARD_H: Record<string, number> = { task: 214, factory: 180, cred: 252, log: 140 }
const unesc = (s: string): string => s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&')
/** Every drawn word of an Svg: its <text> runs (inner tags dropped) and its hover <title>s. */
const words = (svg: string): string[] => {
  const s = svg.replace(/<style>[\s\S]*?<\/style>/g, '')
  return [...s.matchAll(/<text\b[^>]*>([\s\S]*?)<\/text>/g)].map(m => unesc((m[1] as string).replace(/<[^>]+>/g, '')))
    .concat([...s.matchAll(/<title>([\s\S]*?)<\/title>/g)].map(m => unesc(m[1] as string)))
    .filter(w => w.trim())
}

// ---------------------------------------------------------------- the checks
/** The November 2026 story: FNV-1a hashes of its names and phrases (1-3 lower-case words), never spelled out here. */
const STORY = new Set([2267157479, 1816014530, 819934638, 2918700043, 2302910428, 3295961213, 1857917616, 418662124, 4237822781, 3755279484, 3365732129, 556133910, 2358487992, 2916776959, 4174807594, 733739104, 3706154572, 3957818857, 3396593876, 1575946302, 2228747253, 2490351098, 2190272663, 1031779749, 923959643, 914082586, 3968965207, 217935766, 536016679, 668521331, 4056490855, 4140523031, 1843617967, 2271568915, 418883307, 2676644784, 1430847092, 190021683, 151662221, 3709387579, 1442540120])
const fnv = (s: string): number => {
  let h = 2166136261
  for (const ch of s) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
  return h
}
const grams = (t: string): string[] => {
  const w = t.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  const out: string[] = []
  for (let n = 1; n <= 3; n++) for (let i = 0; i + n <= w.length; i++) out.push(w.slice(i, i + n).join(' '))
  return out
}
const storyHit = (t: string): string | undefined => grams(t).find(g => STORY.has(fnv(g)))
/** The generic hard-NO words (nvidia-research.md §15): espionage figures, countries, party politics, real-stock words, other
 *  brands and logos, body and family jokes. */
const HARD_NO = /\b(spy|spies|espionage|smuggl\w*|bribe|kickback|china|chinese|taiwan\w*|korea\w*|singapore|malaysia|indonesia|thailand|brazil|ballroom|donor|senator|midterm|election|exonerat\w*|tariff|maga|democrat|republican|nvda|buy rating|sell rating|price target|super ?micro|geforce|marvel|captain america|disney|tesla|spacex|linkedin|tom ford|denny\W?s?|tattoo|wife|husband|divorce)\b/i
/** The verified quotes (nvidia-research.md J3, J4, J18, D4, P3, E3), lower case, letters only. */
const norm = (s: string): string => s.toLowerCase().replace(/[’']/g, "'").replace(/[^a-z' ]+/g, ' ').replace(/\s+/g, ' ').trim()
const QUOTES = new Set(Object.values(VERIFIED).map(q => norm((/"([^"]+)"/.exec(q)?.[1] ?? q))))
/** The only people the skin attributes words to. */
const SPEAKERS = /—\s*(J\. ?Huang|J\.H\.|D\. ?Trump|M\. ?Zuckerberg)\b/i

const check = (where: string, texts: string[]): void => {
  for (const t of texts) {
    expect(storyHit(t), `${where}: "${t}" touches the November 2026 story`).toBeUndefined()
    expect(HARD_NO.exec(t)?.[0], `${where}: "${t}"`).toBeUndefined()
    // an attribution names one of the three, and what it attributes (in quotes) is a verified quote, under 15 words
    if (/—\s*[A-Z]\.|—\s*[A-Z][a-z]+ [A-Z]/.test(t)) {
      expect(SPEAKERS.test(t), `${where}: "${t}" attributes words to someone the skin may not quote`).toBe(true)
      for (const m of t.matchAll(/["“]([^"”]+)["”]/g)) {
        const q = norm(m[1] as string)
        expect(QUOTES.has(q), `${where}: "${m[1]}" is not a verified quote`).toBe(true)
        expect(q.split(' ').length, `${where}: "${m[1]}" is 15 words or more`).toBeLessThan(15)
      }
    }
  }
}

// ---------------------------------------------------------------- what the skin can show
const argsOf = (W: number, stage: BandStage | undefined, start: number, at: number, surface: 'band' | 'pane', m: 'keynote' | 'rtx', card?: NvActArgs['card']): NvActArgs => ({
  W, H: surface === 'band' ? 140 : CARD_H[card ?? 'task'] as number, at, start, m, surface, ...(card ? { card } : {}), ...(stage ? { stage } : {}), task: 'Integrate wave 2 of the overnight migration',
})
/** Every drawn word of one act, on the band at 900 and 1250 and on every card, at five moments, in both modes. */
const actWords = (id: string, ms: number): string[] => {
  const a = nvActOf(id)
  if (!a) throw new Error(`no act ${id}`)
  const out: string[] = []
  for (const f of [0.08, 0.3, 0.55, 0.8, 0.97]) {
    const at = NOW + ms * f
    for (const m of ['keynote', 'rtx'] as const) {
      for (const W of [900, 1250]) out.push(...words(a.band?.(argsOf(ST[W]?.W as number, ST[W]?.stage, NOW, at, 'band', m)) ?? ''))
      for (const card of ['task', 'cred', 'log', 'factory'] as const) out.push(...words(a.pane?.(argsOf(700, undefined, NOW, at, 'pane', m, card)) ?? ''))
    }
  }
  return out
}

test('nvidia content: every act (typed eggs, event eggs, fights, set pieces, roamers) passes the content gate at every moment', () => {
  const acts: [string, number][] = [
    ...EGG_ROWS.map(r => [r.id, r.ms] as [string, number]),
    ...EVENT_ROWS.map(r => [r.id, r.ms] as [string, number]),
    ...NV_FIGHTS.map(k => [k, FIGHT_MS[k]] as [string, number]),
    ...NV_PIECES.map(k => [k, PIECE_MS[k]] as [string, number]),
    ...NV_ROAMERS.map(k => [k, ROAM[k].ms] as [string, number]),
  ]
  expect(acts.length).toBe(EGG_IDS.length + EVENT_IDS.length + 5 + 8 + 10)
  let seen = 0
  for (const [id, ms] of acts) {
    const t = actWords(id, ms)
    seen += t.length
    check(id, t)
  }
  // the gate really reads the drawn words (the fights' credits, the reel's subtitles, the eggs' captions)
  expect(seen).toBeGreaterThan(2_000)
  const reel = actWords('highlight-reel', FIGHT_MS['highlight-reel']).join(' | ')
  expect(reel).toContain('What the hell is Nvidia?')
  expect(reel).toContain('AN UNOFFICIAL FAN REEL')
})

test('nvidia content: the pools, toasts, crawl, words, greetings, cards, hidden looks and badges pass the content gate', () => {
  check('pools', [...HEADLINES, ...Object.values(CRAWL_TAKEOVER), ...EGG_WORDS, ...NET_LABELS, ...FOOTNOTES, ...Object.values(TOASTS), ...Object.values(VERIFIED)])
  check('toasts', [...EGG_ROWS, ...EVENT_ROWS].flatMap(r => (r.toast ? [r.toast] : [])))
  check('crawl', [nvCrawl(capLine(1.23, 3, 2), NOW), capLine(51.2, 6, 9)])
  check('look', [...WORDS, ...Object.values(TOOLS), ...Object.values(GREETINGS), DISCLAIMER])
  const modes: NvMode[] = ['keynote', 'rtx', 'booth', 'kitchen', 'compliant']
  setNvFeed({ at: NOW + 30 * 60_000, ctxPct: 88, limitPct: 40, burn: 4200, inFlight: 3, totalUsd: 1.23 })
  const org = { label: 'Manager', color: '#76B900', kind: 'manager', children: [{ label: 'Engineers', color: '#B4F03C', kind: 'role', children: [1, 2].map(i => ({ label: `Engineer ${i}: wire it`, color: '#B4F03C', kind: 'agent', status: 'running', children: [] })) }] }
  const beats = Array.from({ length: 12 }, (_, i) => ({ at: NOW + i * 4000, tool: ['Read', 'Edit', 'Bash', 'Agent'][i % 4] as string, text: `file${i}.ts`, who: 'lead' }))
  for (const m of modes) {
    const cards = [postStrip(480, m), credCard(480, { ...BLANK_CRED, xp: 420, jobs: 31, found: NV_HIDDEN.map(h => h.id) }, m), keynoteCard(480, 'Ship it', true, 2, 5, [{ task: 'Old job', costUsd: 1, at: NOW, ms: 600_000 }], m, [{ title: 'Map it', state: 'done' }]), keynoteCard(480, '', false, 0, 0, [], m), profilerCard(480, beats, 11, m), factoryCard(480, org, m, 88)]
    check(`cards ${m}`, cards.flatMap(words))
    const th = THEMES[(m === 'keynote' ? 'nvidia' : m === 'rtx' ? 'nvidia2' : `nv${m}`) as ThemeKey]
    expect(th, `theme of ${m}`).toBeTruthy()
    check(`theme ${m}`, [...(th?.words ?? []), th?.greeting ?? '', ...(th?.cred.badges ?? []).flatMap(b => [b.name, b.how])])
  }
  // the hidden looks: their set dressing on the band, their turns in and out, their descriptions, words and badges
  for (const h of NV_HIDDEN) {
    check(`decor ${h.mode}`, words(decor(h.mode, { W: 1247, H: 140, at: NOW, stage: ST[1250]?.stage as BandStage, working: true })))
    setNvTurn('nvidia', h.id, NOW)
    check(`turn in ${h.mode}`, words(turnLayer(h.mode, { W: 1247, H: 140, at: NOW + 900, surface: 'band', stage: ST[1250]?.stage as BandStage })))
    setNvTurn(h.id, 'nvidia', NOW)
    check(`turn out ${h.mode}`, words(turnLayer('keynote', { W: 1247, H: 140, at: NOW + 900, surface: 'band', stage: ST[1250]?.stage as BandStage })))
    check(`hidden ${h.mode}`, [h.name, h.description, ...h.words, ...h.unlock, ...h.back, h.badge.name, h.badge.how])
    expect(h.description, `${h.name}: the parody note`).toContain('not affiliated with NVIDIA')
  }
  resetNvTurn()
  check('badges', SKIN_BADGES.filter(b => b.id.startsWith('nv-')).flatMap(b => [b.name, b.how]))
})

test('nvidia content: the gate catches what it must (a story phrase, a hard-NO word, an unverified attributed quote)', () => {
  // the story's phrases are caught without being spelled out here: a hashed bigram from the set, rebuilt from its parts
  expect(storyHit(['interim', 'ceo'].join(' ').toUpperCase())).toBeTruthy()
  expect(storyHit('THE MORE YOU BUY, THE MORE YOU SAVE')).toBeUndefined()
  expect(HARD_NO.test('A SPY IN A TRENCH COAT')).toBe(true)
  expect(HARD_NO.test('THREE GPUS IN A TRENCH COAT')).toBe(false)
  expect(() => check('probe', ['"Moore\'s law is dead." — J. Huang'])).toThrow()
  expect(() => check('probe', ['"Superhuman." — E. Musk'])).toThrow()
  expect(() => check('probe', ['"Superhuman." — J. Huang, 2024', VERIFIED.whatJobToast, VERIFIED.swift])).not.toThrow()
})
