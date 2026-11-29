// NVIDIA (unofficial fan parody): the pane's five cards (nvidia-look.md §5). POST (the boot strip), YOUR SILICON (the level card:
// the card turntable, the architecture ranks, a spec sheet, the live row and the YIELD wafer of badges), KEYNOTE (the task card: a
// slide and its stage, the closed jobs as PAST KEYNOTES, and a clearly fake market-cap crawl), PROFILER (the tool log as kernel
// blocks on per-agent lanes) and AI FACTORY (the hierarchy as racks on a datacenter floor). Pure SVG strings; the live numbers come
// from nvidia-show's feed. Their rails are copper traces too, so the pane reads as one board.
/* eslint-disable @typescript-eslint/no-explicit-any */
import type { Beat, Cred } from './extras'
import { BADGES as SHARED_BADGES, levelOf, xpFor } from './extras'
import type { Badge } from './extras'
import { CSS, D, DIN, DISCLAIMER, FONT, M, MONO, T, archOf, core, dinW, esc, monoW, pal, r1, sansW, svgOpen, unit } from './nvidia'
import type { NvMode } from './nvidia'
import { nvFeed, nvTyped } from './nvidia-show'
import { nvSecretFound } from './nvidia-eggs'
import { nvCrawl } from './nvidia-eggevents'
import { FrameBank } from './stage/frames'
import { turntable } from './stage/turntable'
import { px, spH, spW } from './invincible'
import * as SP from './nvidia-sprites'
import * as PR from './nvidia-props'
import { pin } from './smooth'

const clamp = (n: number, a: number, b: number): number => Math.max(a, Math.min(b, n))
const fit = (s: string, size: number, max: number, w: (s: string, size: number) => number = sansW): string => {
  if (w(s, size) <= max) return s
  let t = s
  while (t.length > 1 && w(`${t}…`, size) > max) t = t.slice(0, -1)
  return `${t.trimEnd()}…`
}
/** The card's frame: the board fill, a copper header rule with vias at its ends, the title in DIN with the Core beside it. */
const frame = (W: number, H: number, title: string, m: NvMode, right = ''): string => {
  const P = pal(m)
  let s = `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="9" fill="${P.tile}" stroke="${P.line}"/>`
  s += `<path d="M12 26.5H${W - 12}" stroke="${P.copper}" stroke-width="1.3"/><circle cx="12" cy="26.5" r="2" fill="${P.bg}" stroke="${P.via}" stroke-width="1.1"/><circle cx="${W - 12}" cy="26.5" r="2" fill="${P.bg}" stroke="${P.via}" stroke-width="1.1"/>`
  s += core(14, 6, 0.86, m) + D(32, 18, title, 11, P.a2, 'letter-spacing="1.6"')
  // The right label keeps clear of the title: on a narrow card it gives its tail ("LEVEL 01 · FERMI-CLASS" to "LEVEL 01"), then goes.
  const room = W - 14 - (32 + dinW(title, 11, 1.6) + 12)
  const fits = [right, right.split(' · ')[0] ?? ''].find(r => r && dinW(r, 9.5, 1) <= room)
  if (fits) s += D(W - 14, 18, fits, 9.5, P.sub, 'text-anchor="end" letter-spacing="1"')
  return s
}

// ---------------------------------------------------------------- 1. POST: the boot strip (W by 30)
/** The Core mark, the two boot lines, and 16 cores that light left to right once at boot (pinned to the boot, then still). The
 *  disclaimer is its hover title. */
export const postStrip = (W: number, m: NvMode, at = nvFeed().at || Date.now(), lines: [string, string] = ['POST · detecting cores…', 'READY · every core green.']): string => {
  const P = pal(m)
  const replay = nvTyped(at, 2_000)
  const t0 = replay?.kind === 'post' ? replay.at : at
  let s = `${svgOpen(W, 30, `.nvpo{animation:nvpo .8s steps(16) both}@keyframes nvpo{to{transform:translateX(80px)}}@media (prefers-reduced-motion: reduce){.nvpo{animation:none;display:none}}`)}<title>${esc(DISCLAIMER)}</title>`
  s += `<rect x=".5" y=".5" width="${W - 1}" height="29" rx="6" fill="${P.tile}" stroke="${P.line}"/>${core(8, 8, 1, m)}`
  const room = W - 30 - (W >= 300 ? 120 : 0)
  s += M(30, 18.5, fit(`${lines[0]}  ${lines[1]}`, 9.5, room, (x, z) => monoW(x, z)), 9.5, P.sub)
  if (W >= 300) {
    // 16 cores in two rows light left to right once at boot: the lit cores, then a cover of the ground that steps off them
    const x0 = W - 108
    let d = ''
    for (let i = 0; i < 16; i++) d += `M${x0 + i * 5} 9h3v3h-3zM${x0 + i * 5} 14h3v3h-3z`
    s += `<path d="${d}" fill="${P.a}"/><defs><clipPath id="nvpoc"><rect x="${x0}" y="8" width="80" height="10"/></clipPath></defs><g clip-path="url(#nvpoc)"><rect class="nvpo" style="animation-delay:calc(${pin(t0)} + 0s)" x="${x0}" y="8" width="80" height="10" fill="${P.tile}" opacity=".8"/></g>`
    s += M(W - 12, 25, 'DRV 5.5', 7, P.silk, 'text-anchor="end"')
  }
  return `${s}</svg>`
}

// ---------------------------------------------------------------- 2. YOUR SILICON: the level card
/** The badges as dies on the wafer: the shared ids (the store's), our names. The last one is the veiled secret die. */
export const BADGES: Badge[] = SHARED_BADGES.map(b => ({ ...b, ...({ choom: { name: 'FIRST TAPE-OUT', icon: '▣' }, merc: { name: 'VOLUME PRODUCTION', icon: '▦' }, edgerunner: { name: 'SOLD OUT', icon: '★' }, legend: { name: 'FLAGSHIP DIE', icon: '♛' }, netrunner: { name: 'HYPERSCALER', icon: '⌁' }, crewboss: { name: 'SUPERPOD', icon: '⚑' }, chromed: { name: 'THERMAL LIMIT', icon: '♨' }, owl: { name: 'NIGHT SHIFT FAB', icon: '☾' }, samurai: { name: 'SECRET SILICON', icon: '◆' } } as Record<string, { name: string; icon: string }>)[b.id] ?? {} }))
/** phase 2B: the hidden skins' dies (id = the skin's own secret flag; nvidia-turns.ts NV_HIDDEN), in the wafer's right edge. */
const HIDDEN_DIES: [string, string, string, string][] = [['nv-booth', '☕', 'THE BOOTH, 1993', 'Found where it started.'], ['nv-kitchen', '♨', 'KITCHEN KEYNOTE', 'Found the spatulas.'], ['nv-compliant', '▤', 'COMPLIANT EDITION', 'Found the paperwork.']]
export const CRED_WORDS = { badges: BADGES, cases: 'JOBS SHIPPED', long: 'LONG RUNS', all: 'FULL WAFER. EVERY DIE LIT.' }
const TURN_AHEAD = 75_000
const TURN_S = 2.4
/** Is the hourly turn (or the `turn` replay) close enough to put all 8 views in the defs? */
export const turnDue = (at: number): { from: number; replay: boolean } | undefined => {
  const r = nvTyped(at, 4_000)
  if (r?.kind === 'turn') return { from: r.at, replay: true }
  const hour = Math.floor(at / 3_600_000) * 3_600_000
  if (at - hour < TURN_S * 1000 + 1000) return { from: hour, replay: false }
  if (hour + 3_600_000 - at < TURN_AHEAD) return { from: hour + 3_600_000, replay: false }
  return undefined
}
export const credHeight = (): number => 252
export const credCard = (W: number, c: Cred, m: NvMode): string => {
  const P = pal(m)
  const H = credHeight()
  const at = nvFeed().at || Date.now()
  const level = levelOf(c.xp)
  const have = xpFor(level)
  const need = xpFor(level + 1)
  const share = clamp((c.xp - have) / Math.max(1, need - have), 0, 1)
  const s = [svgOpen(W, H, CSS), frame(W, H, 'YOUR SILICON', m, `LEVEL ${String(level).padStart(2, '0')} · ${archOf(level)}-CLASS`)]
  // the card, still or turning: the 8 Blender views only near a turn
  const bx = 16
  const by = 36
  s.push(`<rect x="${bx}" y="${by}" width="112" height="78" rx="4" fill="${P.tile2}" stroke="${P.line}"/>`)
  const due = turnDue(at)
  if (due) {
    const bank = new FrameBank('nvgc', 6)
    PR.NV_GPU_CARD_TURN.forEach((sp, i) => bank.add(`v${i}`, sp))
    const tt = turntable(bank, { id: 'nvgct', views: PR.NV_GPU_CARD_TURN.map((_, i) => `v${i}`), x: bx + 56, y: by + 40, sc: 2, period: TURN_S, still: 0, ...(due.replay ? { every: 0 } : { every: 3600, from: due.from }) })
    s.push(`<style>${tt.css}</style><defs>${bank.defs()}</defs>${tt.svg}`)
  } else s.push(px(PR.NV_GPU_CARD_0, bx + 56 - spW(PR.NV_GPU_CARD_0), by + 40 - spH(PR.NV_GPU_CARD_0), 2))
  s.push(M(bx + 56, by + 74, nvFeed().inFlight > 0 ? 'FANS ▸ SPINNING' : 'FANS ▸ IDLE', 7.5, P.silk, 'text-anchor="middle"'))
  // the spec sheet
  const sx = bx + 128
  const sw = W - 16 - sx
  // The values sit 92 px in (a narrow card: just past the longest key) and keep to the card: a long one gives its unit word
  // first ("FERMI-class" to "FERMI", "11 GPUs" to "11"), then is cut. Never past the edge.
  const vx = sw >= 92 + 90 ? 92 : Math.ceil(dinW('CUDA CORES', 9.5, 1)) + 10
  const val = (v: string, room: number): string => {
    if (monoW(v, 12) <= room) return v
    const short = v.replace(/-class$| jobs$| GPUs$/, '')
    return monoW(short, 12) <= room ? short : fit(short, 12, room, (t, z) => monoW(t, z))
  }
  const row = (y: number, k: string, v: string, k2 = '', v2 = '') => {
    let r = D(sx, y, k, 9.5, P.muted, 'letter-spacing="1"') + M(sx + vx, y, val(v, (sw > 300 && k2 ? sw * 0.55 - 8 : sw) - vx), 12, P.text, 'font-weight="700"')
    if (k2 && sw > 300) r += D(sx + sw * 0.55, y, k2, 9.5, P.muted, 'letter-spacing="1"') + M(sx + sw * 0.55 + 96, y, val(v2, sw * 0.45 - 96), 12, P.text, 'font-weight="700"')
    return r
  }
  const coresN = (c.xp * 32).toLocaleString('en-US')
  s.push(row(48, 'ARCH', `${archOf(level)}-class`, 'NEXT', archOf(level + 1)))
  s.push(row(66, 'CUDA CORES', coresN, 'XP', `${c.xp - have} / ${need - have}`))
  s.push(row(84, 'SHIPPED', `${c.jobs} jobs`, 'LONG RUNS', String(c.longJobs)))
  s.push(row(102, 'CLUSTER', `${c.agents} GPUs`, 'NIGHT SHIFTS', String(c.nightJobs)))
  // the next-rank bar: a mini die
  const bw = Math.max(60, sw - 8)
  const cols = Math.floor(bw / 4)
  const lit = Math.round(share * cols)
  s.push(`<defs><pattern id="nvnb" x="${sx}" y="110" width="4" height="5" patternUnits="userSpaceOnUse"><rect x="3" width="1" height="5" fill="${P.tile}"/></pattern></defs><rect x="${sx}" y="110" width="${r1(cols * 4)}" height="5" fill="${P.track}"/><rect x="${sx}" y="110" width="${lit * 4}" height="5" fill="${P.a}"/><rect x="${sx}" y="110" width="${r1(cols * 4)}" height="5" fill="url(#nvnb)"/>`)
  // the LIVE row: VRAM = context as 8 memory chips, TDP = the 5-hour limit, CLK = burn a minute
  const f = nvFeed()
  const ly = 140
  s.push(`<path d="M16 ${ly - 14}H${W - 16}" stroke="${P.copper}"/>${D(16, ly, 'LIVE', 9.5, P.a, 'letter-spacing="1.4"')}`)
  let lx = 16 + dinW('LIVE', 9.5, 1.4) + 14
  s.push(D(lx, ly, 'VRAM', 9.5, P.muted, 'letter-spacing="1"'))
  lx += dinW('VRAM', 9.5, 1) + 6
  const vl = Math.round((clamp(f.ctxPct, 0, 100) / 100) * 8)
  const vc = f.ctxPct >= 95 ? P.alert : f.ctxPct >= 85 ? P.warn : P.a
  for (let i = 0; i < 8; i++) s.push(`<rect x="${lx + i * 7}" y="${ly - 9}" width="5" height="9" fill="${i < vl ? vc : P.track}"/>`)
  lx += 60
  s.push(M(lx, ly, `${Math.round(f.ctxPct)}%`, 11, P.text))
  lx += monoW('100%', 11) + 14
  if (W >= 380) {
    s.push(D(lx, ly, 'TDP', 9.5, P.muted, 'letter-spacing="1"') + M(lx + 26, ly, `${Math.round(f.limitPct)}%`, 11, P.text))
    lx += 26 + monoW('100%', 11) + 14
  }
  if (W >= 470) s.push(D(lx, ly, 'CLK', 9.5, P.muted, 'letter-spacing="1"') + M(lx + 26, ly, `${f.burn >= 1000 ? `${(f.burn / 1000).toFixed(1)}k` : Math.round(f.burn)}/min`, 11, P.text))
  // YIELD: the wafer, one die a badge (earned lit with its glyph, locked grey, the last the veiled secret)
  const wx = 52
  const wy = 196
  const secret = nvSecretFound(c.found)
  s.push(`<circle cx="${wx}" cy="${wy}" r="34" fill="#20262A" stroke="${P.silver}" stroke-width="1.2"/><path d="M${wx - 8} ${wy + 33.1}h16" stroke="${P.tile}" stroke-width="2"/>`)
  const got = BADGES.filter(b => (b.id === 'samurai' ? secret : c.badges.includes(b.id))).length
  // the dies share one font group (phase 2B: about 1 k saved, room for the hidden dies below)
  s.push(`<g font-family="${FONT}" font-size="8" text-anchor="middle">`)
  BADGES.forEach((b, i) => {
    const dx = wx - 22 + (i % 3) * 16
    const dy = wy - 22 + Math.floor(i / 3) * 16
    const earned = b.id === 'samurai' ? secret : c.badges.includes(b.id)
    const veiled = b.id === 'samurai' && !earned
    s.push(`<g><title>${esc(veiled ? '???: Keep exploring.' : `${b.name}: ${b.how}`)}</title><rect x="${dx}" y="${dy}" width="13" height="13" rx="1" fill="${earned ? P.a : P.track}" stroke="${earned ? P.a2 : P.line}" stroke-width=".8"/><text x="${dx + 6.5}" y="${dy + 9.6}" fill="${earned ? P.ink : P.muted}">${esc(veiled ? '?' : b.icon)}</text></g>`)
  })
  // phase 2B: the three hidden skins' own dies on the wafer's right edge, a `?` until each one's own flag is found
  s.push(`<g data-h="dies" font-size="5.5" text-anchor="middle">${HIDDEN_DIES.map(([id, icon, name, how], i) => {
    const on = (c.found ?? []).includes(id)
    const dy = wy - 13 + i * 9
    return `<g><title>${esc(on ? `${name}: ${how}` : 'A hidden die. Keep exploring.')}</title><rect x="${wx + 26}" y="${dy}" width="7" height="7" rx=".8" fill="${on ? P.a2 : P.track}" stroke="${on ? P.a : P.line}" stroke-width=".7"/><text x="${wx + 29.5}" y="${dy + 5.6}" fill="${on ? P.ink : P.muted}">${on ? icon : '?'}</text></g>`
  }).join('')}</g>`)
  s.push('</g>')
  s.push(D(100, 178, `YIELD ${got} / ${BADGES.length}`, 11, P.text, 'letter-spacing="1.2"'))
  const next = BADGES.find(b => b.id !== 'samurai' && !c.badges.includes(b.id))
  if (next) s.push(T(100, 196, fit(`Next die: ${next.name} · ${next.how}`, 11, W - 116), 11, P.sub))
  s.push(T(100, 214, fit(`Rank ladder: FERMI → … → ${archOf(level + 1)} next`, 10.5, W - 116), 10.5, P.muted))
  s.push(T(W - 14, H - 10, 'unofficial fan parody · not affiliated', 9, P.muted, 'text-anchor="end"'))
  return `${s.join('')}</svg>`
}
export const credAlt = (c: Cred): string => `Your silicon: level ${levelOf(c.xp)}, ${archOf(levelOf(c.xp))}-class, ${c.jobs} jobs shipped`

// ---------------------------------------------------------------- 3. KEYNOTE: the slide, its stage, the joke crawl
const SLIDE_H = 112
/** The fake market cap: the session's own numbers in a crawl that says it is not real. No ticker symbol, no real price. */
export const capLine = (usd: number, gpus: number, keynotes: number): string => `SESSION ▲ $${usd.toFixed(2)} · ${gpus} GPU${gpus === 1 ? '' : 's'} in the cluster · ${keynotes} keynote${keynotes === 1 ? '' : 's'} shipped · market cap of this session: ${usd.toFixed(2)} TRILLION* · *cents · not a real stock · not financial advice`
export const keynoteHeight = (working: boolean): number => (working ? 214 : 196)
export const keynoteCard = (W: number, task: string, working: boolean, done: number, total: number, legends: any[], m: NvMode, steps: { title: string; state: string; note?: string }[] = []): string => {
  const P = pal(m)
  const H = keynoteHeight(working)
  const f = nvFeed()
  const at = f.at || Date.now()
  const s = [svgOpen(W, H, `${CSS}.nvcr{animation:nvcr var(--cd,30s) steps(var(--cn,360)) infinite}@keyframes nvcr{to{transform:translateX(var(--cx,-600px))}}.nvph{animation:nvph 2.4s steps(1) infinite}@keyframes nvph{50%{opacity:.15}}.nvst{opacity:0;animation:nvst 30s steps(1) infinite}@keyframes nvst{0%,8.6%{opacity:1}8.7%,100%{opacity:0}}@media (prefers-reduced-motion: reduce){.nvcr,.nvph,.nvst{animation:none}.nvst{display:none}}`), frame(W, H, 'KEYNOTE', m, working && total ? `SLIDE ${done} / ${total}` : 'STANDBY')]
  // the slide
  const sx = 8
  const sy = 34
  const sw = W - 16
  s.push(`<rect x="${sx}" y="${sy}" width="${sw}" height="${SLIDE_H}" rx="3" fill="#000000" stroke="${P.line}"/><rect x="${sx}" y="${sy}" width="${sw}" height="2" fill="${P.a}"/>`)
  if (working || task) {
    const words = String(task || 'Getting the slides ready').split(/\s+/)
    const lines: string[] = ['']
    for (const w of words) {
      const cur = lines[lines.length - 1] as string
      if (dinW(`${cur} ${w}`.trim(), 17, 0.4) <= sw - 28) lines[lines.length - 1] = `${cur} ${w}`.trim()
      else if (lines.length < 2) lines.push(w)
      else { lines[1] = fit(`${lines[1]} ${w}`, 17, sw - 28, (x, z) => dinW(x, z, 0.4)); break }
    }
    lines.forEach((l, i) => s.push(D(sx + 12, sy + 24 + i * 19, l, 17, '#FFFFFF', 'letter-spacing=".4"')))
    const uy = sy + 24 + (lines.length - 1) * 19 + 7
    s.push(`<rect x="${sx + 12}" y="${uy}" width="40" height="2" fill="${P.a}"/>`)
    steps.slice(0, Math.max(0, Math.floor((sy + SLIDE_H - uy - 8) / 15))).forEach((st, i) => {
      const y = uy + 16 + i * 15
      const c = st.state === 'done' ? P.done : st.state === 'running' ? P.a : st.state === 'failed' ? P.alert : P.muted
      s.push(`<rect${st.state === 'running' ? ' class="nv-run"' : ''} x="${sx + 14}" y="${y - 7}" width="6" height="6" fill="${st.state === 'pending' ? 'none' : c}" stroke="${c}"/>`)
      s.push(T(sx + 28, y, fit(st.title, 11.5, sw * 0.55), 11.5, st.state === 'done' ? P.sub : P.text))
      if (st.note && sw > 360) s.push(T(sx + 34 + Math.min(sansW(st.title, 11.5), sw * 0.55), y, fit(st.note, 10.5, sw * 0.4 - 40), 10.5, P.muted))
    })
  } else {
    // idle: PAST KEYNOTES (the closed jobs of 3+ min)
    s.push(D(sx + 12, sy + 24, 'PAST KEYNOTES', 17, '#FFFFFF', 'letter-spacing=".4"'), `<rect x="${sx + 12}" y="${sy + 31}" width="40" height="2" fill="${P.a}"/>`)
    const ls = legends.slice(-4).reverse()
    if (!ls.length) s.push(T(sx + 12, sy + 54, 'No keynotes yet. A job of 3+ minutes gets one.', 11.5, P.sub))
    ls.forEach((l: any, i: number) => {
      const mins = Math.max(1, Math.round((l.ms ?? 0) / 60_000))
      s.push(`<rect x="${sx + 14}" y="${sy + 46 + i * 16}" width="6" height="6" fill="${P.done}"/>`, T(sx + 28, sy + 53 + i * 16, fit(`${l.task} · ${mins} min`, 11.5, sw - 44), 11.5, P.text))
    })
  }
  // the stage under the slide: a floor, the presenter (stand; presenting in a window every 30 s while working), the audience
  const fy = sy + SLIDE_H + 46
  s.push(`<path d="M8 ${fy}H${W - 8}" stroke="${P.line}"/>`)
  const jx = 22
  s.push(px(SP.NV_JENSEN_IDLE, jx, fy - spH(SP.NV_JENSEN_IDLE) + 1, 1))
  if (working) s.push(`<g class="nvst" style="animation-delay:-${(unit('nvst') * 30).toFixed(1)}s"><rect x="${jx - 2}" y="${fy - 47}" width="20" height="48" fill="${P.tile}"/>${px(SP.NV_JENSEN_PRESENT, jx - 1, fy - spH(SP.NV_JENSEN_PRESENT) + 1, 1)}</g>`)
  const ax0 = 60
  s.push(`<defs><pattern id="nvau" x="${ax0}" y="${fy - 12}" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M2 12a6 6 0 0 1 12 0z" fill="#2C3828"/><circle cx="8" cy="4" r="3.4" fill="#2C3828"/></pattern></defs><rect x="${ax0}" y="${fy - 12}" width="${Math.max(0, Math.floor((W - 16 - ax0) / 16) * 16)}" height="12" fill="url(#nvau)"/>`)
  if (working) for (let i = 0; i < 3; i++) s.push(`<rect class="nvph" style="animation-delay:-${(i * 0.7).toFixed(1)}s" x="${ax0 + 5 + Math.floor(unit(`nvph${i}`) * Math.max(1, (W - 16 - ax0) / 16 - 1)) * 16}" y="${fy - 9}" width="3" height="4" fill="${P.ray}"/>`)
  if (m === 'rtx') s.push(`<g opacity=".15" transform="translate(0 ${2 * (sy + SLIDE_H) + 2}) scale(1 -1)"><rect x="${sx}" y="${sy + SLIDE_H - 20}" width="${sw}" height="20" fill="#FFFFFF" opacity=".25"/></g>`)
  // the lower third: LIVE ● KEYNOTE, then the joke crawl (working only; still at rest)
  if (working) {
    const ly = H - 22
    const line = nvCrawl(capLine(f.totalUsd, f.inFlight, legends.length), at) // phase 2A: headlines, ▼/▲, event takeovers (M8)
    const tw = dinW('LIVE ● KEYNOTE', 9, 1) + 14
    const lw = sansW(line, 10.5) + 40
    s.push(`<rect x="8" y="${ly}" width="${W - 16}" height="16" fill="#000000"/><defs><clipPath id="nvlt"><rect x="${8 + tw}" y="${ly}" width="${W - 16 - tw}" height="16"/></clipPath></defs>`)
    // COMPLIANT EDITION, the quiet one (the review): its crawl stands still
    s.push(`<g clip-path="url(#nvlt)"><g${m === 'compliant' ? '' : ' class="nvcr"'} style="--cx:-${Math.round(lw)}px;--cd:${Math.round(lw / 30)}s;--cn:${Math.round(lw / 30) * 12}">${T(12 + tw, ly + 11.5, line, 10.5, P.sub)}${T(12 + tw + lw, ly + 11.5, line, 10.5, P.sub)}</g></g>`)
    s.push(`<rect x="8" y="${ly}" width="${tw}" height="16" fill="${P.a}"/>${D(15, ly + 11.5, 'LIVE ● KEYNOTE', 9, P.ink, 'letter-spacing="1"')}`)
  }
  void at
  return `${s.join('')}</svg>`
}
export const keynoteAlt = (working: boolean, done: number, total: number): string => `Keynote: ${working ? 'live' : 'standby'}, slide ${done} of ${total}`

// ---------------------------------------------------------------- 4. PROFILER: the tool log as a GPU profiler timeline
export const kindOf = (tool: string): 'read' | 'edit' | 'run' | 'agent' | 'web' | 'other' => (/^(Read|Grep|Glob|LS|ToolSearch)$/.test(tool) ? 'read' : /^(Edit|MultiEdit|Write|NotebookEdit)$/.test(tool) ? 'edit' : /^(Bash|PowerShell)$/.test(tool) ? 'run' : /^(Agent|Task)$/.test(tool) ? 'agent' : /^Web/.test(tool) ? 'web' : 'other')
const KIND_COL: Record<string, string> = { read: '#7FE7FF', edit: '#76B900', run: '#FFB627', agent: '#F1F5EC', web: '#C9A7FF', other: '#8C9A83' }
export const profilerHeight = (beats: Beat[]): number => 78 + Math.min(5, Math.max(1, new Set(beats.slice(-60).map(b => b.who || 'lead')).size)) * 14 + 22
export const profilerCard = (W: number, beats: Beat[], pick: number, m: NvMode, live = true): string => {
  const P = pal(m)
  const bs = beats.slice(-60)
  const H = profilerHeight(beats)
  const s = [svgOpen(W, H, CSS), frame(W, H, 'PROFILER', m, `${beats.length} KERNEL${beats.length === 1 ? '' : 'S'}`)]
  if (!bs.length) {
    s.push(T(16, 60, 'No kernels yet. Every tool call is one.', 11.5, P.sub))
    return `${s.join('')}</svg>`
  }
  const whos = [...new Set(bs.map(b => b.who || 'lead'))]
  const lanes = whos.slice(0, 5)
  const more = whos.length - lanes.length
  const lx = 70
  const x1 = W - 22
  const t0 = (bs[0] as Beat).at
  const t1 = Math.max(t0 + 1000, (bs[bs.length - 1] as Beat).at + 2000)
  const X = (t: number) => lx + ((t - t0) / (t1 - t0)) * (x1 - lx)
  // the ruler
  const y0 = 40
  s.push(`<path d="M${lx} ${y0}H${x1}" stroke="${P.line}"/>`)
  for (let i = 0; i <= 4; i++) s.push(`<path d="M${r1(lx + (i * (x1 - lx)) / 4)} ${y0 - 3}v3" stroke="${P.line}"/>`)
  s.push(M(lx, y0 - 5, `-${Math.max(1, Math.round((t1 - t0) / 1000))}s`, 8, P.muted), M(x1, y0 - 5, 'now', 8, P.muted, 'text-anchor="end"'))
  lanes.forEach((w, li) => {
    const y = y0 + 10 + li * 14
    s.push(T(14, y + 8, fit(w, 10, lx - 20), 10, li === 0 ? P.a2 : P.sub), `<path d="M${lx} ${y + 4}H${x1}" stroke="${P.track}"/>`)
  })
  if (more > 0) s.push(T(14, y0 + 10 + lanes.length * 14 + 8, `+${more}`, 10, P.muted))
  let labels = ''
  bs.forEach((b, i) => {
    const li = lanes.indexOf(b.who || 'lead')
    if (li < 0) return
    const y = y0 + 10 + li * 14
    const nxt = bs.slice(i + 1).find(n => (n.who || 'lead') === (b.who || 'lead'))
    const x = X(b.at)
    const w = clamp((nxt ? X(nxt.at) : x + 20) - x - 1, 4, 40)
    const k = kindOf(b.tool)
    const isPick = beats.length - bs.length + i === pick
    s.push(`<rect x="${r1(x)}" y="${y}" width="${r1(Math.min(w, x1 - x))}" height="8" fill="${KIND_COL[k]}"${isPick ? ` stroke="#FFFFFF"` : ''}/>`)
    if (w >= 28) labels += `<text x="${r1(x + 2)}" y="${y + 6.5}">${esc(fit(b.tool, 7, w - 4, (q, z) => monoW(q, z)))}</text>`
    if (k === 'agent' && li === 0) {
      const tgt = lanes.indexOf(String(b.text).split(':')[0] ?? '')
      if (tgt > 0) s.push(`<path d="M${r1(x + 2)} ${y + 8}V${y0 + 10 + tgt * 14}" stroke="${P.sub}" stroke-dasharray="2 2"/>`)
    }
  })
  if (labels) s.push(`<g font-family="${MONO}" font-size="7" fill="${P.ink}">${labels}</g>`)
  if (live) s.push(`<path class="nv-led" d="M${x1} ${y0 + 4}V${y0 + 10 + lanes.length * 14}" stroke="${P.a}" stroke-width="1.4"/>`)
  const pk = beats[pick] ?? beats[beats.length - 1]
  if (pk) {
    const tm = new Date(pk.at)
    const hh = [tm.getHours(), tm.getMinutes(), tm.getSeconds()].map(n => String(n).padStart(2, '0')).join(':')
    s.push(T(14, H - 12, fit(`${pk.tool} · ${pk.text} · ${pk.who || 'lead'} · ${hh}`, 11.5, W - 28), 11.5, P.text))
  }
  return `${s.join('')}</svg>`
}
export const profilerAlt = (beats: Beat[], pick: number): string => {
  const b = beats[pick] ?? beats[beats.length - 1]
  return `Profiler: ${beats.length} tool calls${b ? `, latest: ${b.tool} ${b.text}` : ''}`
}

// ---------------------------------------------------------------- 5. AI FACTORY: the hierarchy as racks on a datacenter floor
export type NvOrg = { label: string; color: string; kind: string; status?: string; isQuiet?: boolean; children: NvOrg[] }
export const factoryCard = (W: number, root: NvOrg, m: NvMode, ctxPct = nvFeed().ctxPct): string => {
  const P = pal(m)
  const racks = new Map<string, NvOrg[]>()
  const walk = (ns: NvOrg[], role: string): void => {
    for (const n of ns) {
      if (n.kind === 'agent') racks.set(role, [...(racks.get(role) ?? []), n])
      walk(n.children, n.kind === 'agent' ? role : n.label)
    }
  }
  walk(root.children, 'crew')
  const rows = [...racks.entries()]
  // As many racks as the card holds at 54 px each (a narrow pane drew them past its edge), five at most; the rest a "+N" slot.
  const fitN = Math.max(1, Math.floor((W - 108 - 16 + 8) / 62))
  const cap = rows.length > Math.min(5, fitN) ? Math.max(1, Math.min(5, fitN - 1)) : Math.min(5, fitN)
  const shown = rows.slice(0, cap)
  const trays = Math.max(1, ...shown.map(([, a]) => Math.min(6, a.length)))
  const H = Math.max(150, 96 + trays * 13 + 30)
  const s = [svgOpen(W, H, `${CSS}.nvch{animation:nvch .8s steps(4) infinite}@keyframes nvch{to{transform:translateX(12px)}}@media (prefers-reduced-motion: reduce){.nvch{animation:none}}`), frame(W, H, 'AI FACTORY', m, rows.length ? `${rows.reduce((n, [, a]) => n + a.length, 0)} GPUs · ${rows.length} RACKS` : '1 NODE')]
  // the head node (the Manager) with its PDU (the Token Manager) and the presenter beside it, arms at ease
  const hx = 16
  const hy = 44
  s.push(`<rect x="${hx}" y="${hy}" width="64" height="40" rx="2" fill="${P.tile2}" stroke="${P.line}"/>${D(hx + 6, hy + 13, 'HEAD NODE', 8.5, P.sub, 'letter-spacing=".8"')}${T(hx + 6, hy + 28, fit(root.label || 'Manager', 10, 54), 10, P.text)}`)
  const running = rows.some(([, a]) => a.some(n => n.status === 'running'))
  s.push(`<rect x="${hx}" y="${hy + 44}" width="64" height="8" fill="${P.tile2}" stroke="${P.line}"/><rect x="${hx + 2}" y="${hy + 46}" width="${r1(60 * clamp(nvFeed().burn / 20_000, 0.05, 1))}" height="4" fill="${P.warn}"/><circle${running ? '' : ' class="nv-sby"'} cx="${hx + 58}" cy="${hy + 6}" r="1.6" fill="${P.a}"/>`)
  s.push(px(SP.NV_JENSEN_IDLE, hx + 66, hy + 56 - spH(SP.NV_JENSEN_IDLE), 1))
  // racks: one per role, a tray per agent
  const rx0 = hx + 92
  const rw = Math.max(54, Math.min(120, (W - rx0 - 16) / Math.max(1, shown.length + (rows.length > cap ? 1 : 0)) - 8))
  const fy = H - 18
  // cable trays: copper rails along the ceiling from the head node to each rack, packets while agents run
  if (shown.length) {
    const end = rx0 + (shown.length - 1) * (rw + 8) + rw / 2
    s.push(`<path d="M${hx + 32} ${hy}V36H${r1(end)}" fill="none" stroke="${P.copper}" stroke-width="1.6"/>`)
    if (running) s.push(`<path class="nvP" d="M${hx + 32} ${hy}V36H${r1(end)}" fill="none" stroke="${P.a}" stroke-width="1.6" stroke-dasharray="4 40" style="--pl:-44px;--pd:1.2s;--ps:12"/>`)
  }
  if (ctxPct >= 85) s.push(`<defs><linearGradient id="nvhz" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P.warn}" stop-opacity=".22"/><stop offset="1" stop-color="${P.warn}" stop-opacity="0"/></linearGradient></defs><rect x="${rx0 - 4}" y="38" width="${W - rx0 - 12}" height="18" fill="url(#nvhz)"/>`)
  shown.forEach(([role, agents], i) => {
    const x = rx0 + i * (rw + 8)
    const top = 46
    s.push(`<rect x="${r1(x)}" y="${top}" width="${r1(rw)}" height="${fy - top}" rx="2" fill="${P.tile2}" stroke="${P.line}"/><path d="M${r1(x + rw / 2)} 36V${top}" stroke="${P.copper}" stroke-width="1.2"/>`)
    const lw = Math.min(rw - 6, sansW(role, 9.5, 0, true) + 12)
    s.push(`<path d="M${r1(x + 3 + 2)} ${top + 4}h${r1(lw - 4)}l2 2v8l-2 2h${r1(-(lw - 4))}l-2 -2v-8z" fill="none" stroke="${agents[0]?.color ?? P.a}"/>${T(x + 9, top + 14.5, fit(role, 9.5, lw - 10), 9.5, P.text, '', 700)}`)
    agents.slice(0, 6).forEach((a, k) => {
      const ty = top + 24 + k * 13
      const st = a.status ?? 'idle'
      const led = st === 'running' ? P.a : st === 'done' ? P.done : st === 'failed' ? P.alert : a.isQuiet ? P.warn : P.track
      s.push(`<g><title>${esc(a.label)}</title><rect x="${r1(x + 4)}" y="${ty}" width="${r1(rw - 8)}" height="10" fill="#0A0D0A" stroke="${P.line}" stroke-width=".6"/><circle cx="${r1(x + 9)}" cy="${ty + 5}" r="3" fill="none" stroke="${P.silver}" stroke-width=".7"/><circle cx="${r1(x + 17)}" cy="${ty + 5}" r="3" fill="none" stroke="${P.silver}" stroke-width=".7"/>`)
      if (st === 'running') s.push(`<g clip-path="url(#nvtc${i}_${k})"><defs><clipPath id="nvtc${i}_${k}"><rect x="${r1(x + rw - 22)}" y="${ty + 3}" width="16" height="4"/></clipPath></defs><path class="nvch" d="M${r1(x + rw - 34)} ${ty + 3}h2v4h-2zM${r1(x + rw - 30)} ${ty + 3}h2v4h-2zM${r1(x + rw - 22)} ${ty + 3}h2v4h-2zM${r1(x + rw - 18)} ${ty + 3}h2v4h-2zM${r1(x + rw - 10)} ${ty + 3}h2v4h-2z" fill="${led}"/></g>`)
      else s.push(`<rect x="${r1(x + rw - 12)}" y="${ty + 3}" width="4" height="4" fill="${led}"/>`)
      if (rw >= 96) s.push(T(x + 24, ty + 8, fit(a.label, 7.5, rw - 52), 7.5, P.sub))
      s.push('</g>')
    })
    if (agents.length > 6) s.push(T(x + 6, fy - 4, `+${agents.length - 6}`, 9, P.muted))
  })
  if (rows.length > cap) s.push(T(rx0 + cap * (rw + 8), fy - 6, `+${rows.length - cap}`, 11, P.muted))
  if (!rows.length) s.push(T(rx0, 76, '1 node · waiting for a cluster', 11.5, P.sub))
  s.push(`<path d="M8 ${fy}H${W - 8}" stroke="${P.line}"/>`)
  return `${s.join('')}</svg>`
}

// ---------------------------------------------------------------- the pane's floor and heat
/** The pane floor: a perforated raised-floor tile with faint copper traces (one 64 by 64 pattern, 4%). */
export const backdrop = (W: number, H: number, m: NvMode): string => {
  const P = pal(m)
  return `<defs><pattern id="nvfl" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M0 .5H64M.5 0V64" stroke="${P.line}" stroke-width="1"/><path d="M8 16h20l6 6v22M40 8v14l8 8h12" fill="none" stroke="${P.a}" stroke-width="1"/><circle cx="34" cy="44" r="2" fill="none" stroke="${P.a}"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#nvfl)" opacity=".04"/>`
}
/** The TDP bar: 5 segments, amber to red, for the pane's heat level 0-5. */
export const heat = (x: number, y: number, level: number, m: NvMode): string => {
  const P = pal(m)
  const cols = [P.warn, P.warn, '#FF8A3A', P.alert, P.alert]
  let s = D(x, y + 8, 'TDP', 8, P.muted, 'letter-spacing="1"')
  for (let i = 0; i < 5; i++) s += `<rect x="${x + 18 + i * 5.5}" y="${y}" width="4" height="9" fill="${i < level ? cols[i] : P.track}"/>`
  return s
}
export { DIN }
