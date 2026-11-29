// NVIDIA (an unofficial fan parody, not affiliated with NVIDIA; see skins/README.md): the tokens, type and the slim band's
// pieces. The band is a graphics card's circuit board: its dividers are copper traces (`rule`), its progress bar is a GPU die
// whose cores light as the job runs (`die`), its foot is the gold edge connector, and the keynote presenter (an affectionate
// pixel caricature: the black leather jacket and the stage, nothing else) talks from the left. Two modes: KEYNOTE (calm, the
// default) and RTX ON (glossy, reflected, lit), switched by typing `rtx on` / `rtx off` as the whole prompt.
// Every mark here is our own: no real logo, wordmark or brand asset. Pure SVG strings; state lives in nvidia-show.ts.
/* eslint-disable @typescript-eslint/no-explicit-any */
import { esc, hash, px, r1, sansW, spW, unit } from './invincible'
import { pin } from './smooth'
import { silhouette } from './stage/frames'
import * as SP from './nvidia-sprites'
import { nvFeed } from './nvidia-show'

export { esc, r1, sansW, unit, hash }
/** The look's two modes, and (phase 2B) the three hidden skins' own looks (nvidia-hidden.ts): each paints with its own tokens. */
export type NvMode = 'keynote' | 'rtx' | 'booth' | 'kitchen' | 'compliant'

// ---------------------------------------------------------------- tokens (nvidia-look.md §2; WCAG AA checked in nvidia.test.ts)
export const KEYNOTE = {
  bg: '#050705', tile: '#0B0E0A', tile2: '#121710', track: '#1B2317', line: '#2A3524', grid: '#0F140D',
  a: '#76B900', a2: '#B4F03C', done: '#4FE3C5', warn: '#FFB627', alert: '#FF5B4A',
  text: '#F1F5EC', sub: '#B7C3AD', muted: '#8C9A83',
  copper: '#23361A', via: '#3C5A2A', ray: '#7FE7FF', hot: '#E8FFC2', gold: '#D9A43B', goldShade: '#8C6A24', silver: '#9AA3A8', silk: '#6F8763',
  ink: '#050705',
}
export const RTX = {
  bg: '#000000', tile: '#060806', tile2: '#0D110B', track: '#161D12', line: '#2E3D24', grid: '#0A0D08',
  a: '#8EE000', a2: '#D0FF5A', done: '#5CF0D3', warn: '#FFC23A', alert: '#FF6452',
  text: '#F6FFEF', sub: '#C1CFB5', muted: '#93A38A',
  copper: '#2C4A1E', via: '#4C7334', ray: '#8AEEFF', hot: '#F4FFE8', gold: '#E6B44A', goldShade: '#9A7428', silver: '#B4BEC3', silk: '#7A946C',
  ink: '#050705',
}
// phase 2B (hidden skins, nvidia-EGGS.md §7): THE BOOTH, 1993 (a warm diner booth: vinyl red, mustard, coffee and cream),
// KITCHEN KEYNOTE (oven glow, copper pots, herb green on a warm dark counter), COMPLIANT EDITION (cut down: sage and greys).
export const BOOTH = {
  bg: '#140B07', tile: '#1E120C', tile2: '#2A1910', track: '#3A2416', line: '#5A3A22', grid: '#1A0F09',
  a: '#E8503F', a2: '#F7C548', done: '#7FD6B0', warn: '#FFB04A', alert: '#FF7A66',
  text: '#FFF2DC', sub: '#E2C9A6', muted: '#B39878',
  copper: '#4A2E1A', via: '#6E4526', ray: '#FFE7B0', hot: '#FFF6E0', gold: '#E8B04A', goldShade: '#8A6326', silver: '#C8B9A3', silk: '#9A7B58',
  ink: '#140B07',
}
export const KITCHEN = {
  bg: '#100D0A', tile: '#191410', tile2: '#221B15', track: '#2E251C', line: '#4A3B2C', grid: '#15110D',
  a: '#F08A3C', a2: '#FFC27A', done: '#8EDB7A', warn: '#FFD04A', alert: '#FF6A55',
  text: '#FFF5EA', sub: '#E3D2C0', muted: '#B09C88',
  copper: '#3E2E20', via: '#6A4C32', ray: '#FFD9A0', hot: '#FFF0DC', gold: '#E3A84A', goldShade: '#8C6424', silver: '#C9BFB5', silk: '#9C8670',
  ink: '#100D0A',
}
export const COMPLIANT = {
  bg: '#0A0B0A', tile: '#111311', tile2: '#171A17', track: '#222622', line: '#343A34', grid: '#0E100E',
  a: '#8FA77A', a2: '#C2D1B4', done: '#9FC7BE', warn: '#D9B865', alert: '#E07A6E',
  text: '#E8ECE6', sub: '#B4BCB0', muted: '#8F988B',
  copper: '#252B24', via: '#3A4239', ray: '#B9C8CC', hot: '#E8ECE6', gold: '#B8A06A', goldShade: '#6E6244', silver: '#9AA09A', silk: '#6E776A',
  ink: '#0A0B0A',
}
export type Pal = typeof KEYNOTE
export const pal = (m: NvMode): Pal => (m === 'rtx' ? RTX : m === 'booth' ? BOOTH : m === 'kitchen' ? KITCHEN : m === 'compliant' ? COMPLIANT : KEYNOTE)
export const BOSS = ['#76B900', '#B4F03C', '#F1F5EC', '#7FE7FF', '#76B900']
export const ROLES = ['#B4F03C', '#7FE7FF', '#FFB627', '#C9A7FF', '#F1F5EC', '#4FE3C5', '#FF9A8A', '#E6C76A']
/** The disclaimer, word for word, wherever the skin explains itself (skins/README.md, the boot strip's hover, the cred card). */
export const DISCLAIMER = 'NVIDIA (this skin) is an unofficial fan parody. Not affiliated with, endorsed by or sponsored by NVIDIA Corporation. Every mark, chip and drawing here is our own; no real logos.'

// ---------------------------------------------------------------- type
export const FONT = "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif"
export const DIN = "'DIN Alternate','DIN Condensed',Bahnschrift,'D-DIN','Roboto Condensed','Arial Narrow',sans-serif"
export const MONO = "'SF Mono',Menlo,Consolas,monospace"
// DIN Alternate Bold, measured in Chrome (em per glyph). Unknown glyphs count as a wide 0.62.
const DIN_EM: Record<string, number> = { A: 0.61, B: 0.61, C: 0.556, D: 0.63, E: 0.556, F: 0.537, G: 0.61, H: 0.648, I: 0.258, J: 0.481, K: 0.63, L: 0.556, M: 0.758, N: 0.684, O: 0.61, P: 0.593, Q: 0.61, R: 0.61, S: 0.574, T: 0.5, U: 0.63, V: 0.556, W: 0.832, X: 0.536, Y: 0.5, Z: 0.519, ' ': 0.24, '.': 0.24, ',': 0.24, ':': 0.24, '·': 0.186, '/': 0.333, '%': 0.519, $: 0.48, '●': 0.604, '-': 0.407, '+': 0.6, "'": 0.24, '!': 0.258, '?': 0.463, '*': 0.4 }
export const dinW = (s: string, size: number, ls = 0): number => [...String(s)].reduce((w, ch) => w + (DIN_EM[ch] ?? (/[0-9]/.test(ch) ? 0.48 : /[a-z]/.test(ch) ? 0.53 : 0.62)) * size + ls, 0)
export const monoW = (s: string, size: number, ls = 0): number => [...String(s)].length * (size * 0.602 + ls)
export const T = (x: number, y: number, text: string, size: number, fill: string, extra = '', weight = 400): string => `<text x="${r1(x)}" y="${r1(y)}" font-family="${FONT}" font-size="${size}"${weight !== 400 ? ` font-weight="${weight}"` : ''} fill="${fill}" ${extra}>${esc(text)}</text>`
export const D = (x: number, y: number, text: string, size: number, fill: string, extra = ''): string => `<text x="${r1(x)}" y="${r1(y)}" font-family="${DIN}" font-size="${size}" font-weight="700" fill="${fill}" ${extra}>${esc(text)}</text>`
export const M = (x: number, y: number, text: string, size: number, fill: string, extra = ''): string => `<text x="${r1(x)}" y="${r1(y)}" font-family="${MONO}" font-size="${size}" fill="${fill}" ${extra}>${esc(text)}</text>`
export const svgOpen = (W: number, H: number, css: string): string => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" style="font-variant-numeric:tabular-nums"><style>${css}</style>`

// ---------------------------------------------------------------- CSS (every loop is stepped; every one stops under reduced motion)
export const CSS = `
.nv-run{animation:nv-run .8s steps(1) infinite}@keyframes nv-run{50%{opacity:.3}}
.nv-led{animation:nv-led 1s steps(1) infinite}@keyframes nv-led{50%{opacity:.35}}
.nv-hot{animation:nv-hot 1s steps(1) infinite}@keyframes nv-hot{50%{opacity:.55}}
.nv-lid{opacity:0;animation:nv-lid 5.2s steps(1) infinite}@keyframes nv-lid{0%,97.6%{opacity:0}97.7%,100%{opacity:1}}
.nv-talk{opacity:0;animation:nv-talk 14s steps(1) infinite}@keyframes nv-talk{0%,2%,4%,6%,8%,10%,12%,14%,16%{opacity:1}1%,3%,5%,7%,9%,11%,13%,15%,17%,100%{opacity:0}}
.nv-pres{opacity:0;animation:nv-pres 48s steps(1) infinite}@keyframes nv-pres{0%,5.4%{opacity:1}5.5%,100%{opacity:0}}
.nv-fan{animation:nv-fan .4s steps(1) infinite}@keyframes nv-fan{50%{transform:rotate(45deg)}}
.nv-fan2{animation-duration:.2s}
.nv-tw{opacity:0;animation:nv-tw .6s steps(1) infinite}@keyframes nv-tw{0%,32%{opacity:1}33%,100%{opacity:0}}
.nv-tw3{animation-duration:.3s}
.nv-walk{animation:nv-walk var(--wd,4s) steps(var(--wn,10)) infinite}@keyframes nv-walk{to{transform:translateX(var(--wx,100px))}}
.nv-chk{animation:nv-chk .5s steps(1) infinite}@keyframes nv-chk{50%{transform:translateX(4px)}}
.nv-wisp{animation:nv-wisp 1.2s steps(3) infinite}@keyframes nv-wisp{to{transform:translateY(-3px);opacity:.2}}
.nv-sby{opacity:.25;animation:nv-sby 4s steps(1) infinite}@keyframes nv-sby{0%,2.4%{opacity:1}2.5%,100%{opacity:.25}}
.nv-gl{animation:nv-gl var(--gp,12s) steps(1) infinite}@keyframes nv-gl{0%,2.9%{opacity:1}3%,100%{opacity:0}}
@media (prefers-reduced-motion: reduce){
 .nv-run,.nv-led,.nv-hot,.nv-fan,.nv-tw,.nv-walk,.nv-chk,.nv-wisp,.nv-sby,.nv-gl{animation:none}
 .nv-lid,.nv-talk,.nv-pres,.nv-tw,.nv-wisp,.nv-gl{display:none}
}`

// ---------------------------------------------------------------- our own mark: "the Core" (a chip package with a circuit)
/** A 14 by 14 chip package at (x, y), scaled `s`: lime body, pin stubs, a black die window and an angular trace into a white core. */
export const core = (x: number, y: number, s = 1, m: NvMode = 'keynote'): string => {
  const P = pal(m)
  return `<g transform="translate(${r1(x)} ${r1(y)})${s !== 1 ? ` scale(${s})` : ''}" shape-rendering="crispEdges"><path d="M3 0h1v2H3zM6.5 0h1v2h-1zM10 0h1v2h-1zM3 12h1v2H3zM6.5 12h1v2h-1zM10 12h1v2h-1z" fill="${P.a}"/><rect y="1.5" width="14" height="11" rx="2" fill="${P.a}"/><rect x="3" y="3" width="8" height="8" fill="${P.ink}"/><path d="M3 9.5h5.5v-5h-4v3h2" fill="none" stroke="${P.a}" stroke-width="1"/><rect x="6" y="6" width="2" height="2" fill="#FFFFFF"/></g>`
}

// ---------------------------------------------------------------- band geometry (nvidia-look.md §3.1, §4)
export const BAND_H = 140
/** The rails: R0 inside the top edge, R1 the header rule, R2 the row rule, R3 above the gold fingers. */
export const R0 = 4.5
export const R1 = 32.5
export const R2 = 84.5
export const R3 = 129.5
/** The gutters: G0 left of the figure, G1 between the figure and the title (a single trace: the title starts at 64). */
export const G0 = 8.5
export const G1 = 57.5
export const g3 = (W: number): number => W - 8.5
/** The die (the task row's gauge): its package box and its cores (3 by 3 on a 4 px pitch, SMs of 6 with a 2 px cache gap). */
export const DIE_Y = 62
export const DIE_H = 16
const SM = 6
const SM_W = SM * 4 + 2
export const colX = (col: number): number => Math.floor(col / SM) * SM_W + (col % SM) * 4
export const colsIn = (w: number): number => {
  let n = 0
  while (colX(n) + 3 <= w) n++
  return n
}

// ---------------------------------------------------------------- the rails (sl.rule): copper traces with chamfers and via pads
/** A horizontal or vertical copper trace from (x1, y1) to (x2, y2), 45° chamfered ends and a via at each end. RTX ON adds a
 *  static 3 px underglow (a fake bloom, no filter). The readout divider (vertical, y 40-76) is stretched to meet R1 and R2. */
export const rail = (x1: number, y1: number, x2: number, y2: number, m: NvMode): string => {
  const P = pal(m)
  const v = Math.abs(x1 - x2) < 0.01
  let a = [x1, y1]
  let b = [x2, y2]
  if (v && y1 > R1 && y2 < R2) { a = [x1, R1 + 3]; b = [x2, R2 - 3] }
  const [ax, ay] = a as [number, number]
  const [bx, by] = b as [number, number]
  // the chamfer: the trace leaves each via at 45° for 3 px (a little kink), then runs straight
  const d = v ? `M${r1(ax)} ${r1(ay)}v${r1(by - ay)}` : `M${r1(ax)} ${r1(ay - 2)}l2.5 2H${r1(bx - 2.5)}l2.5 -2`
  // RTX ON lights the board: every trace a lime core in a wide underglow, the vias lit (static, no filter); KEYNOTE stays dim copper
  const rtx = m === 'rtx'
  const via = (x: number, y: number) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="2" fill="${P.bg}" stroke="${rtx ? P.a2 : P.via}" stroke-width="1.2"/>`
  const glow = rtx ? `<path d="${d}" fill="none" stroke="${P.a}" stroke-width="5" stroke-opacity=".22"/>` : ''
  return `<g data-nv="rail">${glow}<path d="${d}" fill="none" stroke="${rtx ? P.a : P.copper}" stroke-width="1.3"${rtx ? ' stroke-opacity=".8"' : ''}/>${v ? '' : `${via(ax, ay - 2)}${via(bx, by - 2)}`}</g>`
}

// ---------------------------------------------------------------- the header
/** The live mode patch: KEYNOTE ● LIVE (the dot blinks while working) / KEYNOTE · STANDBY, or RTX ON in lime with a top highlight. */
const HIDDEN_PATCH: Partial<Record<NvMode, [string, string]>> = { booth: ['THE BOOTH · 1993', 'BOOTH'], kitchen: ['KITCHEN KEYNOTE', 'KITCHEN'], compliant: ['COMPLIANT EDITION', 'COMPLIANT'] }
const patchText = (m: NvMode, working: boolean, short: boolean): string => (m === 'rtx' ? 'RTX ON' : HIDDEN_PATCH[m] ? (HIDDEN_PATCH[m] as [string, string])[short ? 1 : 0] : short ? (working ? '● LIVE' : 'STANDBY') : working ? 'KEYNOTE ● LIVE' : 'KEYNOTE · STANDBY')
export const total = (x: number, y: number, usd: number, P: Pal): { svg: string; w: number } => {
  const v = `$${(Number.isFinite(usd) && usd > 0 ? usd : 0).toFixed(2)}`
  const w = sansW('Total ', 11.5) + sansW(v, 11.5, 0, true) + 2
  return { svg: `<text x="${r1(x)}" y="${y}" font-family="${FONT}" font-size="11.5" fill="${P.muted}" font-variant-numeric="tabular-nums">Total <tspan font-weight="700" fill="${P.text}">${v}</tspan></text>`, w }
}
/** The name, by the width the engine passes: >= 1100 full (Core, MISSION CONTROL, the KEYNOTE patch, the Total) · 900-1099 the
 *  patch without its KEYNOTE word · 700-899 no patch · under 700 no wordmark. The Total always stays (it is a number). */
export const name = (x: number, y: number, W: number, m: NvMode, usd: number, working: boolean): { svg: string; w: number } => {
  const P = pal(m)
  let s = core(x, y - 11.5, 1, m)
  let w = 14
  if (W >= 700) {
    s += D(x + 21, y, 'MISSION CONTROL', 10, P.a2, 'letter-spacing="1.4"')
    w = 21 + dinW('MISSION CONTROL', 10, 1.4)
  }
  if (W >= 900) {
    const label = patchText(m, working, W < 1100)
    const pw = dinW(label, 9.5, 1.2) + 14
    const px0 = x + w + 10
    const live = m === 'keynote' && working
    if (m === 'rtx') s += `<rect x="${r1(px0)}" y="${y - 11}" width="${r1(pw)}" height="15" rx="2" fill="${P.ink}" stroke="${P.a}"/><rect x="${r1(px0 + 1)}" y="${y - 10}" width="${r1(pw - 2)}" height="1" fill="#FFFFFF" opacity=".8"/>${D(px0 + 7, y, label, 9.5, P.a2, 'letter-spacing="1.2"')}`
    else if (live) {
      // KEYNOTE ● LIVE: the words either side of a blinking red dot (the dot is drawn, not a glyph, so it never sits on a letter)
      const [before, after] = label.split('●').map(t => t.trim()) as [string, string]
      const bw = before ? dinW(`${before} `, 9.5, 1.2) : 0
      const dw = dinW('●', 9.5, 1.2)
      s += `<rect x="${r1(px0)}" y="${y - 11}" width="${r1(pw)}" height="15" rx="2" fill="none" stroke="${P.a}"/>${before ? D(px0 + 7, y, before, 9.5, P.sub, 'letter-spacing="1.2"') : ''}<circle class="nv-led" cx="${r1(px0 + 7 + bw + dw / 2 - 0.6)}" cy="${y - 3.5}" r="2.6" fill="${P.alert}"/>${D(px0 + 7 + bw + dw + dinW(' ', 9.5, 1.2), y, after, 9.5, P.sub, 'letter-spacing="1.2"')}`
    } else s += `<rect x="${r1(px0)}" y="${y - 11}" width="${r1(pw)}" height="15" rx="2" fill="none" stroke="${P.line}"/>${D(px0 + 7, y, label, 9.5, P.muted, 'letter-spacing="1.2"')}`
    w += 10 + pw
  }
  const t = total(x + w + 12, y, usd, P)
  s += t.svg
  w += 12 + t.w
  return { svg: s, w }
}
/** The context chip: RUNNING HOT 87% (amber) / THROTTLING 96% (red, blinking) with a 6 px thermometer; HOT / THROTTLE under 750. */
export const chip = (x: number, y: number, pct: number, m: NvMode, W = 1250): { svg: string; w: number } => {
  if (pct < 85) return { svg: '', w: 0 }
  const P = pal(m)
  const hot = pct >= 95
  const label = `${W < 750 ? (hot ? 'THROTTLE' : 'HOT') : hot ? 'THROTTLING' : 'RUNNING HOT'} ${Math.round(pct)}%`
  const w = Math.round(dinW(label, 9.5, 1) + 24)
  const fill = hot ? P.alert : P.warn
  const s = `<g${hot ? ' class="nv-hot"' : ''} data-nv="chip"><rect x="${x}" y="${y - 11}" width="${w}" height="15" rx="2" fill="${fill}"/><rect x="${x + 6}" y="${y - 8}" width="2" height="6" rx="1" fill="${P.ink}"/><circle cx="${x + 7}" cy="${y - 1}" r="2" fill="${P.ink}"/>${D(x + 13, y, label, 9.5, P.ink, 'letter-spacing="1"')}</g>`
  return { svg: s, w: w + 2 }
}
export const WARNING = (pct: number): string => (pct >= 95 ? 'Throttling: context at 95%. /compact now, before the demo melts.' : 'Running hot: context at 85%. /compact soon to keep your clocks up.')

// ---------------------------------------------------------------- the episode: a keynote slide counter, one slide an hour
/** Ten slides, one an hour: the skin's own jokes (not quotes). */
export const SLIDES = ['One More Leather Jacket', 'Accelerated Everything', "It's a Very Big Chip", 'Tokens Are the New Oil', 'The Wafer Is the Product', 'Everything Is a Factory', 'Bigger Than Last Year', "Moore's Law, Revised", 'Please Hold for the Demo', 'Thank You, Have a Great Show']
export const slideAt = (at: number): [number, string] => {
  const n = Math.floor(at / 3_600_000) % SLIDES.length
  return [n + 1, SLIDES[n] as string]
}
/** The ticker in the engine's form (`EP 07 <title>`), so its regex finds the code and the title. */
export const ticker = (at: number): string => {
  const [n, t] = slideAt(at)
  return `EP ${String(n).padStart(2, '0')} ${t}`
}
const slideCode = (code: string): string => `${(/\d+/.exec(code)?.[0] ?? '01').padStart(2, '0')}/10`
export const epW = (code: string, title: string, full: boolean): number => dinW(slideCode(code), 9.5, 1) + 12 + (full ? 8 + sansW(title, 11.5) : 0)
export const ep = (xr: number, y: number, code: string, title: string, full: boolean, m: NvMode): string => {
  const P = pal(m)
  const c = slideCode(code)
  const cw = dinW(c, 9.5, 1) + 12
  let s = ''
  let x = xr
  if (full) { x -= sansW(title, 11.5); s += T(x, y, title, 11.5, P.sub, 'font-style="italic"'); x -= 8 }
  x -= cw
  s += `<rect x="${r1(x)}" y="${y - 11}" width="${r1(cw)}" height="15" rx="2" fill="none" stroke="${P.line}"/><rect x="${r1(x)}" y="${y - 11}" width="2" height="15" fill="${P.a}"/>${D(x + 6, y, c, 9.5, P.sub, 'letter-spacing="1"')}`
  return s
}

// ---------------------------------------------------------------- WARPS: the header gauge (tools in flight, 8 LEDs)
export const WARPS_N = 8
export const gauge = (xr: number, y: number, working: boolean, m: NvMode): { svg: string; w: number } => {
  const P = pal(m)
  const n = Math.min(WARPS_N, nvFeed().inFlight)
  const all = n >= 4
  const lw = dinW('WARPS', 9.5, 1)
  const w = lw + 6 + WARPS_N * 6
  const x = xr - w
  let s = D(x, y, 'WARPS', 9.5, P.muted, 'letter-spacing="1"')
  for (let i = 0; i < WARPS_N; i++) {
    const lit = working && (all || i < n)
    s += `<rect${lit ? ' class="nv-led"' : ''} x="${r1(x + lw + 6 + i * 6)}" y="${y - 8}" width="4" height="7" fill="${lit ? P.a : P.track}"${lit && !all ? ` style="animation-delay:-${(i * 0.13).toFixed(2)}s"` : ''}/>`
  }
  return { svg: `<g data-nv="warps">${s}</g>`, w }
}

// ---------------------------------------------------------------- the die (sl.tear): CUDA cores in place of the progress bar
/**
 * The GPU die from x (the title's left edge) for w px, at y 62-78. Three flat rects (unlit, lit, the white-hot frontier column)
 * and one pattern on top that paints only the gaps between cores (and the SMs' cache gaps): about 1 k at any width. Working: a
 * few seeded cores twinkle (the warps scheduling); 85%: the gaps turn into 4 by 4 tensor tiles, the lit cores amber, one tile
 * at a time lights white; 95%: red, a checkerboard throttle flicker and heat wisps above. At rest it holds, dimmed to 70%.
 */
export const die = (x: number, _y: number, w: number, pct: number, m: NvMode, o: { working?: boolean; ctxPct?: number; at?: number; present?: boolean } = {}): string => {
  const P = pal(m)
  const ctx = o.ctxPct ?? 0
  const hot = ctx >= 85
  const throttle = ctx >= 95
  const working = Boolean(o.working)
  const cx = x + 4
  const cw = Math.max(0, w - 8)
  const cols = colsIn(cw)
  if (cols <= 0) return ''
  const lit = Math.max(0, Math.min(cols, Math.floor((Math.max(0, Math.min(100, pct)) / 100) * cols)))
  const litW = lit > 0 ? colX(lit - 1) + 3 : 0
  const fullW = colX(cols - 1) + 3
  const litCol = throttle ? P.alert : hot ? P.warn : P.a
  const id = `nvd${m[0]}${hot ? (throttle ? 'x' : 'h') : ''}`
  const y0 = DIE_Y + 3
  // the gap pattern: SMs of 6 cores (a 2 px cache gap between SMs, a 1 px bar on each SM's top); tensor tiles at 85% (4 by 4).
  const pat = hot
    ? `<pattern id="${id}" x="${r1(cx)}" y="${y0}" width="16" height="12" patternUnits="userSpaceOnUse"><path d="M3 0h1v12H3zM7 0h1v12H7zM11 0h1v12h-1zM14 0h2v12h-2zM0 3h16v1H0zM0 7h16v1H0z" fill="${P.tile}"/></pattern>`
    : `<pattern id="${id}" x="${r1(cx)}" y="${y0}" width="${SM_W}" height="12" patternUnits="userSpaceOnUse"><path d="M3 0h1v12H3zM7 0h1v12H7zM11 0h1v12h-1zM15 0h1v12h-1zM19 0h1v12h-1zM23 0h3v12h-3zM0 3h${SM_W}v1H0zM0 7h${SM_W}v1H0z" fill="${P.tile}"/></pattern>`
  let s = `<defs>${pat}</defs>`
  s += `<rect x="${r1(x)}" y="${DIE_Y}" width="${r1(w)}" height="${DIE_H}" rx="1.5" fill="${P.tile2}" stroke="${P.line}"/>`
  let cores = `<rect x="${r1(cx)}" y="${y0}" width="${r1(fullW)}" height="11" fill="${P.track}"/>`
  if (litW > 0) cores += `<rect x="${r1(cx)}" y="${y0}" width="${r1(litW)}" height="11" fill="${litCol}"/>`
  if (lit > 0 && lit < cols) cores += `<rect${o.present ? ' class="nv-pres"' : ''} x="${r1(cx + colX(lit - 1))}" y="${y0}" width="3" height="11" fill="${P.hot}"/>`
  if (lit > 0 && lit < cols && o.present) cores += `<rect x="${r1(cx + colX(lit - 1))}" y="${y0}" width="3" height="11" fill="${P.a2}" opacity=".9"/>`
  // the working twinkle: 3 groups of 6 seeded cores inside the lit region, white-hot, stepped (1-2 tools: 1 group, 3: 2, 4+: 3 fast)
  if (working && lit >= 3 && !throttle) {
    const n = nvFeed().inFlight
    const groups = n >= 4 ? 3 : n >= 3 ? 2 : 1
    for (let g = 0; g < groups; g++) {
      let d = ''
      for (let k = 0; k < 6; k++) {
        const c = Math.floor(unit(`nvtw|${g}|${k}|${lit}`) * lit)
        const r = Math.floor(unit(`nvtr|${g}|${k}`) * 3)
        d += `M${r1(cx + colX(c))} ${y0 + r * 4}h3v3h-3z`
      }
      cores += `<path class="nv-tw${n >= 4 ? ' nv-tw3' : ''}" style="animation-delay:-${(g * 0.2).toFixed(1)}s" d="${d}" fill="${P.hot}"/>`
    }
  }
  // 85%: one tensor tile at a time lights white, walking across the lit region (0.25 s a step)
  if (hot && !throttle && working && litW >= 16) {
    const steps = Math.max(1, Math.floor(litW / 16))
    cores += `<rect class="nv-walk" style="--wx:${steps * 16}px;--wn:${steps};--wd:${(steps * 0.25).toFixed(2)}s" x="${r1(cx)}" y="${y0}" width="15" height="11" fill="#FFFFFF" opacity=".55"/>`
  }
  // 95%: a 2-frame checkerboard flicker over the lit cores
  if (throttle && litW > 0) {
    const ck = `${id}c`
    s = s.replace('</defs>', `<pattern id="${ck}" x="${r1(cx)}" y="${y0}" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 0h4v4H0zM4 4h4v4H4z" fill="${P.ink}" opacity=".45"/></pattern><clipPath id="${ck}l"><rect x="${r1(cx)}" y="${y0}" width="${r1(litW)}" height="11"/></clipPath></defs>`)
    cores += `<g clip-path="url(#${ck}l)"><rect${working ? ' class="nv-chk"' : ''} x="${r1(cx - 8)}" y="${y0}" width="${r1(litW + 8)}" height="11" fill="url(#${ck})"/></g>`
  }
  cores += `<rect x="${r1(cx)}" y="${y0}" width="${r1(fullW)}" height="11" fill="url(#${id})"/>`
  s += `<g${working ? '' : ' opacity=".7"'}>${cores}</g>`
  // RTX ON: the die reflects in the glossy board under it (a faded copy of its lit cores, static)
  if (m === 'rtx' && litW > 0) s += `<rect x="${r1(cx)}" y="${DIE_Y + DIE_H + 1.5}" width="${r1(litW)}" height="3" fill="${litCol}" opacity=".22"/><rect x="${r1(cx)}" y="${DIE_Y + DIE_H + 4.5}" width="${r1(litW)}" height="1.5" fill="${litCol}" opacity=".1"/>`
  // 95%: three 1 px heat wisps step above the die's top edge (inside y 58-62, clear of the title's descenders)
  if (throttle && working && litW > 12) {
    let d = ''
    for (let k = 0; k < 3; k++) {
      const wx = cx + 6 + unit(`nvws|${k}`) * Math.max(1, litW - 12)
      d += `M${r1(wx)} 61.5l1 -1.2l-1 -1.2l1 -1.1`
    }
    s += `<path class="nv-wisp" d="${d}" fill="none" stroke="${P.alert}" stroke-width="1" opacity=".8"/>`
  }
  return `<g data-nv="die">${s}</g>`
}

// ---------------------------------------------------------------- small pieces: pips, GPU-bots, the idle LED
/** A step pip: a die pad (6 by 6). Pending an outline; running lime, blinking; done teal with a white core; failed red with an X. */
export const pip = (st: string, cx: number, cy: number, m: NvMode): string => {
  const P = pal(m)
  const x = r1(cx - 3)
  const y = r1(cy - 3)
  if (st === 'done') return `<rect x="${x}" y="${y}" width="6" height="6" fill="${P.done}"/><rect x="${r1(cx - 1)}" y="${r1(cy - 1)}" width="2" height="2" fill="#FFFFFF"/>`
  if (st === 'running') return `<rect x="${x}" y="${y}" width="6" height="6" fill="none" stroke="${P.a}"/><rect class="nv-run" x="${r1(cx - 2)}" y="${r1(cy - 2)}" width="4" height="4" fill="${P.a}"/>`
  if (st === 'failed') return `<rect x="${x}" y="${y}" width="6" height="6" fill="${P.alert}"/><path d="M${r1(cx - 2)} ${r1(cy - 2)}l4 4M${r1(cx + 2)} ${r1(cy - 2)}l-4 4" stroke="${P.ink}" stroke-width="1.2"/>`
  return `<rect x="${x}" y="${y}" width="6" height="6" fill="none" stroke="${P.muted}"${st === 'stopped' ? ' opacity=".5"' : ''}/>`
}
/** One GPU-bot (the crew, 7 by 10 at 1.4x): a black card body with the role's tint as its accent line, one round fan for a face (a
 *  lime ring), stubby legs and a gold-finger foot. Running: the fan spins (2 frames); idle: dimmed. */
export const crew = (x: number, y: number, color: string, m: NvMode, live = false): string => {
  const P = pal(m)
  const fast = live && nvFeed().inFlight >= 4
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(1.4)" opacity="${live ? 1 : 0.6}" shape-rendering="crispEdges"><rect x="0" y="0" width="7" height="7" rx=".6" fill="#16191A" stroke="${P.line}" stroke-width=".4"/><rect x="0" y="0" width="7" height=".9" fill="${color}"/><circle cx="3.5" cy="3.9" r="2.2" fill="${P.ink}" stroke="${P.a}" stroke-width=".7"/><g${live ? ` class="nv-fan${fast ? ' nv-fan2' : ''}"` : ''} style="transform-origin:3.5px 3.9px"><path d="M3.5 2.3v3.2M1.9 3.9h3.2" stroke="${P.sub}" stroke-width=".6"/></g><rect x="1.2" y="7" width="1.4" height="2" fill="#16191A"/><rect x="4.4" y="7" width="1.4" height="2" fill="#16191A"/><rect x=".8" y="9" width="5.4" height="1" fill="${P.gold}"/></g>`
}
/** The idle slot (12 by 16): a tiny standby chip whose LED lights 0.1 s every 4 s. */
export const idle = (x: number, y: number, m: NvMode): string => {
  const P = pal(m)
  return `<g transform="translate(${r1(x)} ${r1(y)})"><rect x="1" y="4" width="10" height="10" rx="1" fill="${P.tile2}" stroke="${P.line}"/><path d="M3 2.5v1.5M6 2.5v1.5M9 2.5v1.5M3 14v1.5M6 14v1.5M9 14v1.5" stroke="${P.silver}" stroke-width=".8"/><circle class="nv-sby" cx="6" cy="9" r="1.6" fill="${P.a}"/></g>`
}

// ---------------------------------------------------------------- the hero: the keynote presenter's bust (sl.figure)
export const BUST_S = 1.12
export const bustX = (): number => 37 - (spW(SP.NV_JENSEN_BUST) * BUST_S) / 2
export const BUST_Y = 38
/** The jacket's silhouette (rows 21 on of the bust), for the glint's clip. */
const JACKET = { rows: SP.NV_JENSEN_BUST.rows.map((r, i) => (i < 21 ? '.'.repeat(r.length) : [...r].map(ch => ('aenil'.includes(ch) ? ch : '.')).join(''))), pal: SP.NV_JENSEN_BUST.pal }
let JACKET_D = ''
const jacketD = (): string => (JACKET_D ||= silhouette(JACKET as any))
/**
 * The bust in the figure slot (34 by 40 at x 20, y 36), alive: a keynote spotlight behind him and a stage edge under him; a blink
 * every 5.2 s; the jacket's glint every 12 s (KEYNOTE) or 6 s (RTX ON, which adds a green rim light from the right and his
 * reflection in the glossy board under him). Working: he talks now and then (the grin patch, stepped) and every 48 s presents
 * (the glasses glint, in step with the die's frontier flash). At 85%+ a sweat drop; on the cheer, the grin and a thumbs up.
 * `pose` lets an egg puppet him (nvidia-eggs.ts NV_BUST_POSES).
 */
export const figure = (m: NvMode, o: { at?: number; working?: boolean; ctxPct?: number; party?: boolean; pose?: string } = {}): string => {
  const P = pal(m)
  const x = bustX()
  const s = BUST_S
  const y = BUST_Y
  const sp = SP.NV_JENSEN_BUST
  let out = `<defs><radialGradient id="nvspot${m[0]}"><stop offset="0" stop-color="${P.a}" stop-opacity=".22"/><stop offset=".6" stop-color="${P.a}" stop-opacity=".06"/><stop offset="1" stop-color="${P.bg}" stop-opacity="0"/></radialGradient><clipPath id="nvjk"><path transform="translate(${r1(x)} ${y}) scale(${s})" d="${jacketD()}"/></clipPath></defs>`
  out += `<ellipse cx="37" cy="58" rx="22" ry="22" fill="url(#nvspot${m[0]})"/><rect x="19" y="76.5" width="36" height="1" fill="${P.line}"/>`
  if (m === 'rtx') out += `<g opacity=".18" transform="translate(0 154) scale(1 -1)"><g clip-path="url(#nvrf)">${px(sp, x, y, s, { rows: [26, 34] })}</g></g><defs><clipPath id="nvrf"><rect x="18" y="76" width="38" height="6"/></clipPath></defs>`
  out += px(sp, x, y, s)
  if (m === 'rtx') out += `<path d="M${r1(x + 26.4 * s)} ${r1(y + 24 * s)}v${r1(10 * s)}" stroke="${P.a}" stroke-width="1.2" opacity=".75"/>`
  const pose = o.pose ?? (o.party ? 'cheer' : '')
  if (pose === 'cheer') out += `<g data-nv="pose">${px(SP.NV_JENSEN_BUST_GRIN, x, y, s)}${px(SP.NV_JENSEN_BUST_THUMBS, x, y, s)}</g>`
  else if (pose === 'grin') out += `<g data-nv="pose">${px(SP.NV_JENSEN_BUST_GRIN, x, y, s)}</g>`
  else if (pose === 'glint') out += `<g data-nv="pose">${px(SP.NV_JENSEN_BUST_GLINT, x, y, s)}</g>`
  else {
    out += `<g class="nv-lid" data-egg="blink">${px(SP.NV_JENSEN_BUST_BLINK, x, y, s)}</g>`
    if (o.working) out += `<g class="nv-talk" data-egg="talk">${px(SP.NV_JENSEN_BUST_GRIN, x, y, s, { rows: [16, 21] })}</g><g class="nv-pres" data-egg="present" style="animation-delay:-20s">${px(SP.NV_JENSEN_BUST_GLINT, x, y, s)}</g>`
  }
  // the jacket glint: a lime-white band sweeps the jacket only (a clip of its silhouette), stepped, 12 s (6 s in RTX ON)
  out += `<g clip-path="url(#nvjk)"><path class="nv-gl" style="--gp:${m === 'rtx' ? 6 : 12}s" d="M${r1(x + 4)} ${r1(y + 22 * s)}l6 0l-8 ${r1(13 * s)}h-6z" fill="${P.hot}" opacity="0"/></g>`
  if ((o.ctxPct ?? 0) >= 85) out += `<path d="M${r1(x + 24 * s)} ${r1(y + 6 * s)}q1.6 2.4 0 3.2q-1.6 -.8 0 -3.2z" fill="${P.ray}" data-egg="sweat"/>`
  return `<g data-nv="hero">${out}</g>`
}

// ---------------------------------------------------------------- the foot: the gold edge connector, the board's chrome
/** The spend tier: 1 of 8 finger groups lit per $0.50, all at $4+. */
export const spendTier = (usd: number): number => Math.max(0, Math.min(8, Math.floor((Number.isFinite(usd) ? usd : 0) / 0.5)))
/**
 * The board: its edge (lime while working), R0 inside the top edge and R3 above the fingers, the gutters G0 and G3, the four
 * mounting holes, the I/O bracket in the right margin, the gold fingers (a key notch at 28%, groups brightened by the spend
 * tier, amber when over budget) and the silkscreen. Drawn once, never animated: about 2.5 k.
 */
export const foot = (W: number, H: number, m: NvMode, ctx: { isWorking?: boolean; totalUsd?: number; overBudget?: boolean; party?: boolean } = {}): string => {
  const P = pal(m)
  const edge = ctx.party ? P.done : ctx.isWorking ? P.a : P.line
  let s = `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="9" fill="${P.tile}"/><rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="9" fill="none" stroke="${edge}" stroke-opacity=".55"/>`
  s += rail(14, R0 + 2, W - 14, R0 + 2, m).replace('data-nv="rail"', 'data-nv="rail" data-r="R0"')
  s += `<path d="M14 ${R3}H${W - 14}" stroke="${P.copper}" stroke-width="1.1"/>`
  s += `<path d="M${G0} 14V${H - 14}M${r1(g3(W))} 14V${H - 20}" stroke="${P.copper}" stroke-width="1.1"/>`
  for (const [hx, hy] of [[7, 7], [W - 7, 7], [7, H - 7], [W - 7, H - 7]] as [number, number][]) s += `<circle cx="${hx}" cy="${hy}" r="2.5" fill="${P.bg}" stroke="${P.silver}" stroke-width="1.1"/>`
  s += `<rect x="${W - 5}" y="12" width="3" height="${H - 32}" fill="${P.silver}" opacity=".55"/><path d="M${W - 4.5} 24v6M${W - 4.5} 40v6M${W - 4.5} 56v6" stroke="${P.bg}" stroke-width="1.4"/>`
  // the gold fingers
  const silk = W >= 750
  const fx0 = silk ? 86 : 44
  const fx1 = W - 44
  const n = Math.max(0, Math.floor((fx1 - fx0) / 5))
  const notch = Math.floor(n * 0.28)
  const tier = spendTier(ctx.totalUsd ?? 0)
  const per = Math.max(1, Math.ceil(n / 8))
  let dim = ''
  let lit = ''
  for (let i = 0; i < n; i++) {
    if (i === notch || i === notch + 1) continue
    const r = `M${fx0 + i * 5} ${H - 8.5}h3v-6h-3z`
    if (Math.floor(i / per) < tier) lit += r
    else dim += r
  }
  s += `<path d="${dim}" fill="${P.goldShade}"/>`
  if (lit) s += `<path d="${lit}" fill="${ctx.overBudget ? P.warn : P.gold}"/>`
  if (silk) s += M(14, H - 3.5, 'MC-GT1 REV A', 7, P.silk, 'letter-spacing=".6"')
  return `<g data-nv="board">${s}</g>`
}

// ---------------------------------------------------------------- the boot strip and the voice
export const BOOT: [string, string] = ['POST · detecting cores…', 'READY · every core green.']
export const GREETINGS: Record<NvMode, string> = { keynote: 'Welcome to the keynote. Every core is ready.', rtx: 'RTX ON. Everything is shinier now.', booth: 'Table for one. Where it started, 1993.', kitchen: 'Welcome to the kitchen. The oven is preheating.', compliant: 'FILED.' }
export const WORDS = ['Lighting up cores', 'Compiling kernels', 'Warming the tensor cores', 'Routing traces', 'Taping out', 'Polishing the leather', 'Rehearsing the keynote', 'Scaling the cluster', 'Buying more GPUs', 'Saving by buying more', 'Doubling the cores', 'Overclocking', 'Ray tracing the answer', 'Racking servers', 'Cooling the datacenter', 'Fabbing the wafer', 'Binning the dies', 'Shipping to the AI factory', 'Benchmarking', 'Spinning up the fans']
export const TOOLS: Record<string, string> = { Read: 'Fetch', Grep: 'Scan', Glob: 'Enumerate', LS: 'Enumerate', Edit: 'Patch', MultiEdit: 'Patch', NotebookEdit: 'Patch', Write: 'Flash', Bash: 'Launch kernel', PowerShell: 'Launch kernel', Agent: 'Add a GPU', WebFetch: 'Pull over PCIe', WebSearch: 'Query the cloud', ToolSearch: 'Load drivers' }
/** The architecture codenames as level ranks (our parody of the roadmap slide), each `<NAME>-class`. */
export const ARCHS = ['FERMI', 'KEPLER', 'MAXWELL', 'PASCAL', 'VOLTA', 'TURING', 'AMPERE', 'HOPPER', 'BLACKWELL', 'RUBIN', 'FEYNMAN']
export const archOf = (level: number): string => ARCHS[Math.max(0, Math.min(ARCHS.length - 1, Math.floor(level) - 1))] as string
export const rankOf = (level: number): string => `${archOf(level)}-class`
export const credToast = (level: number): string => `Level ${level}: ${archOf(level)}-class. More cores unlocked.`
/** A stable seed for a string. */
export const seedOf = (s: string): number => hash(s) % 100000
export { pin }
