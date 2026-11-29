import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import { BLANK_BILLING, KEY_IN_COMMAND, draft, maskKey, unmaskKey, guideText, isApiCredits, isMacOS, keyStatus, keychainHas, looksLikeKey, MAC_ONLY, modeChip, noteApiSpend, readMode, readSaved, removeKey, saveKey, spendLine, terminalAlternative, cleanSpend, SPEND_KEY } from './billing'
import { CASTS, CAST_CSS, hashOf, spriteMarkup } from './cast'
import { BREACH_H, BREACH_W, CJK_FONT, EGG_CSS, EGG_TOOLS, EGG_WORDS, GREETING, KATAKANA, breachCard, breachTicker, celebration, heatStars, legendsCard, legendsHeight, psychoChip, radio, relicText, sandevistan, skyline, sysTag } from './eggs'
import type { CyberEgg, Egg, Legend } from './eggs'
import { PATRICK_JANE_RE, TYGER_RE } from './mentalist'
import { setMentPlay } from './mentalist-motion'
import { BB_RIGHT, BB_SKIN_WORDS, BB_TOOLS, SAY_MY_NAME_RE, WALTER_WHITE_RE } from './breakingbad'
import { bbPlay, setBbPlay } from './breakingbad-motion'
import { THEMES, themeKeyOf } from './themes'
import { SWITCH_CARDS, SWITCH_MS, into as switchInto, sizeOf as svgSizeOf, skinSwitch } from './stage/wipe'
import { playsFrom, playsOf, registerPlay, runPlay } from './stage/replay'
import { CLACK_CSS, CLACK_MS, CLAWOFF_MIN_W, CL_CSS, CRAB_SWITCH, DEFAULT_SWITCH, RISE_CARDS, bubbles, checkMark, clackVar, clawOff, crabDirector, fresh, riseInto, scuttle, scuttleCard, shake } from './classics'
import type { SwitchFlavour, SwitchLook } from './stage/wipe'
import { ramStatus, settingsTagline, settingsTones } from './settingslook'
import type { SettingsSection } from './settingslook'
import { GROUP_TAGLINE, GROUP_TITLE, SKIN_GROUPS, groupOf, skinTagline, skinsSummary } from './skinslook'
import type { SkinGroup } from './skinslook'
import { calPal } from './caliper'
import { setCalModeWord } from './caliper-theme'
import { BCS_SKIN_WORDS, BCS_TOOLS, SAUL_GOODMAN_RE, TAKAVIC_RE } from './bettercallsaul'
import { EGG_PLAYS, TOASTS, bashToast, cmdKind, dayOf as bcsDayOf, fxOf, hearingAfterFails, mcgillNow, resultFailed, toastDue } from './bettercallsaul-fx'
import type { BashState, Fx, FxKind, ToastKey } from './bettercallsaul-fx'
import { UNPLUG_GAP_MS, bcsDirector, shouldUnplug } from './bettercallsaul-extra'
import { CLASSIC_RE, GUARDIANS_RE, NEW_SUIT_RE, SWAP_MS, THINK_RE, fightDirector, isVariantsAsk, versionOf } from './invincible-eggs'
import { CONQUEST, CONQUEST_PLAY } from './invincible-fight'
import { ERA1, ERA2, TITLE_WORDS as INV_WORDS } from './invincible'
import { BOOK as TB_BOOK, BRAND as TB_BRAND, GOLD as TB_GOLD, NOIR as TB_NOIR } from './theboys'
import type { Mode as BoysMode } from './theboys'
import { GREETINGS as TB_GREETINGS, noteTurn as tbNoteTurn } from './theboys-theme'
import { BOSS as NV_BOSS, KEYNOTE as NV_KEYNOTE, ROLES as NV_ROLES, RTX as NV_RTX, TOOLS as NV_TOOLS, WORDS as NV_WORDS, pal as nvPalOf } from './nvidia'
import { nvFx, nvSince, rtxWord, setNvFeed, setNvModeState, takeNvMode } from './nvidia-show'
import { fireNvTyped, matchNvTyped, nvEvent } from './nvidia-eggs'
import type { NvEventKind } from './nvidia-eggs'
// NVIDIA phase 2A (the eggs): the event wiring's memory and the spinner pool.
import { nvAgents, nvClock, nvCmd, nvContext, nvLint, nvToolEnd, nvToolOk, nvToolStart, resetNvEggEvents } from './nvidia-eggevents'
import { EGG_WORDS as NV_EGG_WORDS } from './nvidia-eggpools'
// phase 2B (hidden skins): THE BOOTH 1993, KITCHEN KEYNOTE, COMPLIANT EDITION
import { NV_HIDDEN, nvHiddenAsk, nvHiddenOf, setNvTurn } from './nvidia-turns'
import type { NvHidden } from './nvidia-turns'
import { COST_STEPS as TB_COST_STEPS, CURTAIN_RE as TB_CURTAIN_RE, CURTAIN_UP_RE as TB_CURTAIN_UP_RE, IDLE_NAP_MS as TB_IDLE_MS, idleFor as tbIdleFor, isCompaction as tbIsCompaction, isNight as tbIsNight, localDay as tbDay, noteBusy as tbNoteBusy, quiet as tbQuiet, resetEvents as tbResetEvents, resetShow as tbResetShow, toolEnd as tbToolEnd, toolStart as tbToolStart } from './theboys-show'
import { REPLAYS as TB_REPLAYS, comebackDue as tbComebackDue, markComeback as tbMarkComeback, SPIN_BOOK, SPIN_BRAND, SPIN_GOLD, SPIN_NOIR, TOOLS_BRAND as TB_TOOLS, TOOLS_GOLD as TB_TOOLS_GOLD, boysEvent, errRun as tbErrRun, inFlight as tbInFlight, toolOk as tbToolOk, fireTyped as tbFire, parseCounts, prToast, resetBoys, scoreEnd, scoreStop as tbScoreStop, boysState, setBoysFx, setInFlight, toastOk as tbToastOk, typed as tbTyped } from './theboys-eggs'
import { VERBS as INV_VERBS } from './invincible-cards'
import { BYE_CAPRI_RE, CAPRICORN_RE, CAPRI_WORD_RE, ER2_FONT, ER2_TOOLS, ER2_WORDS } from './edgerunners2'
import { CAPRI_MODE, ER2_MODE_DEFAULT } from './edgerunners2-duet'
import type { Er2Mode, Er2ModeName } from './edgerunners2-duet'
import { extrasInto, glitchPanel, hackInto, overlayInto, roamOnBand, roamOverlay, shakeInto, transitionInto, transitionLayer } from './overlay'
import type { ThemeCtx, ThemeEggs } from './themes'
import { canNudge, nudge, pickQuiet, prBadge, quietOf, rememberTask, repoAndBranch, rescueText, retryOnHaiku, whatIf, whatIfText, whatIfTip } from './coach'
import { flatSmiley, serifClip, serifW } from './mentalist-cards'
import { CYBER_SWITCH, cyberFightBand, cyberFightEcho, gigFinale, maxtacClimb } from './cyber-fights'
import { IDLE_CSS, ACT_MS, WAKE_SAMURAI_RE, bossIdle, cheerAt, cheerOf, city, cyberPlay, diveAct, gigAct, gigAt, idScan, moon, netGrid, playing, relic, sandevistanAct, stage, tower } from './cyber-motion'
import { BADGES, BEATS_KEPT, BLANK_CRED, BOOT_H, SECRET_BADGE, award, credFor, foundOf, secretFoundFor, withFound, rockerRankOf, bdHeight, bootStrip, braindanceCard, cleanCred, credCard, credHeight, levelOf, rankOf, shiftPick, stepPick } from './extras'
import type { Beat, Cred } from './extras'
import { ONESHOT_KEY, ULTRA_BY_KEY, ULTRA_BY_OPTIONS, ULTRA_KEY, ULTRA_TASK_HINT, cleanUltraBy, managerPicks, parseUltraBy, ultraBySaid, ultraBySection, ultraPlanToast, type UltraBy, pillChip, oneShotChipWord, cleanOneShot, cleanUltraRules, isUltraAgent, matchUltra, nextOneShot, oneShotChip, oneShotSaid, oneShotSection, oneShotWord, parseOneShot, resolveEffort, ultraCommand, ultraLine, withUltraBrief } from './crewcontrol'
import type { OneShot } from './crewcontrol'
import { BRAIN_KEY, BRAIN_SECTION, TIER_PICK, asksForFable, baselineModel, brainNote, brainPick, brainSaid, effortOf, familyOf, familyWord, type BrainPick } from './staffing-brain'
import { hasInlineMath, inlineMath, mermaidChart, splitBlocks, texToUnicode, unifiedDiff } from './richtext'
import { LIVE_N, glide, isNewReading, isSame, liveText, liveWidth, pin, sentLength, steady, steadyTree, wallMinute } from './smooth'
import { COLOR_RE, FONT_BAD_RE, ID_RE, TOOL_KEY_RE, contrast, skinCheck, skinNew } from './skinkit'
import { WARM_PROMPT, WARM_TAG, isWarmDue, isWarmed, warmCall, warmLimitHit } from './warm'
import type { BandStage } from './stage/keep'
import { FIGHT_LEVELS, cleanFightLevel, fightLevel, setFightLevel, setJobStart } from './stage/director'
import type { FightLevel } from './stage/director'
import { switchFlavour } from './switch-flavours'
import { BLANK_PICK, BLANK_SPEND, SPEND_KINDS, TODAY_PERIOD, exportSpend, isRescanDue, loadSpend, logSpendDay, monthLabel, monthOf, cleanDays, combineDays, monthsWithData, parseSpendArgs, pickSpendKind, pickSpendMonth, readSpend, setSpendPeriod, shiftMonth, spendCard, typeSpendDay } from './spend'
import type { SpendDirs, SpendIo, SpendKind, SpendRecord } from './spend'
import { minMove, noteSample, planProgress as stepProgress, stopSignal, stopText } from './stopsignal'
import type { ProgressSample, StopSignal } from './stopsignal'
import { FRESH_MS, HEARTBEAT_MS, HOT_EVERY_MS, KILL_TERM_WAIT_MS, LOCK_STALE_MS, LOCK_WAIT_MS, MAX_AGENTS_STEPS, SAMPLE_EVERY_MS as GUARD_EVERY_MS, SESSION_PREFIX, UNKNOWN_MACHINE, agentSample, autoMaxLabel, calibrate, canLearn, claudeBytes, cleanKillSwitch, cleanMaxAgents, cleanRamLimit, effectiveMax, gbOf, guardVerdict, heavyCommand, heavyRamVerdict, holdWins, holderWhere, isHot, isLiveAgent, killContext, killDecision, killNote, killNoteLive, killOptions, killToast, learnAgentBytes, limitToast, lockDenyReason, lockRelease, lockTry, machineLine, machineOf, maxAgentsOptions, noteTrip, othersSummary, paneLine, peerAgents, peerHeavy, peersOf, perAgentBytes, perAgentLine, ramLimitBytes, ramLimitOptions, ruleText, sessionCount, tightKind, typedMaxAgents, typedRamLimit, useGb, withArgs } from './machineguard'
import type { GuardInput, Hold, HeavyLock, KillSwitch, KillTarget, Machine, Peer, Proc, Warned } from './machineguard'
import { argsOfCmd as unixArgsOf, forceCmd as unixForce, machineCmd as unixMachine, parseMachine as parseUnixMachine, parseProcs as parseUnixProcs, parseProcsArgs as parseUnixProcsArgs, procsArgsCmd as unixProcsArgs, procsCmd as unixProcs, termCmd as unixTerm } from './probeunix'
import { argsOfCmd as winArgsOf, forceCmd as winForce, machineCmd as winMachine, parseMachine as parseWinMachine, parseProcs as parseWinProcs, parseProcsArgs as parseWinProcsArgs, procsArgsCmd as winProcsArgs, procsCmd as winProcs, termCmd as winTerm } from './probewin'
import type { AgentRun, AgentStatus, AllTime, Background, Billing, BillingMode, BgCron, BgTask, Env, Flow, Manager, Panel, Phase, PlanStep, PlannedTask, SessionStats, Spend, Today, Watch } from '../types'
import type { On } from 'claude-code'
import type { Timekeeper } from '../types'

// Note: `update` writes, and redraws every reader, even when its change hands back
// the same value: guard no-op writes with a read first.
const flow = atom({ plugin: 'crab-progress', key: 'flow' } as const, null)
const agents = atom({ plugin: 'crab-progress', key: 'agents' } as const, [])
const panel = atom({ plugin: 'crab-progress', key: 'panel' } as const, {
  isCompact: false,
  isDoneCollapsed: false,
  autoOpenedFor: '',
})
const now = atom({ plugin: 'crab-progress', key: 'now' } as const, 0)
// The desktop's ticks: written only when what the band, or the pane, draws from the
// time has changed (a minute, a threshold, a label), never just because a second passed.
const bandTick = atom({ plugin: 'crab-progress', key: 'bandTick' } as const, 0)
const paneTick = atom({ plugin: 'crab-progress', key: 'paneTick' } as const, 0)
const memory = atom({ plugin: 'crab-progress', key: 'memory' } as const, [])
const BLANK_ENV: Env = { cwd: '', model: '', surface: '', contextPct: 0, contextTokens: 0, contextWindow: 0, costUsd: 0, connectors: [], limits: [] }
const env = atom({ plugin: 'crab-progress', key: 'env' } as const, BLANK_ENV)
const BLANK_MANAGER: Manager = { task: '', isWorking: false, startedAt: 0 }
const manager = atom({ plugin: 'crab-progress', key: 'manager' } as const, BLANK_MANAGER)
const BLANK_WARM: Watch['warm'] = { on: false, idle: 0, busy: 0, halted: '', count: 0, spentUsd: 0, savedUsd: 0 }
const BLANK_WATCH: Watch = { burn: [], cacheRead: 0, promptAll: 0, autopilot: false, budgetUsd: 0, warm: BLANK_WARM }
const watch = atom({ plugin: 'crab-progress', key: 'watch' } as const, BLANK_WATCH)
const BLANK_TODAY: Today = { date: '', tasks: 0, agents: 0, tokens: 0, costUsd: 0 }
const today = atom({ plugin: 'crab-progress', key: 'today' } as const, BLANK_TODAY)
const allTime = atom({ plugin: 'crab-progress', key: 'allTime' } as const, { since: '', models: {} } as AllTime)
const BLANK_SESSION: SessionStats = { turn: 0, speed: null, costAtStart: 0, cacheUntil: null, cacheLeft: null, isBusy: false, warned: 0 }
const session = atom({ plugin: 'crab-progress', key: 'session' } as const, BLANK_SESSION)
// Claude's background work. The engine lists it only on Stop and SubagentStop, so
// `at` keeps when that was: the pane says how fresh the list is.
const BLANK_BG: Background = { tasks: [], crons: [], at: 0 }
const background = atom({ plugin: 'crab-progress', key: 'background' } as const, BLANK_BG)
// Today and All-time as this session last read or wrote them in the store.
const saved = atom({ plugin: 'crab-progress', key: 'saved' } as const, { today: BLANK_TODAY, allTime: { since: '', models: {} } as AllTime })
// The spend card: today, this week, one month, or a custom range (hooks/spend.ts).
// Same plugin and key as spendAtom in hooks/spend.ts, so both name one piece of state.
const spend = atom({ plugin: 'crab-progress', key: 'spend' } as const, BLANK_SPEND)
// The pick alone, mirrored by hooks/spend.ts: what the settings pane reads, so a day's cost landing mid-turn does not redraw it.
const spendPick = atom({ plugin: 'crab-progress', key: 'spendPick' } as const, BLANK_PICK)
// Crew mode: a big job is split across sub-agents. On by default; `/autocrew` turns
// it off or moves the context line. `always` sends every job to the crew, small ones
// too (`/autocrew always`). Kept in the store, so it holds across sessions.
type AutoCrew = { on: boolean; ctxPct: number; always?: boolean }
const AUTO_CREW: AutoCrew = { on: true, ctxPct: 60, always: false }
const readAutoCrew = async ($: EngineInterface): Promise<AutoCrew> => {
  const v = (await $.store.get('autoCrew').catch(() => null)) as Partial<AutoCrew> | null
  return { on: v?.on !== false, ctxPct: typeof v?.ctxPct === 'number' && v.ctxPct >= 10 && v.ctxPct <= 95 ? v.ctxPct : AUTO_CREW.ctxPct, always: v?.on !== false && v?.always === true }
}
// The reason crew mode gives when it is set for every job, not a big one.
const EVERY_JOB = 'crew mode is set for every job'
type CrewChoice = 'off' | 'big' | 'every'
const crewChoiceOf = (a: AutoCrew): CrewChoice => (!a.on ? 'off' : a.always ? 'every' : 'big')
const CREW_OPTIONS = [
  { value: 'big', label: 'Big jobs only' },
  { value: 'every', label: 'Every job, small ones too' },
  { value: 'off', label: 'Off' },
]
const SHOT_OPTIONS = [
  { value: 'ask', label: 'Ask me each time' },
  { value: 'on', label: 'On: does the whole plan, then reports' },
  { value: 'off', label: 'Off: one part at a time' },
]
// A cap's dropdown: the usual steps, plus the value in force if it is not one of them.
const stepOptions = (steps: readonly number[], now: number, word: (v: number) => string) =>
  [...new Set([...steps, now])].sort((a, b) => a - b).map(v => ({ value: String(v), label: v ? word(v) : 'Off' }))
// Every-job mode set back to big jobs: its reason leaves the band now, not at the next prompt.
async function dropEveryJob($: EngineInterface): Promise<void> {
  if ((await read($, session)).crewMode === EVERY_JOB) await update($, session, prev => ({ ...prev, crewMode: '' }))
}
async function setCrewChoice($: EngineInterface, choice: CrewChoice): Promise<void> {
  const auto = await readAutoCrew($)
  await $.store.set('autoCrew', { ...auto, on: choice !== 'off', always: choice === 'every' }).catch(() => undefined)
  if (choice === 'off') await update($, session, prev => ({ ...prev, crewMode: '' }))
  if (choice === 'big') await dropEveryJob($)
  await update($, settings, prev => ({ ...prev, crewMode: choice !== 'off', crewAlways: choice === 'every' }))
}

// Why a request is a big job, or '' when it is not: a long brief, a list of asks,
// many files named, a sweep over a whole codebase, a long plan, or a full context.
const bigJobReason = (text: string, ctxPct: number, planSteps: number, ctxLine: number): string => {
  const asks = text.split('\n').filter(l => /^\s*(?:[-*•]|\d+[.)])\s+\S/.test(l)).length
  const files = new Set(text.match(/[\w./-]+\.(?:tsx?|jsx?|py|go|rs|java|kt|swift|rb|php|cs|cpp|c|h|css|html|json|md|ya?ml|sql)\b/g) ?? []).size
  if (text.length >= 1500) return 'a long brief'
  if (asks >= 4) return `${asks} asks in one request`
  if (files >= 6) return `${files} files named`
  if (text.length >= 300 && /\b(?:whole|entire|every|all (?:the )?(?:files|pages|modules|components|tests))\b|\b(?:refactor|migrate|port|rewrite|audit)\b/i.test(text)) return 'a sweep over the codebase'
  if (planSteps >= 6) return `a ${planSteps}-step plan`
  if (ctxPct >= ctxLine) return `context at ${ctxPct}%`
  return ''
}

const crewText = (reason: string): string =>
  reason === EVERY_JOB
    ? `# Crew mode (Mission Control)
The person set crew mode for every job, small ones included. Hand the work to sub-agents with the Agent tool rather than doing it in this context.
- One worker is enough for a small job; split a bigger one into independent pieces and start those together, in one message, so they run in parallel.
- Brief each one fully: the files, the goal, what done looks like. Name it "<Role>: <piece>" (e.g. "Engineer: fix the typo", "Researcher: find the config") so Mission Control files it under its role.
- Pick the worker by the job: mc-* agents when they are listed, else general-purpose for building and editing; Explore for read-only searching and summing up.
- A reply with no work in it (an answer you already know, a question back, a plan to approve) stays here.
- Then review what comes back, and verify it.`
    : `# Crew mode (Mission Control)
This task is a big job (${reason}). Split it instead of carrying it all in this context; it is faster, and it keeps this context, and its cost, small.
- Break the work into independent pieces. Give each to its own sub-agent with the Agent tool, and start the independent ones together, in one message, so they run in parallel.
- Brief each one fully: the files, the goal, what done looks like. Name it "<Role>: <piece>" (e.g. "Engineer: wire the parser", "Researcher: map the API") so Mission Control files it under its role.
- Pick the worker by the job: mc-* agents when they are listed, else general-purpose for building and editing; Explore for read-only searching and summing up.
- Ask workers for conclusions, not file dumps; do not read big files here that a worker can read.
- Pieces that edit the same files go to one worker, or run one after another.
- Keep small things here: a few tool calls are not worth a sub-agent.
- Then review and merge what comes back, and verify it.`

// The prompt cache lives an hour after an answer; warn at ten and five minutes left.
const CACHE_TTL_MS = 60 * 60 * 1000
const CACHE_WARN_MIN = [10, 5] as const
// Responses this short, or this fast, are tool stubs and bursts: their timing is noise.
const SPEED_MIN_TOKENS = 20
const SPEED_MIN_SECONDS = 0.5

// Every session's tokens per model. The first run seeds it from assets/history.json,
// counted from the session history files; each model request adds to it after.
async function loadAllTime($: EngineInterface): Promise<void> {
  const kept = (await $.store.get('allTime').catch(() => undefined)) as AllTime | undefined
  if (kept && typeof kept === 'object' && kept.models) {
    await update($, allTime, () => kept)
    await update($, saved, prev => ({ ...prev, allTime: kept }))
    return
  }
  try {
    const seed = parseJson(await $.fs.read(`${$.plugin.root}/assets/history.json`)) as { since?: string; models?: Record<string, number> }
    const models = Object.fromEntries(Object.entries(seed.models ?? {}).filter(([, n]) => typeof n === 'number' && n > 0))
    const value: AllTime = { since: typeof seed.since === 'string' ? seed.since : '', models }
    await update($, allTime, () => value)
    await $.store.set('allTime', value)
    await update($, saved, prev => ({ ...prev, allTime: value }))
  } catch {
    // No seed: the totals start from this session.
  }
}

// A day by the local calendar, for the daily scoreboard.
const dayOf = (at: number): string => {
  const d = new Date(at)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
// Tab-to-Save: after a main turn, the Token Manager's top tip that has a command goes
// into the prompt box as its dim suggestion, Tab to take. The same one waits 10 minutes.
// The tips come sorted by level, so a warning's command goes first; the what-if coach's
// tip (level 0, over a fifth saved) is the only quiet tip with a command.
let lastSuggest = { cmd: '', at: 0 }
async function suggestSaving($: EngineInterface, at: number): Promise<void> {
  const r = tokenReport(liveEnv(await read($, env), at), await read($, agents), await read($, manager), await read($, watch), at)
  const tip = r.tips.find(tp => tp.cmd)
  if (!tip?.cmd || (tip.cmd === lastSuggest.cmd && at - lastSuggest.at < 600_000)) return
  const shown = await $.prompt.suggest({ text: tip.cmd })
  if (shown.isShown) lastSuggest = { cmd: tip.cmd, at }
}

// Stop Signal (hooks/stopsignal.ts): the session's cost and the plan's progress, sampled
// by the ticker while work runs. Money going out with the plan stalled asks once, and
// again only after the plan has moved since; the Token Manager shows it as a red tip.
let progressSamples: ProgressSample[] = []
let stopNow: StopSignal | null = null
// The plan's progress when the person was last warned, or null when not warned.
let stopWarnedAt: number | null = null
// The plan the samples and the warning belong to: a new plan may warn again.
let stopPlan = ''
async function watchStop($: EngineInterface, at: number, list: AgentRun[], boss: Manager): Promise<void> {
  const f = await read($, flow)
  const isFlow = Boolean(f && !f.isFinished && f.tasks.length)
  const hasPlan = isFlow || Boolean(boss.plan?.length)
  // No `at`: an agent that reports no steps counts nothing until it is done, rather than a
  // time-based estimate that climbs whether or not it gets anywhere.
  const steps = hasPlan ? workSteps(f, list, boss) : []
  const progress = hasPlan ? stepProgress(steps) : null
  if (progress === null) {
    progressSamples = []
    stopNow = null
    stopWarnedAt = null
    stopPlan = ''
    return
  }
  const isWorking = boss.isWorking || list.some(a => a.status === 'running')
  if (!isWorking) {
    // History counts working time only: a pause is not ten minutes of a stalled plan.
    progressSamples = []
    stopNow = null
    return
  }
  const plan = isFlow && f ? `flow:${f.title}:${f.tasks.map(t => t.title).join('|')}` : `plan:${(boss.plan ?? []).map(st => st.content).join('|')}`
  if (plan !== stopPlan) {
    stopPlan = plan
    stopWarnedAt = null
  }
  progressSamples = noteSample(progressSamples, { at, costUsd: liveEnv(await read($, env), at).costUsd, progress, plan, steps: steps.length })
  // The newest sample, not the live value: the signal is judged on the samples, so a move
  // seen between two samples must not re-arm the warning before a sample records it.
  const sampled = progressSamples[progressSamples.length - 1]?.progress ?? progress
  // Warned already: wait for the plan to move before warning again.
  if (stopWarnedAt !== null && sampled >= stopWarnedAt + minMove(steps.length)) stopWarnedAt = null
  stopNow = stopSignal(progressSamples, at)
  if (!stopNow || stopWarnedAt !== null) return
  stopWarnedAt = sampled
  const text = stopText(stopNow, fmtCost)
  $.ui.toast(`🛑 ${text}`, { timeoutMs: 60000 })
  void $.ui.notify(`Mission Control: ${text}`).catch(() => undefined)
}

// Machine Guard: sizes the crew to the machine and keeps Claude inside a RAM limit. The OS
// commands and parsers are probeunix.ts / probewin.ts; the decisions are machineguard.ts.
// A probe is a short local process (never the network): one for RAM and cores, one for the
// process table, and only while work runs, one at a time, every GUARD_EVERY_MS.
type ProbeKind = 'unix' | 'win'
const PROBES = {
  unix: { machine: unixMachine, parseMachine: parseUnixMachine, procs: unixProcs, parseProcs: parseUnixProcs, procsEveryMs: 30_000, procsArgs: unixProcsArgs, parseProcsArgs: parseUnixProcsArgs, argsOf: unixArgsOf, term: unixTerm, force: unixForce, sleep: (sec: number) => ['sleep', String(sec)] },
  win: { machine: winMachine, parseMachine: parseWinMachine, procs: winProcs, parseProcs: parseWinProcs, procsEveryMs: 45_000, procsArgs: winProcsArgs, parseProcsArgs: parseWinProcsArgs, argsOf: winArgsOf, term: winTerm, force: winForce, sleep: (sec: number) => ['powershell', '-NoProfile', '-Command', `Start-Sleep -Seconds ${sec}`] },
}
const GUARD_KEY = 'machineGuard'
// What one agent costs on this machine, learned: an EMA kept in the store, and the baseline
// (Claude's process tree with 0 agents) it is measured against.
const AGENT_RAM_KEY = 'agentRam'
let mgLearned: number | null = null
let mgBaseline: number | null = null
// The one heavy-command lock, across the main loop and every sub-agent.
let mgLock: HeavyLock | null = null
// Counts lock changes: a process read that straddles one is not used for learning.
let mgLockSeq = 0
// A heavy command run in the background lets go of the lock at once but runs on: no learning till then.
let mgNoLearnUntil = 0
// Claude's tree without heavy tools' subtrees: what the learner measures.
let mgClaudeLean: number | null = null
let mgMachine: Machine = UNKNOWN_MACHINE
let mgKind: ProbeKind | null = null
let mgFreeBytes: number | null = null
let mgClaude: number | null = null
// Whether the last free-RAM look and the last process read worked. A failed one keeps the last
// number for the chip, but nothing is refused on it: a probe that fails must never block work.
let mgFreeOk = true
let mgProcsOk = true
let mgSampleAt = 0
let mgProcsAt = 0
let mgBusy = false
let mgWarned: Warned = []
let mgRam = 'auto'
let mgMaxSetting = 0
let mgRunning = 0
// Spawns let through whose agent has not started yet, by when: parallel Agent calls each see
// the others. One not released within a minute (a hook that threw) stops counting.
let mgPending: number[] = []
// A workflow's agents, which $.agent.list() leaves out: id → when it started.
const mgWorkflow = new Map<string, number>()
// One budget across every live session of the mod. Each session writes only its own key in the
// store (`mg.s.<sessionId>`: its agents, its heavy hold, a heartbeat), so writes never race, and
// reads the others' only while work runs: at spawn time, at heavy-command time, on the heartbeat.
let mgSid = ''
let mgName = ''
// The other live sessions, as of the last read.
let mgPeers: Peer[] = []
// The heavy command this session holds the global lock for, and this session's own crew, as last published.
let mgHold: Hold | null = null
let mgOwnAgents = 0
let mgWorking = false
// A record that says "working" or "has agents" is in the store: one idle write retires it.
let mgLive = false
let mgPubAt = 0
// Writes of the session's record go one after another, each built when its turn comes.
let mgPubQ: Promise<void> = Promise.resolve()
// The kill switch: its setting, when it last stopped a process, how many it has stopped, and the note Claude reads.
let mgKill: KillSwitch = 'on'
let mgKillAt: number | null = null
let mgKillSeq = 0
let mgStopped: { text: string; at: number } | null = null

// The output of a command, or '' when it cannot start, fails or takes over 10 s (PowerShell's first run can take 3).
async function probeOut($: EngineInterface, cmd: { cmd: string; args: string[] }): Promise<string> {
  try {
    return (await $.process.run([cmd.cmd, ...cmd.args], { timeoutMs: 10_000 })).stdout
  } catch {
    return ''
  }
}
const limitNow = (): number | null => ramLimitBytes(mgRam, mgMachine.totalBytes)
const calibratedNow = (): number => calibrate(limitNow(), perAgentBytes(mgLearned))
// `running` is this session's crew; the crews of the other live sessions are added to it.
const guardInput = (running: number): GuardInput => ({
  machine: mgMachine,
  running: running + peerAgents(mgPeers),
  maxAgents: effectiveMax(mgMaxSetting, calibratedNow()),
  perAgentBytes: perAgentBytes(mgLearned),
  limitBytes: limitNow(),
  claudeBytes: mgClaude,
  freeBytes: mgFreeBytes,
  sessions: mgPeers.length ? { count: sessionCount(mgPeers), here: running, others: othersSummary(mgPeers) } : undefined,
})
// What refusals (and the prompt's tight line) go by: only numbers the last look really read.
const trustedInput = (running: number): GuardInput => ({ ...guardInput(running), freeBytes: mgFreeOk ? mgFreeBytes : null, isClaudeUnread: !mgProcsOk })
const round1 = (n: number): number => Math.round(n * 10) / 10
// Redraws only when what is drawn changes.
async function syncGuard($: EngineInterface, running: number): Promise<void> {
  mgRunning = running
  const g = guardInput(running)
  const tight = tightKind(g)
  for (const kind of ['ram', 'free'] as const) {
    const r = noteTrip(mgWarned, kind, tight === kind)
    mgWarned = r.warned
    if (r.toast) $.ui.toast(guardVerdict({ ...g, running: 0 })?.reason ?? 'Machine Guard: RAM is tight')
  }
  if (g.running < g.maxAgents) mgWarned = noteTrip(mgWarned, 'agents', false).warned
  const used = useGb(g)
  const per = perAgentBytes(mgLearned)
  const next = {
    line: machineLine(mgMachine),
    usedGb: used === null ? -1 : round1(used),
    limitGb: g.limitBytes === null ? 0 : round1(gbOf(g.limitBytes)),
    max: g.maxAgents,
    calibrated: calibratedNow(),
    autoLabel: autoMaxLabel(calibratedNow(), g.limitBytes, per),
    perAgent: perAgentLine(per, mgLearned !== null),
    isTight: tight !== null,
    others: peerAgents(mgPeers),
    sessions: sessionCount(mgPeers),
  }
  const was = await read($, guard)
  if (JSON.stringify(was) !== JSON.stringify(next)) await update($, guard, () => next)
  const shown = { line: next.line, autoLabel: next.autoLabel, perAgent: next.perAgent }
  if (JSON.stringify(await read($, guardSettings)) !== JSON.stringify(shown)) await update($, guardSettings, () => shown)
}
// Session start and every reload: what the person set, what was found last time, then a fresh look.
async function loadGuard($: EngineInterface): Promise<void> {
  mgRam = cleanRamLimit(await $.store.get('ramLimit').catch(() => undefined))
  mgMaxSetting = cleanMaxAgents(await $.store.get('maxAgents').catch(() => undefined))
  mgKill = cleanKillSwitch(await $.store.get('killSwitch').catch(() => undefined))
  const learned = (await $.store.get(AGENT_RAM_KEY).catch(() => undefined)) as number | undefined
  mgLearned = typeof learned === 'number' && learned > 0 ? learned : null
  const saved = (await $.store.get(GUARD_KEY).catch(() => undefined)) as { os?: Machine['os']; totalBytes?: number; cores?: number } | undefined
  // Last time's machine sizes the crew until the new look is in, but guards nothing (no free-RAM number yet).
  if (saved && typeof saved.totalBytes === 'number') mgMachine = machineOf({ os: saved.os ?? 'unknown', totalBytes: saved.totalBytes, freeBytes: null, cores: typeof saved.cores === 'number' ? saved.cores : null })
  await syncGuard($, 0)
  await detectMachine($)
}
async function detectMachine($: EngineInterface): Promise<void> {
  if (mgBusy) return
  mgBusy = true
  try {
    // Unix first (it fails to start on Windows, or reports no RAM), then PowerShell.
    for (const kind of mgKind ? [mgKind] : (['unix', 'win'] as const)) {
      const info = PROBES[kind].parseMachine(await probeOut($, PROBES[kind].machine))
      if (!info.totalBytes) continue
      mgKind = kind
      mgMachine = machineOf(info)
      mgFreeBytes = info.freeBytes
      mgFreeOk = info.freeBytes !== null
      mgSampleAt = await $.clock.now()
      const saved = { os: mgMachine.os, totalBytes: mgMachine.totalBytes, cores: mgMachine.cores }
      if (JSON.stringify(await $.store.get(GUARD_KEY).catch(() => undefined)) !== JSON.stringify(saved)) await $.store.set(GUARD_KEY, saved).catch(() => undefined)
      break
    }
    await syncGuard($, mgRunning)
  } catch {
    // Unknown machine: safe defaults, nothing refused for RAM.
  } finally {
    mgBusy = false
  }
}
// A fresh process read: with 0 agents it is the baseline; with N >= 1 it teaches the cost of one.
// Heavy commands skew both: reads that overlap a held lock are skipped, and heavy tools' own
// subtrees (a tsc child) are left out of the measure.
async function learnFromSample($: EngineInterface, running: number, isClean: boolean): Promise<void> {
  if (mgClaudeLean === null || !isClean) return
  if (running === 0) {
    mgBaseline = mgClaudeLean
    return
  }
  const next = learnAgentBytes(mgLearned, agentSample(mgClaudeLean, mgBaseline, running))
  if (next === null || (mgLearned !== null && Math.round(next / 1048576) === Math.round(mgLearned / 1048576))) return
  mgLearned = next
  await $.store.set(AGENT_RAM_KEY, next).catch(() => undefined)
}
// Before a refusal for RAM: a process read no older than maxAgeMs, so a process that has already
// died cannot keep blocking. Skipped while another probe runs (that one is fresh enough soon).
async function freshClaude($: EngineInterface, maxAgeMs: number): Promise<void> {
  if (!mgKind || mgBusy) return
  const at = await $.clock.now()
  if (at - mgProcsAt < maxAgeMs) return
  mgBusy = true
  mgProcsAt = at
  try {
    const procs = PROBES[mgKind].parseProcs(await probeOut($, PROBES[mgKind].procs))
    mgProcsOk = procs.length > 0
    if (procs.length) {
      mgClaude = claudeBytes(procs)
      mgClaudeLean = claudeBytes(procs, true)
    }
  } catch {
    // A failed look refuses nothing.
    mgProcsOk = false
  } finally {
    mgBusy = false
  }
}
// ---- one budget across sessions: this session's record, and the others' ----
// The session's id; if the engine cannot say, a random one for this process.
async function sessionKey($: EngineInterface): Promise<string> {
  try {
    const id = String(await $.session.id())
    if (id) mgSid = id
  } catch {
    // keep the last one
  }
  if (!mgSid) mgSid = `p${Math.random().toString(36).slice(2, 10)}`
  return mgSid
}
// The project folder's name, so a refusal can say which session holds what.
async function sessionName($: EngineInterface): Promise<string> {
  if (!mgName) mgName = await $.session.root().then(r => r.split(/[\\/]/).filter(Boolean).pop() ?? '', () => '')
  return mgName
}
// The other live sessions: every `mg.s.*` key but this session's, fresh ones only. Old records are deleted here.
async function readPeers($: EngineInterface, now: number): Promise<Peer[]> {
  try {
    const sid = await sessionKey($)
    const entries: Record<string, unknown> = {}
    for (const k of (await $.store.keys()).filter(key => key.startsWith(SESSION_PREFIX))) entries[k.slice(SESSION_PREFIX.length)] = await $.store.get(k)
    const { peers, drop } = peersOf(entries, sid, now)
    for (const id of drop) await $.store.delete(SESSION_PREFIX + id).catch(() => undefined)
    mgPeers = peers
  } catch {
    // The last list stays.
  }
  return mgPeers
}
// Writes this session's record: its crew, its heavy hold, whether it works, and when. One write at a time.
function publishSelf($: EngineInterface, now: number): Promise<void> {
  mgPubQ = mgPubQ
    .then(async () => {
      const rec = { agents: mgOwnAgents, busy: mgWorking, heavy: mgHold, at: now, name: await sessionName($) }
      mgLive = rec.agents > 0 || rec.busy || rec.heavy !== null
      mgPubAt = now
      await $.store.set(SESSION_PREFIX + (await sessionKey($)), rec)
    })
    .catch(() => undefined)
  return mgPubQ
}
// Work runs: every HEARTBEAT_MS the others are read and this session's record is renewed.
async function beatGuard($: EngineInterface, at: number): Promise<void> {
  if (at - mgPubAt < HEARTBEAT_MS - 1000) return
  mgWorking = true
  mgOwnAgents = await crewCount($)
  await readPeers($, at)
  await publishSelf($, at)
}
// Work has stopped: one write retires the record, so the others stop counting this session at once.
async function idleGuard($: EngineInterface, at: number): Promise<void> {
  if (!mgLive || mgHold) return
  mgWorking = false
  mgOwnAgents = 0
  mgPeers = []
  await publishSelf($, at)
  await syncGuard($, mgRunning)
}
async function forgetSession($: EngineInterface): Promise<void> {
  mgWorking = false
  mgOwnAgents = 0
  mgHold = null
  mgLive = false
  mgPeers = []
  await $.store.delete(SESSION_PREFIX + (await sessionKey($))).catch(() => undefined)
}

// ---- the kill switch ----
// Claude is over its limit on a FRESH look: stop the biggest heavy process under it, one at a time.
// The process table with command lines is read only then, and merged with the names by pid.
async function killIfOver($: EngineInterface, procs: Proc[], readAt: number): Promise<void> {
  if (mgKill !== 'on' || !mgKind) return
  const limit = limitNow()
  const used = claudeBytes(procs)
  if (limit === null || used === null || used <= limit) return
  const p = PROBES[mgKind]
  const rows = p.parseProcsArgs(await probeOut($, p.procsArgs))
  if (!rows.length) return
  const now = await $.clock.now()
  const d = killDecision({ enabled: true, limitBytes: limit, procs: withArgs(procs, rows), readAgeMs: now - readAt, sinceKillMs: mgKillAt === null ? null : now - mgKillAt })
  if ('kill' in d) await stopProcess($, d.kill, d.claudeBytes, limit, now)
}
// Stops ONE process: first checks its command line is still the one chosen (a pid can be reused),
// then a polite stop, and a forced one 5 s later if it is still there. The wait does not hold the sampler.
async function stopProcess($: EngineInterface, t: KillTarget, used: number, limit: number, now: number): Promise<void> {
  if (!mgKind) return
  const p = PROBES[mgKind]
  const same = async () => (await probeOut($, p.argsOf(t.pid))).trim() === t.args.trim()
  if (!(await same())) return
  mgKillAt = now
  mgKillSeq++
  const term = p.term(t.pid)
  await $.process.run([term.cmd, ...term.args], { timeoutMs: 10_000 }).catch(() => undefined)
  mgStopped = { text: killNote(t, used, limit), at: now }
  $.ui.toast(killToast(t, used, limit))
  void (async () => {
    await $.process.run(p.sleep(Math.ceil(KILL_TERM_WAIT_MS / 1000)), { timeoutMs: 15_000 }).catch(() => undefined)
    if (!(await same())) return
    const force = p.force(t.pid)
    await $.process.run([force.cmd, ...force.args], { timeoutMs: 10_000 }).catch(() => undefined)
  })().catch(() => undefined)
}

// The ticker calls this while work runs; it does nothing unless 15 s have passed (5 s when Claude is near its limit) and no probe is still going.
async function sampleGuard($: EngineInterface, at: number, running: number): Promise<void> {
  const hot = isHot(mgClaude, limitNow(), mgKill === 'on')
  if (mgBusy || !mgKind || at - mgSampleAt < (hot ? HOT_EVERY_MS : GUARD_EVERY_MS)) return
  mgBusy = true
  mgSampleAt = at
  try {
    const p = PROBES[mgKind]
    const info = p.parseMachine(await probeOut($, p.machine))
    mgFreeOk = info.freeBytes !== null
    if (mgFreeOk) mgFreeBytes = info.freeBytes
    if (at - mgProcsAt >= (hot ? HOT_EVERY_MS : p.procsEveryMs)) {
      mgProcsAt = at
      // A table that timed out or failed keeps the last measure, not the system-wide fallback.
      const seq = mgLockSeq
      // The read's age counts from the read itself, not from the free-RAM look before it (slow on Windows).
      const readAt = await $.clock.now()
      const procs = p.parseProcs(await probeOut($, p.procs))
      mgProcsOk = procs.length > 0
      if (procs.length) {
        mgClaude = claudeBytes(procs)
        mgClaudeLean = claudeBytes(procs, true)
        // Another session's heavy command, or one of ours in the background, is in this read too.
        const isHeavyAbout = mgLock !== null || at < mgNoLearnUntil || peerHeavy(await readPeers($, at), at) !== null
        await learnFromSample($, running, canLearn(isHeavyAbout, seq, mgLockSeq))
        await killIfOver($, procs, readAt)
      }
    }
    await beatGuard($, at)
    await syncGuard($, running)
  } catch {
    // A failed look changes nothing.
  } finally {
    mgBusy = false
  }
}
// The crew in force: live agents the engine lists (running, pending, or waiting on work of
// their own), plus a workflow's agents, which it does not list, until their row ends.
async function crewCount($: EngineInterface): Promise<number> {
  const ids = new Set((await $.agent.list()).filter(a => isLiveAgent(a.status)).map(a => a.id))
  if (mgWorkflow.size) {
    const at = await $.clock.now()
    const rows = await read($, agents)
    for (const [id, since] of mgWorkflow) {
      const row = rows.find(a => a.id === id)
      // No row yet: counted for a minute (the row is written just after the spawn).
      if (row ? row.status !== 'running' : at - since >= 60_000) mgWorkflow.delete(id)
      else if (!row?.isStuck) ids.add(id)
    }
  }
  return ids.size
}
// The agent.spawn guard: a reason to refuse a NEW sub-agent, or none. A spawn let through is
// held in mgPending (by its `at`) until it starts, so parallel calls cannot all slip in. Fails open.
async function guardSpawn($: EngineInterface): Promise<{ deny?: string; at?: number }> {
  const at = await $.clock.now()
  await sampleGuard($, at, mgRunning)
  await freshClaude($, FRESH_MS)
  // The other sessions' crews are read fresh; they count against the same maximum.
  await readPeers($, at)
  // Counted after the (slow) look, then no await till the verdict: a spawn let through meanwhile is counted.
  const listed = await crewCount($)
  mgPending = mgPending.filter(t => at - t < 60_000)
  const running = listed + mgPending.length
  const g = trustedInput(running)
  const v = guardVerdict(g)
  const r = noteTrip(mgWarned, 'agents', v?.kind === 'agents')
  mgWarned = r.warned
  if (r.toast && v) $.ui.toast(v.reason)
  if (!v) {
    mgPending.push(at)
    // This session's crew, with the new agent in it, is written at once so the others see it.
    mgWorking = true
    mgOwnAgents = listed + mgPending.length
    void publishSelf($, at)
    return { at }
  }
  // A refusal for RAM tells the person once too (the sample may not have).
  if (v.kind !== 'agents') await syncGuard($, running)
  return { deny: v.reason }
}
// The spawn let through at `at` has started (or failed): it is listed now, no longer pending.
function releaseSpawn(at: number | undefined): void {
  const i = at === undefined ? -1 : mgPending.indexOf(at)
  if (i >= 0) mgPending.splice(i, 1)
}
const guardRule = (now: number): string =>
  ruleText(limitNow(), perAgentBytes(mgLearned), effectiveMax(mgMaxSetting, calibratedNow()), calibratedNow(), tightKind(trustedInput(0)) !== null, {
    sessions: mgPeers.length ? sessionCount(mgPeers) : 1,
    killOn: mgKill === 'on',
    stopped: killNoteLive(mgStopped, now),
  })
async function setKillSwitch($: EngineInterface, v: KillSwitch): Promise<void> {
  mgKill = cleanKillSwitch(v)
  await $.store.set('killSwitch', mgKill).catch(() => undefined)
  await update($, settings, prev => ({ ...prev, killSwitch: mgKill }))
  $.ui.toast(mgKill === 'on' ? '\u{1F52A} Kill switch on: Claude over its RAM limit has its biggest heavy command stopped' : '\u{1F52A} Kill switch off: Machine Guard only refuses new work')
}
async function setRamLimit($: EngineInterface, v: string): Promise<void> {
  mgRam = cleanRamLimit(v)
  await $.store.set('ramLimit', mgRam).catch(() => undefined)
  await update($, settings, prev => ({ ...prev, ramLimit: mgRam }))
  await syncGuard($, mgRunning)
  $.ui.toast(limitToast(limitNow(), effectiveMax(mgMaxSetting, calibratedNow())))
}
async function setMaxAgents($: EngineInterface, n: number): Promise<void> {
  mgMaxSetting = cleanMaxAgents(n)
  await $.store.set('maxAgents', mgMaxSetting).catch(() => undefined)
  await update($, settings, prev => ({ ...prev, maxAgents: mgMaxSetting }))
  await syncGuard($, mgRunning)
  $.ui.toast(limitToast(limitNow(), effectiveMax(mgMaxSetting, calibratedNow())))
}
// Settings' reset: forget what one agent was learned to cost; the default (0.5 GB) applies
// until the learner measures again.
async function resetAgentRam($: EngineInterface): Promise<void> {
  mgLearned = null
  await $.store.delete(AGENT_RAM_KEY).catch(() => undefined)
  await syncGuard($, mgRunning)
  $.ui.toast(`Machine Guard: back to ${perAgentLine(perAgentBytes(null), false)}. It learns again as agents run.`)
}
async function typeRamLimit($: EngineInterface, typed: string): Promise<void> {
  const v = typedRamLimit(typed)
  if (!v) {
    $.ui.toast('Type an amount in GB, like 12')
    return
  }
  await setRamLimit($, v)
}
async function typeMaxAgents($: EngineInterface, typed: string): Promise<void> {
  const n = typedMaxAgents(typed)
  if (!n) {
    $.ui.toast('Type a whole number of agents, like 24')
    return
  }
  await setMaxAgents($, n)
}

// The heavy-command lock: one type check, test run or build at a time, for everyone: the main loop,
// every sub-agent, and every other live session. A second one WAITS here (up to LOCK_WAIT_MS), then
// is refused. The wait is a short `sleep` process: a `$` call in flight is free of the hook's 10 s
// budget, while $.clock.sleep would spend it. Where no sleep command runs, the second one is refused
// at once. Returns a deny reason, or null when `owner` now holds the lock (and must call releaseHeavy).
// Within this session `mgLock` orders the callers; across sessions the hold is a field of the session's
// own store record: written, then read back, and the OLDEST hold wins.
async function claimGlobal($: EngineInterface, label: string): Promise<Peer | null> {
  let at = await $.clock.now()
  await readPeers($, at)
  const other = peerHeavy(mgPeers, at)
  if (other) return other
  at = await $.clock.now()
  mgHold = { cmd: label, since: at }
  mgWorking = true
  await publishSelf($, at)
  // With other sessions about, give a simultaneous claim a moment to land, then see who is oldest.
  if (mgPeers.length) {
    await $.process.run(mgKind === 'win' ? PROBES.win.sleep(1) : ['sleep', '0.3'], { timeoutMs: 5_000 }).catch(() => undefined)
    const now = await $.clock.now()
    await readPeers($, now)
    if (!holdWins(await sessionKey($), at, mgPeers, now)) {
      const winner = peerHeavy(mgPeers, now)
      mgHold = null
      await publishSelf($, now)
      return winner
    }
  }
  return null
}
async function takeHeavy($: EngineInterface, owner: string, label: string, signal: AbortSignal | undefined): Promise<string | null> {
  const start = await $.clock.now()
  await freshClaude($, FRESH_MS)
  const ram = heavyRamVerdict(trustedInput(mgRunning), label)
  if (ram) return ram
  const argv = PROBES[mgKind ?? 'unix'].sleep(3)
  let blocked = label
  let where = ''
  let isLocal = false
  for (let i = 0; i <= Math.ceil(LOCK_WAIT_MS / 3000); i++) {
    const now = i === 0 ? start : await $.clock.now()
    const held = lockTry(mgLock, owner, label, now)
    mgLock = held.lock
    if (held.got) {
      if (!isLocal) mgLockSeq++
      isLocal = true
      const holder = await claimGlobal($, label).catch(() => null)
      if (!holder) {
        // Waited: the look at RAM is made again before it starts.
        if (i > 0) await freshClaude($, 0)
        const late = i > 0 ? heavyRamVerdict(trustedInput(mgRunning), label) : null
        if (!late) mgStopped = null
        return late
      }
      blocked = holder.heavy?.cmd ?? label
      where = holderWhere(holder)
    } else {
      blocked = mgLock?.label ?? label
      where = ''
    }
    if (now - start >= LOCK_WAIT_MS || i >= Math.ceil(LOCK_WAIT_MS / 3000)) break
    const ok = await $.process.run(argv, { timeoutMs: 8_000 }).then(r => r.exitCode === 0, () => false)
    if (!ok || signal?.aborted) break
  }
  return lockDenyReason(blocked, where)
}
async function releaseHeavy($: EngineInterface, owner: string): Promise<void> {
  mgLock = lockRelease(mgLock, owner)
  mgLockSeq++
  // The last local holder lets go of the global hold too, so another session can start.
  if (mgLock === null && mgHold) {
    mgHold = null
    await publishSelf($, await $.clock.now())
  }
}

// The daily soft cap (/tokens daily 2): the Token Manager warns at 80% and 100% of
// today's spend. Today's spend is kept here as the atom changes, for the sync report.
const DAILY_KEY = 'dailyUsd'
let dailyCapUsd = 0
let todayCostUsd = 0
let capWarned = { date: '', level: 0 }
// Which provider bills the session: Bedrock or Vertex (and the region) when the env says so.
let PROVIDER = ''
async function loadProvider($: EngineInterface): Promise<void> {
  const bedrock = await $.env.get('CLAUDE_CODE_USE_BEDROCK').catch(() => undefined)
  const vertex = await $.env.get('CLAUDE_CODE_USE_VERTEX').catch(() => undefined)
  const on = (v?: string) => Boolean(v) && v !== '0' && v?.toLowerCase() !== 'false'
  if (on(bedrock)) {
    const region = (await $.env.get('AWS_REGION').catch(() => undefined)) || (await $.env.get('AWS_DEFAULT_REGION').catch(() => undefined)) || ''
    PROVIDER = `Bedrock${region ? ` ${region}` : ''}`
  } else if (on(vertex)) {
    const region = (await $.env.get('CLOUD_ML_REGION').catch(() => undefined)) || ''
    PROVIDER = `Vertex${region ? ` ${region}` : ''}`
  } else PROVIDER = ''
}

// Today's totals, rolled over at midnight; persisted at each turn's end.
async function bumpToday($: EngineInterface, change: Partial<Omit<Today, 'date'>>): Promise<void> {
  const at = await $.clock.now()
  const date = dayOf(at)
  await update($, today, prev => {
    const base = prev.date === date ? prev : { ...BLANK_TODAY, date }
    const next = {
      ...base,
      tasks: base.tasks + (change.tasks ?? 0),
      agents: base.agents + (change.agents ?? 0),
      tokens: base.tokens + (change.tokens ?? 0),
      costUsd: base.costUsd + Math.max(0, change.costUsd ?? 0),
    }
    todayCostUsd = next.costUsd
    return next
  })
  if (dailyCapUsd > 0) {
    const pct = (todayCostUsd / dailyCapUsd) * 100
    const level = pct >= 100 ? 2 : pct >= 80 ? 1 : 0
    const was = capWarned.date === date ? capWarned.level : 0
    if (level > was) {
      capWarned = { date, level }
      appToast($, level === 2 ? `‼ Daily cap hit: ≈${fmtCost(todayCostUsd)} of ${fmtCost(dailyCapUsd)} today` : `! ${Math.round(pct)}% of today's ${fmtCost(dailyCapUsd)} cap used`, undefined, true)
      if (level === 2 && isBoys()) for (const t of boysEvent('cap', { at: await $.clock.now().catch(() => Date.now()), mode: boysWorn() })) tbToast($, t)
      if (level === 2 && isNv()) await nvSay($, 'cap').catch(() => undefined)
    }
  }
}

// What the day's card shows: past midnight with nothing new yet, the new day's empty count.
const todayOn = (d: Today, at: number): Today => (at && d.date && d.date !== dayOf(at) ? { ...BLANK_TODAY, date: dayOf(at) } : d)

// Two sessions open at once share the store: a save adds this session's own share since
// it last read or wrote the store onto what is there now, never its whole snapshot.
let saveQueue: Promise<unknown> = Promise.resolve()
function saveTotals($: EngineInterface): Promise<void> {
  const run = saveQueue.then(() => saveTotalsNow($))
  saveQueue = run.catch(() => undefined)
  return run.catch(() => undefined)
}
const num = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) ? v : 0)
async function saveTotalsNow($: EngineInterface): Promise<void> {
  const [day, every, base] = await Promise.all([read($, today), read($, allTime), read($, saved)])
  if (day.date) {
    const was = base.today.date === day.date ? base.today : { ...BLANK_TODAY, date: day.date }
    const kept = (await $.store.get('today').catch(() => undefined)) as Today | undefined
    const on = kept && typeof kept === 'object' && kept.date === day.date ? kept : { ...BLANK_TODAY, date: day.date }
    const keys = ['tasks', 'agents', 'tokens', 'costUsd'] as const
    const merged = { ...BLANK_TODAY, date: day.date }
    // No base yet (a hot reload into this version): the store already holds this
    // session's earlier saves, so the larger count stands rather than both added.
    for (const k of keys) merged[k] = base.today.date ? num(on[k]) + Math.max(0, day[k] - was[k]) : Math.max(num(on[k]), day[k])
    await $.store.set('today', merged)
    // What came in meanwhile stays on top of the merged count.
    await update($, today, prev => (prev.date !== day.date ? prev : { ...prev, ...Object.fromEntries(keys.map(k => [k, merged[k] + prev[k] - day[k]])) }))
    await update($, saved, prev => ({ ...prev, today: merged }))
    todayCostUsd = (await read($, today)).costUsd
    // The spend card's own log: this day's merged count, kept for 13 months.
    await logSpendDay($, spendIo, day.date, merged.costUsd, merged.tokens, await $.clock.now()).catch(() => undefined)
  }
  const keptAll = (await $.store.get('allTime').catch(() => undefined)) as AllTime | undefined
  const onAll = keptAll && typeof keptAll === 'object' && keptAll.models ? keptAll : { since: '', models: {} }
  const models: Record<string, number> = { ...onAll.models }
  const hasBase = Boolean(base.allTime.since) || Object.keys(base.allTime.models).length > 0
  for (const [m, n] of Object.entries(every.models)) models[m] = hasBase ? num(models[m]) + Math.max(0, n - num(base.allTime.models[m])) : Math.max(num(models[m]), n)
  const mergedAll: AllTime = { since: onAll.since || every.since, models }
  await $.store.set('allTime', mergedAll)
  await update($, allTime, prev => ({
    since: mergedAll.since,
    models: Object.fromEntries([...new Set([...Object.keys(mergedAll.models), ...Object.keys(prev.models)])].map(m => [m, num(mergedAll.models[m]) + num(prev.models[m]) - num(every.models[m])])),
  }))
  await update($, saved, prev => ({ ...prev, allTime: mergedAll }))
}

// A running agent with no model request or tool call for this long is flagged.
const STUCK_MS = 120_000
// A background agent's end queues its report for the main loop: the job waits this
// long for the turn that answers it before it may finish without one.
const REPORT_WAIT_MS = 30_000
const CELEBRATE_MS = 6_000

// ---------------------------------------------------------------------------
// Timekeeper: every job and every sub-agent runs on a time budget. The plan's
// `minutes` set it, else the person's defaults; the 1 s tick flags overruns and
// alerts once each. The alert marks live in `$.state`, so a hot reload never re-alerts.

const TK_KEY = 'timekeeper'
const TK_MAX_MIN = 1440
const TK_WARN = 0.8
const BLANK_TK: Timekeeper = { on: true, jobMin: 60, agentMin: 20, warnedFor: 0, overFor: 0 }
const timekeeper = atom({ plugin: 'crab-progress', key: 'timekeeper' } as const, BLANK_TK)
const TK_USAGE = 'Usage: /timekeeper for its state, /timekeeper on|off, /timekeeper job <minutes>, /timekeeper agent <minutes> (whole minutes, 1–1440)'

const TK_STRINGS = {
  en: {
    warn: (task: string, min: number) => `⏱ ${task} has used 80% of its ${min} min budget`,
    over: (task: string, min: number) => `⏱ Over budget: ${task} has run past its ${min} min. Ask Claude for a new estimate.`,
    agentOver: (task: string, min: number) => `⏱ "${task}" is over its ${min} min budget`,
    agentsOver: (n: number, tasks: string) => `⏱ ${n} sub-agents are over budget: ${tasks}`,
    overWord: 'over budget',
    setting: (job: number, agent: number) => `Timekeeper: ${job} min per job, ${agent} min per sub-agent`,
  },
  ru: {
    warn: (task: string, min: number) => `⏱ ${task}: израсходовано 80% бюджета в ${min} мин`,
    over: (task: string, min: number) => `⏱ Бюджет превышен: ${task} идёт дольше ${min} мин. Попросите у Claude новую оценку.`,
    agentOver: (task: string, min: number) => `⏱ «${task}» превысил бюджет в ${min} мин`,
    agentsOver: (n: number, tasks: string) => `⏱ Субагентов сверх бюджета: ${n} — ${tasks}`,
    overWord: 'бюджет превышен',
    setting: (job: number, agent: number) => `Хронометраж: ${job} мин на задачу, ${agent} мин на субагента`,
  },
  he: {
    warn: (task: string, min: number) => `⏱ ${task} ניצל 80% מתקציב של ${min} דק׳`,
    over: (task: string, min: number) => `⏱ חריגה מהתקציב: ${task} עבר את ${min} הדקות. בקשו מ-Claude הערכה חדשה.`,
    agentOver: (task: string, min: number) => `⏱ "${task}" חרג מתקציב של ${min} דק׳`,
    agentsOver: (n: number, tasks: string) => `⏱ ${n} סוכנים חרגו מהתקציב: ${tasks}`,
    overWord: 'חריגה מהתקציב',
    setting: (job: number, agent: number) => `שומר זמן: ${job} דק׳ למשימה, ${agent} דק׳ לסוכן`,
  },
}
const tkStr = () => TK_STRINGS[lang]

// A budget is whole minutes, one to a day; anything else is no budget.
const cleanMin = (v: unknown): number | undefined =>
  typeof v === 'number' && Number.isFinite(v) && v >= 1 ? Math.min(TK_MAX_MIN, Math.round(v)) : undefined

// The plan's own budget: its `minutes`, else the sum of its tasks'.
const planBudget = (f: Flow | null): number | undefined => {
  if (!f) return undefined
  if (f.minutes) return f.minutes
  const sum = f.tasks.reduce((n, t) => n + (t.minutes ?? 0), 0)
  return sum > 0 ? Math.min(TK_MAX_MIN, sum) : undefined
}

// A run's budget: its task's when the plan names it (matched as the panel matches runs), else the default.
const planTaskFor = (f: Flow | null | undefined, description: string): PlannedTask | undefined => f?.tasks.find(t => norm(t.title) === norm(description))
const agentBudget = (a: AgentRun, f: Flow | null, tk: Timekeeper): number => planTaskFor(f, a.description)?.minutes ?? tk.agentMin

// "12/45m": whole minutes used of the budget. Drawn calm, warn past 80%, alert past 100%.
const budgetLabel = (usedMs: number, min: number): string => `${Math.floor(Math.max(0, usedMs) / 60_000)}/${min}m`
const budgetTone = (usedMs: number, min: number, calm = ''): string => {
  const share = usedMs / (min * 60_000)
  return share > 1 ? SKIN.colors.alert : share >= TK_WARN ? SKIN.colors.warn : calm
}
// Flagged only while the timekeeper is on: turning it off hides the flag, the alert mark stays.
const isOver = (a: AgentRun): boolean => Boolean(a.isOverBudget && a.budgetMin)
// The band's reading while a job runs; none before a request, after it is done, or when off.
const bandBudget = (boss: Manager, at: number): { usedMs: number; min: number } | undefined =>
  boss.budgetMin && boss.task && boss.startedAt && !boss.doneAt ? { usedMs: Math.max(0, at - boss.startedAt), min: boss.budgetMin } : undefined
// The band's clock, the last of its header's right-hand parts, in the budget's tone.
const budgetClock = (parts: string[], clock: string, b: { usedMs: number; min: number }): string => {
  const tone = budgetTone(b.usedMs, b.min)
  const head = parts.slice(0, -1).join('   ')
  return `${xml(head ? `${head}   ` : '')}<tspan font-weight="700"${tone ? ` fill="${tone}"` : ''}>${xml(clock)}</tspan>`
}

const readTimekeeper = async ($: EngineInterface): Promise<Pick<Timekeeper, 'on' | 'jobMin' | 'agentMin'>> => {
  const v = (await $.store.get(TK_KEY).catch(() => null)) as Partial<Timekeeper> | null
  return { on: v?.on !== false, jobMin: cleanMin(v?.jobMin) ?? BLANK_TK.jobMin, agentMin: cleanMin(v?.agentMin) ?? BLANK_TK.agentMin }
}

async function setTimekeeper($: EngineInterface, change: Partial<Pick<Timekeeper, 'on' | 'jobMin' | 'agentMin'>>): Promise<Timekeeper> {
  const saved = { ...(await readTimekeeper($)), ...change }
  await $.store.set(TK_KEY, saved).catch(() => undefined)
  const tk = await update($, timekeeper, prev => ({ ...prev, ...saved }))
  await mirrorTimekeeper($, saved)
  if (saved.on) await keepTime($, await $.clock.now().catch(() => 0))
  else await clearBudgets($)
  return tk
}

// Off: the drawings lose every budget; the next tick after turning it on puts them back.
async function clearBudgets($: EngineInterface): Promise<void> {
  if ((await read($, manager)).budgetMin !== undefined) await update($, manager, prev => ({ ...prev, budgetMin: undefined }))
  if ((await read($, agents)).some(a => a.budgetMin !== undefined)) await update($, agents, list => list.map(a => (a.budgetMin === undefined ? a : { ...a, budgetMin: undefined })))
}

// Claimed in one atomic step, as finishIfIdle claims the cheer: two ticks never alert twice.
async function claimAlert($: EngineInterface, mark: 'warnedFor' | 'overFor', job: number): Promise<boolean> {
  let isMine = false
  await update($, timekeeper, prev => {
    isMine = prev[mark] !== job
    // Past 100% the 80% warning is spent too: a job that jumps the line gets one alert.
    return isMine ? { ...prev, [mark]: job, ...(mark === 'overFor' ? { warnedFor: job } : {}) } : prev
  })
  return isMine
}

// Two short beeps, made here: the core skins ship no alert sound of their own.
let BEEP = ''
const beepWav = (): string => {
  if (BEEP) return BEEP
  const rate = 8000
  const n = Math.round(rate * 0.34)
  const bytes = new Uint8Array(44 + n)
  const v = new DataView(bytes.buffer)
  const ascii = (at: number, s: string) => [...s].forEach((ch, i) => v.setUint8(at + i, ch.charCodeAt(0)))
  ascii(0, 'RIFF')
  v.setUint32(4, 36 + n, true)
  ascii(8, 'WAVEfmt ')
  v.setUint32(16, 16, true)
  v.setUint16(20, 1, true)
  v.setUint16(22, 1, true)
  v.setUint32(24, rate, true)
  v.setUint32(28, rate, true)
  v.setUint16(32, 1, true)
  v.setUint16(34, 8, true)
  ascii(36, 'data')
  v.setUint32(40, n, true)
  for (let i = 0; i < n; i++) {
    const t = i / rate
    bytes[44 + i] = t < 0.12 || (t >= 0.2 && t < 0.32) ? 128 + Math.round(56 * Math.sin(2 * Math.PI * 880 * t)) : 128
  }
  const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
  let out = ''
  for (let i = 0; i < bytes.length; i += 3) {
    const w = ((bytes[i] ?? 0) << 16) | ((bytes[i + 1] ?? 0) << 8) | (bytes[i + 2] ?? 0)
    out += `${B64[(w >> 18) & 63]}${B64[(w >> 12) & 63]}${i + 1 < bytes.length ? B64[(w >> 6) & 63] : '='}${i + 2 < bytes.length ? B64[w & 63] : '='}`
  }
  return (BEEP = out)
}

// The skin's alert: MaxTac's siren on the cyberpunk skins, the beeps elsewhere.
async function playAlert($: EngineInterface): Promise<void> {
  if (!(await read($, settings)).sounds) return
  await $.audio.play(cyberOf() ? { asset: `${ADDON}/assets/maxtac.wav` } : { base64: beepWav(), mime: 'audio/wav' }).catch(() => undefined)
}

// Each tick: keep every budget current, then alert once per job at 80% and 100%, and
// once per agent past its own. Writes only when something changed.
async function keepTime($: EngineInterface, at: number): Promise<void> {
  try {
    const tk = await read($, timekeeper)
    if (!tk.on) return
    const [boss, list, f] = await Promise.all([read($, manager), read($, agents), read($, flow)])
    const jobMin = boss.task ? (boss.planMin ?? tk.jobMin) : undefined
    if (boss.budgetMin !== jobMin) await update($, manager, prev => (prev.startedAt === boss.startedAt ? { ...prev, budgetMin: jobMin } : prev))
    if (jobMin && boss.startedAt && !boss.doneAt) {
      const job = boss.startedAt
      const share = (at - job) / (jobMin * 60_000)
      const task = `"${clip(boss.task.replace(/\s+/g, ' '), 40)}"`
      if (share > 1 && tk.overFor !== job) {
        if (await claimAlert($, 'overFor', job)) {
          appToast($, tkStr().over(task, jobMin), { timeoutMs: 30000 }, true)
          void playAlert($)
        }
      } else if (share >= TK_WARN && tk.warnedFor !== job && tk.overFor !== job) {
        if (await claimAlert($, 'warnedFor', job)) appToast($, tkStr().warn(task, jobMin), { timeoutMs: 30000 }, true)
      }
    }
    const isDue = (a: AgentRun) => {
      const min = agentBudget(a, f, tk)
      return a.status === 'running' && (a.budgetMin !== min || (!a.isOverBudget && elapsed(a, at) > min * 60_000))
    }
    if (!list.some(isDue)) return
    const fresh: AgentRun[] = []
    await update($, agents, l => {
      fresh.length = 0
      return l.map(a => {
        if (!isDue(a)) return a
        const min = agentBudget(a, f, tk)
        const isOverNow = elapsed(a, at) > min * 60_000
        if (isOverNow && !a.isOverBudget) fresh.push({ ...a, budgetMin: min })
        return { ...a, budgetMin: min, ...(isOverNow ? { isOverBudget: true } : {}) }
      })
    })
    if (!fresh.length) return
    // Several over in one tick share one toast and one sound: a big crew never makes a din.
    const [one] = fresh
    if (one && fresh.length === 1) appToast($, tkStr().agentOver(clip(one.description || one.type, 40), one.budgetMin ?? tk.agentMin), { timeoutMs: 30000 }, true)
    else appToast($, tkStr().agentsOver(fresh.length, clip(fresh.map(a => a.description || a.type).join(', '), 120)), { timeoutMs: 30000 }, true)
    void playAlert($)
  } catch {
    // A nudge: never in the way of the tick.
  }
}

// The plan's `minutes` become the job's budget; a plan without them leaves the default.
// Never in the way of the progress call itself.
async function notePlanBudget($: EngineInterface, f: Flow | null): Promise<void> {
  try {
    const min = planBudget(f)
    if ((await read($, manager)).planMin !== min) await update($, manager, prev => ({ ...prev, planMin: min }))
    await keepTime($, await $.clock.now())
  } catch {
    // The next tick catches up.
  }
}

// The standing rule, sent while the timekeeper is on. Short and imperative: it rides every request.
const timekeeperText = (tk: Timekeeper): string => `# Timekeeper (Mission Control)
Every job runs on a time budget. Follow these strictly:
- Any job longer than a few minutes, or one that uses sub-agents: before the work starts, report the plan with \`${TOOL}\`, giving \`minutes\` for each task and for the whole job.
- Keep to the budgets. As each task finishes, check the time spent against its budget.
- The moment a task overruns, stalls or needs more time, tell the user plainly, with a new estimate. Never extend a budget silently.
- For multi-step work keep a short written tracker: task, owner, budget, status.
Without a plan the budgets are ${tk.jobMin} min per job and ${tk.agentMin} min per sub-agent.`

const timekeeperStatus = async ($: EngineInterface, tk: Timekeeper): Promise<string> => {
  if (!tk.on) return `Timekeeper off: no budgets, alerts or standing rule.\n${TK_USAGE}`
  const boss = await read($, manager)
  const at = await $.clock.now()
  const job = boss.task && boss.budgetMin ? `\nThis job: ${budgetLabel((boss.doneAt ?? at) - boss.startedAt, boss.budgetMin)}${boss.planMin ? ' (from its plan)' : ''}` : ''
  return `Timekeeper on: ${tk.jobMin} min per job, ${tk.agentMin} min per sub-agent, unless the plan gives \`minutes\`.${job}\n${TK_USAGE}`
}

const TIMEKEEPER_COMMAND = {
  name: 'timekeeper',
  description: 'Timekeeper: time budgets for every job and sub-agent. /timekeeper, /timekeeper on|off, /timekeeper job <minutes>, /timekeeper agent <minutes>',
}

// At session start: the command, and the settings. A reload keeps the alert marks
// $.state holds; only the settings come from the store.
async function startTimekeeper($: EngineInterface): Promise<void> {
  await $.command.register(TIMEKEEPER_COMMAND).catch(() => undefined)
  const saved = await readTimekeeper($)
  await update($, timekeeper, prev => ({ ...prev, ...saved }))
  await mirrorTimekeeper($, saved)
  if (!saved.on) await clearBudgets($)
}

// The settings pane reads these from `settings`, not `timekeeper`: the alert marks in
// `timekeeper` are written mid-turn (claimAlert) and would redraw the pane under an open dropdown.
async function mirrorTimekeeper($: EngineInterface, saved: Pick<Timekeeper, 'on' | 'jobMin' | 'agentMin'>): Promise<void> {
  await update($, settings, prev => (prev.tkOn === saved.on && prev.tkJobMin === saved.jobMin && prev.tkAgentMin === saved.agentMin ? prev : { ...prev, tkOn: saved.on, tkJobMin: saved.jobMin, tkAgentMin: saved.agentMin }))
}

// The standing rule rides at the end of the system prompt, as the memory rules do, while it is on.
const timekeeperSections = async ($: EngineInterface) => {
  const tk = await read($, timekeeper)
  return tk.on ? [{ id: 'crab-progress:timekeeper', text: timekeeperText(tk), scope: 'session' as const }] : []
}

// Its command, beside the rest.
function timekeeperHooks(on: On): void {
  on('command.run', { command: 'timekeeper' }, async ($, e) => {
    const [verb = '', arg, ...extra] = (e.args ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean)
    if (!verb || verb === 'status') return { text: await timekeeperStatus($, await read($, timekeeper)) }
    if ((verb === 'on' || verb === 'off') && arg === undefined) {
      const tk = await setTimekeeper($, { on: verb === 'on' })
      return { text: await timekeeperStatus($, tk) }
    }
    // A bad number is answered, not clamped: a typo must not set a day-long budget.
    const n = arg !== undefined && /^\d+$/.test(arg) ? Number(arg) : NaN
    if ((verb === 'job' || verb === 'agent') && !extra.length && n >= 1 && n <= TK_MAX_MIN) {
      const tk = await setTimekeeper($, verb === 'job' ? { jobMin: n } : { agentMin: n })
      return { text: verb === 'job' ? `Job budget: ${tk.jobMin} min, unless the plan gives \`minutes\`.` : `Sub-agent budget: ${tk.agentMin} min, unless its task gives \`minutes\`.` }
    }
    return { text: TK_USAGE }
  })
}

// ---------------------------------------------------------------------------
// The manager's own task list: the desktop app's plan tool, read as it is called.
// `items` replaces the list; `advance` closes the step in progress and opens the
// next; `done` / `start` name steps by number, from 1.

const PLAN_TOOL = 'mcp__ccd_turn__update_plan'
const WRAP_TOOL = 'mcp__ccd_turn__wrap_up'
const MAX_PLAN = 30

type PlanInput = { items?: { content?: string; status?: string }[]; advance?: boolean; done?: number[]; start?: number }

const applyPlan = (prev: PlanStep[], input: PlanInput): PlanStep[] => {
  let steps = prev
  if (Array.isArray(input.items)) {
    steps = input.items
      .filter(i => typeof i?.content === 'string' && i.content.trim())
      .slice(0, MAX_PLAN)
      .map(i => ({
        content: clip((i.content ?? '').trim(), 120),
        status: i.status === 'completed' || i.status === 'in_progress' ? i.status : 'pending',
      }))
  }
  if (input.advance) {
    const at = steps.findIndex(st => st.status === 'in_progress')
    steps = steps.map((st, i) => (i === at ? { ...st, status: 'completed' } : st))
    const next = steps.findIndex((st, i) => i > at && st.status === 'pending')
    if (next >= 0) steps = steps.map((st, i) => (i === next ? { ...st, status: 'in_progress' } : st))
  }
  if (Array.isArray(input.done)) {
    const done = new Set(input.done.filter(n => Number.isInteger(n)).map(n => n - 1))
    steps = steps.map((st, i) => (done.has(i) ? { ...st, status: 'completed' } : st))
  }
  if (Number.isInteger(input.start)) {
    const at = (input.start as number) - 1
    steps = steps.map((st, i) => (i === at ? { ...st, status: 'in_progress' } : st))
  }
  return steps
}

// Finished steps count whole, the one in progress half: a bar that moves as work does.
const planProgress = (plan: PlanStep[] | undefined): number | null => {
  if (!plan?.length) return null
  const done = plan.filter(st => st.status === 'completed').length
  const half = plan.some(st => st.status === 'in_progress') ? 0.5 : 0
  return Math.min(1, (done + half) / plan.length)
}

// ---------------------------------------------------------------------------
// Session card: where Claude runs, how full the context is, what it is connected to.

// `mcp__<server>__<tool>`: the server is the middle part. A plugin's server reads
// `plugin_<plugin>_<name>`; claude.ai connectors are bare UUIDs and count apart.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-/i
const serverOf = (tool: string): string | null => {
  const m = /^mcp__(.+?)__/.exec(tool)
  return m ? (m[1] ?? null) : null
}
const prettyServer = (s: string): string => {
  const plugin = /^plugin_([^_]+(?:-[^_]+)*)_(.+)$/.exec(s)
  return (plugin ? plugin[2] ?? s : s).replace(/[_-]+/g, ' ')
}
const connectorsOf = (tools: readonly string[]): string[] => {
  const servers = [...new Set(tools.map(serverOf).filter((s): s is string => Boolean(s)))]
  const named = servers.filter(s => !UUID.test(s)).map(prettyServer)
  const linked = servers.length - named.length
  return [...new Set(named)].sort().concat(linked ? [`${linked} claude.ai`] : [])
}

const ENV_EVERY_MS = 1000
// One at a time, in order: two readings racing could count the same spend twice.
let envQueue: Promise<unknown> = Promise.resolve()
// When the last reading was taken, and whether a push came in since that waits for the tick.
let envReadAt = -Infinity
let isEnvStale = false
function refreshEnv($: EngineInterface, isBaseline = false): Promise<void> {
  isEnvStale = false
  const run = envQueue.then(async () => {
    envReadAt = await $.clock.now().catch(() => envReadAt)
    return refreshEnvNow($, isBaseline)
  })
  envQueue = run.catch(() => undefined)
  return run.catch(() => undefined)
}
// The session start's reading is the baseline (a resumed session's spend is not
// today's again); every later rise is new spend, from $0 too.
async function refreshEnvNow($: EngineInterface, isBaseline: boolean): Promise<void> {
  const before = (await read($, env)).costUsd
  const [cwd, model, surface, usage] = await Promise.all([
    $.session.cwd().catch(() => ''),
    $.session.model().catch(() => ''),
    $.session.surface().catch(() => null),
    $.session.usage().catch(() => null),
  ])
  const ctx = usage?.context
  const window = ctx?.window ?? 0
  const tokens = ctx?.tokens ?? 0
  const pct = ctx?.percent ?? (window ? (tokens / window) * 100 : 0)
  // Each model request asks again, mostly for the same readings: an equal one is not written.
  const fresh = (prev: Env): Env => ({
    ...prev,
    cwd,
    model,
    surface: surface ?? '',
    contextPct: Math.max(0, Math.min(100, Math.round(pct))),
    contextTokens: tokens,
    contextWindow: window,
    costUsd: usage?.cost?.usd ?? prev.costUsd,
    // A response without readings keeps the last ones rather than blanking the bars.
    limits: usage?.rateLimits?.length ? usage.rateLimits.map(l => ({ kind: l.kind, percentUsed: l.percentUsed, resetsAt: l.resetsAt })) : prev.limits ?? [],
  })
  const was = await read($, env)
  if (!isSame(fresh(was), was)) await update($, env, fresh)
  await er2ContextRule($, Math.max(0, Math.min(100, Math.round(pct)))).catch(() => undefined)
  const cost = usage?.cost?.usd
  if (isBaseline || typeof cost !== 'number') return
  // The ledger starts over at /clear: after a drop, the whole new total is new spend.
  const spent = cost >= before ? cost - before : cost
  if (spent > 0) await bumpToday($, { costUsd: spent })
  // Spend through the Keychain key is also kept on its own: that one is real money.
  if (spent > 0 && isApiCredits(BILLING)) API_SPEND = await noteApiSpend($, spent, dayOf(await $.clock.now())).catch(() => API_SPEND)
}

// A window whose reset time has passed reads empty until the next reply says otherwise.
const liveEnv = (info: Env, at: number): Env => {
  const isPast = (l: Env['limits'][number]) => Boolean(at && l.resetsAt && Date.parse(l.resetsAt) <= at)
  const limits = info.limits ?? []
  return limits.some(isPast) ? { ...info, limits: limits.map(l => (isPast(l) ? { ...l, percentUsed: 0, resetsAt: undefined } : l)) } : info
}

// ---------------------------------------------------------------------------
// Memory: answer-style rules kept in `$.store` across sessions and added to every
// system prompt, so no session has to remember to look them up.

const MEMORY_PANE = 'crab-memory'
const MEMORY_KEY = 'prefs'
const MAX_RULES = 30
const MAX_RULE = 500
const DEFAULT_RULES = [
  'Keep every answer short and skimmable: lead with the answer, then at most about 5 bullets or a few short lines. No long explanations, background or recaps unless asked. The user has ADHD.',
]

const cleanRules = (v: unknown): string[] =>
  Array.isArray(v) ? v.filter((r): r is string => typeof r === 'string' && r.trim() !== '').map(r => clip(r.trim(), MAX_RULE)).slice(0, MAX_RULES) : []

// Never set before means first run: seed the default rule. An empty list stays empty.
async function loadRules($: EngineInterface): Promise<string[]> {
  const stored = await $.store.get(MEMORY_KEY).catch(() => DEFAULT_RULES)
  if (stored === undefined) {
    await $.store.set(MEMORY_KEY, DEFAULT_RULES)
    return [...DEFAULT_RULES]
  }
  return cleanRules(stored)
}

async function saveRules($: EngineInterface, rules: string[]): Promise<string[]> {
  const clean = cleanRules(rules)
  await $.store.set(MEMORY_KEY, clean)
  await update($, memory, () => clean)
  return clean
}

const memoryText = (rules: string[]): string =>
  ['# How this user wants answers', 'Follow these in every reply, over any default style:', ...rules.map(r => `- ${r}`)].join('\n')

const listRules = (rules: string[]): string =>
  rules.length ? rules.map((r, i) => `${i + 1}. ${r}`).join('\n') : 'No rules saved. Add one with /prefs add <rule>.'

const TOOL = 'mcp__crab-progress__progress'
const STEP_TOOL = 'mcp__crab-progress__step'
// Added to the end of each Mission Control worker's brief. Their system prompt words step
// reporting as a condition ("if the step tool appears among your tools") and they
// skip it even with the tool listed; the same request in the brief is followed.
const STEP_BRIEF = `

Progress reporting: before any other work, call \`${STEP_TOOL}\` with \`total\` (your plan in 3-8 steps) and \`done: 0\`; call it again with \`done\` and a few-word \`note\` as each step finishes. It only draws a progress bar.`
const PANE = 'crab-agents'
const PHASES: readonly Phase[] = ['plan', 'design', 'delegate', 'review', 'close']
const TIERS: readonly string[] = ['fable', 'heavy', 'careful', 'medium', 'light']
// The tools' schemas are advice to the model, not a check: what a call may ask
// the band and the panel to draw is bounded here.
const MAX_TASKS = 200
const MAX_AFTER = 20
const MAX_TITLE = 120
let ACCENT = '#8f8cf4'
let DONE = '#5fbf8f'

type ProgressInput = {
  title?: string
  total?: number
  done?: number
  phase?: Phase
  finished?: boolean
  tasks?: { title?: string; tier?: string; after?: number[]; minutes?: number; ultra?: boolean; model?: string; effort?: string; why?: string }[]
  minutes?: number
}

// ---------------------------------------------------------------------------
// Skins: every colour, the font, the card shape and the overlay effects come from
// the active skin. Built-ins live here; more are JSON files in the person's
// "Custom Claude Skins" folder, read at session start and by /skin reload.

type SkinColors = {
  accent: string
  accent2: string
  done: string
  warn: string
  alert: string
  meter: string
  text: string
  subtext: string
  muted: string
  tile: string
  track: string
  line: string
  grid: string
}
type Skin = {
  id: string
  name: string
  description: string
  font: string
  corners: 'round' | 'chamfer'
  /** A dark-only skin draws its own colours whatever the system scheme. */
  dark: boolean
  colors: SkinColors
  /** The boss frame's ring, five stops around the card. */
  boss: string[]
  /** Colours handed to roles named in a task ("Designer: ..."). */
  roles: string[]
  /** The whole pane's background: a fill (empty: see-through) and its pattern. */
  backdrop: { fill: string; pattern: 'dots' | 'lines' | 'stars' | 'none'; ink: string }
  effects: { scanlines: boolean; glitch: boolean }
  /** Restyle the chat's tool rows and spinner; off leaves the app's own drawing. */
  chat: boolean
  /** Spinner words while a turn thinks or waits ("Jacking in"). */
  words: string[]
  /** A themed verb per tool row ("Read" becomes "Scan"). */
  toolWords: Record<string, string>
  /** The panes' tab titles: the app draws the tab, the skin names it. */
  tabs: { mission: string; skins: string }
  /** Characters in place of the crabs: a key of CASTS ("runners", "corpo", "netrun"). */
  cast?: string
  /** Left out of the picker and the list until it is worn: an easter egg. */
  hidden?: boolean
  /** A second colour and an ink worn as trim on the pane (Invincible's classic suit: its yellow and black): the section rails in
   *  `hi` with an `ink` edge, and an ink edge round the plain cards. Left out, the rails keep the accent and the cards no edge. */
  trim?: { hi: string; ink: string } | null
}

const CRAB_SKIN: Skin = {
  id: 'crab-classic',
  name: 'Crab Classic',
  description: 'The original: soft violet, gold boss, rounded cards.',
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: false,
  colors: {
    accent: '#8f8cf4',
    accent2: '#5EC8D8',
    done: '#5fbf8f',
    warn: '#E9B44C',
    alert: '#E5675E',
    meter: '#3B82F6',
    text: '#ececec',
    subtext: '#a8a8a4',
    muted: '#9A9A96',
    tile: '#262625',
    track: '#2c2c2b',
    line: '#333331',
    grid: '#3a3a38',
  },
  boss: ['#F5C542', '#E76F51', '#B58BE5', '#5EC8D8', '#F5C542'],
  roles: ['#E58FB5', '#5EC8D8', '#E9B44C', '#9CCB6B', '#B58BE5', '#E5875E'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: ['Scuttling', 'Pinching through', 'Clawing along', 'Sidestepping'],
  toolWords: {},
  backdrop: { fill: '', pattern: 'dots', ink: '' },
  tabs: { mission: '🦀 Mission Control', skins: 'Skins' },
}

// Night City HUD: neon yellow, hot red, electric cyan on near-black, cut corners,
// scanlines and a glitch. Rajdhani is the game's HUD face; Bahnschrift stands in on Windows.
const CYBER_SKIN: Skin = {
  id: 'cyberpunk-2077',
  cast: 'runners',
  name: 'Cyberpunk Edgerunner',
  description: 'Night City HUD: neon yellow, hot red, electric cyan, cut corners, scanlines.',
  font: "Rajdhani,Orbitron,-apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',Bahnschrift,'Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'chamfer',
  dark: true,
  colors: {
    accent: '#FCEE0A',
    accent2: '#00F0FF',
    done: '#00FF9F',
    warn: '#FF8A00',
    alert: '#FF003C',
    meter: '#00F0FF',
    text: '#F3EFE0',
    subtext: '#9FB4BA',
    muted: '#74808A',
    tile: '#0B0C10',
    track: '#1A1D24',
    line: '#2B2F38',
    grid: '#1C2129',
  },
  boss: ['#FCEE0A', '#FF003C', '#B000FF', '#00F0FF', '#FCEE0A'],
  roles: ['#FCEE0A', '#00F0FF', '#FF003C', '#FF5CF0', '#00FF9F', '#FF8A00'],
  effects: { scanlines: true, glitch: true },
  chat: true,
  words: ['Jacking in', 'Breaching ICE', 'Netrunning', 'Overclocking', 'Uploading quickhack', 'Scanning Night City'],
  toolWords: { Read: 'Scan', Edit: 'Patch', MultiEdit: 'Patch', Write: 'Burn', Bash: 'Exec', PowerShell: 'Exec', Grep: 'Trace', Glob: 'Index', Agent: 'Deploy', WebFetch: 'Jack in', WebSearch: 'Netsearch', ToolSearch: 'Load chrome' },
  backdrop: { fill: '#050608', pattern: 'lines', ink: 'rgba(0,240,255,.07)' },
  tabs: { mission: '◢ Mission Control', skins: '◢ Skins' },
}

// Arasaka: the corporation's own look. Blood red on black, steel grey, hard edges, no noise.
const ARASAKA_SKIN: Skin = {
  id: 'arasaka',
  cast: 'corpo',
  name: 'Arasaka',
  description: 'Corporate steel: blood red on black, hard edges, no noise.',
  font: "Rajdhani,-apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',Bahnschrift,'Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'chamfer',
  dark: true,
  colors: {
    accent: '#E3001B',
    accent2: '#C9CED6',
    done: '#3DDC97',
    warn: '#FFB000',
    alert: '#FF1E3C',
    meter: '#E3001B',
    text: '#F2F2F2',
    subtext: '#9A9EA6',
    muted: '#7A7E86',
    tile: '#0A0A0B',
    track: '#1B1C1F',
    line: '#2A2C31',
    grid: '#18191C',
  },
  boss: ['#E3001B', '#FFFFFF', '#7A0010', '#C9CED6', '#E3001B'],
  roles: ['#E3001B', '#C9CED6', '#FFFFFF', '#FF5A6E', '#8A9099', '#B3001A'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: ['Processing', 'Securing assets', 'Auditing', 'Executing protocol', 'Consulting the board'],
  toolWords: { Read: 'Audit', Edit: 'Amend', MultiEdit: 'Amend', Write: 'File', Bash: 'Execute', PowerShell: 'Execute', Grep: 'Investigate', Glob: 'Catalogue', Agent: 'Dispatch', WebFetch: 'Retrieve', WebSearch: 'Surveil' },
  backdrop: { fill: '#060607', pattern: 'lines', ink: 'rgba(227,0,27,.07)' },
  tabs: { mission: 'Arasaka · Mission Control', skins: 'Arasaka · Skins' },
}

// Lucy (Edgerunners): the moonlit netrunner. Rose-pink and cyan on deep violet, soft panels.
const LUCY_SKIN: Skin = {
  id: 'lucy-edgerunners',
  cast: 'netrun',
  name: 'Lucy · Edgerunners',
  description: 'Moonlit netrunner: rose-pink and cyan on deep violet, soft glow.',
  font: "Rajdhani,-apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',Bahnschrift,'Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: {
    accent: '#FF5CF0',
    accent2: '#5CE1FF',
    done: '#7DFFCF',
    warn: '#FFD166',
    alert: '#FF3D7F',
    meter: '#B79CFF',
    text: '#F4ECFF',
    subtext: '#B9A9D9',
    muted: '#8A7DB0',
    tile: '#100B1A',
    track: '#1E1530',
    line: '#2C2244',
    grid: '#1A1428',
  },
  boss: ['#FF5CF0', '#5CE1FF', '#B79CFF', '#FFFFFF', '#FF5CF0'],
  roles: ['#FF5CF0', '#5CE1FF', '#B79CFF', '#7DFFCF', '#FFD166', '#FF8AD8'],
  effects: { scanlines: true, glitch: true },
  chat: true,
  words: ['Diving', 'Drifting through the Net', 'Moonwalking', 'Netrunning', 'Chasing the moon'],
  toolWords: { Read: 'Dive', Edit: 'Rewrite', MultiEdit: 'Rewrite', Write: 'Leave a trace', Bash: 'Run', PowerShell: 'Run', Grep: 'Search', Glob: 'Map', Agent: 'Call in', WebFetch: 'Pull', WebSearch: 'Search the Net' },
  backdrop: { fill: '#0A0712', pattern: 'stars', ink: 'rgba(244,236,255,.35)' },
  tabs: { mission: '☾ Mission Control', skins: '☾ Skins' },
}

// Default: no skin at all. Neutral greys, the system font, rounded cards, no effects,
// following the system's light or dark scheme.
const DEFAULT_SKIN: Skin = {
  id: 'default',
  name: 'Default',
  description: 'No skin: plain greys, system font, no effects.',
  font: "-apple-system,BlinkMacSystemFont,'Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: false,
  colors: {
    accent: '#9A9A96',
    accent2: '#B4B4B0',
    done: '#6FA287',
    warn: '#C9A35A',
    alert: '#C46A62',
    meter: '#8C8C88',
    text: '#ececec',
    subtext: '#a8a8a4',
    muted: '#9A9A96',
    tile: '#262625',
    track: '#2c2c2b',
    line: '#333331',
    grid: '#3a3a38',
  },
  boss: ['#B4B4B0', '#8C8C88', '#6E6E6A', '#B4B4B0', '#B4B4B0'],
  roles: ['#A7A7A3', '#8E9AA6', '#A69A8E', '#8EA696', '#9A8EA6', '#A6A08E'],
  effects: { scanlines: false, glitch: false },
  chat: false,
  words: [],
  toolWords: {},
  backdrop: { fill: '', pattern: 'dots', ink: '' },
  tabs: { mission: 'Mission Control', skins: 'Skins' },
}

// SAMURAI: the secret skin. Johnny's band, red on black, a stage in the skyline.
// Not in the picker or the list: `/skin samurai` finds it.
const SAMURAI_SKIN: Skin = {
  id: 'samurai',
  cast: 'samurai',
  hidden: true,
  name: 'SAMURAI',
  description: "Johnny's band: red on black, stage lights, never fade away.",
  font: "Rajdhani,Orbitron,-apple-system,BlinkMacSystemFont,'SF Pro Display','Helvetica Neue',Bahnschrift,'Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'chamfer',
  dark: true,
  colors: {
    accent: '#E10600',
    accent2: '#FFD400',
    done: '#FFD400',
    warn: '#FF8A00',
    alert: '#FF2E3E',
    meter: '#D9D9D9',
    text: '#F4F4F4',
    subtext: '#B3A5A5',
    muted: '#8A7878',
    tile: '#0E0909',
    track: '#241515',
    line: '#3A2020',
    grid: '#1C1010',
  },
  boss: ['#E10600', '#FFD400', '#D9D9D9', '#E10600', '#FFD400'],
  roles: ['#E10600', '#FFD400', '#D9D9D9', '#FF8A00', '#FF5C5C', '#B3A5A5'],
  effects: { scanlines: true, glitch: true },
  chat: true,
  words: ['Never fading away', 'Shredding', 'Riffing'],
  toolWords: {},
  backdrop: { fill: '#080505', pattern: 'lines', ink: 'rgba(225,6,0,.25)' },
  tabs: { mission: '♪ Mission Control', skins: '♪ Skins' },
}

// The Mentalist (fan homage): Jane and the CBI team. Jane's own colours: black, navy
// and crisp white, his shirt's pale blue for the accent; a serif face, tea in the spinner.
const MENTALIST_SKIN: Skin = {
  id: 'mentalist',
  cast: 'mentalist',
  name: 'The Mentalist',
  description: 'Fan homage: Jane and the CBI team in black, navy and crisp white.',
  font: "'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,'Noto Serif',serif",
  corners: 'round',
  dark: true,
  colors: {
    accent: '#8DB4EA',
    accent2: '#DCE6F5',
    done: '#7CC9A0',
    warn: '#E8C26A',
    alert: '#E0605A',
    meter: '#5E8BD6',
    text: '#F2F5FA',
    subtext: '#B4C0D3',
    muted: '#93A0B5',
    tile: '#0E1524',
    track: '#18223A',
    line: '#22304D',
    grid: '#1B2740',
  },
  boss: ['#8DB4EA', '#F2F5FA', '#3E5F99', '#C9D6EA', '#8DB4EA'],
  roles: ['#8DB4EA', '#E8EEF7', '#7CC9A0', '#E8C26A', '#B39DDB', '#6FC3D6'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: ['Reading the room', 'Cold reading', 'Brewing tea', 'Noticing', 'Connecting dots', 'Following a hunch', 'Checking the alibi'],
  toolWords: { Read: 'Study', Edit: 'Amend', MultiEdit: 'Amend', Write: 'Note', Bash: 'Run', PowerShell: 'Run', Grep: 'Search', Glob: 'Sift', Agent: 'Brief', WebFetch: 'Look up', WebSearch: 'Canvass', ToolSearch: 'Ask around' },
  backdrop: { fill: '#070B14', pattern: 'lines', ink: 'rgba(141,180,234,.05)' },
  tabs: { mission: '🍵 Mission Control', skins: '🍵 Skins' },
}

// Red John: the hidden skin of The Mentalist. Red on near-black, a pixel smiley in the
// band, Blake's public-domain "The Tyger" in the spinner. Not in the picker or the list:
// `/skin red-john` finds it, or typing "tyger tyger" while wearing The Mentalist.
const RED_JOHN_SKIN: Skin = {
  id: 'red-john',
  cast: 'redjohn',
  hidden: true,
  name: 'Red John',
  description: 'The hidden one: red on near-black. He is watching.',
  font: "'Iowan Old Style','Palatino Linotype',Palatino,'Book Antiqua',Georgia,'Noto Serif',serif",
  corners: 'round',
  dark: true,
  colors: {
    accent: '#E0261F',
    accent2: '#F2F5FA',
    done: '#F2F5FA',
    warn: '#F0B35A',
    alert: '#FF6A62',
    meter: '#C9332D',
    text: '#F2F2F2',
    subtext: '#BBAAAA',
    muted: '#9A8888',
    tile: '#0B0708',
    track: '#221517',
    line: '#3A1E20',
    grid: '#1A0F11',
  },
  boss: ['#E0261F', '#F2F5FA', '#8A1612', '#F2F5FA', '#E0261F'],
  roles: ['#E0261F', '#F2F5FA', '#C9332D', '#BBAAAA', '#FF6A62', '#9A8888'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: ['Tyger Tyger', 'Burning bright', 'In the forests of the night', 'Fearful symmetry', "He's watching", 'Smile'],
  toolWords: { Read: 'Watch', Edit: 'Rearrange', MultiEdit: 'Rearrange', Write: 'Leave a mark', Bash: 'Do', PowerShell: 'Do', Grep: 'Follow', Glob: 'Trace', Agent: 'Send word', WebFetch: 'Fetch', WebSearch: 'Listen', ToolSearch: 'Ask around' },
  backdrop: { fill: '#050304', pattern: 'lines', ink: 'rgba(224,38,31,.06)' },
  tabs: { mission: '☺ Mission Control', skins: '☺ Skins' },
}

// Breaking Bad (fan homage): Mr. White, Jesse and the lab. Crystal blue and the periodic
// table's green on desert green-black, in the system sans (a serif face is wider than the
// labels assume). Breaking Bad and its characters belong to Sony Pictures Television and
// AMC, used as fan homage only.
const BREAKING_BAD_SKIN: Skin = {
  id: 'breaking-bad',
  cast: 'breakingbad',
  name: 'Breaking Bad',
  description: 'Fan homage: Mr. White, Jesse and the lab, crystal blue on desert green-black.',
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: {
    accent: '#5EC8F0',
    accent2: '#4FB37A',
    done: '#7FD48F',
    warn: '#F2C318',
    alert: '#E0605A',
    meter: '#5EC8F0',
    text: '#F2F5F0',
    subtext: '#B9C7BC',
    muted: '#94A598',
    tile: '#0F1A14',
    track: '#18261D',
    line: '#22352A',
    grid: '#1A2A20',
  },
  boss: ['#5EC8F0', '#4FB37A', '#4FB37A', '#F2C318', '#5EC8F0'],
  roles: ['#5EC8F0', '#4FB37A', '#F2C318', '#E0605A', '#B39DDB', '#F2F5F0'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: BB_SKIN_WORDS,
  toolWords: BB_TOOLS,
  backdrop: { fill: '#0A120D', pattern: 'lines', ink: 'rgba(94,200,240,.05)' },
  tabs: { mission: '⚗\uFE0E Mission Control', skins: '⚗\uFE0E Skins' },
}

// Heisenberg: the hidden skin of Breaking Bad. Black and white with crystal blue, the
// pork-pie hat by the title. Not in the picker or the list: `/skin heisenberg` finds it,
// or typing "say my name" or "what's my name" while wearing Breaking Bad.
const HEISENBERG_SKIN: Skin = {
  id: 'heisenberg',
  cast: 'heisenberg',
  hidden: true,
  name: 'Heisenberg',
  description: 'The hidden one: black and white, with a little blue. Say my name.',
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: {
    accent: '#5EC8F0',
    accent2: '#F4F4F4',
    done: '#7FD48F',
    warn: '#F2C318',
    alert: '#E0605A',
    meter: '#5EC8F0',
    text: '#F4F4F4',
    subtext: '#BDBDC2',
    muted: '#9A9AA0',
    tile: '#0A0A0B',
    track: '#17171A',
    line: '#2A2A2E',
    grid: '#161618',
  },
  boss: ['#F4F4F4', '#5EC8F0', '#2A2A2E', '#F4F4F4', '#5EC8F0'],
  roles: ['#5EC8F0', '#F4F4F4', '#F2C318', '#9AA0A6', '#7FD48F', '#E0605A'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: [...BB_SKIN_WORDS, 'Saying my name'],
  toolWords: BB_TOOLS,
  backdrop: { fill: '#050506', pattern: 'lines', ink: 'rgba(244,244,244,.04)' },
  tabs: { mission: '⚗\uFE0E Mission Control', skins: '⚗\uFE0E Skins' },
}

// Better Call Saul (fan homage): the strip-mall law office. Saul's powder blue on dark walnut, gold from the tie, cream from the
// shirt, the system sans (the cards bring Georgia and a condensed shout). Better Call Saul and its characters belong to
// Sony Pictures Television and AMC, used as fan homage only.
const BETTER_CALL_SAUL_SKIN: Skin = {
  id: 'better-call-saul',
  cast: 'bettercallsaul',
  name: 'Better Call Saul',
  description: "Fan homage: Saul's strip-mall law office, powder blue and gold on dark walnut.",
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: {
    accent: '#5B8FD6',
    accent2: '#E6C35C',
    done: '#7FC68F',
    warn: '#F2C94C',
    alert: '#EE5F55',
    meter: '#5B8FD6',
    text: '#F5EEE2',
    subtext: '#CBBDA9',
    muted: '#9C8C79',
    tile: '#1A1410',
    track: '#2B2019',
    line: '#3B2D23',
    grid: '#241B15',
  },
  boss: ['#5B8FD6', '#E6C35C', '#D7262C', '#F3E7C9', '#5B8FD6'],
  roles: ['#9FC2F0', '#7FC68F', '#E6C35C', '#F3E7C9', '#EE5F55', '#B39DDB'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: BCS_SKIN_WORDS,
  toolWords: BCS_TOOLS,
  backdrop: { fill: '#120D0A', pattern: 'lines', ink: 'rgba(230,195,92,.04)' },
  tabs: { mission: '⚖\uFE0E Mission Control', skins: '⚖\uFE0E Skins' },
}

// GENE: the hidden skin of Better Call Saul. The whole mod in black and white with film grain (Omaha, the mall bakery). Not in
// the picker or the list: `/skin gene` finds it, or typing "takavic" while wearing Better Call Saul. "saul goodman" (or
// "better call saul") typed in GENE switches back.
const GENE_SKIN: Skin = {
  id: 'gene',
  cast: 'gene',
  hidden: true,
  name: 'GENE',
  description: "The hidden one: black and white, with film grain. It's just a name.",
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: {
    accent: '#9A9A9A',
    accent2: '#C9C9C9',
    done: '#DADADA',
    warn: '#BDBDBD',
    alert: '#EDEDED',
    meter: '#9A9A9A',
    text: '#F2F2F2',
    subtext: '#C2C2C2',
    muted: '#8E8E8E',
    tile: '#121212',
    track: '#262626',
    line: '#343434',
    grid: '#1B1B1B',
  },
  boss: ['#9A9A9A', '#E4E4E4', '#262626', '#F2F2F2', '#9A9A9A'],
  roles: ['#D2D2D2', '#BDBDBD', '#9A9A9A', '#E4E4E4', '#8E8E8E', '#C9C9C9'],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: [...BCS_SKIN_WORDS, 'Cinnabon-ing'],
  toolWords: BCS_TOOLS,
  backdrop: { fill: '#0A0A0A', pattern: 'lines', ink: 'rgba(255,255,255,.03)' },
  tabs: { mission: '⚖\uFE0E Mission Control', skins: '⚖\uFE0E Skins' },
}

// Invincible (fan homage): the comic page that became the show. Era 1 (the classic suit) wears the suit's navy with sky-blue and
// yellow accents and light type, the whole interface; `new suit` puts on the S3 palette (black and light blue) in place, as Edgerunners 2
// switches its modes. `dark: true` in both eras so the era's own colours always paint (the way Caliper's light face does). Invincible and its characters belong to
// Robert Kirkman, Cory Walker, Ryan Ottley, Image Comics, Skybound and Amazon MGM Studios, used as fan homage only.
const invColors = (era: 1 | 2): SkinColors => {
  const P = era === 2 ? ERA2 : ERA1
  return { accent: P.a, accent2: P.heroT, done: P.done, warn: P.warn, alert: P.alert, meter: P.a, text: P.text, subtext: P.sub, muted: P.muted, tile: P.tile, track: P.track, line: P.line, grid: P.tile2 }
}
const INVINCIBLE_SKIN: Skin = {
  id: 'invincible',
  cast: 'invincible',
  name: 'Invincible',
  description: 'Fan homage: the comic page that became the show. Mark and Omni-Man fight across the panels.',
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: invColors(1),
  boss: [...ERA1.boss],
  roles: [...ERA1.roles],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: INV_WORDS,
  toolWords: INV_VERBS,
  backdrop: { fill: ERA1.bg, pattern: 'dots', ink: ERA1.dots },
  tabs: { mission: '★\uFE0E Mission Control', skins: '★\uFE0E Skins' },
  trim: ERA1.trim,
}

// Edgerunners 2 v2 "D's optics" (fan homage, Cyberpunk Skins add-on): a next-gen netrunner HUD on holographic glass, D's
// cobalt and cool white as the city layer, in a condensed face. Hot pink and acid green are Capri's own and show only
// when she is near. Cyberpunk: Edgerunners belongs to CD PROJEKT RED, Studio Trigger and Netflix, used as fan homage only.
const EDGERUNNERS2_SKIN: Skin = {
  id: 'edgerunners-2',
  cast: 'edgerunners2',
  name: 'Edgerunners 2',
  description: "Fan homage: D's optics, a cobalt glass HUD with a ghost in it. No signal, no survival.",
  font: ER2_FONT,
  corners: 'chamfer',
  dark: true,
  colors: {
    accent: '#3E80F7',
    accent2: '#8FB5FF',
    done: '#5EE3C0',
    warn: '#FFB547',
    alert: '#FF3D71',
    meter: '#3E80F7',
    text: '#EAF2FF',
    subtext: '#AEBDD6',
    muted: '#7A8AA8',
    tile: '#070A12',
    track: '#131B2E',
    line: '#1C2740',
    grid: '#0C1622',
  },
  boss: ['#3E80F7', '#BFD8FF', '#131B2E', '#EAF2FF', '#3E80F7'],
  roles: ['#3E80F7', '#BFD8FF', '#5EE3C0', '#FFB547', '#8FB5FF', '#7A8AA8'],
  effects: { scanlines: true, glitch: false },
  chat: true,
  words: ER2_WORDS,
  toolWords: ER2_TOOLS,
  backdrop: { fill: '#04060C', pattern: 'none', ink: '' },
  tabs: { mission: '◈\uFE0E Mission Control', skins: '◈\uFE0E Skins' },
}

// CAPRICORN: the hidden skin of Edgerunners 2, where Capri owns the HUD. Not in the picker or the list:
// `/skin capricorn` finds it, or typing "0+2=1" (the third episode's title) while wearing Edgerunners 2, or
// answering one of her takeovers with "hi capri" inside a minute. Typing "0+2=1" again takes it off.
const CAPRICORN_SKIN: Skin = {
  id: 'capricorn',
  cast: 'capricorn',
  hidden: true,
  name: 'CAPRICORN',
  description: 'The hidden one: she owns the HUD now. 0+2=1.',
  font: ER2_FONT,
  corners: 'chamfer',
  dark: true,
  colors: {
    accent: '#FF2E7E',
    accent2: '#3DF27A',
    done: '#3DF27A',
    warn: '#FFB547',
    alert: '#FF2E7E',
    meter: '#FF2E7E',
    text: '#FFF0F6',
    subtext: '#E0B8CC',
    muted: '#9A7A90',
    tile: '#0C0410',
    track: '#20101F',
    line: '#2E1430',
    grid: '#180818',
  },
  boss: ['#FF2E7E', '#3DF27A', '#20101F', '#FFF0F6', '#FF2E7E'],
  roles: ['#FF2E7E', '#3DF27A', '#FFD6E6', '#FFB547', '#E0B8CC', '#9A7A90'],
  effects: { scanlines: true, glitch: false },
  chat: true,
  words: [...ER2_WORDS, "We're one now"],
  toolWords: ER2_TOOLS,
  backdrop: { fill: '#07020A', pattern: 'none', ink: '' },
  tabs: { mission: '◈\uFE0E Mission Control', skins: '◈\uFE0E Skins' },
}

// Caliper (an original design): graphite and ice, a dial, a ruler, one blue. One skin, two faces (dark, light) and an `auto` setting
// that follows the app's theme. `dark: true` so the skin's own colours always paint (Caliper swaps the palette itself, it does not
// lean on the engine's prefers-color-scheme rule). Every face colour comes from calPal in caliper.ts; applySkin puts the worn face on.
type CalMode = 'dark' | 'light' | 'auto'
const calColors = (face: 'dark' | 'light'): SkinColors => {
  const P = calPal(face)
  return { accent: P.accent, accent2: P.subtext, done: P.done, warn: P.warn, alert: P.alert, meter: P.meter, text: P.text, subtext: P.subtext, muted: P.muted, tile: P.tile, track: P.track, line: P.line, grid: P.tile2 }
}
const CALIPER_SKIN: Skin = {
  id: 'caliper',
  cast: 'caliper',
  name: 'Caliper',
  description: 'Graphite and ice: a dial, a ruler, one blue. Dark, light, or follows the app.',
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: calColors('dark'),
  boss: calPal('dark').boss,
  roles: calPal('dark').roles,
  effects: { scanlines: false, glitch: false },
  backdrop: { fill: calPal('dark').bg, pattern: 'none', ink: '' },
  chat: true,
  words: ['Measuring', 'Zeroing', 'Squaring up', 'Taking a reading', 'Within tolerance'],
  toolWords: { Read: 'Read', Grep: 'Scan', Glob: 'Index', LS: 'Index', Edit: 'Adjust', MultiEdit: 'Adjust', NotebookEdit: 'Adjust', Write: 'Mark', Bash: 'Run', PowerShell: 'Run', Agent: 'Delegate', ToolSearch: 'Look up', WebFetch: 'Fetch', WebSearch: 'Search' },
  tabs: { mission: 'Mission Control', skins: 'Skins' },
}
/** Caliper in a face: the colours, the cast key and the backdrop of the palette; layout never reads the face. */
const calFaceOf = (k: Skin, face: 'dark' | 'light'): Skin => {
  const P = calPal(face)
  return { ...k, cast: face === 'light' ? 'caliperlight' : 'caliper', colors: calColors(face), boss: [...P.boss], roles: [...P.roles], backdrop: { fill: P.bg, pattern: 'none', ink: '' } }
}

// The Boys (fan homage): Vought's broadcast console. One skin, two modes that switch in place: ON BRAND (navy and gold, the
// default) and OFF BOOK (Butcher's grime: coat-black and marker red), typed `shock and awe, my son` and `never meet your heroes`.
// `dark: true` so the mode's own colours always paint. SOLID GOLD is its hidden skin (Soldier Boy's 80s variety hour): `solidgold`
// or `soldier boy` typed while wearing it, or `/skin solidgold`; `back on ice` goes back. It has its own secret flag
// (cred.found 'solidgold'), never the shared `samurai` one. The Boys and its characters belong to Eric Kripke, Garth Ennis, Darick
// Robertson, Sony Pictures Television and Amazon MGM Studios, used as fan homage only.
const tbPal = (m: BoysMode) => (m === 'book' ? TB_BOOK : m === 'gold' ? TB_GOLD : m === 'noir' ? TB_NOIR : TB_BRAND)
const boysColors = (m: BoysMode): SkinColors => {
  const P = tbPal(m)
  return { accent: P.a, accent2: P.aT, done: P.done, warn: P.warn, alert: P.alert, meter: P.a, text: P.text, subtext: P.sub, muted: P.muted, tile: P.tile, track: P.track, line: P.line, grid: P.tile2 }
}
const boysLook = (k: Skin, m: BoysMode): Skin => {
  const P = tbPal(m)
  return { ...k, cast: m === 'book' ? 'boys2' : m === 'gold' ? 'solidgold' : m === 'noir' ? 'boysnoir' : 'boys', colors: boysColors(m), boss: [...P.boss], roles: [...P.roles], backdrop: { fill: P.bg, pattern: m === 'book' ? 'lines' : 'dots', ink: P.dots }, words: m === 'book' ? [...SPIN_BOOK] : m === 'gold' ? [...SPIN_GOLD] : m === 'noir' ? [...SPIN_NOIR] : [...SPIN_BRAND] }
}
const BOYS_SKIN: Skin = {
  id: 'the-boys',
  cast: 'boys',
  name: 'The Boys',
  description: "Fan homage: Vought's broadcast console, navy and gold, until the Boys hijack the feed.",
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: boysColors('brand'),
  boss: [...TB_BRAND.boss],
  roles: [...TB_BRAND.roles],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: [...SPIN_BRAND],
  toolWords: TB_TOOLS,
  backdrop: { fill: TB_BRAND.bg, pattern: 'dots', ink: TB_BRAND.dots },
  tabs: { mission: '★\uFE0E Mission Control', skins: '★\uFE0E Skins' },
}
const SOLIDGOLD_SKIN: Skin = {
  ...BOYS_SKIN,
  id: 'solidgold',
  cast: 'solidgold',
  hidden: true,
  name: 'SOLID GOLD',
  description: 'The hidden one: live from 1983. Olive, brass and cream.',
  colors: boysColors('gold'),
  boss: [...TB_GOLD.boss],
  roles: [...TB_GOLD.roles],
  words: [...SPIN_GOLD],
  toolWords: TB_TOOLS_GOLD,
  backdrop: { fill: TB_GOLD.bg, pattern: 'dots', ink: TB_GOLD.dots },
  tabs: { mission: '◉\uFE0E Mission Control', skins: '◉\uFE0E Skins' },
}
// THIS MEANS NOIR, the second hidden skin (Black Noir's silent stage, after his 1979 picture): `this means noir` typed while wearing
// The Boys, or `/skin noir`; `curtain call` goes back. A real quiet mode: the skin's toasts are `…`, the crawl stops, the spinner
// nods. Its own secret flag (cred.found 'noir'), separate from SOLID GOLD's and from the shared `samurai` one.
const NOIR_SKIN: Skin = {
  ...BOYS_SKIN,
  id: 'noir',
  cast: 'boysnoir',
  hidden: true,
  name: 'THIS MEANS NOIR',
  description: 'The hidden silent one: near-black, gunmetal and one amber light.',
  colors: boysColors('noir'),
  boss: [...TB_NOIR.boss],
  roles: [...TB_NOIR.roles],
  words: [...SPIN_NOIR],
  toolWords: TB_TOOLS,
  backdrop: { fill: TB_NOIR.bg, pattern: 'dots', ink: TB_NOIR.dots },
  tabs: { mission: '▪\uFE0E Mission Control', skins: '▪\uFE0E Skins' },
}

// NVIDIA (an unofficial fan parody, not affiliated with NVIDIA): a graphics card's circuit board. One skin, two modes that switch
// in place: KEYNOTE (calm, the default) and RTX ON (glossy and lit), typed `rtx on` / `rtx off` as the WHOLE prompt. `dark: true` so
// the mode's own colours always paint. Our own marks only: no real logo, wordmark or brand asset (skins/README.md).
type NvMode = 'keynote' | 'rtx'
const nvPal = (m: NvMode) => (m === 'rtx' ? NV_RTX : NV_KEYNOTE)
const nvColors = (m: NvMode): SkinColors => {
  const P = nvPal(m)
  return { accent: P.a, accent2: P.a2, done: P.done, warn: P.warn, alert: P.alert, meter: P.a, text: P.text, subtext: P.sub, muted: P.muted, tile: P.tile, track: P.track, line: P.line, grid: P.grid }
}
const nvLook = (k: Skin, m: NvMode): Skin => {
  const P = nvPal(m)
  return { ...k, cast: m === 'rtx' ? 'nvidia2' : 'nvidia', colors: nvColors(m), backdrop: { fill: P.bg, pattern: 'dots', ink: m === 'rtx' ? 'rgba(142,224,0,.07)' : 'rgba(118,185,0,.06)' } }
}
const NV_SKIN: Skin = {
  id: 'nvidia',
  cast: 'nvidia',
  name: 'NVIDIA',
  description: 'Unofficial fan parody, not affiliated with NVIDIA: green silicon, black leather, and every core lights as you work.',
  font: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif",
  corners: 'round',
  dark: true,
  colors: nvColors('keynote'),
  boss: [...NV_BOSS],
  roles: [...NV_ROLES],
  effects: { scanlines: false, glitch: false },
  chat: true,
  words: [...NV_WORDS, ...NV_EGG_WORDS],
  toolWords: NV_TOOLS,
  backdrop: { fill: NV_KEYNOTE.bg, pattern: 'dots', ink: 'rgba(118,185,0,.06)' },
  tabs: { mission: '▦\uFE0E Mission Control', skins: '▦\uFE0E Skins' },
}

// phase 2B (hidden skins): NVIDIA's three hidden looks (nvidia-turns.ts, nvidia-hidden.ts). Each is its own skin, cast and secret
// flag (its id, `nv-…`): `founders booth`, `kitchen keynote`, `compliant edition` / `h20 mode` typed on NVIDIA put one on; `check
// please`, `back to the stage`, `license granted` typed while wearing it (or the picker) go back.
const nvHiddenSkin = (h: NvHidden): Skin => {
  const P = nvPalOf(h.mode)
  return { ...NV_SKIN, id: h.id, cast: h.cast, hidden: true, name: h.name, description: h.description, colors: { accent: P.a, accent2: P.a2, done: P.done, warn: P.warn, alert: P.alert, meter: P.a, text: P.text, subtext: P.sub, muted: P.muted, tile: P.tile, track: P.track, line: P.line, grid: P.grid }, words: [...h.words, ...NV_WORDS.slice(0, 6)], backdrop: { fill: P.bg, pattern: 'dots', ink: 'rgba(255,240,220,.05)' } }
}
const NV_HIDDEN_SKINS: Skin[] = NV_HIDDEN.map(nvHiddenSkin)

const BUILT_IN_SKINS: Skin[] = [DEFAULT_SKIN, CRAB_SKIN, CALIPER_SKIN, MENTALIST_SKIN, BREAKING_BAD_SKIN, CYBER_SKIN, ARASAKA_SKIN, LUCY_SKIN, SAMURAI_SKIN, RED_JOHN_SKIN, HEISENBERG_SKIN, BETTER_CALL_SAUL_SKIN, GENE_SKIN, INVINCIBLE_SKIN, BOYS_SKIN, SOLIDGOLD_SKIN, NOIR_SKIN, NV_SKIN, ...NV_HIDDEN_SKINS, EDGERUNNERS2_SKIN, CAPRICORN_SKIN]

// Only plain colour and font values reach the drawings: a skin file cannot
// smuggle markup into an Svg.
const cleanColor = (v: unknown, fallback: string): string => (typeof v === 'string' && COLOR_RE.test(v.trim()) ? v.trim() : fallback)
// A JSON file's text, without the byte-order mark Windows editors may write.
const parseJson = (text: unknown): unknown => JSON.parse(String(text).replace(/^\uFEFF/, ''))

const cleanFont = (v: unknown, fallback: string): string =>
  typeof v === 'string' && v.trim() && !FONT_BAD_RE.test(v) ? v.trim().slice(0, 200) : fallback

const readSkin = (raw: unknown, fallbackId: string): Skin | null => {
  if (!raw || typeof raw !== 'object') return null
  const r = raw as Record<string, unknown>
  const base = CRAB_SKIN
  const colors = (r.colors ?? {}) as Record<string, unknown>
  const effects = (r.effects ?? {}) as Record<string, unknown>
  const id = typeof r.id === 'string' && ID_RE.test(r.id) ? r.id : fallbackId
  const list = (v: unknown, fb: string[], n: number) =>
    Array.isArray(v) && v.length ? v.slice(0, n).map((c, i) => cleanColor(c, fb[i % fb.length] ?? '#888888')) : fb
  return {
    id,
    name: typeof r.name === 'string' ? clip(r.name.trim(), 40) : id,
    description: typeof r.description === 'string' ? clip(r.description.trim(), 120) : '',
    font: cleanFont(r.font, base.font),
    corners: r.corners === 'chamfer' ? 'chamfer' : 'round',
    dark: r.dark === true,
    colors: Object.fromEntries(Object.entries(base.colors).map(([k, v]) => [k, cleanColor(colors[k], v)])) as SkinColors,
    boss: list(r.boss, base.boss, 5),
    roles: list(r.roles, base.roles, 12),
    effects: { scanlines: effects.scanlines === true, glitch: effects.glitch === true },
    backdrop: (() => {
      const bd = (r.backdrop ?? {}) as Record<string, unknown>
      const pattern = bd.pattern === 'lines' || bd.pattern === 'stars' || bd.pattern === 'none' ? bd.pattern : 'dots'
      return { fill: bd.fill ? cleanColor(bd.fill, '') : '', pattern, ink: bd.ink ? cleanColor(bd.ink, '') : '' } as Skin['backdrop']
    })(),
    tabs: (() => {
      const tb = (r.tabs ?? {}) as Record<string, unknown>
      const name = (v: unknown, fb: string) => (typeof v === 'string' && v.trim() ? clip(v.trim(), 40) : fb)
      return { mission: name(tb.mission, 'Mission Control'), skins: name(tb.skins, 'Skins') }
    })(),
    cast: typeof r.cast === 'string' && Object.hasOwn(CASTS, r.cast) ? r.cast : undefined,
    chat: r.chat !== false,
    words: Array.isArray(r.words) ? r.words.filter((w): w is string => typeof w === 'string' && w.trim() !== '').map(w => clip(w.trim(), 32)).slice(0, 20) : base.words,
    toolWords: Object.fromEntries(
      Object.entries((r.toolWords ?? {}) as Record<string, unknown>)
        .filter(([k, v]) => TOOL_KEY_RE.test(k) && typeof v === 'string' && v.trim())
        .map(([k, v]) => [k, clip(String(v).trim(), 20)]),
    ),
  }
}

const skin = atom({ plugin: 'crab-progress', key: 'skin' } as const, CRAB_SKIN.id)
// The Skins pane's last Skin kit reply (a draft, a check, a reload): written only when the person acts.
const skinKit = atom({ plugin: 'crab-progress', key: 'skinKit' } as const, '')
// Edgerunners 2 is one skin with two modes, D and CAPRI, that switch in place. `since` is the wall-clock ms of the last switch (it
// pins the possession transition, and is 0 after a restart: no replay); `auto` is true when the context rule did it. The store
// keeps the mode across restarts (mirrored here to redraw); `ER2` is the same state for the drawers, kept in step by `useSkin`.
const er2Mode = atom({ plugin: 'crab-progress', key: 'er2Mode' } as const, 'd|0|0')
// The atom holds `mode|since|auto` as one string (a plain type keeps the plugin's state contract shallow).
const er2Pack = (m: Er2Mode): string => `${m.mode}|${m.since}|${m.auto ? 1 : 0}`
const er2Unpack = (s: string): Er2Mode => {
  const [mode, since, auto] = s.split('|')
  return { mode: mode === 'capri' ? 'capri' : 'd', since: Number(since) || 0, auto: auto === '1' }
}
let ER2: Er2Mode = ER2_MODE_DEFAULT
// Invincible is one skin with two eras, 1 the classic suit (S1-S2) and 2 the new suit (S3+), switched in place by typing
// "new suit" or "classic suit" (or the COVER STORY button). `since` is the wall-clock ms of the last switch (it pins the title-card
// slam transition, and is 0 after a restart: no replay). The store keeps the era; `INV_ERA` is the same state for the drawers.
const invEra = atom({ plugin: 'crab-progress', key: 'invEra' } as const, '1|0')
const invPack = (m: { era: 1 | 2; since: number }): string => `${m.era}|${m.since}`
const invUnpack = (v: string): { era: 1 | 2; since: number } => {
  const [era, since] = v.split('|')
  return { era: era === '2' ? 2 : 1, since: Number(since) || 0 }
}
let INV_ERA: { era: 1 | 2; since: number } = { era: 1, since: 0 }
// The Boys is one skin with two modes, ON BRAND and OFF BOOK, switched in place by typing. `since` pins the swap (SIGNAL HIJACKED /
// WE APOLOGISE FOR THE INTERRUPTION) and is 0 after a restart; the store keeps the mode.
const boysModeAtom = atom({ plugin: 'crab-progress', key: 'boysMode' } as const, 'brand|0')
const boysUnpack = (v: string): { mode: 'brand' | 'book'; since: number } => {
  const [mode, since] = v.split('|')
  return { mode: mode === 'book' ? 'book' : 'brand', since: Number(since) || 0 }
}
let BOYS_MODE: { mode: 'brand' | 'book'; since: number } = { mode: 'brand', since: 0 }
// When SOLID GOLD was put on or taken off (its own transition), 0 after a restart.
let BOYS_GOLD_SINCE = 0
// NVIDIA's mode, KEYNOTE or RTX ON, switched in place by typing `rtx on` / `rtx off` as the whole prompt. `since` pins the
// comparison-slider swap and is 0 after a restart; the store keeps the mode. nvidia-show.ts holds the same state for the drawers.
const nvModeAtom = atom({ plugin: 'crab-progress', key: 'nvMode' } as const, 'keynote|0')
const nvUnpack = (v: string): { mode: NvMode; since: number } => {
  const [mode, since] = v.split('|')
  return { mode: mode === 'rtx' ? 'rtx' : 'keynote', since: Number(since) || 0 }
}
let NV_MODE: { mode: NvMode; since: number } = { mode: 'keynote', since: 0 }
const isNv = (): boolean => SKIN.id === 'nvidia'
// NVIDIA phase 2A: raise an egg event (nvidia-eggevents.ts listens), toast what it says, and redraw both panels so an act it
// started plays now. Toasts raised where there is no `$` (the band draw) wait here for the next tick.
const NV_TOASTS: string[] = []
async function nvSay($: EngineInterface, kind: NvEventKind, extra: { tool?: string; text?: string; n?: number } = {}): Promise<void> {
  const at = await $.clock.now().catch(() => Date.now())
  for (const t of nvEvent(kind, { at, mode: NV_MODE.mode, ...extra })) $.ui.toast(t)
  await update($, bandTick, () => at)
  await update($, paneTick, () => at)
}
// Phase 2A: this session's first prompt has been seen (E2, the jacket drop, is once a session).
let NV_SESSION_SEEN = false
// Phase 2A: tool errors in a row (SAFE MODE at three).
let nvEggRun = 0
// phase 2B (hidden skins): NVIDIA or one of its hidden looks (the live feed and the routes follow them all).
const isNvFam = (): boolean => isNv() || Boolean(nvHiddenOf(SKIN.id))
// The review: KITCHEN KEYNOTE is also found by one job of 10 minutes or more (its toast says how to put it on).
const NV_KITCHEN_JOB_MS = 600_000
const NV_KITCHEN_FOUND = 'Ding. A 10-minute job: the oven was preheated long enough. KITCHEN KEYNOTE found (type "kitchen keynote" to wear it).'
// The step count last seen on the band (a step turning done sends a route from the die to its pad).
let NV_STEPS_DONE = -1
/** What each fight level means, in the command's answer. */
const FIGHT_SAID: Record<FightLevel, string> = { often: 'a fight every 7-10 min while a job runs, every 15-20 min at rest', normal: 'a fight every 15-20 min while a job runs', rare: 'a fight every 30-45 min while a job runs', off: 'none by themselves; /missioncontrol play <name> still replays one' }
// The Boys' spoiler setting (`boysSpoilers`, OFF by default): the finale and death eggs act only while it is on.
let BOYS_SPOILERS = false
const isBoys = (): boolean => SKIN.id === 'the-boys' || SKIN.id === 'solidgold' || SKIN.id === 'noir'
const boysWorn = (): BoysMode => (SKIN.id === 'solidgold' ? 'gold' : SKIN.id === 'noir' ? 'noir' : BOYS_MODE.mode)
// The Boys' own toasts, quieted to `…` while THIS MEANS NOIR is worn.
const tbToast = ($: EngineInterface, text: string): void => { $.ui.toast(tbQuiet(text, SKIN.id === 'noir')) }
// The app's OWN toasts while THIS MEANS NOIR is worn (bug: only the skin's were quiet). Chatter (cache, big job, done, badges,
// staffing notes) is just `… 👍`; a toast that asks for action (stuck agents, a job that needs you or failed, a cap or a time
// budget) keeps its words behind a quiet `…`. Safety (Machine Guard, the stop warning) and replies to a command are untouched.
const noirSay = (text: string, need = false): string => (SKIN.id !== 'noir' ? text : need ? `… ${text.replace(/^[^\p{L}\p{N}"“‘'(]+/u, '')}` : '… 👍')
const appToast = ($: EngineInterface, text: string, o?: { timeoutMs?: number }, need = false): void => { $.ui.toast(noirSay(text, need), o) }
// TURBO RUSH (4+ agents in flight): the spinner itself runs at double speed, not only its word. The engine's ellipsis becomes
// a chevron that races along a 4-step track at 8 steps a second (the words still turn every 0.5 s, so the line moves twice as
// fast as its words). Plain text: no OS motion setting reaches a spinner row, so it stays a small, steady pattern.
const TURBO_STEP_MS = 125
const turboSuffix = (at: number): string => ` ${'·'.repeat(Math.floor(at / TURBO_STEP_MS) % 4)}»`
// Phase 3's memory: the context last seen (85 / 95 / compaction), the night already announced, the cost steps passed, the idle
// stretch's eggs, a lint that failed.
let TB_CTX = 0
let TB_NIGHT = 0
let TB_COST = 0
let TB_IDLE = { from: 0, ten: false }
let TB_LINT_FAILED = false
const boysSwapAt = (): number | undefined => (SKIN.id === 'solidgold' || SKIN.id === 'noir' ? (BOYS_GOLD_SINCE > 0 ? BOYS_GOLD_SINCE : undefined) : BOYS_MODE.since > 0 ? BOYS_MODE.since : undefined)
// Better Call Saul / GENE: when the switch word (takavic, saul goodman) last swapped them (0: never), for the colour drain / flood.
let BCS_SWAP = 0
const swapAtNow = (): number | undefined => (isInv() && INV_ERA.since > 0 ? INV_ERA.since : isBoys() ? boysSwapAt() : isNv() ? (nvSince() > 0 ? nvSince() : undefined) : (SKIN.id === 'better-call-saul' || SKIN.id === 'gene') && BCS_SWAP > 0 ? BCS_SWAP : undefined)
// Caliper's setting (dark, light, auto; only this is stored) and the app's theme from /config (for auto). The atom packs
// `mode|since|appIsLight` for the drawers; `since` is 0 after a restart. The resolved face is never stored.
const calMode = atom({ plugin: 'crab-progress', key: 'calMode' } as const, 'auto|0|0')
const calPack = (m: { mode: CalMode; since: number }, light: boolean): string => `${m.mode}|${m.since}|${light ? 1 : 0}`
const calUnpack = (v: string): { mode: CalMode; since: number; light: boolean } => {
  const [mode, since, light] = v.split('|')
  return { mode: mode === 'dark' || mode === 'light' ? mode : 'auto', since: Number(since) || 0, light: light === '1' }
}
let CAL_MODE: { mode: CalMode; since: number } = { mode: 'auto', since: 0 }
let APP_LIGHT = false
// Auto follows the app: the `theme` row of /config is a choice among dark, light and their daltonized and ansi variants.
const readAppLight = async ($: EngineInterface): Promise<boolean> => {
  const row = (await $.config.list().catch(() => [])).find(r => r.key === 'theme')
  return typeof row?.value === 'string' && row.value.startsWith('light')
}
const calFace = (): 'dark' | 'light' => (CAL_MODE.mode === 'auto' ? (APP_LIGHT ? 'light' : 'dark') : CAL_MODE.mode)
const calNext = (): CalMode => (CAL_MODE.mode === 'dark' ? 'light' : CAL_MODE.mode === 'light' ? 'auto' : 'dark')
// The last typed Invincible word that draws something (`think, mark`, `guardians`, `multiverse`), and the context last seen (Omni-Man drops in by himself when it first passes 95%).
let INV_FX: { kind: string; at: number } | undefined
let INV_CTX = 0
const isInv = (): boolean => SKIN.id === 'invincible'
// THE FIGHT's three cuts in the shared replay registry (`/missioncontrol play the-catch | jet-flick | every-angle`); `play fight`
// (the older list below) still plays the classic cut. Each is stored as the typed act `fight:<version>`, pinned to now.
playsFrom('invincible', fightDirector(1), s => { INV_FX = { kind: `fight:${versionOf(s.id)}`, at: s.startAt } }, n => `THE FIGHT: ${n}`)
// MARK VS CONQUEST (`/missioncontrol play conquest`): the new suit's fight, so only in the new suit.
registerPlay('invincible', { name: CONQUEST_PLAY, what: 'MARK VS CONQUEST (new suit)', run: at => { if (INV_ERA.era !== 2) return 'Conquest fights the new suit: say "new suit" first.'; INV_FX = { kind: `fight:${CONQUEST}`, at } } })
const activeFx = (): { kind: string; at: number } | undefined => (isInv() ? INV_FX : isBoys() ? boysState().fx : BCS_FX)
// The generic skin switch (stage/wipe.ts): set when the person wears a skin from the picker or `/skin`, pinned to that moment. The
// band and the top pane cards play a short wipe from the old skin's ground to the new one (well under a second; a 2 px rule under
// reduced motion). Typed unlocks with a transition of their own (CAPRI, SOLID GOLD, NOIR, the Heisenberg reveal, the era swap) never
// set it.
let SKIN_SWAP: { at: number; from: SwitchLook; to: SwitchLook; id?: string } | undefined
const switchLookOf = (k: Skin): SwitchLook => ({ bg: k.backdrop.fill || k.colors.tile, accent: k.colors.accent, ink: k.colors.text })
/** The band takes the switch only with room for it (the band's 70 k motion budget, less the wipe's 8 k) and never over another act. */
const SWITCH_BAND_ROOM = 60_000
const switchLive = (at: number): { at: number; from: SwitchLook; to: SwitchLook; id?: string } | undefined => (SKIN_SWAP && at >= SKIN_SWAP.at - 1000 && at < SKIN_SWAP.at + SWITCH_MS + 600 ? SKIN_SWAP : undefined)
/** The skin's own flavour of the switch, as skinSwitch's option: by the skin switched to (switch-flavours.ts: Invincible, The Boys,
 *  SOLID GOLD, NOIR), else the worn theme's own (Edgerunners 2's D / CAPRI), else a classic Cyberpunk skin's (cyber-fights.ts),
 *  else the generic one. */
const flavourOf = (id: string | undefined): { flavour?: SwitchFlavour } => {
  const f = (id ? switchFlavour(id) ?? (id === DEFAULT_SKIN.id ? DEFAULT_SWITCH : id === CRAB_SKIN.id ? CRAB_SWITCH : undefined) : undefined) ?? themeOf()?.switchFlavour ?? (cyberOf() ? CYBER_SWITCH[cyberOf() as CyberEgg] : undefined)
  return f ? { flavour: f } : {}
}
/** The switch over a drawn band source (its viewBox gives the size). */
const switchBand = (src: string, at: number): string => {
  const sw = switchLive(at)
  const box = sw && src.length <= SWITCH_BAND_ROOM && !src.includes('<!--dl-->') ? svgSizeOf(src) : undefined
  return sw && box ? switchInto(src, skinSwitch({ W: box.W, H: box.H, at: sw.at, surface: 'band', from: sw.from, to: sw.to, ...flavourOf(sw.id) })) : src
}
/** The switch over the pane's first cards (chips with a fixed width are left alone), cascading down. `room`: false while the theme keeps
 *  a fight's reserve (a job works), so the reserve stays free. */
const switchTree = <T,>(tree: T, at: number, room: boolean): T => {
  const sw = switchLive(at)
  // Never over a fight's reserved room or an act already drawn (one big act at a time).
  if (!sw || !room || JSON.stringify(tree).includes('<!--dl-->')) return tree
  let i = 0
  const walk = (x: unknown): unknown => {
    if (Array.isArray(x)) return x.map(walk)
    if (!x || typeof x !== 'object') return x
    const n = x as { type?: unknown; props?: Record<string, unknown>; children?: unknown }
    if (n.type === 'Svg' && typeof n.props?.source === 'string') {
      if (n.props.width !== undefined || i >= SWITCH_CARDS) return n
      const box = svgSizeOf(n.props.source)
      if (!box) return n
      const idx = i++
      return { ...n, props: { ...n.props, source: switchInto(n.props.source, skinSwitch({ W: box.W, H: box.H, at: sw.at, surface: 'pane', from: sw.from, to: sw.to, i: idx, ...flavourOf(sw.id) })) } }
    }
    return Array.isArray(n.children) ? { ...n, children: n.children.map(walk) } : n
  }
  return walk(tree) as T
}
/** Starts the switch from `from` (the skin worn a moment ago) to the one worn now, and redraws both panels. */
async function noteSwitch($: EngineInterface, from: Skin): Promise<void> {
  if (from.id === SKIN.id && from.cast === SKIN.cast) return
  const at = await $.clock.now().catch(() => Date.now())
  SKIN_SWAP = { at, from: switchLookOf(from), to: switchLookOf(SKIN), id: SKIN.id }
  await update($, bandTick, () => at)
  await update($, paneTick, () => at)
}
// Better Call Saul / GENE: the last trigger word typed (a drawing for a few seconds), when Chuck last "unplugged" (the dim), the
// toasts' last times and the run of failed commands behind them. All in memory; the drawings are pinned to these times.
let BCS_FX: Fx | undefined
// `/missioncontrol play <name>` on both skins: every typed egg (saul3d, namaste, ding, chicanery, 1216) and the director's
// scheduled acts (gus, car, lalo), each stored as the typed act, pinned to now.
// The director's first (its bar hearing is the typed `chicanery` too: the typed egg's line wins the list).
for (const gene of [false, true]) playsFrom(gene ? 'gene' : 'better-call-saul', bcsDirector(gene), sl => { BCS_FX = { kind: sl.id as FxKind, at: sl.startAt } }, n => `${n} (scheduled)`)
for (const [kind, what] of EGG_PLAYS) registerPlay(['better-call-saul', 'gene'], { name: kind, what, run: at => { BCS_FX = { kind, at } } })
// The day the bar hearing last played after three failed test runs in a row (once a local day).
let BCS_FAILS_DAY = ''
let BCS_UNPLUG_AT: number | undefined
const BCS_TOAST_AT: Partial<Record<ToastKey, number>> = {}
let BCS_BASH: BashState = { testFails: 0, lintFailed: false }
let BCS_CALLS: number[] = []
const isBcs = (): boolean => SKIN.id === 'better-call-saul' || SKIN.id === 'gene'
// A toast of these two skins, at most once per its gap.
const bcsToast = ($: EngineInterface, key: ToastKey, now: number): void => {
  if (!isBcs() || !toastDue(BCS_TOAST_AT, key, now)) return
  BCS_TOAST_AT[key] = now
  $.ui.toast(TOASTS[key])
}
// Settings the pane's checkboxes change: kept in the store, mirrored here to redraw.
const settings = atom({ plugin: 'crab-progress', key: 'settings' } as const, { openOnStart: true, crewMode: true, crewAlways: false, currency: 'USD', sounds: true, simple: true, calm: false, voice: false, staffing: false, brain: true, oneShot: 'ask' as OneShot, ultraBy: 'me' as UltraBy, dailyUsd: 0, autopilot: false, keepWarm: false, budgetUsd: 0, tkOn: true, tkJobMin: 60, tkAgentMin: 20, ramLimit: 'auto', maxAgents: 0, killSwitch: 'on', boysSpoilers: false })
// Machine Guard (hooks/machineguard.ts): what the Settings pane and the band draw. Written only when it changes.
const guard = atom({ plugin: 'crab-progress', key: 'guard' } as const, { line: 'unknown machine', usedGb: -1, limitGb: 0, max: 4, calibrated: 4, autoLabel: 'Auto · 4 (machine unknown)', perAgent: '≈0.5 GB per agent (default)', isTight: false, others: 0, sessions: 1 })
// The part of it the Settings pane shows. The RAM in use, the crew and the other sessions
// change at each look while Claude works; this changes only with the machine, the limit or
// the learned figure, so an open dropdown in Settings is not closed by a redraw.
const guardSettings = atom({ plugin: 'crab-progress', key: 'guardSettings' } as const, { line: 'unknown machine', autoLabel: 'Auto · 4 (machine unknown)', perAgent: '≈0.5 GB per agent (default)' })
const cred = atom({ plugin: 'crab-progress', key: 'cred' } as const, BLANK_CRED)
// Billing (hooks/billing.ts): which way Claude Code is paid for, and the Keychain key's
// status. Never the key: the typed text lives in billing.ts's `draft`, in memory only.
const billing = atom({ plugin: 'crab-progress', key: 'billing' } as const, BLANK_BILLING as Billing)
// The mode the Token Manager labels its costs by: API credits when apiKeyHelper is our script.
let BILLING: BillingMode = 'plan'
const timeline = atom({ plugin: 'crab-progress', key: 'timeline' } as const, [] as Beat[])
const bdPick = atom({ plugin: 'crab-progress', key: 'bdPick' } as const, -1)
const readSettings = async ($: EngineInterface) => {
  const saved = (await $.store.get('currency').catch(() => undefined)) as { code?: string; rate?: number } | undefined
  // Nothing chosen yet is US dollars. A store written by hand or by an older build may
  // hold anything: a bad code is dollars too.
  CURRENCY = currencyOf(typeof saved?.code === 'string' ? saved.code : 'USD', typeof saved?.rate === 'number' ? saved.rate : undefined)
  return {
    openOnStart: (await $.store.get('openOnStart').catch(() => undefined)) !== false,
    crewMode: (await readAutoCrew($)).on,
    crewAlways: (await readAutoCrew($)).always === true,
    currency: CURRENCY.code,
    sounds: (await $.store.get('sounds').catch(() => undefined)) !== false,
    // The plain skins draw a 3-row band unless the person asked for the full one.
    simple: (await $.store.get('simpleBand').catch(() => undefined)) !== false,
    calm: (await $.store.get('calm').catch(() => undefined)) === true,
    voice: (await $.store.get('voice').catch(() => undefined)) === true,
    staffing: (await $.store.get(STAFF_KEY).catch(() => undefined)) === true,
    brain: (await $.store.get(BRAIN_KEY).catch(() => undefined)) !== false,
    oneShot: cleanOneShot(await $.store.get(ONESHOT_KEY).catch(() => undefined)),
    ultraBy: cleanUltraBy(await $.store.get(ULTRA_BY_KEY).catch(() => undefined)),
    dailyUsd: Number(await $.store.get(DAILY_KEY).catch(() => 0)) || 0,
    // The Money switches, mirrored here too (watch keeps its own copy for the Token Manager):
    // the settings pane reads only this atom, so a turn's busy watch never redraws it.
    autopilot: (await $.store.get('autopilot').catch(() => false)) === true,
    keepWarm: (await $.store.get('keepWarm').catch(() => false)) === true,
    budgetUsd: Number(await $.store.get('budgetUsd').catch(() => 0)) || 0,
    // The timekeeper's settings, mirrored for the same reason (its alert marks change mid-turn).
    ...(await readTimekeeper($).then(t => ({ tkOn: t.on, tkJobMin: t.jobMin, tkAgentMin: t.agentMin }))),
    ramLimit: cleanRamLimit(await $.store.get('ramLimit').catch(() => undefined)),
    maxAgents: cleanMaxAgents(await $.store.get('maxAgents').catch(() => undefined)),
    killSwitch: cleanKillSwitch(await $.store.get('killSwitch').catch(() => undefined)),
    boysSpoilers: (await $.store.get('boysSpoilers').catch(() => undefined)) === true,
  }
}

// The Money settings: the same switches as /tokens autopilot, warm, daily and budget, as buttons.
const DAILY_STEPS = [0, 2, 5, 10, 20, 50]
const BUDGET_STEPS = [0, 0.5, 1, 2, 5]
const nextStep = (steps: readonly number[], now: number): number => steps.find(v => v > now) ?? 0
async function setAutopilot($: EngineInterface, isOn: boolean): Promise<void> {
  await $.store.set('autopilot', isOn).catch(() => undefined)
  await update($, watch, prev => ({ ...prev, autopilot: isOn }))
  await update($, settings, prev => ({ ...prev, autopilot: isOn }))
}
async function setKeepWarm($: EngineInterface, isOn: boolean): Promise<void> {
  await $.store.set('keepWarm', isOn).catch(() => undefined)
  await update($, watch, prev => ({ ...prev, warm: { ...(prev.warm ?? BLANK_WARM), on: isOn, halted: '' } }))
  await update($, settings, prev => ({ ...prev, keepWarm: isOn }))
}
// A typed amount as a number: a currency sign, spaces and thousands commas allowed, a
// decimal comma too ("2,50"); "off" is 0. Anything else (letters, a minus, "1e3") is null.
const typedAmount = (typed: string): number | null => {
  let s = typed.trim().toLowerCase()
  if (s === 'off') return 0
  s = s.replace(/^(?:rm|s\$|€\$|us\$|\$|€|£|¥)/, '').replace(/(?:rm|s\$|€\$|\$|€|£|¥|usd|eur|gbp|jpy|myr|sgd)$/, '').replace(/\s/g, '')
  if (!s.includes('.') && /^\d+,\d{1,2}$/.test(s)) s = s.replace(',', '.')
  else if (/^\d{1,3}(,\d{3})+(\.\d*)?$/.test(s)) s = s.replace(/,/g, '')
  if (!/^(\d+\.?\d*|\.\d+)$/.test(s)) return null
  const n = Number(s)
  return Number.isFinite(n) ? n : null
}
async function setDailyCap($: EngineInterface, dollars: number): Promise<void> {
  // A new cap warns afresh: the 80% and 100% marks are of this cap, not the last one.
  if (dollars !== dailyCapUsd) capWarned = { date: '', level: 0 }
  dailyCapUsd = dollars
  await $.store.set(DAILY_KEY, dollars).catch(() => undefined)
  await update($, settings, prev => ({ ...prev, dailyUsd: dollars }))
}
// A typed amount for the daily cap or the budget per task: in the currency the pane shows,
// turned back into dollars. 0 turns it off; anything else that is not a number is refused.
async function typeMoney($: EngineInterface, what: 'daily' | 'budget', typed: string): Promise<void> {
  const n = typedAmount(typed)
  if (n === null) {
    $.ui.toast('Type an amount like 3 or 2.50, or 0 to turn it off')
    return
  }
  // Kept to a hundredth of a cent, so the amount shows back as typed (RM3, not RM2.99).
  const dollars = Math.round((n / (CURRENCY.rate || 1)) * 10_000) / 10_000
  if (what === 'daily') await setDailyCap($, dollars)
  else await setBudget($, dollars)
  $.ui.toast(`${what === 'daily' ? 'Daily cap' : 'Budget per task'}: ${dollars ? fmtCost(dollars) : 'off'}`)
}
async function setBudget($: EngineInterface, dollars: number): Promise<void> {
  await $.store.set('budgetUsd', dollars).catch(() => undefined)
  await update($, watch, prev => ({ ...prev, budgetUsd: dollars }))
  await update($, settings, prev => ({ ...prev, budgetUsd: dollars }))
}

// One switch of the Settings section: the store keeps it, the atom redraws the pane.
type Flag = 'simple' | 'calm' | 'voice' | 'staffing' | 'brain' | 'boysSpoilers'
const FLAG_KEY: Record<Flag, string> = { simple: 'simpleBand', calm: 'calm', voice: 'voice', staffing: 'smartStaffing', brain: BRAIN_KEY, boysSpoilers: 'boysSpoilers' }
async function setFlag($: EngineInterface, flag: Flag, isOn: boolean): Promise<void> {
  await $.store.set(FLAG_KEY[flag], isOn).catch(() => undefined)
  if (flag === 'boysSpoilers') BOYS_SPOILERS = isOn
  if (flag === 'staffing') smartStaffing = isOn
  if (flag === 'brain') brainOn = isOn
  if (flag === 'calm' && !isOn) $.ui.status(undefined)
  await update($, settings, prev => ({ ...prev, [flag]: isOn }))
}

// One-shot: what Claude does once a roadmap is approved. Kept in the store, mirrored for the pane.
async function setOneShot($: EngineInterface, mode: OneShot): Promise<void> {
  oneShotMode = mode
  await $.store.set(ONESHOT_KEY, mode).catch(() => undefined)
  await update($, settings, prev => ({ ...prev, oneShot: mode }))
}

// Who decides Ultra. Kept in the store, mirrored for the pane.
async function setUltraBy($: EngineInterface, mode: UltraBy): Promise<void> {
  ultraBy = mode
  await $.store.set(ULTRA_BY_KEY, mode).catch(() => undefined)
  await update($, settings, prev => (prev.ultraBy === mode ? prev : { ...prev, ultraBy: mode }))
}

// The ⚡ button on a running agent's card: max effort from its next request, no prompt change.
async function toggleUltra($: EngineInterface, id: string): Promise<void> {
  const run = (await read($, agents)).find(a => a.id === id)
  if (!run || run.status !== 'running') return
  const isOn = !run.isUltra
  if (run.agentId) ultraExplicit.set(run.agentId, isOn)
  // The person's press is the person's choice, whatever the Manager picked.
  await update($, agents, list => list.map(a => (a.id === id ? { ...a, isUltra: isOn, isUltraByManager: false } : a)))
  $.ui.toast(isOn ? `⚡ Ultra: "${clip(run.description || run.type, 30)}" goes to max effort from its next request` : `Ultra off for "${clip(run.description || run.type, 30)}"`)
}
// Billing (see billing.ts): the status the pane shows is read from the Keychain's
// attributes and the merged apiKeyHelper setting; the key itself is never read.
let API_SPEND = cleanSpend(undefined)
async function refreshBilling($: EngineInterface, note?: string): Promise<void> {
  const isMac = await isMacOS($)
  BILLING = await readMode($)
  API_SPEND = cleanSpend(await $.store.get(SPEND_KEY).catch(() => undefined))
  const saved = await readSaved($)
  const inKeychain = isMac ? await keychainHas($) : false
  await update($, billing, prev => ({ ...prev, mode: BILLING, isMac, saved, inKeychain, note: note ?? prev.note }))
}
// Save and Remove: the result's message never holds the key. The field is drawn new and empty after.
// The key box shows dots: each edit is turned back into the real text, kept in memory
// only (billing.ts's `draft`), and the box is drawn again with one dot a character.
async function billingType($: EngineInterface, shown: string): Promise<void> {
  const at = await $.clock.now()
  const real = unmaskKey(shown, draft.get(at))
  draft.set(real, at)
  await update($, billing, prev => ({ ...prev, typedLen: real.length }))
}
async function billingSave($: EngineInterface, shown: string): Promise<void> {
  const real = unmaskKey(shown, draft.get(await $.clock.now()))
  // The box still shows dots but the draft has expired (10 min): empty the box, ask for the key again.
  if (!real && ((await read($, billing)).typedLen ?? 0) > 0) {
    draft.clear()
    await update($, billing, prev => ({ ...prev, nonce: prev.nonce + 1, typedLen: 0 }))
    $.ui.toast('🔑 The box timed out and was cleared: paste the key again', { timeoutMs: 8000 })
    return
  }
  const done = await saveKey($, real)
  draft.clear()
  await refreshBilling($, done.message)
  await update($, billing, prev => ({ ...prev, nonce: prev.nonce + 1, typedLen: 0 }))
  $.ui.toast(done.ok ? '🔑 Key saved in your Keychain' : `🔑 ${done.message}`, { timeoutMs: 8000 })
}
async function billingRemove($: EngineInterface): Promise<void> {
  const done = await removeKey($)
  draft.clear()
  await refreshBilling($, done.message)
  await update($, billing, prev => ({ ...prev, nonce: prev.nonce + 1 }))
}

// The pane's two folds and the agents opened and collapsed in it, kept in the store so a
// reload or a new session opens the list as the person left it: long by default. An agent
// that is no longer listed is dropped.
const PANE_VIEW = 'paneView'
type PaneView = Pick<Panel, 'isCompact' | 'isDoneCollapsed' | 'expanded' | 'collapsed'>
const listedIds = async ($: EngineInterface): Promise<Set<string>> => new Set((await read($, agents)).map(a => a.id))
const knownIds = (v: unknown, known: Set<string>): string[] => (Array.isArray(v) ? v.filter((id): id is string => typeof id === 'string' && known.has(id)) : [])
const readPaneView = async ($: EngineInterface): Promise<PaneView> => {
  const v = (await $.store.get(PANE_VIEW).catch(() => undefined)) as Partial<Panel> | undefined
  const known = await listedIds($)
  return { isCompact: v?.isCompact === true, isDoneCollapsed: v?.isDoneCollapsed === true, expanded: knownIds(v?.expanded, known), collapsed: knownIds(v?.collapsed, known) }
}
// Set when the person changes the view: the pane's next drawing holds its size fallback (paneHold).
let isViewChanged = false
// The change is worked out from the panel as it is at the write, not as read before an await:
// two presses close together (Collapse on one card, then another) each keep their own.
const setPaneView = async ($: EngineInterface, change: (p: PaneView) => Partial<PaneView>): Promise<void> => {
  const known = await listedIds($)
  let next: PaneView | undefined
  isViewChanged = true
  await update($, panel, p => {
    const was = { isCompact: p.isCompact, isDoneCollapsed: p.isDoneCollapsed, expanded: knownIds(p.expanded, known), collapsed: knownIds(p.collapsed, known) }
    next = { ...was, ...change(was) }
    return { ...p, ...next }
  })
  if (next) await $.store.set(PANE_VIEW, next).catch(() => undefined)
}

// A sound, when the person has sounds on. Never in the way: a failure is silent.
async function play($: EngineInterface, asset: string): Promise<void> {
  if (!(await read($, settings)).sounds) return
  await $.audio.play({ asset }).catch(() => undefined)
}

// Street Cred: change the counts, award what they earn, cheer a level or a badge.
// The store's read-modify-write is not atomic, so the bumps run one at a time: five
// agents spawned at once count five. `quiet` leaves the chime to the caller's own.
// Resolves true when the bump earned a level or a badge.
let credQueue: Promise<unknown> = Promise.resolve()
function bumpCred($: EngineInterface, change: (c: Cred) => Cred, quiet = false): Promise<boolean> {
  const run = credQueue.then(() => bumpCredNow($, change, quiet))
  credQueue = run.catch(() => false)
  return run
}
async function bumpCredNow($: EngineInterface, change: (c: Cred) => Cred, quiet: boolean): Promise<boolean> {
  let saved: unknown
  try {
    saved = await $.store.get('cred')
  } catch {
    return false // An unreadable store is left alone rather than overwritten with a blank.
  }
  const before = cleanCred(saved)
  const { cred: next, fresh, freshSkin } = award(change(before))
  if (next === before) return false
  await $.store.set('cred', next).catch(() => undefined)
  await update($, cred, () => next)
  const was = levelOf(before.xp)
  const now = levelOf(next.xp)
  // Street Cred is a cyberpunk add-on (CBI Cred, Empire Cred on the themed skins): other skins keep counting quietly, with no cheer.
  if (!eggOf()) return false
  const th = themeOf()
  if (now > was) appToast($, th ? th.cred.toast(now) : `${eggOf() === 'samurai' ? 'ROCKERBOY CRED' : 'STREET CRED'} ↑ ${now} · ${eggOf() === 'samurai' ? rockerRankOf(now) : rankOf(now)}`)
  // The secret badge is per skin (credFor): cheered when THIS skin's own secret is newly found, never for another skin's.
  const secretNow = secretFoundFor(next, SKIN.cast) && !secretFoundFor(before, SKIN.cast)
  for (const b0 of fresh) {
    if (b0.id === SECRET_BADGE && !secretNow) continue
    const b = th ? (th.cred.badges.find(x => x.id === b0.id) ?? b0) : b0
    appToast($, `${b.icon} Badge unlocked: ${b.name}`)
  }
  if (secretNow && !fresh.some(b => b.id === SECRET_BADGE)) {
    const b = (th ? th.cred.badges : BADGES).find(x => x.id === SECRET_BADGE)
    if (b) appToast($, `${b.icon} Badge unlocked: ${b.name}`)
  }
  // A badge only one skin lists (The Boys' LATE EDITION, SOLID GOLD) is earned anywhere and announced only there.
  const ownFresh = freshSkin.filter(b => th?.cred.badges.some(x => x.id === b.id))
  for (const b of ownFresh) appToast($, `${b.icon} Badge unlocked: ${b.name}`)
  const isCheer = now > was || fresh.some(b => b.id !== SECRET_BADGE) || secretNow || ownFresh.length > 0
  if (!quiet && isCheer) void play($, cyberOf() ? `${ADDON}/assets/levelup.wav` : 'assets/done.wav')
  return isCheer
}
// The next currency in the list; a custom rate is kept only for the one it was set on.
const setCurrency = async ($: EngineInterface, c: Currency) => {
  CURRENCY = c
  await $.store.set('currency', { code: c.code, rate: c.rate }).catch(() => undefined)
  await update($, settings, prev => ({ ...prev, currency: c.code }))
}
const SKINS = new Map<string, Skin>(BUILT_IN_SKINS.map(k => [k.id, k]))
// /skin takes an id or a name, any case, spaces or dashes; a skin's old name still finds it.
const OLD_SKIN_NAMES: Record<string, string> = { 'cyberpunk 2077': 'cyberpunk-2077' }
const plainWord = (t: string): string => t.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()
const skinByWord = (arg: string): Skin | undefined => {
  const want = plainWord(arg)
  return SKINS.get(arg) ?? SKINS.get(OLD_SKIN_NAMES[want] ?? '') ?? (want ? [...SKINS.values()].find(k => plainWord(k.id) === want || plainWord(k.name) === want) : undefined)
}
// The Cyberpunk Skins add-on: its skins (and their sounds) ship in addons/cyberpunk/.
// Without that folder Mission Control is the core edition: default and Crab Classic.
const ADDON = 'addons/cyberpunk'
const ADDON_URL = 'https://github.com/Chinchuan24/MissionControl#-choose-your-edition'
const ADDON_CASTS = new Set(['runners', 'netrun', 'corpo', 'samurai', 'edgerunners2', 'capricorn'])
let HAS_CYBER = false
const checkAddon = async ($: EngineInterface): Promise<boolean> => {
  HAS_CYBER = await $.fs.exists(`${$.plugin.root}/${ADDON}/addon.json`).catch(() => false)
  return HAS_CYBER
}
const isAddonSkin = (k: Skin): boolean => ADDON_CASTS.has(String(k.cast ?? ''))
const canWear = (k: Skin): boolean => HAS_CYBER || !isAddonSkin(k)
const ADDON_PITCH = `Cyberpunk Skins add-on: Cyberpunk Edgerunner, Lucy · Edgerunners, Arasaka and Edgerunners 2. Get it: ${ADDON_URL}`
let SKIN: Skin = CRAB_SKIN
const SKINS_FOLDER = 'Custom Claude Skins'

// The folder: remembered once found, else "Custom Claude Skins" in this session's
// folder, else the example skins shipped with the mod (never remembered, so a
// folder of your own found later still wins).
async function loadSkins($: EngineInterface): Promise<{ folder: string; loaded: number; skipped: string[] }> {
  const remembered = await $.store.get('skinsFolder').catch(() => undefined)
  const cwd = await $.session.cwd().catch(() => '')
  const bundled = `${$.plugin.root}/skins`
  const candidates = [typeof remembered === 'string' ? remembered : '', cwd ? `${cwd.replace(/[\\/]+$/, '')}/${SKINS_FOLDER}` : '', bundled].filter(Boolean)
  for (const folder of candidates) {
    if (!(await $.fs.exists(folder).catch(() => false))) continue
    if (folder !== remembered && folder !== bundled) await $.store.set('skinsFolder', folder).catch(() => undefined)
    let loaded = 0
    const skipped: string[] = []
    const files = await $.fs.list(folder).catch((err: unknown) => {
      skipped.push(`folder: ${String(err).slice(0, 80)}`)
      return []
    })
    for (const f of files) {
      // Dotfiles are skipped: macOS leaves `._name.json` beside files copied from other disks.
      // skin.schema.json describes the format for editors: it is not a skin.
      if (f.kind !== 'file' || f.name.startsWith('.') || !f.name.toLowerCase().endsWith('.json') || f.name.toLowerCase().endsWith('.schema.json')) continue
      try {
        const k = readSkin(parseJson(await $.fs.read(`${folder}/${f.name}`)), f.name.replace(/\.json$/i, '').toLowerCase())
        if (k) {
          SKINS.set(k.id, k)
          loaded += 1
        }
      } catch (err) {
        // A broken file is skipped, and /skin reload says why.
        skipped.push(`${f.name}: ${String(err).slice(0, 80)}`)
      }
    }
    return { folder, loaded, skipped }
  }
  return { folder: '', loaded: 0, skipped: [] }
}

function applySkin(k: Skin): void {
  // SAY MY NAME belongs to the unlock; any other switch drops it (breakingbad-motion.ts draws it from this play).
  if (k.id !== 'heisenberg' && bbPlay()?.kind === 'name') setBbPlay(undefined)
  // The hidden CAPRICORN id is an alias: Edgerunners 2 in CAPRI mode, the palette of the mode below.
  if (k.id === 'capricorn') k = EDGERUNNERS2_SKIN
  if (k.id === 'edgerunners-2' && ER2.mode === 'capri') {
    k = {
      ...k,
      cast: 'capricorn',
      colors: { ...CAPRI_MODE.colors },
      boss: [...CAPRI_MODE.boss],
      roles: [...CAPRI_MODE.roles],
      backdrop: { ...CAPRI_MODE.backdrop },
      words: [...ER2_WORDS, "We're one now"],
    }
  }
  // Invincible's second era: the new suit's palette and cast, the same skin.
  if (k.id === 'invincible') {
    const P = INV_ERA.era === 2 ? ERA2 : ERA1
    k = { ...k, cast: INV_ERA.era === 2 ? 'invincible2' : 'invincible', colors: invColors(INV_ERA.era), boss: [...P.boss], roles: [...P.roles], backdrop: { fill: P.bg, pattern: 'dots', ink: P.dots }, trim: P.trim }
  }
  // The Boys' mode: ON BRAND or OFF BOOK, the same skin; SOLID GOLD is its own (hidden) skin.
  if (k.id === 'the-boys') k = boysLook(k, BOYS_MODE.mode)
  if (k.id === 'solidgold') k = boysLook(k, 'gold')
  if (k.id === 'noir') k = boysLook(k, 'noir')
  // NVIDIA's mode: KEYNOTE or RTX ON, the same skin.
  if (k.id === 'nvidia') k = nvLook(k, NV_MODE.mode)
  // Caliper's face: dark, light, or the app's (auto).
  if (k.id === 'caliper') {
    k = calFaceOf(k, calFace())
    setCalModeWord(CAL_MODE.mode)
  }
  SKIN = k
  ACCENT = k.colors.accent
  DONE = k.colors.done
  FONT = k.font
  TIDE = k.colors.accent2
  KELP = k.colors.done
  ROLE_PALETTE = k.roles
  MOOD_COLOR = [k.colors.done, k.colors.warn, k.colors.alert]
  PANE_CSS = paneCss(k)
}

// Found a hidden skin: the greeting and a badge for the finder. SAMURAI plays its add-on
// chime; the themed ones (Red John, Heisenberg; core) none.
async function foundSecret($: EngineInterface, k: Skin): Promise<void> {
  const themed = themeKeyOf(k.cast)
  $.ui.toast(themed ? THEMES[themed].greeting : GREETING.samurai)
  if (!themed) void play($, `${ADDON}/assets/done-samurai.wav`)
  // Quiet: the badge's chime would cut the band's own. Each hidden skin sets only its OWN flag (its id): finding one never
  // lights another skin's secret badge or button (the shared `samurai` flag is legacy, migrated by cleanCred).
  await bumpCred($, c => withFound(c, k.id), true).catch(() => false)
}

// The Boys' mode: ON BRAND or OFF BOOK. Writes the state, redraws in the mode's palette and starts the swap (pinned to `since`).
async function setBoysMode($: EngineInterface, mode: 'brand' | 'book'): Promise<boolean> {
  if (BOYS_MODE.mode === mode) return false
  const now = await $.clock.now().catch(() => Date.now())
  BOYS_MODE = { mode, since: now }
  await $.store.set('boysMode', mode).catch(() => undefined)
  await update($, boysModeAtom, () => `${mode}|${now}`)
  if (SKIN.id === 'the-boys') applySkin(SKINS.get('the-boys') ?? BOYS_SKIN)
  $.ui.toast(TB_GREETINGS[mode])
  return true
}
// NVIDIA's mode: KEYNOTE or RTX ON. Writes the state, redraws in the mode's palette and starts the comparison slider (pinned).
async function setNvMode($: EngineInterface, mode: NvMode): Promise<boolean> {
  if (NV_MODE.mode === mode) return false
  const now = await $.clock.now().catch(() => Date.now())
  NV_MODE = { mode, since: now }
  setNvModeState(mode, now)
  await $.store.set('nvMode', mode).catch(() => undefined)
  await update($, nvModeAtom, () => `${mode}|${now}`)
  if (isNv()) applySkin(SKINS.get('nvidia') ?? NV_SKIN)
  $.ui.toast(mode === 'rtx' ? 'RTX ON.' : 'RTX OFF. Back to the keynote.')
  await update($, bandTick, () => now).catch(() => undefined)
  await update($, paneTick, () => now).catch(() => undefined)
  return true
}
// phase 2B (hidden skins): puts on (or takes off) one of NVIDIA's hidden looks. Its turn (nvidia-turns.ts) is pinned to now; the
// first find sets ITS OWN flag (foundSecret: its id), never another skin's.
async function wearNvHidden($: EngineInterface, from: string, to: string): Promise<void> {
  const k = SKINS.get(to)
  if (!k) return
  const at = await $.clock.now().catch(() => Date.now())
  setNvTurn(from, to, at)
  applySkin(k)
  await $.store.set('skin', k.id).catch(() => undefined)
  await update($, skin, () => k.id)
  await retitle($).catch(() => undefined)
  const was = nvHiddenOf(from)?.mode
  if (k.hidden) await foundSecret($, k).catch(() => undefined)
  else $.ui.toast(was === 'compliant' ? 'License granted. Full performance restored.' : was === 'booth' ? 'Check, please. The keynote is starting.' : 'On stage. The oven can wait.')
  await update($, bandTick, () => at).catch(() => undefined)
  await update($, paneTick, () => at).catch(() => undefined)
}
// Puts on (or takes off) SOLID GOLD, the hidden skin: the transition is pinned to now.
async function wearBoys($: EngineInterface, id: 'the-boys' | 'solidgold' | 'noir'): Promise<void> {
  const k = SKINS.get(id)
  if (!k) return
  // The skin being left, read before the switch: NOIR may have been put on by `/skin noir` or kept across a restart.
  const from = SKIN.id
  const switchAt = await $.clock.now().catch(() => Date.now())
  BOYS_GOLD_SINCE = id === 'noir' ? 0 : switchAt
  // The hidden looks' own turns (theboys-theme turnLayer): back on ice out of SOLID GOLD, The End out of NOIR, the iris into NOIR.
  if (id === 'the-boys' && (from === 'solidgold' || from === 'noir')) tbNoteTurn(from === 'noir' ? 'noir' : 'gold', 'brand', switchAt)
  else if (id === 'noir' && from !== 'noir') tbNoteTurn(from === 'solidgold' ? 'gold' : 'brand', 'noir', switchAt)
  applySkin(k)
  await $.store.set('skin', k.id).catch(() => undefined)
  await update($, skin, () => k.id)
  await retitle($).catch(() => undefined)
  // F1 FAMILY REUNION is the FIRST unlock of SOLID GOLD (theboys-fights.ts); later it plays in the fight slot or by its play name.
  if (id === 'solidgold' && from !== 'solidgold' && !foundOf(await read($, cred).catch(() => BLANK_CRED), 'solidgold')) setBoysFx('reunion', switchAt + 300)
  if (id === 'solidgold' || id === 'noir') await foundSecret($, k).catch(() => undefined)
  else if (from === 'noir') {
    setBoysFx('curtain', BOYS_GOLD_SINCE + 2_300)
    $.ui.toast('Curtain call. (Noir bows.)')
  } else $.ui.toast('Back in storage.')
}
// NVIDIA phase 2A: the clock eggs, once a second while worn (idle 10 / 20 min, after midnight, the cost steps, the model).
async function nvTick($: EngineInterface, at: number, busy: boolean): Promise<void> {
  for (const t of NV_TOASTS.splice(0)) $.ui.toast(t)
  const e = await read($, env)
  for (const k of nvClock(at, { busy, usd: e.costUsd ?? 0, ...(e.model ? { model: String(e.model) } : {}) })) await nvSay($, k)
}
// NVIDIA phase 2A: what a finished tool call raises: an error (the driver crash), a refused tool (the LICENSE DESK), a network tool
// down (NVLINK DOWN), three errors in a row (SAFE MODE); a success grants a refused tool, approves a plan, or lands a new file.
async function nvAfterTool($: EngineInterface, tool: string, result: unknown, isNew: boolean, path: string): Promise<void> {
  const r = result as { isError?: boolean; is_error?: boolean; error?: unknown; result?: unknown; deny?: unknown } | null
  const bad = Boolean(r && typeof r === 'object' && (r.isError === true || r.is_error === true || Boolean(r.error)))
  const at = await $.clock.now().catch(() => Date.now())
  if (bad) {
    const text = typeof r?.error === 'string' ? r.error : typeof r?.result === 'string' ? r.result : 'error'
    await nvSay($, 'tool-error', { tool })
    if (/permission|denied|not permitted|EACCES/i.test(text)) await nvSay($, 'permission', { tool, text })
    if (/^Web(?:Fetch|Search)$/.test(tool)) await nvSay($, 'net-error', { tool, text })
    nvEggRun++
    if (nvEggRun === 3) await nvSay($, 'errors3', { tool })
    return
  }
  if (r?.deny !== undefined) return
  nvEggRun = 0
  const t = nvToolOk(tool, at)
  if (t) {
    $.ui.toast(t)
    await update($, bandTick, () => at)
    await update($, paneTick, () => at)
  }
  if (tool === 'ExitPlanMode') await nvSay($, 'plan', { tool })
  else if (isNew) await nvSay($, 'new-file', { tool, text: path })
}
// The Boys' clock eggs, once a second while worn: E15 idle (10 min: Terror trots in and naps; 20 min: a line, once a session),
// E14 after midnight (midnight to 5 AM local, once a night), E16 the session's cost passing $1, $5 and $20.
async function boysTick($: EngineInterface, at: number, busy: boolean): Promise<void> {
  const mode = boysWorn()
  const out: string[] = []
  if (busy || TB_IDLE.from === 0) {
    TB_IDLE = { from: at, ten: false }
    tbNoteBusy(at)
  } else if (at - TB_IDLE.from >= TB_IDLE_MS && !TB_IDLE.ten) {
    TB_IDLE = { ...TB_IDLE, ten: true }
    out.push(...boysEvent('idle10', { at, mode }))
  } else if (at - TB_IDLE.from >= 2 * TB_IDLE_MS && tbIdleFor(at) >= 2 * TB_IDLE_MS) out.push(...boysEvent('idle20', { at, mode }))
  if (tbIsNight(at) && TB_NIGHT !== tbDay(at)) {
    TB_NIGHT = tbDay(at)
    out.push(...boysEvent('midnight', { at, mode }))
  }
  const usd = (await read($, env)).costUsd
  // Only the highest step crossed speaks (a resumed session already past $5 gets one line, not two at once).
  const crossed = TB_COST_STEPS.filter(([step]) => usd >= step && TB_COST < step).pop()
  if (crossed) out.push(...boysEvent(crossed[1], { at, mode }))
  TB_COST = Math.max(TB_COST, usd)
  for (const t of out) tbToast($, t)
}
// The Boys: VOUGHT PR SPIN (M2). A tool call that comes back with an error flag gets a toast in press-speak (OFF BOOK: the real line,
// LEAKED), at most one a minute; the APPROVAL dips and the FOCUS GROUP marks the call red. A garnish only.
async function boysSpin($: EngineInterface, tool: string, res: unknown): Promise<void> {
  const r = res as { isError?: boolean; is_error?: boolean; error?: unknown; result?: unknown } | null
  if (!r || typeof r !== 'object' || !(r.isError === true || r.is_error === true || Boolean(r.error))) {
    tbToolOk()
    return
  }
  const at = await $.clock.now().catch(() => Date.now())
  const mode = boysWorn()
  boysEvent('tool-error', { at, mode, tool })
  const text = typeof r.error === 'string' ? r.error : typeof r.result === 'string' ? r.result : 'error'
  // E6 permission denied, E22 a network tool down, E18 three in a row: their own eggs (and their toasts) first.
  const extra = [
    ...(/permission|denied|not permitted|EACCES/i.test(text) ? boysEvent('permission', { at, mode, tool, text }) : []),
    ...(/^Web(?:Fetch|Search)$/.test(tool) ? boysEvent('net-error', { at, mode, tool, text }) : []),
    ...(tbErrRun() === 3 ? boysEvent('errors3', { at, mode, tool }) : []),
  ]
  for (const t of extra) tbToast($, t)
  if (!extra.length && tbToastOk('spin', at, 60_000)) $.ui.toast(prToast(tool, text, mode))
}
// `/missioncontrol play <name>` while The Boys is worn: the shared registry in theboys-eggs.ts (later phases add rows to it).
async function boysReplay($: EngineInterface, name: string): Promise<string> {
  const r = TB_REPLAYS.find(x => x.name === name)
  if (!r) {
    // The curtain call is NOIR's own; the count matches the names listed. The Boys' acts are in the shared registry too
    // (stage/replay.ts): each name once, in the order first seen.
    const names = [...new Set([...TB_REPLAYS.map(x => x.name), ...playsOf(SKIN.id).map(p => p.name)])].filter(n => SKIN.id === 'noir' || n !== 'curtain')
    return `Play which? The Boys has ${names.length}: ${names.join(', ')}`
  }
  const at = await $.clock.now().catch(() => Date.now())
  const out = r.run(at, boysWorn())
  if (out.mode && SKIN.id === 'the-boys' && (out.mode === 'brand' || out.mode === 'book')) {
    if (!(await setBoysMode($, out.mode).catch(() => false))) return out.mode === 'book' ? 'Already off book.' : 'Already on brand.'
  }
  if (out.fx) setBoysFx(out.fx, at)
  if (out.toast) tbToast($, out.toast)
  await update($, bandTick, () => at)
  await update($, paneTick, () => at)
  return `▶ ${name}`
}

// An open pane behind another tab is not raised by a second ui.open: close it, then open it.
async function showPane($: EngineInterface, id: string, title: string): ReturnType<EngineInterface['ui']['open']> {
  const all = await $.ui.panes().catch(() => [])
  const row = all.find(p => p.id === id)
  // The plain skins' cards rise in when the pane comes into view, not when an open pane is asked again.
  if (id === PANE && !row?.isShown) PANE_OPEN_AT = undefined
  if (row && !row.isShown) await $.ui.close({ id }).catch(() => undefined)
  return $.ui.open({ id, title })
}

// What the desktop app counts against its 262,144-character limit for one drawing:
// every text, an Svg's source and alt, each other element's prop names and string
// values. Past the limit it draws a blank pane; DRAW_MAX leaves room for its own count.
// `sourceLength` measures a source as it is sent: the pane sends it compacted (steady),
// often a third shorter than drawn, so counting it raw dropped a small crew's cards.
const DRAW_MAX = 220_000
const drawnChars = (n: unknown, sourceLength: (source: string) => number = src => src.length): number => {
  if (typeof n === 'string') return n.length
  if (Array.isArray(n)) return n.reduce((sum: number, c) => sum + drawnChars(c, sourceLength), 0)
  if (!n || typeof n !== 'object') return 0
  const el = n as { type?: unknown; props?: Record<string, unknown>; children?: unknown }
  const props = el.props ?? {}
  const own =
    el.type === 'Svg'
      ? sourceLength(String(props.source ?? '')) + String(props.alt ?? '').length
      : Object.entries(props).reduce((sum, [k, v]) => (k === 'children' ? sum : sum + k.length + (typeof v === 'string' ? v.length : 0)), 0)
  return own + drawnChars(el.children ?? props.children, sourceLength)
}
// The pane's size fallbacks, richest first, and the one it drew last. A richer one
// than that must fit with DRAW_SLACK to spare: a pane at the edge whose size wavers by
// a few characters (a log line, a roamer's visit) would otherwise flip between whole
// layouts, cards to slim rows to the short view and back, redraw after redraw.
const DRAW_SLACK = 10_000
let paneLevel = 0
// How many running agents the last drawing gave a card by the pane's own rule (the fallback's `cards`). While the person's
// change holds the layout (paneHold), a card they open never takes another agent's card away, and none is handed out.
let paneCards: number | undefined
// The crew as it was when the person last opened, collapsed or folded something. While it is the
// same, the pane never steps up to a richer fallback: a card less made room for one, and the
// step redrew every other card and picture (others' cards snapping open, sections coming back)
// on the click. It steps down only when it must; the next start, end or resume lets it go.
let paneHold = ''

// After a switch, the open panes take the new skin's tab titles.
async function retitle($: EngineInterface): Promise<void> {
  const open = await $.ui.panes().catch(() => [])
  for (const p of open) {
    if (p.id === PANE) await $.ui.open({ id: PANE, title: SKIN.tabs.mission }).catch(() => undefined)
    if (p.id === SKINS_PANE) await $.ui.open({ id: SKINS_PANE, title: SKIN.tabs.skins }).catch(() => undefined)
    if (p.id === SETTINGS_PANE) await $.ui.open({ id: SETTINGS_PANE, title: SETTINGS_TITLE }).catch(() => undefined)
  }
}

// Every drawing calls this first: it follows the skin atom, so a switch redraws all.
async function useSkin($: EngineInterface): Promise<Skin> {
  let id = await read($, skin)
  // A saved CAPRICORN is Edgerunners 2 in CAPRI mode.
  if (id === 'capricorn') {
    id = 'edgerunners-2'
    ER2 = { mode: 'capri', since: 0, auto: false }
    await $.store.set('skin', id).catch(() => undefined)
    await $.store.set('er2Mode', { mode: 'capri', auto: false }).catch(() => undefined)
    await update($, er2Mode, () => er2Pack(ER2))
    await update($, skin, () => id)
  }
  const m = er2Unpack(await read($, er2Mode))
  const mi = invUnpack(await read($, invEra))
  const mc = calUnpack(await read($, calMode))
  const mn = nvUnpack(await read($, nvModeAtom))
  if (mn.mode !== NV_MODE.mode || mn.since !== NV_MODE.since) {
    NV_MODE = mn
    setNvModeState(mn.mode, mn.since)
    if (id === SKIN.id && id === 'nvidia') applySkin(SKINS.get(id) ?? NV_SKIN)
  }
  const mb = boysUnpack(await read($, boysModeAtom))
  if (mb.mode !== BOYS_MODE.mode || mb.since !== BOYS_MODE.since) {
    BOYS_MODE = mb
    if (id === SKIN.id && id === 'the-boys') applySkin(SKINS.get(id) ?? BOYS_SKIN)
  }
  if (id !== SKIN.id || m.mode !== ER2.mode || m.since !== ER2.since || mi.era !== INV_ERA.era || mi.since !== INV_ERA.since || mc.mode !== CAL_MODE.mode || mc.since !== CAL_MODE.since || mc.light !== APP_LIGHT) {
    ER2 = m
    INV_ERA = mi
    CAL_MODE = { mode: mc.mode, since: mc.since }
    APP_LIGHT = mc.light
    applySkin(SKINS.get(id) ?? CRAB_SKIN)
  }
  return SKIN
}

// The mode, and who changed it. The store keeps the mode across restarts (`since` and the transition do not come back).
// Switching writes the new state, redraws in the mode's palette and starts the possession transition (it pins to `since`).
async function setEr2Mode($: EngineInterface, mode: Er2ModeName, auto: boolean): Promise<boolean> {
  if (ER2.mode === mode) return false
  const now = await $.clock.now().catch(() => Date.now())
  ER2 = { mode, since: now, auto }
  if (mode === 'd') er2Dismissed = er2Ctx >= 95
  await $.store.set('er2Mode', { mode, auto }).catch(() => undefined)
  await update($, er2Mode, () => er2Pack(ER2))
  if (SKIN.id === 'edgerunners-2') applySkin(EDGERUNNERS2_SKIN)
  if (mode === 'capri') {
    if (auto) await bumpCred($, c => withFound(c, 'capricorn'), true).catch(() => false)
    else await foundSecret($, CAPRICORN_SKIN).catch(() => undefined)
  }
  return true
}

// `/missioncontrol play <egg>` (unlisted): one of Invincible's eggs from now, while it is worn. The drawings are pinned to the time
// set here, so one redraw of the band and the pane plays the whole act.
const INV_REPLAYS = ['fight', 'showdown', 'think', 'eve', 'oliver', 'cecil', 'newsuit', 'classic'] as const
async function invReplay($: EngineInterface, egg: string): Promise<string> {
  if (!isInv()) return 'Wear the Invincible skin first.'
  if (!(INV_REPLAYS as readonly string[]).includes(egg)) return `Play which? ${[...INV_REPLAYS, ...playsOf(SKIN.id).map(p => p.name)].join(', ')}`
  const at = await $.clock.now().catch(() => Date.now())
  if (egg === 'newsuit' || egg === 'classic') {
    if (!(await setInvEra($, egg === 'newsuit' ? 2 : 1).catch(() => false))) return `Already in the ${egg === 'newsuit' ? 'new' : 'classic'} suit.`
  } else INV_FX = { kind: egg, at } // `think` is Omni-Man's 3 s drop-in, as when it is typed
  await update($, bandTick, () => at)
  await update($, paneTick, () => at)
  return `▶ ${egg}`
}

// Invincible's era: the new suit (2) or the classic (1). Writes the state, redraws in the era's palette and starts the title-card swap
// (it pins to `since`); the first time the new suit is worn it earns the NEW SUIT patch.
async function setInvEra($: EngineInterface, era: 1 | 2): Promise<boolean> {
  if (INV_ERA.era === era) return false
  const now = await $.clock.now().catch(() => Date.now())
  INV_ERA = { era, since: now }
  await $.store.set('invEra', era).catch(() => undefined)
  await update($, invEra, () => invPack(INV_ERA))
  if (SKIN.id === 'invincible') applySkin(SKINS.get('invincible') ?? INVINCIBLE_SKIN)
  if (era === 2) await bumpCred($, c => withFound(c, 'invincible2'), true).catch(() => false)
  return true
}

// Caliper's setting: writes it (the store keeps only the setting), redraws in the face it resolves to. Returns false if unchanged.
async function setCalMode($: EngineInterface, mode: CalMode): Promise<boolean> {
  if (CAL_MODE.mode === mode) return false
  const now = await $.clock.now().catch(() => Date.now())
  CAL_MODE = { mode, since: now }
  await $.store.set('calMode', mode).catch(() => undefined)
  await update($, calMode, () => calPack(CAL_MODE, APP_LIGHT))
  if (SKIN.id === 'caliper') applySkin(SKINS.get('caliper') ?? CALIPER_SKIN)
  return true
}

// The context rule: 95% and over lets Capri in by herself; she leaves again below 85% (only if she came by herself). A user who
// sends her back while the context is still 95% or more is not argued with until it has dropped and climbed again.
let er2Ctx = 0
let er2Dismissed = false
async function er2ContextRule($: EngineInterface, ctx: number): Promise<void> {
  er2Ctx = ctx
  // The Boys: E10 at 85%, E11 at 95% (each when crossed going up), E5 when the context drops like a compaction or a /clear.
  // The context is followed whatever is worn, so putting the skin on (or a /skin switch) never reads as a compaction or a crossing.
  if (isBoys()) {
    const at = await $.clock.now().catch(() => Date.now())
    const mode = boysWorn()
    const evs = tbIsCompaction(TB_CTX, ctx) ? boysEvent('compact', { at, mode }) : ctx >= 95 && TB_CTX < 95 ? boysEvent('ctx95', { at, mode }) : ctx >= 85 && TB_CTX < 85 ? boysEvent('ctx85', { at, mode }) : []
    TB_CTX = ctx
    for (const t of evs) tbToast($, t)
  } else TB_CTX = ctx
  // NVIDIA phase 2A: a compaction (DLSS COMPACTION), 85% (VRAM_8GB) and 95% (THE 16-PIN PLUG), each when crossed going up.
  if (isNv()) {
    const k = nvContext(ctx)
    if (k) await nvSay($, k).catch(() => undefined)
  } else nvContext(ctx)
  // Invincible: the first time the context passes 95% Omni-Man drops in with his line.
  if (isInv() && ctx >= 95 && INV_CTX < 95) INV_FX = { kind: 'think', at: await $.clock.now().catch(() => Date.now()) }
  INV_CTX = ctx
  if (ctx < 95) er2Dismissed = false
  if (SKIN.id !== 'edgerunners-2') return
  if (ER2.mode === 'd' && ctx >= 95 && !er2Dismissed) await setEr2Mode($, 'capri', true)
  else if (ER2.mode === 'capri' && ER2.auto && ctx < 85) await setEr2Mode($, 'd', false)
}

// ---------------------------------------------------------------------------
// Language: the `language` option, else Claude Code's `language` setting, else the
// process locale; English when nothing says Hebrew or Russian.

type Lang = 'en' | 'ru' | 'he'

const STRINGS = {
  en: {
    pane: 'Mission Control',
    cost: 'Cost',
    tokens: 'Tokens',
    time: 'Time',
    collapse: 'Collapse',
    expand: 'Expand',
    running: 'Running',
    finished: 'Finished',
    planned: 'Planned',
    empty: 'No subagents yet.',
    round: 'round',
    failed: 'error',
    stopped: 'stopped',
    after: 'after',
    tokensWord: 'tokens',
    agentsCount: 'agents',
    isRunning: 'running',
    isFinished: 'finished',
    isPlanned: 'planned',
    opened: 'Mission Control opened.',
    closed: 'Mission Control closed.',
    done: 'Done',
    plan: 'Plan',
    design: 'Design',
    tasks: 'Tasks',
    review: 'Review',
    busy: 'running',
    idle: 'Idle',
    working: 'Working…',
    ctx: 'ctx',
    bgTitle: 'Background',
    bgKind: { shell: 'Shell', subagent: 'Agent', monitor: 'Monitor', workflow: 'Workflow', scheduled: 'Scheduled' },
    bgStatus: { running: 'running', pending: 'pending', repeats: 'repeats', once: 'once', released: 'released' },
    bgMore: 'more',
    bgBand: 'in the background',
    bgWait: 'Waiting',
    bgWaiting: (n: number): string => `Waiting on ${n} background ${n === 1 ? 'task' : 'tasks'}`,
    bgAgo: (min: number): string => (min < 1 ? 'updated just now' : min < 60 ? `updated ${min} min ago` : `updated ${Math.floor(min / 60)} h ago`),
    tier: { light: 'light', medium: 'medium', careful: 'careful', heavy: 'heavy', fable: 'fable', other: 'other' },
    effort: { low: 'low', medium: 'medium', high: 'high', xhigh: 'xhigh', max: 'max' },
    spend: {
      title: 'Spent',
      today: 'Today',
      week: 'This week',
      month: 'Month',
      custom: 'Custom',
      period: 'Period',
      from: 'From',
      to: 'To',
      reading: 'Reading history…',
      days: 'Days',
      tasks: 'Tasks',
      agents: 'Agents run',
      badDay: (v: string): string => `"${v}" is not a date. Write it as YYYY-MM-DD, e.g. 2026-10-01.`,
      months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
      short: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    },
  },
  ru: {
    pane: 'Центр управления',
    cost: 'Стоимость',
    tokens: 'Токены',
    time: 'Время',
    collapse: 'Свернуть',
    expand: 'Развернуть',
    running: 'Работают',
    finished: 'Завершены',
    planned: 'Запланированы',
    empty: 'Субагентов пока нет.',
    round: 'раунд',
    failed: 'ошибка',
    stopped: 'остановлен',
    after: 'после',
    tokensWord: 'токенов',
    agentsCount: 'агентов',
    isRunning: 'работает',
    isFinished: 'завершён',
    isPlanned: 'запланирована',
    opened: 'Центр управления открыт.',
    closed: 'Центр управления закрыт.',
    done: 'Готово',
    plan: 'План',
    design: 'Дизайн',
    tasks: 'Задачи',
    review: 'Ревью',
    busy: 'в работе',
    idle: 'Ожидание',
    working: 'Работает…',
    ctx: 'ctx',
    bgTitle: 'Фоновые задачи',
    bgKind: { shell: 'Шелл', subagent: 'Агент', monitor: 'Монитор', workflow: 'Процесс', scheduled: 'По расписанию' },
    bgStatus: { running: 'работает', pending: 'ожидает', repeats: 'повторяется', once: 'однажды', released: 'отпущена' },
    bgMore: 'ещё',
    bgBand: 'в фоне',
    bgWait: 'Ожидание',
    bgWaiting: (n: number): string => `Ждём фоновые задачи: ${n}`,
    bgAgo: (min: number): string => (min < 1 ? 'обновлено только что' : min < 60 ? `обновлено ${min} мин назад` : `обновлено ${Math.floor(min / 60)} ч назад`),
    tier: { light: 'light', medium: 'medium', careful: 'careful', heavy: 'heavy', fable: 'fable', other: 'other' },
    effort: { low: 'low', medium: 'medium', high: 'high', xhigh: 'xhigh', max: 'max' },
    spend: {
      title: 'Потрачено',
      today: 'Сегодня',
      week: 'Эта неделя',
      month: 'Месяц',
      custom: 'Свой период',
      period: 'Период',
      from: 'С',
      to: 'По',
      reading: 'Читаю историю…',
      days: 'Дней',
      tasks: 'Задачи',
      agents: 'Агенты',
      badDay: (v: string): string => `«${v}» — не дата. Пишите ГГГГ-ММ-ДД, например 2026-10-01.`,
      months: ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'],
      short: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
    },
  },
  he: {
    pane: 'מרכז בקרה',
    cost: 'עלות',
    tokens: 'טוקנים',
    time: 'זמן',
    collapse: 'כיווץ',
    expand: 'הרחבה',
    running: 'פועלים',
    finished: 'הסתיימו',
    planned: 'מתוכננים',
    empty: 'עדיין אין סוכנים.',
    round: 'סבב',
    failed: 'שגיאה',
    stopped: 'נעצר',
    after: 'אחרי',
    tokensWord: 'טוקנים',
    agentsCount: 'סוכנים',
    isRunning: 'פועל',
    isFinished: 'הסתיים',
    isPlanned: 'מתוכנן',
    opened: 'מרכז הבקרה נפתח.',
    closed: 'מרכז הבקרה נסגר.',
    done: 'הושלם',
    plan: 'תכנון',
    design: 'עיצוב',
    tasks: 'משימות',
    review: 'בדיקה',
    busy: 'בעבודה',
    idle: 'ממתין',
    working: 'עובד…',
    ctx: 'הקשר',
    bgTitle: 'ברקע',
    bgKind: { shell: 'מעטפת', subagent: 'סוכן', monitor: 'ניטור', workflow: 'תהליך', scheduled: 'מתוזמן' },
    bgStatus: { running: 'פועל', pending: 'ממתין', repeats: 'חוזר', once: 'פעם אחת', released: 'שוחרר' },
    bgMore: 'נוספים',
    bgBand: 'ברקע',
    bgWait: 'ממתין',
    bgWaiting: (n: number): string => `ממתין ל־${n} משימות רקע`,
    bgAgo: (min: number): string => (min < 1 ? 'עודכן עכשיו' : min < 60 ? `עודכן לפני ${min} דק׳` : `עודכן לפני ${Math.floor(min / 60)} שע׳`),
    tier: { light: 'קל', medium: 'בינוני', careful: 'זהיר', heavy: 'כבד', fable: 'פייבל', other: 'אחר' },
    effort: { low: 'נמוך', medium: 'בינוני', high: 'גבוה', xhigh: 'גבוה מאוד', max: 'מקסימלי' },
    spend: {
      title: 'הוצאה',
      today: 'היום',
      week: 'השבוע',
      month: 'חודש',
      custom: 'טווח אחר',
      period: 'תקופה',
      from: 'מ־',
      to: 'עד',
      reading: 'קורא היסטוריה…',
      days: 'ימים',
      tasks: 'משימות',
      agents: 'סוכנים',
      badDay: (v: string): string => `"${v}" אינו תאריך. כתבו YYYY-MM-DD, למשל 2026-10-01.`,
      months: ['ינואר', 'פברואר', 'מרץ', 'אפריל', 'מאי', 'יוני', 'יולי', 'אוגוסט', 'ספטמבר', 'אוקטובר', 'נובמבר', 'דצמבר'],
      short: ['ינו׳', 'פבר׳', 'מרץ', 'אפר׳', 'מאי', 'יוני', 'יולי', 'אוג׳', 'ספט׳', 'אוק׳', 'נוב׳', 'דצמ׳'],
    },
  },
} as const

// Module scope is fine here: session.start sets it again on every (re)load.
let lang: Lang = 'en'
const tr = () => STRINGS[lang]

// Hebrew draws every row mirrored: crab and title on the right, numbers on the left.
const isRtl = () => lang === 'he'

// Tier and effort words as shown; anything unknown shows as it came.
const tierWord = (tier: string): string => (tr().tier as Record<string, string>)[tier] ?? tier
const effortWord = (effort: string): string => (tr().effort as Record<string, string>)[effort] ?? effort

const isRussian = (v: unknown): boolean => typeof v === 'string' && /^(ru|russian|рус)/i.test(v.trim())
const isHebrew = (v: unknown): boolean => typeof v === 'string' && /^(he|iw|hebrew|עברית)/i.test(v.trim())
const langOf = (v: unknown): Lang => (isHebrew(v) ? 'he' : isRussian(v) ? 'ru' : 'en')

async function detectLang($: EngineInterface, option: unknown): Promise<Lang> {
  if (option === 'en' || option === 'ru' || option === 'he') return option
  try {
    const settings = (await $.settings.read()) as Record<string, unknown>
    if (typeof settings.language === 'string' && settings.language.trim()) return langOf(settings.language)
  } catch {
    // No settings: fall through to the locale.
  }
  const locale = (await $.env.get('LC_ALL')) || (await $.env.get('LC_MESSAGES')) || (await $.env.get('LANG'))
  if (locale) return langOf(locale)
  // An app opened from the macOS Dock sets no LANG, and the hooks runtime's Intl
  // always says en-US there: ask macOS for the first preferred language instead.
  if (await $.env.get('__CF_USER_TEXT_ENCODING')) {
    try {
      const { exitCode, stdout } = await $.process.run(['/usr/bin/defaults', 'read', '-g', 'AppleLanguages'], { timeoutMs: 3000 })
      const first = exitCode === 0 ? /[A-Za-z]{2,3}(?:[-_][A-Za-z0-9]+)*/.exec(stdout.replace(/^\s*\(/, ''))?.[0] : undefined
      if (first) return langOf(first)
    } catch {
      // No `defaults` (or not the CLI): fall through.
    }
  }
  // Windows and apps opened from the macOS Dock set no LANG: the runtime still knows.
  let system = ''
  try {
    system = Intl.DateTimeFormat().resolvedOptions().locale
  } catch {
    // No Intl: English.
  }
  return langOf(system)
}

const blank = (): Flow => ({
  title: 'mission-control',
  total: 0,
  done: 0,
  running: 0,
  phase: 'plan',
  isFinished: false,
  tasks: [],
})

const isNewFlow = (prev: Flow | null, input: ProgressInput): boolean =>
  !prev || prev.isFinished || (input.title !== undefined && clip(input.title.trim(), MAX_TITLE) !== prev.title)

// Only a known tier is kept: the name is later a key into the tier tables.
const tierName = (v: string): string => {
  const t = v.replace(/^mc-/, '').trim().toLowerCase()
  return TIERS.includes(t) ? t : ''
}

const cleanTasks = (tasks: ProgressInput['tasks']): PlannedTask[] | undefined =>
  tasks
    ?.filter(t => t.title?.trim())
    .slice(0, MAX_TASKS)
    .map(t => ({
      title: (t.title ?? '').trim(),
      tier: tierName(t.tier ?? ''),
      after: (t.after ?? []).filter(n => Number.isInteger(n) && n > 0).slice(0, MAX_AFTER),
      ...(cleanMin(t.minutes) ? { minutes: cleanMin(t.minutes) } : {}),
      ...(t.ultra === true ? { ultra: true } : {}),
      ...(typeof t.model === 'string' && familyOf(t.model) ? { model: t.model.trim().toLowerCase() } : {}),
      ...(effortOf(t.effort) ? { effort: effortOf(t.effort) } : {}),
      ...(typeof t.why === 'string' && t.why.trim() ? { why: clip(t.why.trim(), 80) } : {}),
    }))

const merge = (prev: Flow | null, input: ProgressInput): Flow => {
  // A new title means a new flow: never carry counters over from an earlier one.
  const base = isNewFlow(prev, input) || !prev ? blank() : { ...blank(), ...prev }
  const tasks = cleanTasks(input.tasks) ?? base.tasks
  const total = Math.min(MAX_TASKS, Math.max(0, Math.round(input.total ?? (input.tasks ? tasks.length : base.total))))
  const done = Math.min(total || Infinity, Math.max(0, Math.round(input.done ?? base.done)))
  const phase = input.phase && PHASES.includes(input.phase) ? input.phase : base.phase
  return {
    ...base,
    title: clip(input.title?.trim() || base.title, MAX_TITLE),
    total,
    done,
    phase: input.finished ? 'close' : phase,
    isFinished: input.finished === true,
    tasks,
    // Left out, the plan's budget keeps its last value, as every other field does.
    ...(cleanMin(input.minutes) ? { minutes: cleanMin(input.minutes) } : {}),
  }
}

const label = (f: Flow): string => {
  const s = tr()
  if (f.isFinished) return s.done
  if (f.phase === 'plan') return s.plan
  if (f.phase === 'design') return s.design
  const count = f.total ? `${f.done}/${f.total}` : `${f.running} ${s.busy}`
  return `${f.phase === 'review' ? s.review : s.tasks} ${count}`
}

const ratio = (f: Flow): number => (f.isFinished ? 1 : f.total ? f.done / f.total : 0)

// Deterministic noise so the dither does not shimmer between redraws.
const noise = (x: number, y: number): number => {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453
  return s - Math.floor(s)
}

// The whole row is one SVG: the desktop wraps sibling elements onto new lines,
// so title, bar, percent and the crab live in one drawing; only the count and
// the dismiss are Buttons beside it.
const H = 22
const BAR_H = 16
const CRAB_W = 26
// The crab's drawing grid is 30 units wide, props included.
const CRAB_BOX = 30
const CELL = 3
let FONT = "-apple-system,BlinkMacSystemFont,'SF Pro Text','Segoe UI',Ubuntu,Cantarell,'Noto Sans','Liberation Sans',sans-serif"

const xml = (s: string): string =>
  s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c] ?? c)

const clip = (s: string, max: number): string => (s.length > max ? s.slice(0, Math.max(1, max - 1)) + '…' : s)

// A coordinate to two decimals: 7.348837209302325 is 7.35 in the markup.
const r2 = (n: number): number => Math.round(n * 100) / 100

// Text drawn on a coloured fill: near-black on a light fill, white on a dark one,
// by the fill's relative luminance (WCAG). A colour it cannot read gets white.
const inkOn = (color: string): string => {
  const hex = /^#([0-9a-f]{3,8})$/i.exec(color.trim())?.[1] ?? ''
  const full = hex.length === 3 || hex.length === 4 ? [...hex.slice(0, 3)].map(ch => ch + ch).join('') : hex.slice(0, 6)
  if (full.length !== 6) return '#FFFFFF'
  const lin = (i: number) => {
    const v = parseInt(full.slice(i, i + 2), 16) / 255
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * lin(0) + 0.7152 * lin(2) + 0.0722 * lin(4) > 0.18 ? '#111111' : '#FFFFFF'
}

// CJK, fullwidth forms and emoji advance about 1em; at 0.56em a Chinese title was sized at half its width and the bar drew over it.
// 中日韩文字、全角标点和 emoji 约占 1em；按 0.56em 算时中文标题宽度被低估近一半，进度条会压到标题上。
const WIDE =
  /[\u1100-\u115F\u2E80-\u303E\u3041-\u33FF\u3400-\u4DBF\u4E00-\u9FFF\uA960-\uA97F\uAC00-\uD7A3\uF900-\uFAFF\uFE30-\uFE4F\uFF01-\uFF60\uFFE0-\uFFE6\u{1F300}-\u{1FAFF}\u{20000}-\u{3FFFD}]/u

// Rough advance of system UI text, in em; good enough to size the title's slot.
const charEm = (ch: string): number =>
  WIDE.test(ch) ? 1 : /[\s.,:;'|!il1()[\]]/.test(ch) ? 0.3 : /[A-ZА-ЯЁmwшщжюМШЩЖЮ@%]/.test(ch) ? 0.72 : 0.56

// U+FE0E (text presentation, after a glyph macOS would draw as an emoji) has no width.
const textWidth = (s: string, size: number): number => [...s].reduce((w, ch) => (ch === '\uFE0E' ? w : w + charEm(ch) * size), 0)

// Cuts `s` to fit `maxW` pixels, with an ellipsis when it had to cut.
/** `fitText` with a theme's own widths (its sans is wider than the shared guess). */
const sansClipTo = (w: (s: string, size: number, ls?: number, bold?: boolean) => number, s: string, size: number, max: number, bold = false): string => {
  if (w(s, size, 0, bold) <= max) return s
  const a = [...s]
  while (a.length && w(`${a.join('')}…`, size, 0, bold) > max) a.pop()
  return a.length ? `${a.join('').trimEnd()}…` : ''
}
const fitText = (s: string, size: number, maxW: number): string => {
  if (textWidth(s, size) <= maxW) return s
  let out = ''
  for (const ch of s) {
    if (textWidth(out + ch + '…', size) > maxW) break
    out += ch
  }
  return out + '…'
}

// With no flow reported the band still draws: an idle row whose pill says what Claude is doing.
const IDLE_TITLE = 'Claude'
const idleFlow = (): Flow => ({ ...blank(), title: IDLE_TITLE })

// `idleText` marks the idle row: the pill shows it, and there is no percent.
const RING = 26

// The crab leads the row; the ring at the end is the session's context fill.
const rowSvg = (f: Flow, W: number, isWorking: boolean, idleText?: string, ctxPct = 0): string => {
  // The title takes what it needs, up to 40% of the row; the bar takes the rest.
  const title = fitText(f.title, 13, Math.max(60, W * 0.4))
  const BAR_X = Math.round(CRAB_W + 8 + textWidth(title, 13) + 12)
  const BAR_W = Math.max(60, W - BAR_X - (idleText ? 12 : 46) - RING)
  const color = f.isFinished ? DONE : ACCENT
  const y0 = (H - BAR_H) / 2
  const fillW = Math.round(BAR_W * ratio(f))
  const runW = f.total ? Math.round((BAR_W * Math.min(f.total, f.done + f.running)) / f.total) : 0
  const dots: string[] = []
  // Positions are worked out left to right; right to left mirrors each box
  // inside the bar (`bx`) and across the row (`rx`). Text is never mirrored.
  const rtl = isRtl()
  const bx = (x: number, w: number): number => (rtl ? BAR_W - x - w : x)
  const rx = (x: number, w: number): number => (rtl ? W - x - w : x)

  // Dithered fill: sparse at the start, dense toward the head.
  const cols = Math.floor(fillW / CELL)
  const rows = Math.floor(BAR_H / CELL)
  for (let c = 0; c < cols; c++) {
    const density = 0.35 + 0.6 * Math.pow(c / Math.max(1, cols), 1.2)
    for (let r = 0; r < rows; r++) {
      if (noise(c, r) < density) dots.push(`<rect class="t${Math.floor(noise(r, c) * 4)}" x="${bx(c * CELL + 1, 2)}" y="${r * CELL + 1}" width="2" height="2"/>`)
    }
  }
  // Handed to workers, not yet accepted: a faint second layer.
  const faint: string[] = []
  for (let c = cols; c < Math.floor(runW / CELL); c++) {
    for (let r = 0; r < rows; r++) {
      if (noise(c + 7, r + 3) < 0.2) faint.push(`<rect class="t${Math.floor(noise(r + 5, c) * 4)}" x="${bx(c * CELL + 1, 1.7)}" y="${r * CELL + 1}" width="1.7" height="1.7"/>`)
    }
  }

  const ticks: string[] = []
  for (let i = 1; i < f.total; i++) {
    const x = Math.round((BAR_W * i) / f.total)
    if (x > fillW + 4) ticks.push(`<rect x="${bx(x, 1.5)}" y="${BAR_H / 2 - 4}" width="1.5" height="8" rx="0.75"/>`)
  }

  const text = idleText ?? label(f)
  const pillW = Math.round(18 + text.length * 6.6)
  const pillX = bx(Math.max(0, Math.min(BAR_W - pillW, fillW - pillW)), pillW)
  const percent = idleText ? '' : `${Math.round(ratio(f) * 100)}%`
  // `direction="rtl"` puts Hebrew words and numbers in reading order; `start` is then the right edge.
  const titleAt = rtl ? `x="${W - CRAB_W - 8}" direction="rtl" text-anchor="start"` : `x="${CRAB_W + 8}"`
  const percentAt = rtl ? `x="${RING + 6}" y="${H / 2 + 4.5}"` : `x="${W - RING - 6}" y="${H / 2 + 4.5}" text-anchor="end"`
  const ringX = rx(W - RING / 2, 0)
  const ringR = 9
  const arc = 2 * Math.PI * ringR
  const ringColor = gaugeColor(ctxPct)
  const crabW = CRAB_BOX * 0.8

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<style>
${SKIN.dark ? `.t{fill:${SKIN.colors.text}}.m{fill:${SKIN.colors.subtext}}.k{fill:${SKIN.colors.track}}.tk{fill:${SKIN.colors.line}}` : `.t{fill:#1f1f1f}.m{fill:#6e6e6a}.k{fill:#e4e4e2}.tk{fill:#b4b4b0}
@media (prefers-color-scheme: dark){.t{fill:#ececec}.m{fill:#9a9a9a}.k{fill:#2c2c2c}.tk{fill:#5a5a5a}}`}
/* Pixels twinkle in four out-of-phase groups; a finished bar settles to a slow glow. */
.t0,.t1,.t2,.t3{animation:tw ${f.isFinished ? 3.2 : 2.2}s ease-in-out infinite}
.t1{animation-duration:${f.isFinished ? 3.8 : 2.8}s;animation-delay:-.7s}.t2{animation-duration:${f.isFinished ? 4.4 : 1.9}s;animation-delay:-1.3s}.t3{animation-duration:${f.isFinished ? 3.5 : 3.3}s;animation-delay:-.4s}
@keyframes tw{0%,100%{opacity:1}50%{opacity:${f.isFinished ? 0.8 : 0.3}}}
@media (prefers-reduced-motion: reduce){.t0,.t1,.t2,.t3{animation:none}}
</style>
<defs><clipPath id="c"><rect x="0" y="0" width="${BAR_W}" height="${BAR_H}" rx="${BAR_H / 2}"/></clipPath></defs>
<text class="t" ${titleAt} y="${H / 2 + 4.5}" font-family="${FONT}" font-size="13" font-weight="500">${xml(title)}</text>
<g transform="translate(${rx(BAR_X, BAR_W)},${y0})">
<rect class="k" width="${BAR_W}" height="${BAR_H}" rx="${BAR_H / 2}"/>
<g clip-path="url(#c)">
<g fill="${color}">${dots.join('')}</g>
<g fill="${color}" opacity="0.45">${faint.join('')}</g>
<g class="tk">${ticks.join('')}</g>
</g>
<rect x="${pillX}" width="${pillW}" height="${BAR_H}" rx="${BAR_H / 2}" fill="${color}"/>
<text x="${pillX + pillW / 2}" y="${BAR_H / 2 + 4}" text-anchor="middle"${rtl ? ' direction="rtl"' : ''} font-family="${FONT}" font-size="11" font-weight="600" fill="${inkOn(color)}">${xml(text)}</text>
</g>
<text class="m" ${percentAt} font-family="${FONT}" font-size="12.5" font-variant-numeric="tabular-nums">${percent}</text>
${CRAB_CSS}${classicsCss(crab(rx(0, crabW), 0, 'boss', false, isWorking, 0.8, rtl))}${crab(rx(0, crabW), 0, 'boss', false, isWorking, 0.8, rtl)}
<circle cx="${ringX}" cy="${H / 2}" r="${ringR}" fill="none" stroke="#8a8a86" stroke-opacity=".28" stroke-width="2.6"/>
<circle cx="${ringX}" cy="${H / 2}" r="${ringR}" fill="none" stroke="${ringColor}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="${((arc * ctxPct) / 100).toFixed(1)} ${arc.toFixed(1)}" transform="rotate(-90 ${ringX} ${H / 2})"/>
<text x="${ringX}" y="${H / 2 + 2.8}" text-anchor="middle" fill="${ringColor}" font-family="${FONT}" font-size="7.5" font-weight="700">${ctxPct}</text>
</svg>`
}

const barText = (f: Flow, width: number): string => {
  const filled = Math.round(width * ratio(f))
  return '█'.repeat(filled) + '░'.repeat(Math.max(0, width - filled))
}

// ---------------------------------------------------------------------------
// Agents panel: every subagent of the session, plus the tasks the flow planned.

const TIER_COLOR: Record<string, string> = {
  fable: '#7F77DD',
  heavy: '#D85A30',
  careful: '#BA7517',
  medium: '#378ADD',
  light: '#1D9E75',
  other: '#888780',
}

// What each worker tier runs on, for planned tasks that have no run yet.
const colorOf = (tier: string): string => TIER_COLOR[tier] ?? '#888780'

// One map (TIER_PICK in hooks/staffing-brain.ts) for the pane, the mc-* workers and the Staffing brain.
const TIER_MODEL: Record<string, [model: string, effort: string]> = Object.fromEntries(Object.entries(TIER_PICK).map(([t, p]) => [t, [familyWord(p.model), p.effort]]))

// A planned task's "Opus · high" in the panel's language: the Manager's pick when the plan gives one, else its tier's ('' for an unknown tier).
// With the Staffing brain on, a Fable the person did not name shows as the Opus it will run on.
const plannedModel = (p: Pick<PlannedTask, 'tier' | 'model' | 'effort'>): string => {
  const [tModel = '', tEffort = ''] = TIER_MODEL[p.tier] ?? []
  const fam = familyOf(p.model ?? '') ?? familyOf(tModel)
  const shown = fam === 'fable' && brainOn && !asksForFable(lastAsked) ? 'opus' : fam
  return [shown ? familyWord(shown) : tModel, effortWord(p.effort ?? tEffort)].filter(Boolean).join(' · ')
}

// The effort a run works at: what its requests carried, else (an Ultra agent before its
// first request) the max it will ask for, else its tier's, else the default.
const runEffort = (a: AgentRun): string => a.effort ?? (a.isUltra ? 'max' : TIER_MODEL[tierOf(a.type)]?.[1]) ?? 'default'
// The effort as read: "high", or "max + Ultra" for an Ultra agent.
const effortLabel = (effort: string, isUltra = false): string => `${effortWord(effort)}${isUltra ? ' + Ultra' : ''}`

// "Opus 5.5 · effort low" for a run; "· effort max + Ultra" for an Ultra one.
const runModel = (a: AgentRun): string => `${modelName(a.model)} · effort ${effortLabel(runEffort(a), a.isUltra)}${a.isUltra && a.isUltraByManager ? " (Manager's call)" : ''}`

// USD per million tokens: input, output, cache read, cache write. The first row that
// matches a model id wins, so a release sits above its family. Anthropic's list prices
// as of 2026-10-06; Bedrock and Vertex bill their own rates, so there it is a guide.
// The engine reports tokens, not money, so the panel's cost is an estimate. A cache write
// is 1.25x input for the 5-minute lifetime (most sub-agents) and 2x for the 1-hour one (the
// main chat). Where the usage splits the writes by lifetime each is priced at its own rate;
// with only the aggregate count, every write is priced at the 1-hour rate, as before.
type Price = [input: number, output: number, cacheRead: number, cacheWrite: number]

const PRICES: [RegExp, Price][] = [
  [/(fable|mythos)-5-1/, [10, 50, 0.25, 20]],
  [/fable|mythos/, [10, 50, 1, 20]],
  [/opus-5-5/, [4, 20, 0.2, 8]],
  [/opus/, [5, 25, 0.5, 10]],
  [/sonnet-5-5/, [2, 10, 0.2, 4]],
  [/sonnet-5/, [2, 10, 0.2, 4]],
  [/sonnet/, [3, 15, 0.3, 6]],
  [/haiku-5-5/, [0.1, 0.5, 0.01, 0.2]],
  [/haiku/, [1, 5, 0.1, 2]],
]

// Haiku 5.5 is priced by prompt length: a request whose prompt (input, cache reads and
// cache writes together) is over 100,000 tokens pays these prices instead.
const HAIKU_LONG_PROMPT = 100_000
const HAIKU_LONG: Price = [0.5, 2.5, 0.05, 1]

type Usage = {
  input_tokens: number
  output_tokens: number
  cache_read_input_tokens: number
  cache_creation_input_tokens: number
  /** Cache writes by lifetime, where the engine reports them: 5-minute and 1-hour. */
  cache_creation?: { ephemeral_5m_input_tokens?: number; ephemeral_1h_input_tokens?: number }
}

// A model id with no family in it (a Bedrock application inference profile ARN, a
// gateway's own name) prices as the model it stands for: one the person mapped with
// `/tokens model`, else the family whose ANTHROPIC_DEFAULT_*_MODEL names it.
const FAMILY_LATEST: Record<string, string> = { fable: 'claude-fable-5-1', opus: 'claude-opus-5-5', sonnet: 'claude-sonnet-5-5', haiku: 'claude-haiku-5-5' }
const MODEL_KEY = 'modelAliases'
let modelAliases: Record<string, string> = {}
const hasFamily = (id: string): boolean => /fable|mythos|opus|sonnet|haiku/i.test(id)
const resolveModel = (model: string): string => (hasFamily(model) ? model : (modelAliases[model.toLowerCase()] ?? model))

// The person's own map first; the env's defaults fill in only ids it does not name.
async function loadModelAliases($: EngineInterface): Promise<void> {
  const kept = (await $.store.get(MODEL_KEY).catch(() => undefined)) as Record<string, string> | undefined
  const fromEnv: Record<string, string> = {}
  const pairs: [string | undefined, string][] = [
    [await $.env.get('ANTHROPIC_DEFAULT_OPUS_MODEL').catch(() => undefined), 'opus'],
    [await $.env.get('ANTHROPIC_DEFAULT_SONNET_MODEL').catch(() => undefined), 'sonnet'],
    [await $.env.get('ANTHROPIC_DEFAULT_HAIKU_MODEL').catch(() => undefined), 'haiku'],
    [await $.env.get('ANTHROPIC_SMALL_FAST_MODEL').catch(() => undefined), 'haiku'],
  ]
  for (const [id, family] of pairs) if (id && !hasFamily(id)) fromEnv[id.toLowerCase()] = FAMILY_LATEST[family] as string
  modelAliases = { ...fromEnv, ...(kept && typeof kept === 'object' ? kept : {}) }
}

// Smart staffing: an agent launched with no model chosen gets the cheapest model and
// effort its job needs. Reading goes to Haiku, routine edits to Sonnet, hard calls keep
// the session's model at high effort. Off unless `/tokens staffing on`.
type Staff = { model?: string; effort: 'low' | 'medium' | 'high'; why: string }
const STAFF_KEY = 'smartStaffing'
let smartStaffing = false
// Staffing brain: each worker's model and effort, picked by the Manager, with the person's
// own words first (hooks/staffing-brain.ts). On unless the person turns it off
// (`/tokens brain off`). A model it changes or fills in goes in the same savings ledger.
let brainOn = true
let brainCount = 0 // agents the brain staffed this session
let lastAsked = '' // the person's latest typed prompt: where a named model or effort is read from
// The pick made as the Agent tool was called, kept for its spawn: by tool_use_id, else by description.
const brainPicks = new Map<string, KeptPick>()
const staffEffort = new Map<string, string>() // the effort a staffed agent asks for: Smart staffing's or the Staffing brain's
// What Smart staffing saved: a staffed agent's requests priced at the model it would have
// run on (the session's) less the model it ran on. Effort's savings are not counted.
const STAFF_SAVED_KEY = 'staffSavedUsd'
const staffBaseline = new Map<string, string>()
let staffSaved = { session: 0, total: 0 }
const savedWord = (usd: number): string => (usd >= 0 ? `saved ≈${fmtCost(usd)}` : `cost ≈${fmtCost(-usd)} more`)
const staffSavedText = (): string =>
  staffSaved.session === 0 && staffSaved.total === 0 ? '' : ` · ${savedWord(staffSaved.session)} this session, ${savedWord(staffSaved.total).replace(/^(saved|cost) /, '')} in all`
// First run: the money savers that spend money or move work to other models stay off, so
// the person is told once that they exist.
const OFFER_KEY = 'saversOffered'
// Per-agent Ultra: the role rules (kept in the store) and the mode for a plan's approval.
let ultraRules: string[] = []
let oneShotMode: OneShot = 'ask'
let ultraBy: UltraBy = 'me' // who decides Ultra: the person, or the Manager per task
let ultraToastFor = '' // the plan the "Manager put N of M on Ultra" toast was shown for
const ultraFlag = new Map<string, boolean>() // matched a rule at spawn
const ultraExplicit = new Map<string, boolean>() // the card's ⚡ button, which beats the rule
const staffFor = (type: string, description: string): Staff | null => {
  const text = `${type} ${description}`.toLowerCase()
  if (type === 'Explore' || /\b(read|reads|research|explore|search|find|scan|look up|summari[sz]e|inventory|list|lore|survey)\b/.test(text)) return { model: 'haiku', effort: 'low', why: 'reading' }
  if (/\b(security|architect|architecture|design|plan|planner|review|reviewer|debug|refactor|audit|verify|judge|migrate)\b/.test(text)) return { effort: 'high', why: 'a hard call' }
  if (/\b(test|tests|tester|write|writer|edit|fix|implement|build|engineer|doc|docs|readme|copy|rename|format)\b/.test(text)) return { model: 'sonnet', effort: 'medium', why: 'routine work' }
  return null
}

// The Staffing brain's pick for one Agent call: the person's latest prompt, the call, the
// plan task it matches, then the tier and Smart staffing's read to fill in. A mc-* worker's
// tier is the Manager's own pick: its definition's model stands for the call's, and only the
// person's word, the plan task's own effort and the Fable rule change it.
type BrainCall = { model?: string; effort?: string; type: string; description: string }
const workerModel = (type: string): string | undefined => (isWorker(type) ? TIER_MODEL[tierOf(type)]?.[0]?.toLowerCase() : undefined)
async function brainFor($: EngineInterface, c: BrainCall): Promise<BrainPick> {
  const f = await read($, flow).catch(() => null)
  const task = planTaskFor(f && !f.isFinished ? f : null, c.description)
  if (isWorker(c.type)) return brainPick({ prompt: lastAsked, model: c.model ?? workerModel(c.type), effort: c.effort, task: task ? { effort: task.effort, why: task.why } : undefined, staff: null })
  // The last fill-in is one the person turned on: Smart staffing's read, else Autopilot's Haiku for a read-only explorer.
  const isPiloted = !smartStaffing && c.type === 'Explore' && (await read($, watch).catch(() => null))?.autopilot === true
  const staff = smartStaffing ? staffFor(c.type, c.description) : isPiloted ? { model: 'haiku', why: 'autopilot: read-only explorer' } : null
  return brainPick({ prompt: lastAsked, model: c.model, effort: c.effort, task, staff })
}
type KeptPick = { pick: BrainPick; given: { model?: string; effort?: string } }
const brainKey = (id: string | undefined, description: string): string[] => [...(id ? [`id:${id}`] : []), `d:${norm(description)}`]
// The pick the Agent call made, taken once by its spawn.
const takeBrainPick = (id: string | undefined, description: string): KeptPick | undefined => {
  const keys = brainKey(id, description)
  const kept = keys.map(k => brainPicks.get(k)).find(Boolean)
  if (kept) for (const k of brainKey(undefined, description).concat(keys)) brainPicks.delete(k)
  return kept
}

const priceOf = (model: string, prompt: number): Price => {
  const id = resolveModel(model).toLowerCase()
  if (prompt > HAIKU_LONG_PROMPT && /haiku-5-5/.test(id)) return HAIKU_LONG
  return PRICES.find(([re]) => re.test(id))?.[1] ?? [4, 20, 0.2, 8]
}

// `isRequest` says the usage is one model request, which is what a prompt-length price
// is set by; a turn's sum is priced at the model's ordinary prices.
const costOf = (model: string, u: Usage, isRequest: boolean): number => {
  const written = Math.max(0, u.cache_creation_input_tokens || 0)
  const [five, hour] = [u.cache_creation?.ephemeral_5m_input_tokens, u.cache_creation?.ephemeral_1h_input_tokens]
  // Split writes: 5-minute ones at 1.25x input; the 1-hour ones, and any of the aggregate
  // the split does not account for, at the 1-hour rate. Only the aggregate: all 1-hour.
  const w5 = typeof five === 'number' || typeof hour === 'number' ? Math.min(Math.max(0, five || 0), written || Infinity) : 0
  const w1 = typeof five === 'number' || typeof hour === 'number' ? Math.max(Math.max(0, hour || 0), written - w5) : written
  const prompt = isRequest ? (u.input_tokens || 0) + (u.cache_read_input_tokens || 0) + Math.max(written, w5 + w1) : 0
  const [i, o, r, w] = priceOf(model, prompt)
  return ((u.input_tokens || 0) * i + (u.output_tokens || 0) * o + (u.cache_read_input_tokens || 0) * r + w5 * i * 1.25 + w1 * w) / 1e6
}

// The spend card reads Claude Code's own transcripts (hooks/spend.ts) and prices each
// message as the panel prices one request.
const spendIo: SpendIo = {
  price: (r: SpendRecord) =>
    costOf(r.model, {
      input_tokens: r.input,
      output_tokens: r.output,
      cache_read_input_tokens: r.cacheRead,
      cache_creation_input_tokens: r.cacheWrite,
      // A transcript that splits its writes by lifetime; an older one has the aggregate alone.
      ...(r.cacheWrite5m || r.cacheWrite1h ? { cache_creation: { ephemeral_5m_input_tokens: r.cacheWrite5m ?? 0, ephemeral_1h_input_tokens: r.cacheWrite1h ?? 0 } } : {}),
    }, true),
  badDay: v => tr().spend.badDay(v),
}
// Claude Code's configuration folder (CLAUDE_CONFIG_DIR, else ~/.claude) and the home folder.
async function spendDirs($: EngineInterface): Promise<SpendDirs> {
  const trim = (v: string | undefined): string => (v ?? '').trim().replace(/[\\/]+$/, '')
  const custom = trim(await $.env.get('CLAUDE_CONFIG_DIR').catch(() => undefined))
  const home = trim((await $.env.get('HOME').catch(() => undefined)) || (await $.env.get('USERPROFILE').catch(() => undefined)))
  return { config: custom || (home ? `${home}/.claude` : ''), home }
}

// Haiku 4.5 and the Claude 3 models have a 200K window; the rest, Haiku 5.5 included, 1M.
const windowOf = (model: string): number => (/haiku-4|claude-3/i.test(model) ? 200_000 : 1_000_000)

// `mc-careful`, or `<plugin>:mc-careful` when the agents ship in a plugin.
// A Mission Control worker: one of the four tiers, bare or under a plugin's name.
const isWorker = (type: string): boolean => /^(?:[^:]+:)?mc-(?:fable|light|medium|careful|heavy)$/.test(type)

const tierOf = (type: string): string => {
  const bare = type.replace(/^[^:]*:/, '')
  const t = bare.replace(/^mc-/, '').toLowerCase()
  return Object.hasOwn(TIER_COLOR, t) && bare.startsWith('mc-') ? t : 'other'
}

const modelName = (raw: string): string => {
  const id = resolveModel(raw)
  const m = /(fable|mythos|opus|sonnet|haiku)-(\d+)(?:-(\d{1,2})(?!\d))?/i.exec(id)
  const [, family = '', major = '', minor] = m ?? []
  if (!family) return id.replace(/^claude-/, '').replace(/\[.*\]$/, '') || '—'
  return `${family.charAt(0).toUpperCase()}${family.slice(1).toLowerCase()} ${major}${minor ? '.' + minor : ''}`
}

const norm = (s: string): string => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim()

const fmtTokens = (n: number): string =>
  n >= 1e9 ? `${(n / 1e9).toFixed(2)}B` : n >= 1e6 ? `${(n / 1e6).toFixed(1)}M` : n >= 1e3 ? `${Math.round(n / 1e3)}k` : `${Math.round(n)}`

// The easter eggs' flavour: the cyberpunk skins' casts have them, the rest none.
// The themed skins (The Mentalist, Breaking Bad and their hidden ones) have eggs of their
// own, in themes.ts: `themeOf()` is the worn skin's entry. The cyberpunk visuals (Breach,
// MaxTac, Sandevistan, skyline, glitch, eddies) are `cyberOf()` only.
const eggOf = (): Egg | undefined => (SKIN.cast === 'runners' || SKIN.cast === 'netrun' || SKIN.cast === 'corpo' || SKIN.cast === 'samurai' || themeKeyOf(SKIN.cast) ? (SKIN.cast as Egg) : undefined)
const themeOf = (): ThemeEggs | undefined => {
  const k = themeKeyOf(SKIN.cast)
  return k ? THEMES[k] : undefined
}
const cyberOf = (): CyberEgg | undefined => {
  const e = eggOf()
  return e && !themeKeyOf(e) ? (e as CyberEgg) : undefined
}

// The money a cost is shown in. Costs are counted in US dollars and converted at an
// approximate rate (each one can be set with `/missioncontrol currency <code> <rate>`).
// US dollars until another is picked; Auto shows dollars, or Night City's eddies (€$,
// one to the dollar) on the cyberpunk skins.
type Currency = { code: string; symbol: string; rate: number; decimals: number }
const CURRENCIES: Currency[] = [
  { code: 'AUTO', symbol: '', rate: 1, decimals: 2 },
  { code: 'USD', symbol: '$', rate: 1, decimals: 2 },
  { code: 'EDDIES', symbol: '€$', rate: 1, decimals: 2 },
  { code: 'EUR', symbol: '€', rate: 0.92, decimals: 2 },
  { code: 'GBP', symbol: '£', rate: 0.79, decimals: 2 },
  { code: 'JPY', symbol: '¥', rate: 150, decimals: 0 },
  { code: 'MYR', symbol: 'RM', rate: 4.4, decimals: 2 },
  { code: 'SGD', symbol: 'S$', rate: 1.34, decimals: 2 },
]
let CURRENCY: Currency = CURRENCIES[1] as Currency
const currencyOf = (code: string, rate?: number): Currency => {
  const base = CURRENCIES.find(c => c.code === code.toUpperCase()) ?? (CURRENCIES[1] as Currency)
  return rate && rate > 0 && base.code !== 'AUTO' ? { ...base, rate } : base
}
const currencyLabel = (c: Currency): string => (c.code === 'AUTO' ? 'Auto ($, or €$ on cyberpunk skins)' : `${c.code} ${c.symbol}${c.rate !== 1 ? ` (≈${c.rate} per $)` : ''}`)
// The currency list, built the same on every draw so an open dropdown keeps its options.
const currencyOptions = () => CURRENCIES.map(c => ({ value: c.code, label: currencyLabel(c.code === CURRENCY.code ? CURRENCY : c) }))

const fmtCost = (usd: number): string => {
  const c = CURRENCY.code === 'AUTO' ? (cyberOf() ? (CURRENCIES[2] as Currency) : (CURRENCIES[1] as Currency)) : CURRENCY
  const v = usd * c.rate
  return `${c.symbol}${c.decimals === 0 ? Math.round(v).toLocaleString('en-US') : v < 10 ? v.toFixed(2) : v < 10_000 ? v.toFixed(1) : Math.round(v).toLocaleString('en-US')}`
}

const fmtTime = (ms: number): string => {
  const s = Math.max(0, Math.round(ms / 1000))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const ss = String(s % 60).padStart(2, '0')
  return h ? `${h}:${String(m).padStart(2, '0')}:${ss}` : `${m}:${ss}`
}

const elapsed = (a: AgentRun, at: number): number => (a.endedAt ?? Math.max(at, a.startedAt)) - a.startedAt

type Planned = PlannedTask & { n: number }

const plannedOf = (f: Flow | null, list: AgentRun[]): Planned[] => {
  if (!f || f.isFinished) return []
  const started = new Set(list.map(a => norm(a.description)))
  return (f.tasks ?? []).map((t, i) => ({ ...t, n: i + 1 })).filter(t => !started.has(norm(t.title)))
}

const totals = (list: AgentRun[], at: number) => {
  const cost = list.reduce((s, a) => s + a.costUsd, 0)
  const tokens = list.reduce((s, a) => s + a.tokens, 0)
  const start = Math.min(...list.map(a => a.startedAt))
  const end = Math.max(...list.map(a => a.endedAt ?? Math.max(at, a.startedAt)))
  return { cost, tokens, time: list.length ? end - start : 0 }
}

// --- desktop drawings: each row is one SVG, as the band above the prompt is.

// The pane's text and surface classes: a dark-only skin paints its own colours;
// the classic follows the system scheme.
const paneCss = (k: Skin): string => {
  const c = k.colors
  // A skin with trim edges its plain cards in the ink (a card that sets its own stroke keeps it).
  const edge = k.trim ? `.tile:not([stroke]){stroke:${k.trim.ink};stroke-width:2}` : ''
  const dark = `.t{fill:${c.text}}.s{fill:${c.subtext}}.m{fill:${c.muted}}.k{fill:${c.track}}.ln{stroke:${c.line}}.tile{fill:${c.tile}}${edge}.tr{stroke:${c.text}}.ac{fill:${c.accent}}`
  // On a light background the classic violet (and Default's grey) is too faint to
  // read as text: light mode writes it darker.
  const lightAccent = k.id === CRAB_SKIN.id ? '#5B57D6' : k.id === DEFAULT_SKIN.id ? '#6e6e6a' : c.accent
  const scheme = k.dark
    ? dark
    : `.t{fill:#1f1f1f}.s{fill:#6b6b68}.m{fill:#6e6e6a}.k{fill:#ecebe8}.ln{stroke:#e4e4e1}.tile{fill:#f4f3f0}.tr{stroke:#1f1f1f}.ac{fill:${lightAccent}}
@media (prefers-color-scheme: dark){${dark}}`
  const glitch = k.effects.glitch
    ? `.gl{animation:gl 3.6s steps(1) infinite}@keyframes gl{0%,90%,100%{transform:none}91%{transform:translate(2px,-1px)}93%{transform:translate(-2px,1px)}95%{transform:translate(1px,0)}}`
    : ''
  return `<style>
${scheme}
.live{animation:p 1.6s ease-in-out infinite}@keyframes p{50%{opacity:.3}}
${glitch}
.still{display:none}
@media (prefers-reduced-motion: reduce){.live,.gl{animation:none}.smil{display:none}.still{display:inline}}
</style>`
}
let PANE_CSS = paneCss(CRAB_SKIN)

// Pixel Clawd from DockCrab (Clawdy): a 24×18 crab on a 30×28 grid, one costume per tier.
// The body keeps the brand clay; the tier's color lives in the costume's accent.
const CLAY = '#D97757'
const INK = '#1F1E1D'

// `cls` puts a pixel in a named group: `bd` (the default) is the body and its
// costume, `la`/`lb` the leg pairs, anything else a prop with its own motion.
type Fill = (x: number, y: number, w: number, h: number, c: string, cls?: string) => void

const stamp = (f: Fill, x: number, y: number, rows: string[], map: Record<string, string>, cls?: string): void =>
  rows.forEach((row, dy) => [...row].forEach((ch, dx) => map[ch] && f(x + dx, y + dy, 1, 1, map[ch] ?? '', cls)))

// `armCls` lets a raised claw travel with the prop it holds.
const crabBody = (f: Fill, armFront = 0, armCls?: string): void => {
  f(7, 10, 16, 12, CLAY)
  f(3, 14, 4, 4, CLAY)
  f(23, 14 + armFront, 4, 4, CLAY, armCls)
  f(9, 12, 2, 2, INK, 'ey')
  f(19, 12, 2, 2, INK, 'ey')
  f(7, 22, 2, 4, CLAY, 'la')
  f(17, 22, 2, 4, CLAY, 'la')
  f(11, 22, 2, 4, CLAY, 'lb')
  f(21, 22, 2, 4, CLAY, 'lb')
}

// Pure CSS, run by the compositor: no redraws. Periods divide one second, so the
// once-a-second redraw of a running row restarts them in phase. Every crab walks;
// each costume adds its prop's own motion on top.
const CRAB_CSS = `<style>
${CAST_CSS}.cr .bd{animation:cbreathe 2.6s steps(1) infinite}.cr .ey{transform-box:fill-box;transform-origin:50% 100%;animation:cblink 7.3s steps(1) infinite}
.c-heavy .ey,.c-writer .ey,.c-banker .ey{animation-duration:8.6s}.c-careful .ey,.c-light .ey,.c-explore .ey{animation-duration:6.1s}
.run .la{animation:st .5s steps(1) infinite}.run .lb{animation:st .5s steps(1) infinite -.25s}
.run .bd{animation:bob .5s steps(1) infinite -.125s}
.run g{transform-box:fill-box}
@keyframes st{50%{transform:translateY(-1px)}}@keyframes bob{50%{transform:translateY(1px)}}
.c-fable.run{animation:float 1s ease-in-out infinite}
.c-fable.run .la,.c-fable.run .lb,.c-fable.run .bd{animation:none}
.c-fable.run .ant{animation:blink 1s steps(1) infinite}
.c-fable.run .star{animation:blink .5s steps(1) infinite -.25s}
@keyframes float{50%{transform:translateY(-2px)}}@keyframes blink{50%{opacity:.15}}
.c-heavy.run .it{animation:scan 1s steps(1) infinite}
.c-heavy.run .gl{animation:blink 1s steps(1) infinite -.5s}
@keyframes scan{25%{transform:translate(-1px,1px)}50%{transform:translate(-2px,2px)}75%{transform:translate(-1px,1px)}}
.c-careful.run .it{transform-origin:100% 100%;animation:twist .5s ease-in-out infinite}
@keyframes twist{50%{transform:rotate(-35deg)}}
.c-medium.run .pan{transform-origin:0 50%;animation:tilt 1s ease-in-out infinite}
.c-medium.run .egg{animation:flip 1s ease-in-out infinite}
@keyframes tilt{20%,40%{transform:rotate(-12deg)}}@keyframes flip{30%{transform:translateY(-5px) scaleY(-1)}60%{transform:translateY(0)}}
.c-light.run .la{animation-duration:.25s}.c-light.run .lb{animation-duration:.25s;animation-delay:-.125s}
.c-light.run .flag{transform-origin:0 50%;animation:wave .25s steps(1) infinite}
@keyframes wave{50%{transform:skewY(-12deg) scaleX(.85)}}
.c-explore.run .it{transform-origin:50% 100%;animation:fence .5s ease-in-out infinite}
@keyframes fence{50%{transform:rotate(25deg)}}
.c-artist.run .it{transform-origin:100% 100%;animation:paint .6s ease-in-out infinite}
@keyframes paint{50%{transform:rotate(-22deg) translateY(1px)}}
.c-writer.run .it{animation:scribble .4s steps(2) infinite}
.c-banker.run .it{animation:flipcoin .8s steps(2) infinite}
@keyframes flipcoin{50%{transform:translateY(-3px) scaleX(.4)}}
.dance{transform-box:fill-box;transform-origin:50% 100%;animation:hop .45s ease-in-out infinite}
@keyframes hop{25%{transform:translateY(-5px) rotate(-8deg)}75%{transform:translateY(-5px) rotate(8deg)}}
@keyframes scribble{50%{transform:translate(-1px,1px)}}
@media (prefers-reduced-motion: reduce){.run,.run g,.dance,.cr .bd,.cr .ey{animation:none!important}}
</style>`
// The plain skins' reactions (classics.ts), only in a drawing that uses them: keyframes are never compacted away.
const classicsCss = (body: string): string => `${body.includes('class="cr ') ? '<style>@keyframes cblink{97.7%{transform:scaleY(.5)}}</style>' : ''}${/class="cl-/.test(body) ? `<style>${CL_CSS}</style>` : ''}${body.includes('class="cka"') ? `<style>${CLACK_CSS}</style>` : ''}`

const COSTUMES: Record<string, (f: Fill, t: string) => void> = {
  // Fable: astronaut in a glass dome; floats instead of walking, the antenna and the star blink.
  fable: (f, t) => {
    crabBody(f)
    f(6, 7, 18, 1, '#E6E8EE'); f(5, 8, 1, 14, '#E6E8EE'); f(24, 8, 1, 14, '#E6E8EE'); f(6, 22, 18, 1, '#C9CCD2')
    f(6, 8, 18, 14, 'rgba(169,214,245,.32)'); f(8, 9, 2, 1, '#fff'); f(8, 10, 1, 2, '#fff')
    f(14, 4, 2, 3, '#C9CCD2'); f(14, 2, 2, 2, t, 'ant'); f(13, 18, 4, 2, t)
    f(27, 3, 1, 3, '#F5C542', 'star'); f(26, 4, 3, 1, '#F5C542', 'star')
  },
  // Heavy: detective with a deerstalker; the magnifier sweeps and glints.
  heavy: (f, t) => {
    crabBody(f, -4, 'it')
    stamp(f, 6, 3, ['......bbbbbb......', '....bbcbbcbbbb....', '...bbbbbbbbbbbb...', '..bcbbcbbcbbcbbb..', '.bbbbbbbbbbbbbbbb.', 'dddddddddddddddddd'], { b: '#7A4A26', c: '#A0703F', d: '#5A3519' })
    f(6, 9, 18, 1, t)
    stamp(f, 23, 1, ['.kkk.', 'k...k', 'k...k', 'k...k', '.kkk.'], { k: '#3A3A3C' }, 'it')
    f(24, 2, 3, 3, 'rgba(169,214,245,.7)', 'it'); f(25, 6, 1, 4, '#7A4A26', 'it'); f(24, 2, 1, 1, '#fff', 'gl')
  },
  // Careful: engineer in a hard hat; the wrench turns a bolt.
  careful: (f, t) => {
    crabBody(f)
    stamp(f, 6, 4, ['.....yyyyyyyy.....', '...yyyyyhhyyyyy...', '..yyyyyyhhyyyyyy..', '..yyyyyyhhyyyyyy..', '.yyyyyyyhhyyyyyyy.', 'dddddddddddddddddd'], { y: '#F5C542', h: '#FBE08A', d: '#C99A1E' })
    f(13, 5, 4, 2, t)
    stamp(f, 0, 10, ['.s.s', 'sss.', '.s..', '.s..'], { s: '#8E929A' }, 'it')
  },
  // Medium: chef, the toque traced from DockCrab's Sprites.chefHat; tosses the omelette.
  medium: (f, t) => {
    crabBody(f, -4, 'pan')
    stamp(f, 6, 0, ['........lll.......', '.......lllll......', '.wwwwgwwwwwwgwwwww', 'wwwwwwwwwwwwwwwwww', 'wwwwwwwwwwwwwwwwww', 'wwwwwgwwwwwggwwwww', '.wwwwgwwwwwggwwwww', '.dddbbbbbbbbbbbbb.', '.dddbbbbbbbbbbbbb.', '.dddbbbbbbbbbbbbb.'], { w: '#F4F3EE', l: '#F7F6F2', g: '#D2D1C8', b: t, d: '#B45F43' })
    f(22, 8, 7, 2, '#4A4A48', 'pan'); f(26, 10, 1, 1, '#4A4A48', 'pan'); f(24, 7, 3, 1, '#F5B731', 'egg')
  },
  // Light: racer in a helmet; runs at double pace, the checkered flag flutters.
  light: (f, t) => {
    crabBody(f, -4)
    stamp(f, 6, 5, ['....rrrrrrrrrr....', '..rrrrrrwwrrrrrr..', '.rrrrrrrwwrrrrrrr.', '.rrrrrrrwwrrrrrrr.', '.rrrrrrrwwrrrrrrr.', '.kkkkkkkkkkkkkkkkr'], { r: t, w: '#F8F6F1', k: INK })
    f(25, 1, 1, 9, '#8E929A')
    stamp(f, 26, 1, ['wkwk', 'kwkw', 'wkwk'], { w: '#F8F6F1', k: INK }, 'flag')
  },
  // Explore: pirate scouting the code; the cutlass fences.
  explore: f => {
    crabBody(f)
    stamp(f, 5, 3, ['.kk..............kk.', '.kkk....kkkk....kkk.', '..kkkkkkkwwkkkkkkk..', '..kkkkkkkkkkkkkkkk..', '.gggggggggggggggggg.'], { k: '#55514C', w: '#F8F6F1', g: '#F5C542' })
    f(7, 11, 11, 1, INK); f(18, 11, 4, 3, INK)
    f(27, 6, 1, 9, '#C9CCD2', 'it'); f(26, 15, 3, 1, '#7A4A26', 'it')
  },
  // Artist: a tilted beret; the brush in the raised claw paints.
  artist: f => {
    crabBody(f, -4, 'it')
    stamp(f, 7, 5, ['....rrrrrrr.....', '..rrrrrrrrrrr...', '.rrrrrrrrrrrrr..', 'rrrrrrrrrrrrrrr.', '.......k........'], { r: '#C2415A', k: '#7A2236' })
    f(25, 3, 1, 8, '#8B5A2B', 'it'); f(24, 1, 3, 3, '#F5C542', 'it'); f(24, 0, 3, 1, '#5EC8D8', 'it')
  },
  // Writer: round glasses; the quill scribbles.
  writer: f => {
    crabBody(f, -4, 'it')
    f(8, 11, 4, 3, '#2B2B2B'); f(18, 11, 4, 3, '#2B2B2B'); f(12, 12, 6, 1, '#2B2B2B'); f(9, 12, 2, 1, '#9fd3ff'); f(19, 12, 2, 1, '#9fd3ff')
    stamp(f, 24, 0, ['..w', '.ww', 'www', 'ww.', 'w..'], { w: '#F4F3EE' }, 'it')
    f(24, 5, 1, 5, '#3A3A3C', 'it')
  },
  // Banker: the token manager's green visor; the coin in its claw flips.
  banker: f => {
    crabBody(f, -4, 'it')
    stamp(f, 6, 6, ['...gggggggggggg...', '..gggggggggggggg..', 'GGGGGGGGGGGGGGGGGG'], { g: 'rgba(47,158,91,.85)', G: '#1F7A44' })
    f(24, 2, 4, 4, '#F5C542', 'it'); f(25, 3, 2, 2, '#C99A1E', 'it')
  },
  other: f => crabBody(f),
  // Crab Classic's done cheer: the boss with both claws free to rise and clack (CLACK_CSS, delayed by --ck).
  clack: f => {
    f(7, 10, 16, 12, CLAY)
    f(3, 14, 4, 4, CLAY, 'cka')
    f(23, 14, 4, 4, CLAY, 'ckb')
    f(9, 12, 2, 2, INK, 'ey')
    f(19, 12, 2, 2, INK, 'ey')
    f(7, 22, 2, 4, CLAY, 'la')
    f(17, 22, 2, 4, CLAY, 'la')
    f(11, 22, 2, 4, CLAY, 'lb')
    f(21, 22, 2, 4, CLAY, 'lb')
  },
}

const costumeOf = (type: string): string => (type === 'Explore' ? 'explore' : tierOf(type))

// A named role dresses its crab: "Designer: ..." wears the beret, "Tester: ..." the magnifier.
const ROLE_COSTUMES: Record<string, string> = {
  designer: 'artist',
  'sub-designer': 'artist',
  artist: 'artist',
  writer: 'writer',
  editor: 'writer',
  engineer: 'careful',
  developer: 'careful',
  builder: 'careful',
  tester: 'heavy',
  reviewer: 'heavy',
  detective: 'heavy',
  researcher: 'explore',
  explorer: 'explore',
  scout: 'explore',
  planner: 'fable',
  architect: 'fable',
  runner: 'light',
  chef: 'medium',
  accountant: 'banker',
  banker: 'banker',
}
const costumeFor = (a: { type: string; description?: string }): string => {
  const m = /^([A-Za-z][A-Za-z -]{1,23}):\s+\S/.exec(a.description ?? '')
  const word = m?.[1]?.trim().toLowerCase().replace(/s$/, '')
  return (word && ROLE_COSTUMES[word]) || costumeOf(a.type)
}

const CRAB_SCALE = 1.1
// How much larger a cast's character is drawn than the crab it stands in for:
// only in the hierarchy, which has room above each figure. In a card or the band
// it stays inside the crab's box, so it never sticks out of its frame.
const CAST_GROW = 1.3
let castGrow = 1

// While the hierarchy draws, each distinct figure (sprite and motion) is defined
// once and every copy is a <use>: a big crew stays under the size limit. A figure's
// class wrappers stay inside its definition, so its CSS still matches; its pixels
// are shared again one level down, so a walking and a standing copy cost one set.
let figureDefs: Map<string, string> | null = null
const placeFigure = (markup: string): string => {
  if (!figureDefs) return markup
  let id = figureDefs.get(markup)
  if (!id) {
    id = `fg${figureDefs.size}`
    figureDefs.set(markup, id)
  }
  return `<use href="#${id}"/>`
}

// A sprite path is one `M x y h w v1 h-w z` per run of pixels: runs that touch
// merge into larger boxes, written with relative moves. The same pixels, shorter.
const PIXEL_RUN = /M(-?\d+) (-?\d+)h(\d+)v1h-\d+z/g
const mergeRuns = (d: string): string => {
  if (d.replace(PIXEL_RUN, '') !== '') return d
  const rows = new Map<number, [number, number][]>()
  for (const m of d.matchAll(PIXEL_RUN)) {
    const y = Number(m[2])
    rows.set(y, [...(rows.get(y) ?? []), [Number(m[1]), Number(m[3])]])
  }
  const flat: [number, number, number][] = []
  for (const [y, runs] of rows) {
    let cur: [number, number, number] | null = null
    for (const [x, w] of runs.sort((a, b) => a[0] - b[0])) {
      if (cur && cur[0] + cur[2] === x) cur[2] += w
      else {
        if (cur) flat.push(cur)
        cur = [x, y, w]
      }
    }
    if (cur) flat.push(cur)
  }
  flat.sort((a, b) => a[0] - b[0] || a[2] - b[2] || a[1] - b[1])
  const boxes: [number, number, number, number][] = []
  for (const [x, y, w] of flat) {
    const last = boxes.at(-1)
    if (last && last[0] === x && last[2] === w && last[1] + last[3] === y) last[3] += 1
    else boxes.push([x, y, w, 1])
  }
  boxes.sort((a, b) => a[1] - b[1] || a[0] - b[0])
  let px = 0
  let py = 0
  return boxes
    .map(([x, y, w, h], i) => {
      const move = i ? `m${x - px} ${y - py}` : `M${x} ${y}`
      px = x
      py = y
      return `${move}h${w}v${h}h${-w}z`
    })
    .join('')
}

const SHAPE_RUN = /(?:<(?:path|rect) [^>]*\/>)+/g
const figureDefsMarkup = (figures: Map<string, string>): string => {
  const shapes = new Map<string, string>()
  const shapeOf = (run: string): string => {
    let id = shapes.get(run)
    if (!id) {
      id = `sh${shapes.size}`
      shapes.set(run, id)
    }
    return `<use href="#${id}"/>`
  }
  const drawn = [...figures].map(([markup, id]) => markup.replace(SHAPE_RUN, shapeOf).replace(/^<g /, `<g id="${id}" `)).join('')
  const pixels = [...shapes].map(([run, id]) => `<g id="${id}">${run.replace(/ d="([^"]*)"/g, (_, d: string) => ` d="${mergeRuns(d)}"`)}</g>`).join('')
  return pixels + drawn
}

// Body and props nest inside `bd` so a prop rides the bob and adds its own motion;
// legs stay outside it and step on their own. `mirror` flips the crab inside its
// own box (x .. x + CRAB_BOX * scale) so it faces left.
const crab = (x: number, y: number, costume: string, dim = false, isWalking = false, scale = CRAB_SCALE, mirror = false, overlay = ''): string => {
  const place = mirror ? `translate(${r2(x + CRAB_BOX * scale)},${r2(y)}) scale(${-scale},${scale})` : `translate(${r2(x)},${r2(y)}) scale(${scale})`
  const cast = SKIN.cast ? CASTS[SKIN.cast] : undefined
  if (cast) {
    // The boss leads; a role is one of the main crew; any other agent is a worker,
    // the same one (and the same tint) for every agent of its role.
    const role = costume.startsWith('role:') ? costume.slice(5) : ''
    const pick = hashOf(costume)
    const sprite =
      costume === 'boss' ? cast.boss : role ? (cast.roles[role] ?? cast.roles.other ?? cast.boss) : (cast.crew[pick % cast.crew.length] ?? cast.boss)
    const tint = SKIN.roles[pick % SKIN.roles.length] ?? SKIN.colors.accent
    // A character is slimmer than a crab: drawn larger, growing up from the crab's floor.
    const k = r2(scale * castGrow)
    const gx = r2(x - (CRAB_BOX * (k - scale)) / 2)
    const gy = r2(y - 27 * (k - scale))
    const grown = mirror ? `translate(${r2(gx + CRAB_BOX * k)},${gy}) scale(${-k},${k})` : `translate(${gx},${gy}) scale(${k})`
    // The tint rides in as the inherited `color`: one drawing serves every tint.
    return `<g transform="${grown}" color="${tint}"${dim ? ' opacity="0.45"' : ''} shape-rendering="crispEdges">${placeFigure(`<g class="ch${isWalking ? ' run' : ''}${sprite.float ? ' fl' : ''}">${spriteMarkup(sprite, 'currentColor', CRAB_BOX)}${overlay}</g>`)}</g>`
  }
  if (costume === 'boss') costume = 'other'
  else if (costume.startsWith('role:')) costume = costume.slice(5)
  const groups = new Map<string, string[]>([['bd', []]])
  const f: Fill = (cx, cy, w, h, c, cls = 'bd') => {
    if (!groups.has(cls)) groups.set(cls, [])
    groups.get(cls)?.push(`<rect x="${cx}" y="${cy}" width="${w}" height="${h}" fill="${c}"/>`)
  }
  const draw = COSTUMES[costume] ?? ((g: Fill) => crabBody(g))
  draw(f, colorOf(costume))
  const group = (cls: string) => `<g class="${cls}">${(groups.get(cls) ?? []).join('')}</g>`
  const props = [...groups.keys()].filter(k => k !== 'bd' && k !== 'la' && k !== 'lb')
  const body = `<g class="bd">${(groups.get('bd') ?? []).join('')}${props.map(group).join('')}</g>`
  return `<g transform="${place}"${dim ? ' opacity="0.45"' : ''} shape-rendering="crispEdges">${placeFigure(`<g class="${isWalking ? '' : 'cr '}c-${costume}${isWalking ? ' run' : ''}">${body}${group('la')}${group('lb')}</g>`)}</g>`
}

// The plain skins (Default, Crab Classic): their own quiet motion (classics.ts). `isCrabSkin`: the crab's own acts too.
const isPlain = (): boolean => !SKIN.cast && (SKIN.id === DEFAULT_SKIN.id || SKIN.id === CRAB_SKIN.id)
const isCrabSkin = (): boolean => !SKIN.cast && SKIN.id === CRAB_SKIN.id
// `doneAt`/`now`: on a plain skin the done check draws itself, pinned to the moment the agent ended.
const statusMark = (x: number, y: number, status: string, color: string, doneAt?: number, now = 0): string => {
  if (status === 'running') return `<circle class="live" cx="${x}" cy="${y}" r="3.5" fill="${color}"/>`
  if (status === 'done') return checkMark(x - 5, y, '#3B9C5F', isPlain() ? doneAt : undefined, now)
  if (status === 'failed') return `<path d="M${x - 4} ${y - 4}l8 8M${x + 4} ${y - 4}l-8 8" stroke="#D0453F" stroke-width="1.8" stroke-linecap="round"/>`
  // Stopped on purpose (Esc, a release): a neutral square, never the error's cross.
  if (status === 'stopped') return `<rect x="${x - 3.5}" y="${y - 3.5}" width="7" height="7" rx="1.5" fill="#9a9a96"/>`
  return `<circle cx="${x}" cy="${y}" r="5" fill="none" stroke="#9a9a96" stroke-width="1.4"/><path d="M${x} ${y - 2.5}v2.8l1.8 1.2" fill="none" stroke="#9a9a96" stroke-width="1.4" stroke-linecap="round"/>`
}

// Panel rows are laid out left to right; in Hebrew each box mirrors across the
// row (`mx`) and text hugs the mirrored side. `words` text may hold Hebrew and
// takes `direction="rtl"` (whose `start` is the right edge); numbers stay
// left to right so "≈$0.25" keeps its order.
const mx = (W: number, x: number, w = 0): number => (isRtl() ? W - x - w : x)

// Text that starts at x: left-aligned, or right-aligned at the mirrored x.
const startText = (W: number, x: number, y: number, words = true): string =>
  !isRtl()
    ? `x="${x}" y="${y}"`
    : `x="${W - x}" y="${y}"${words ? ' direction="rtl" text-anchor="start"' : ' text-anchor="end"'}`

// Text that ends at x: right-aligned, or left-aligned at the mirrored x.
const endText = (W: number, x: number, y: number, words = false): string =>
  !isRtl() ? `x="${x}" y="${y}" text-anchor="end"` : `x="${W - x}" y="${y}"${words ? ' direction="rtl" text-anchor="end"' : ''}`

const crabWidth = (scale: number): number => Math.round(CRAB_BOX * scale * 100) / 100

// A panel crab at x in a row of width W: on the mirrored side and facing left in Hebrew.
const rowCrab = (W: number, x: number, y: number, costume: string, dim = false, isWalking = false): string =>
  crab(mx(W, x, crabWidth(CRAB_SCALE)), y, costume, dim, isWalking, CRAB_SCALE, isRtl())

// A card's outline in the skin's shape: rounded, or cut at two corners like a HUD panel.
const cardShape = (x: number, y: number, w: number, h: number, attrs: string, radius = 14): string => {
  if (SKIN.corners !== 'chamfer') return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" ${attrs}/>`
  const c = Math.min(radius, h / 3)
  const r = (n: number) => +n.toFixed(1)
  return `<path d="M${r(x + c)} ${r(y)}H${r(x + w)}V${r(y + h - c)}L${r(x + w - c)} ${r(y + h)}H${r(x)}V${r(y + c)}Z" ${attrs}/>`
}

// Scanlines over a whole drawing, for the skins that want them.
const scanlines = (W: number, H: number): string =>
  `<defs><pattern id="scan" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#ffffff" fill-opacity=".045"/></pattern></defs><rect width="${W}" height="${H}" fill="url(#scan)" pointer-events="none"/>`

const svg = (W: number, H: number, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${PANE_CSS}${CRAB_CSS}${classicsCss(body)}${body}${SKIN.effects.scanlines ? scanlines(W, H) : ''}</svg>`
// A drawing whose crabs stand still: the walking CSS (~3K) is left out. Rows that
// repeat once per agent use it, so a big crew stays under the app's size limit.
const stillSvg = (W: number, H: number, body: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${PANE_CSS}${body}${SKIN.effects.scanlines ? scanlines(W, H) : ''}</svg>`

// The pane's own title already says "Agents": the header names the flow, if any.
const headerSvg = (W: number, title: string, t: ReturnType<typeof totals>): string => {
  const s = tr()
  const gap = 6
  const tw = (W - gap * 2) / 3
  const top = title ? 28 : 0
  const tile = (i: number, k: string, v: string) =>
    `<rect class="tile" x="${mx(W, i * (tw + gap), tw)}" y="${top}" width="${tw}" height="40" rx="8"/>
<text class="s" ${startText(W, i * (tw + gap) + 9, top + 16)} font-family="${FONT}" font-size="11">${k}</text>
<text class="t" ${startText(W, i * (tw + gap) + 9, top + 33, false)} font-family="${FONT}" font-size="15" font-weight="600" font-variant-numeric="tabular-nums">${v}</text>`
  return svg(
    W,
    headerHeight(title),
    `${title ? `<text class="t" ${startText(W, 0, 15)} font-family="${FONT}" font-size="14" font-weight="600">${xml(fitText(title, 14, W))}</text>` : ''}
${tile(0, s.cost, '≈' + fmtCost(t.cost))}${tile(1, s.tokens, fmtTokens(t.tokens))}${tile(2, s.time, fmtTime(t.time))}`,
  )
}

const headerHeight = (title: string): number => (title ? 72 : 44)

// How long a sub-agent usually runs: the median of this session's finished ones.
let typicalRunMs = 120_000
const noteTypicalRun = (list: readonly AgentRun[]): void => {
  const runs = list.filter(a => a.status === 'done' && a.endedAt).map(a => (a.endedAt as number) - a.startedAt).sort((x, y) => x - y)
  typicalRunMs = runs.length ? Math.max(30_000, runs[Math.floor(runs.length / 2)] as number) : 120_000
}

// A running agent that reports no steps: a guess from its time against the typical
// run, about 70% at the typical length, never past 95% until it finishes.
const isEstimated = (a: AgentRun): boolean => a.status === 'running' && !a.stepTotal
const estimateOf = (a: AgentRun, at: number): number =>
  Math.min(0.95, 1 - Math.exp((-1.2 * Math.max(0, (a.endedAt ?? Math.max(at, a.startedAt)) - a.startedAt)) / typicalRunMs))

// The task's own progress when the worker reports steps; a finished run is full;
// a running one without steps is estimated when the time is known. Only the end
// makes it whole: a worker that reported every step is still writing its report.
const progressOf = (a: AgentRun, at?: number): number | null => {
  if (a.status === 'done') return 1
  if (a.stepTotal) return Math.min(a.status === 'running' ? 0.95 : 1, (a.stepDone ?? 0) / a.stepTotal)
  if (a.status === 'running' && at) return estimateOf(a, at)
  return null
}

const ctxOf = (a: AgentRun): number => (a.contextMax ? Math.min(100, Math.round((a.contextTokens / a.contextMax) * 100)) : 0)

// --- stat tiles and progress bars shared by the manager and agent cards.

type Stat = {
  k: string
  v: string
  color?: string
  /** A small picture beside the value: effort as pips, a fill as a ring. */
  viz?: { kind: 'pips'; n: number } | { kind: 'ring'; pct: number }
  /** A value that moves each second (a clock): drawn as a strip that steps itself. */
  live?: { at: number; read: (t: number) => string }
  /** A value too long for its tile shrinks (to 11), then leaves its picture out, before it is cut. */
  shrink?: boolean
}
const STAT_COLS = 3
const STAT_H = 40
const STAT_GAP = 8
const statRows = (n: number): number => Math.ceil(n / STAT_COLS)
const statGridHeight = (n: number): number => statRows(n) * (STAT_H + STAT_GAP)

// Model families read by colour wherever a model is named.
// The classic skins keep their own four; every other skin names them in its colours.
const modelColor = (name: string): string => {
  const c = SKIN.colors
  const isClassic = SKIN.id === CRAB_SKIN.id || SKIN.id === DEFAULT_SKIN.id
  if (/fable/i.test(name)) return isClassic ? '#F5C542' : c.accent
  if (/opus/i.test(name)) return isClassic ? '#B58BE5' : c.accent2
  if (/sonnet/i.test(name)) return isClassic ? '#6FD39A' : c.done
  if (/haiku/i.test(name)) return isClassic ? '#5EC8D8' : c.meter
  return isClassic ? '#E6E6E3' : c.text
}

const EFFORT_LEVEL: Record<string, number> = { low: 1, medium: 2, high: 3, xhigh: 4, max: 5 }
const PIP_COLORS = ['#5EC8D8', '#7FB6F0', '#B58BE5', '#E9B44C', '#E5675E']
// Ultra rides on the effort ("high + Ultra"). On a narrow card the value shrinks to its
// tile ("medium" was cut to "medi…"), then leaves the bars out, before it is cut.
const effortStat = (effort: string, isUltra = false): Stat => ({ k: 'Effort', v: effortLabel(effort, isUltra), viz: { kind: 'pips', n: EFFORT_LEVEL[effort] ?? 0 }, shrink: true })

const statViz = (st: Stat, x: number, y: number): string => {
  if (st.viz?.kind === 'pips') {
    return Array.from({ length: 5 }, (_, i) => {
      const on = i < (st.viz as { n: number }).n
      return `<rect x="${x + i * 7}" y="${y}" width="5" height="10" rx="1.5" fill="${on ? PIP_COLORS[i] : '#8a8a86'}" fill-opacity="${on ? 1 : 0.22}"/>`
    }).join('')
  }
  if (st.viz?.kind === 'ring') {
    const r = 7
    const arc = 2 * Math.PI * r
    const pct = Math.max(0, Math.min(100, st.viz.pct))
    const c = gaugeColor(pct)
    return `<circle cx="${x + r}" cy="${y + 5}" r="${r}" fill="none" stroke="#8a8a86" stroke-opacity=".25" stroke-width="2.6"/>
<circle cx="${x + r}" cy="${y + 5}" r="${r}" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-dasharray="${((arc * pct) / 100).toFixed(1)} ${arc.toFixed(1)}" transform="rotate(-90 ${x + r} ${y + 5})"/>`
  }
  return ''
}

// Readouts three a row, split by hairlines: a readable label, a bright value,
// and a small picture where one says more than the number.
const statGrid = (x: number, y: number, w: number, stats: Stat[]): string => {
  const cw = w / STAT_COLS
  const out: string[] = []
  stats.forEach((st, i) => {
    const col = i % STAT_COLS
    const cx = x + col * cw
    const cy = y + Math.floor(i / STAT_COLS) * (STAT_H + STAT_GAP)
    const pad = col === 0 ? 0 : 12
    if (col > 0) out.push(`<line x1="${cx.toFixed(1)}" y1="${cy + 4}" x2="${cx.toFixed(1)}" y2="${cy + STAT_H - 4}" stroke="#8a8a86" stroke-opacity=".3"/>`)
    const vx = cx + pad
    const vizW = st.viz ? (st.viz.kind === 'pips' ? 36 : 18) : 0
    const room = (hasViz: boolean) => cw - pad - 10 - (hasViz && vizW ? vizW + 8 : 0)
    // A shrinking value: the largest size that fits beside its picture, else without it.
    const sized = st.shrink
      ? ([true, false].flatMap(hasViz => [15.5, 14, 12.5, 11].map(size => ({ hasViz, size }))).find(f => textWidth(st.v, f.size) <= room(f.hasViz)) ?? { hasViz: false, size: 11 })
      : { hasViz: true, size: 15.5 }
    const fs = sized.size
    const value = fitText(st.v, fs, room(sized.hasViz))
    // The key keeps to its column (a narrow pane cut "Tokens used" and "Time · budget" at the card's edge).
    const head = `<text class="s" x="${vx.toFixed(1)}" y="${cy + 13}" font-family="${FONT}" font-size="11" letter-spacing=".2">${xml(fitText(st.k, 11, cw - pad - 6))}</text>`
    // A clock ticks inside the image: the card is drawn again once a minute, not each second. It takes the largest size its
    // column holds (bold digits measured a little wide), so a narrow card shows it whole.
    const liveFs = st.live ? ([15.5, 14, 12.5, 11].find(z => textWidth(st.v, z) * 1.08 <= room(false)) ?? 11) : 15.5
    out.push(st.live
      ? `${head}\n${liveText(vx, cy + 33, st.live.at, liveFs, `font-family="${FONT}" font-size="${liveFs}" font-weight="700" font-variant-numeric="tabular-nums"${st.color ? '' : ' class="t"'}`, st.live.read, st.color)}`
      : `${head}
<text x="${vx.toFixed(1)}" y="${cy + 33}" font-family="${FONT}" font-size="${fs}" font-weight="700" font-variant-numeric="tabular-nums"${st.color ? ` fill="${st.color}"` : ' class="t"'}>${xml(value)}</text>`)
    if (st.viz && sized.hasViz) out.push(statViz(st, vx + textWidth(value, fs) + 9, cy + 23))
  })
  return out.join('\n')
}

// A progress bar with its percent; `null` while running draws a sweeping segment.
const PROGRESS_H = 26
// `estimate`, for a guess that grows with the time: the bar glides and its percent
// steps inside the image for the minute, so the card is not drawn again each second.
// A reported value glides from the one drawn before.
const progressBar = (x: number, y: number, w: number, pct: number | null, color: string, isRunning: boolean, label = 'Progress', isEstimate = false, estimate?: { at: number; read: (t: number) => number }): string => {
  const barW = w - 52
  const shown = pct === null ? (isRunning ? 'working' : '—') : `${isEstimate ? '~' : ''}${Math.round(pct * 100)}%`
  const widthOf = (p: number) => Math.max(p > 0 ? 4 : 0, barW * Math.min(1, p))
  const live = estimate && liveWidth(estimate.at, t => widthOf(estimate.read(t)))
  const fill =
    pct === null
      ? isRunning
        ? `<rect x="${x}" y="${y + 12}" width="${Math.round(barW * 0.28)}" height="6" rx="3" fill="${color}" class="smil"><animate attributeName="x" values="${x};${x + barW * 0.72};${x}" dur="1.8s" repeatCount="indefinite"/></rect>`
        : ''
      : live
        ? `<rect x="${x}" y="${y + 12}" width="${live.start}" height="6" rx="3" fill="${color}">${live.animate}</rect>`
        : `<rect x="${x}" y="${y + 12}" width="${widthOf(pct).toFixed(1)}" height="6" rx="3" fill="${pct >= 1 ? DONE : color}">${glide(`pb${Math.round(x)}-${Math.round(y)}`, widthOf(pct))}</rect>`
  const attrs = `class="t" text-anchor="end" font-family="${FONT}" font-size="12" font-weight="600" font-variant-numeric="tabular-nums"`
  return `<text class="s" x="${x}" y="${y + 8}" font-family="${FONT}" font-size="11">${xml(label)}</text>
<rect class="k" x="${x}" y="${y + 12}" width="${barW}" height="6" rx="3"/>${fill}
${estimate && pct !== null ? liveText(x + w, y + 19, estimate.at, 12, attrs, t => `${isEstimate ? '~' : ''}${Math.round(estimate.read(t) * 100)}%`) : `<text x="${x + w}" y="${y + 19}" ${attrs}>${shown}</text>`}`
}

const agentStats = (a: AgentRun, at: number): Stat[] => [
  { k: 'Model', v: modelName(a.model), color: modelColor(modelName(a.model)) },
  effortStat(runEffort(a), a.isUltra),
  { k: 'Tokens used', v: fmtTokens(a.tokens) },
  { k: 'Context', v: `${ctxOf(a)}%`, viz: { kind: 'ring', pct: ctxOf(a) } },
  { k: 'Cost', v: `≈${fmtCost(a.costUsd)}` },
  a.budgetMin
    ? { k: 'Time · budget', v: `${fmtTime(elapsed(a, at))} / ${a.budgetMin}m`, color: budgetTone(elapsed(a, at), a.budgetMin) || undefined, ...runClock(a, at, ` / ${a.budgetMin}m`) }
    : { k: 'Time', v: fmtTime(elapsed(a, at)), ...runClock(a, at) },
]
// A running agent's clock ticks inside its card; a finished one's time stands still.
const runClock = (a: AgentRun, at: number, tail = ''): Pick<Stat, 'live'> =>
  a.status === 'running' && !a.endedAt ? { live: { at, read: t => `${fmtTime(elapsed(a, t))}${tail}` } } : {}
const AGENT_INNER_H = 50 + statGridHeight(6) + PROGRESS_H + 8

// What share of its own work an agent has done: its reported steps, or whole once finished.
const agentProgress = (a: AgentRun, at: number): number | null => {
  const p = progressOf(a, at)
  if (p !== null) return p
  return a.status === 'running' ? null : 1
}

const agentSvg = (W: number, a: AgentRun, at: number, hasRule = true): string => {
  const s = tr()
  const tier = tierOf(a.type)
  const color = colorOf(tier)
  const textW = W - 42 - 22
  const H = AGENT_INNER_H
  const sub = [tier === 'other' ? a.type : tierWord(tier)]
  // The Staffing brain's why, short: the Model and Effort tiles below say what it picked.
  if (a.why) sub.push(`🧠\uFE0E ${clip(a.why, 32)}`)
  // Over budget is flagged first, so a long activity line never cuts it off.
  if (isOver(a)) sub.push(`⏱\uFE0E ${tkStr().overWord}`)
  // Whole minutes: a reading that changed each second would draw the card again each second.
  if (isQuiet(a)) sub.push(`⚠\uFE0E quiet ${Math.floor((at - (a.lastProgressAt ?? a.startedAt)) / 60_000)} min`)
  else if (a.status === 'running' && a.activity) sub.push(`▸ ${a.activity}`)
  if (a.round > 1) sub.push(`${s.round} ${a.round}`)
  if (a.status === 'failed') sub.push(s.failed)
  if (a.status === 'stopped') sub.push(s.stopped)
  if (a.stepTotal) sub.push(`step ${a.stepDone ?? 0}/${a.stepTotal}${a.stepNote ? ` · ${a.stepNote}` : ''}`)
  return svg(
    W,
    H,
    // Crab Classic: a new crab scuttles in on its card too (kept for the card's life: no second send to drop it).
    `${((crab: string) => (isCrabSkin() && a.status === 'running' ? scuttleCard(crab, a.startedAt, at) : crab))(rowCrab(W, 0, 10, costumeFor(a), false, a.status === 'running' && !isQuiet(a)))}
<text class="t" x="42" y="18" font-family="${FONT}" font-size="13" font-weight="600">${xml(fitText(a.description || a.type, 13, textW))}</text>
<text x="42" y="35" font-family="${FONT}" font-size="11"><tspan fill="${color}">${xml(sub[0] ?? '')}</tspan><tspan class="s">${xml(fitText(sub.slice(1).map(x => `  ·  ${x}`).join(''), 11, textW - 60))}</tspan></text>
${statGrid(42, 46, W - 42 - 6, agentStats(a, at))}
${progressBar(42, 46 + statGridHeight(6), W - 42 - 6, agentProgress(a, at), color, a.status === 'running' && !isQuiet(a), 'Progress', isEstimated(a), isEstimated(a) && !isQuiet(a) ? { at, read: t => estimateOf(a, t) } : undefined)}
${statusMark(W - 8, 16, a.status, color, a.endedAt, at)}
${hasRule ? `<line class="ln" x1="0" y1="${H - 0.5}" x2="${W}" y2="${H - 0.5}"/>` : ''}`,
  )
}

const plannedSvg = (W: number, p: Planned): string => {
  const tier = p.tier in TIER_COLOR ? p.tier : 'other'
  const color = colorOf(tier)
  const textW = W - 42 - 22
  const meta = [plannedModel(p)]
  if (p.why) meta.push(`🧠\uFE0E ${clip(p.why, 32)}`)
  if (p.after.length) meta.push(`${tr().after} ${p.after.join(', ')}`)
  return svg(
    W,
    46,
    `${rowCrab(W, 0, 6, tier, true)}
<text class="s" ${startText(W, 42, 18)} font-family="${FONT}" font-size="13" font-weight="600">${xml(fitText(`${p.n}. ${p.title}`, 13, textW))}</text>
<text ${startText(W, 42, 34)} font-family="${FONT}" font-size="11"><tspan fill="${color}">${xml(tierWord(tier))}</tspan><tspan class="m">  ${xml(meta.filter(Boolean).join('  ·  '))}</tspan></text>
${statusMark(mx(W, W - 8), 16, 'planned', color)}
<line class="ln" x1="0" y1="45.5" x2="${W}" y2="45.5"/>`,
  )
}

// What the short view's crabs may weigh together, in characters.
const COMPACT_MAX = 60_000
const compactSvg = (W: number, list: AgentRun[], planned: Planned[], t: ReturnType<typeof totals>, at = 0): string => {
  const icons = [
    ...list.filter(a => a.status === 'running').map(a => ({ k: costumeOf(a.type), c: colorOf(tierOf(a.type)), s: isQuiet(a) ? 'quiet' : 'running', dim: false })),
    ...list.filter(a => a.status !== 'running').map(a => ({ k: costumeOf(a.type), c: colorOf(tierOf(a.type)), s: a.status, dim: false })),
    ...planned.map(p => ({ k: p.tier in TIER_COLOR ? p.tier : 'other', c: colorOf(p.tier), s: 'planned', dim: true })),
  ]
  const fit = Math.max(1, Math.floor((W - 150) / 36))
  // A themed crab can weigh several kB: the row stops adding them at COMPACT_MAX, whatever the width, so the short
  // view (the very last resort) never goes past what one drawing may hold.
  let spent = 0
  const parts: string[] = []
  for (const [i, ic] of icons.slice(0, fit).entries()) {
    const part =
      rowCrab(W, i * 36, 0, ic.k, ic.dim, ic.s === 'running') +
      (ic.s === 'running'
        ? `<circle class="live" cx="${mx(W, i * 36 + 32)}" cy="4" r="3" fill="${ic.c}"/>`
        : ic.s === 'quiet'
          ? `<circle cx="${mx(W, i * 36 + 15)}" cy="16" r="15" fill="none" stroke="#E5675E" stroke-width="2"/><text x="${mx(W, i * 36 + 32)}" y="8" text-anchor="middle" font-size="9" fill="#E5675E">⚠\uFE0E</text>`
          : '')
    if (parts.length && spent + part.length > COMPACT_MAX) break
    spent += part.length
    parts.push(part)
  }
  const shown = parts
  const more = icons.length - shown.length
  const body = parts.join('')
  const x = shown.length * 36 + (more ? 4 : 0)
  return svg(
    W,
    32,
    `${body}${more ? `<text class="s" ${startText(W, x, 21, false)} font-family="${FONT}" font-size="12">+${more}</text>` : ''}
${at && list.some(a => a.status === 'running') && !isRtl()
  ? liveText(W, 21, at, 12, `class="s" text-anchor="end" font-family="${FONT}" font-size="12" font-variant-numeric="tabular-nums"`, tt => `≈${fmtCost(t.cost)} · ${fmtTokens(t.tokens)} · ${fmtTime(totals(list, tt).time)}`)
  : `<text class="s" ${endText(W, W, 21)} font-family="${FONT}" font-size="12" font-variant-numeric="tabular-nums">≈${fmtCost(t.cost)} · ${fmtTokens(t.tokens)} · ${fmtTime(t.time)}</text>`}`,
  )
}

// --- the session card: environment, context, connectors and memory in one tile
// under the crew, so the pane reads as one place.

let TIDE = '#5EC8D8'
let KELP = '#5fbf8f'
const gaugeColor = (pct: number): string => (pct >= 90 ? SKIN.colors.alert : pct >= 70 ? SKIN.colors.warn : TIDE)

// `C:\Users\me\Code\my-app` → name `my-app`, parent `~\Code`; `/opt/src/app` keeps
// its leading `/`: parent `/opt/src`.
const splitCwd = (cwd: string): { name: string; parent: string } => {
  const home = cwd
    .replace(/^[a-z]:[\\/]users[\\/][^\\/]+/i, '~')
    .replace(/^\/(?:home|Users)\/[^/]+/, '~')
    .replace(/^\/root(?=\/|$)/, '~')
  const parts = home.split(/[\\/]/).filter(Boolean)
  const sep = home.includes('\\') ? '\\' : '/'
  const lead = home.startsWith('/') ? '/' : ''
  return { name: parts.at(-1) ?? cwd, parent: lead + parts.slice(0, -1).join(sep) }
}

const CARD_PAD = 14
const ENV_H = 46
const CTX_H = 54
const SECTION_HEAD = 26
const CHIP_H = 22
const RULE_H = 19

type ChipRow = { x: number; label: string; w: number }[]
const chipRows = (labels: string[], W: number): ChipRow[] => {
  const rows: ChipRow[] = [[]]
  let x = 0
  for (const label of labels) {
    const w = Math.round(22 + textWidth(label, 11.5))
    if (x + w > W && x > 0) {
      rows.push([])
      x = 0
    }
    rows.at(-1)?.push({ x, label, w })
    x += w + 6
  }
  return rows.filter(r => r.length)
}

const sessionHeight = (_W: number, _e: Env, rules: string[]): number =>
  CARD_PAD + SECTION_HEAD + Math.max(1, rules.length) * RULE_H + CARD_PAD

const sessionSvg = (W: number, e: Env, rules: string[], isWorking: boolean): string => {
  const H = sessionHeight(W, e, rules)
  const inner = W - CARD_PAD * 2
  const x0 = CARD_PAD
  const out: string[] = [`${cardShape(0.5, 0.5, W - 1, H - 1, `class="tile"`, 14)}`]
  const text = (x: number, y: number, s: string, cls: string, size: number, weight = 400, end = false) =>
    `<text class="${cls}" ${end ? endText(W, x, y) : startText(W, x, y)} font-family="${FONT}" font-size="${size}" font-weight="${weight}" font-variant-numeric="tabular-nums">${xml(s)}</text>`
  const rule = (y: number) => out.push(`<line class="ln" x1="${x0}" y1="${y + 0.5}" x2="${W - x0}" y2="${y + 0.5}"/>`)
  let y = CARD_PAD

  // Memory: the rules every session is sent.
  out.push(text(x0, y + 12, 'How Claude answers you', 's', 11.5))
  out.push(text(W - x0, y + 12, '/prefs to edit', 'm', 11, 400, true))
  y += SECTION_HEAD
  if (!rules.length) out.push(text(x0, y + 12, 'No rules yet', 'm', 12))
  rules.forEach((r, i) => {
    out.push(`<rect x="${mx(W, x0, 3)}" y="${y + i * RULE_H + 2}" width="3" height="12" rx="1.5" fill="${KELP}"/>`)
    out.push(text(x0 + 11, y + i * RULE_H + 12, fitText(r, 12, inner - 11), 't', 12))
  })

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${PANE_CSS}
<style>.lnf{stroke:#6b6b68}.mf{fill:#6b6b68}@media (prefers-color-scheme: dark){.lnf{stroke:#a8a8a4}.mf{fill:#a8a8a4}}
.t0,.t1,.t2,.t3{animation:tw 2.4s ease-in-out infinite}.t1{animation-delay:-.6s}.t2{animation-delay:-1.2s}.t3{animation-delay:-1.8s}
@keyframes tw{50%{opacity:.45}}@media (prefers-reduced-motion: reduce){.t0,.t1,.t2,.t3{animation:none}}</style>
${out.join('\n')}</svg>`
}

// --- the crew tree: the manager (main session) on top, its sub-agents grouped by
// role beneath it, and any agent a sub-agent started nested under that agent.

const ROLE_NAMES: Record<string, string> = {
  fable: 'Fable',
  heavy: 'Heavy',
  careful: 'Careful',
  medium: 'Medium',
  light: 'Light',
  Explore: 'Explorers',
  Plan: 'Planners',
  'general-purpose': 'Generalists',
}
const roleOf = (type: string): string => {
  const tier = tierOf(type)
  if (tier !== 'other') return ROLE_NAMES[tier] ?? tier
  const bare = type.includes(':') ? (type.split(':').at(-1) ?? type) : type
  return ROLE_NAMES[bare] ?? bare.replace(/[-_]+/g, ' ').replace(/^./, c => c.toUpperCase())
}
// A task that opens with a role ("Designer: palette ideas") files under that role,
// pluralised ("Designers"); otherwise the agent's type names it.
const NAMED_ROLE = /^([A-Za-z][A-Za-z -]{1,23}):\s+\S/
const NAMED_ROLE_PREFIX = /^[A-Za-z][A-Za-z -]{1,23}:\s+(?=\S)/
const namedRole = (a: AgentRun): string | null => {
  const m = NAMED_ROLE.exec(a.description ?? '')
  const word = m?.[1]?.trim()
  if (!word) return null
  const cap = word.replace(/^./, c => c.toUpperCase())
  return /s$/i.test(cap) ? cap : `${cap}s`
}
let ROLE_PALETTE = ['#E58FB5', '#5EC8D8', '#E9B44C', '#9CCB6B', '#B58BE5', '#E5875E']
const hashColor = (s: string): string => ROLE_PALETTE[[...s].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % ROLE_PALETTE.length] ?? ACCENT
const runRole = (a: AgentRun): string => namedRole(a) ?? roleOf(a.type)
const runRoleColor = (a: AgentRun): string => {
  const named = namedRole(a)
  return named ? hashColor(named) : roleColor(a.type)
}

const roleColor = (type: string): string => {
  const tier = tierOf(type)
  return tier !== 'other' ? colorOf(tier) : type === 'Explore' ? '#C9A227' : '#8a8a86'
}

type TreeRow =
  | { kind: 'role'; key: string; role: string; color: string; count: number; running: number; depth: number; isLast: boolean; lines: boolean[] }
  | { kind: 'agent'; key: string; a: AgentRun; depth: number; isLast: boolean; lines: boolean[]; color: string; folded?: boolean; slim?: boolean }

// Running first, then the newest finished; finished rows drop out while collapsed.
const crewOrder = (list: AgentRun[], hideDone: boolean): AgentRun[] => {
  const running = list.filter(a => a.status === 'running').reverse()
  const finished = hideDone ? [] : list.filter(a => a.status !== 'running').reverse()
  return [...running, ...finished]
}

const buildTree = (list: AgentRun[], hideDone: boolean): TreeRow[] => {
  const shown = crewOrder(list, hideDone)
  // Parents among the rows shown: a running agent whose finished parent is hidden
  // stands at the top, never out of sight.
  const ids = new Set(shown.map(a => a.agentId).filter(Boolean))
  const childrenOf = (id: string | undefined) => (id ? shown.filter(a => a.parentAgentId === id) : [])
  const top = shown.filter(a => !a.parentAgentId || !ids.has(a.parentAgentId))
  const roles = [...new Set(top.map(runRole))]
  const rows: TreeRow[] = []
  const addAgent = (a: AgentRun, depth: number, isLast: boolean, lines: boolean[]) => {
    rows.push({ kind: 'agent', key: a.id, a, depth, isLast, lines, color: runRoleColor(a) })
    const kids = childrenOf(a.agentId)
    kids.forEach((k, i) => addAgent(k, depth + 1, i === kids.length - 1, [...lines, !isLast]))
  }
  roles.forEach((role, i) => {
    const members = top.filter(a => runRole(a) === role)
    const isLastRole = i === roles.length - 1
    rows.push({
      kind: 'role',
      key: `role-${role}`,
      role,
      color: members[0] ? runRoleColor(members[0]) : ACCENT,
      count: members.length,
      running: members.filter(a => a.status === 'running').length,
      depth: 1,
      isLast: isLastRole,
      lines: [],
    })
    members.forEach((a, j) => addAgent(a, 2, j === members.length - 1, [!isLastRole]))
  })
  return rows
}

// The tree less some agents (and whatever they started), each row's connectors
// worked out again from the rows left. A role left with no rows goes too.
const withoutRows = (rows: TreeRow[], drop: Set<string>): TreeRow[] => {
  const kept: TreeRow[] = []
  let cut = 0
  for (const r of rows) {
    if (cut && r.depth > cut) continue
    cut = r.kind === 'agent' && drop.has(r.a.id) ? r.depth : 0
    if (!cut) kept.push(r)
  }
  const left = kept.filter((r, i) => r.kind !== 'role' || (kept[i + 1]?.depth ?? 0) > 1)
  const notLast: boolean[] = []
  return left.map((r, i) => {
    const next = left.slice(i + 1).find(n => n.depth <= r.depth)
    const isLast = !next || next.depth < r.depth
    const lines = notLast.slice(0, r.depth - 1)
    notLast[r.depth - 1] = !isLast
    return { ...r, isLast, lines }
  })
}

const UNIT = 18
const ROLE_H = 34
const AGENT_H = AGENT_INNER_H + 8
const BOX_PAD = 10
const isBoxed = (r: TreeRow): boolean => r.kind === 'agent' && r.depth === 2
// Where a row's own drawing starts and how wide it is, inside its card if it has one.
const rowInnerX = (r: TreeRow): number => r.depth * UNIT + (isBoxed(r) ? BOX_PAD : 0)
const rowInnerW = (W: number, r: TreeRow): number => W - rowInnerX(r) - (isBoxed(r) ? BOX_PAD : 0)
// A finished agent folds to a slim row until the person opens it again.
const FOLD_H = 36
// What the "Open ▸" button beside a folded row takes, in drawing units. The pane is drawn
// at W ≈ columns × 10 and shrunk to the pane (≈ columns × 8 px), so a ~64 px button is
// ≈ 80 units: the folded row then shrinks by the same factor as the cards above it.
const OPEN_W = 80
const isSlim = (r: TreeRow): boolean => r.kind === 'agent' && Boolean(r.folded || r.slim)
const rowHeight = (r: TreeRow): number => (r.kind === 'role' ? ROLE_H : isSlim(r) ? FOLD_H : AGENT_H)
// The desktop app refuses a drawing past 262,144 characters and leaves the pane
// blank; a running agent's card costs ~15K of them. Past this many, each of the rest
// gets a slim live row of its own: every agent stays listed.
const MAX_CARDS = 4
// When the finished rows must fold into one, this many stay to be opened.
const KEEP_DONE = 3
// Finished agents that keep a row of their own; the rest of a long session are one "+N more finished" chip.
const DONE_SHOWN = 8
// The pane's fallbacks, richest first: the first that fits what the app can draw is drawn. A part goes only when the one
// before it was not enough. `cards` is how many running agents keep a full card, `keep` how many finished ones a row of
// their own, `org` which hierarchy drawing, `drop` the sections left out.
type PaneStep = { lite: boolean; cards: number; keep: number; org: 'rich' | 'light' | ''; drop: readonly string[] }
const NO_DROP: ReadonlySet<string> = new Set()
const PANE_STEPS: readonly PaneStep[] = (() => {
  const steps: PaneStep[] = [{ lite: false, cards: MAX_CARDS, keep: DONE_SHOWN, org: 'rich', drop: [] }]
  const then = (change: Partial<PaneStep>) => steps.push({ ...(steps[steps.length - 1] as PaneStep), ...change })
  then({ lite: true })
  then({ cards: 2 })
  then({ cards: 0 })
  steps.push({ lite: true, cards: MAX_CARDS, keep: DONE_SHOWN, org: 'light', drop: [] })
  then({ cards: 2 })
  then({ cards: 0 })
  then({ keep: KEEP_DONE })
  then({ drop: ['log', 'legends', 'boot'] })
  then({ drop: ['log', 'legends', 'boot', 'cred', 'breach'] })
  then({ drop: ['log', 'legends', 'boot', 'cred', 'breach', 'today'] })
  then({ org: '', drop: ['log', 'legends', 'boot', 'cred', 'breach', 'today', 'session'] })
  then({ drop: ['log', 'legends', 'boot', 'cred', 'breach', 'today', 'session', 'tokens', 'status'] })
  return steps
})()
// Past this many slim rows each costs too much with its crab: they are drawn without.
const MAX_CRAB_ROWS = 20

// The slim row of a finished agent: its crab (left out when `lite`), the outcome,
// what it was, what it cost.
const foldedSvg = (W: number, a: AgentRun, at: number, lite = false): string => {
  const H = FOLD_H - 8
  const ok = a.status !== 'failed'
  const isStopped = a.status === 'stopped'
  const meta = `${fmtTokens(a.tokens)} tokens · ${fmtTime(elapsed(a, at))}${a.budgetMin ? ` / ${a.budgetMin}m` : ''}`
  const metaW = textWidth(meta, 11) + 6
  return stillSvg(
    W,
    H,
    `${isPlain() && fresh(a.endedAt, at) ? `<style>${CL_CSS}</style>` : ''}${lite ? '' : isCrabSkin() ? scuttle(crab(4, 2, costumeFor(a), true, false, 0.82), { ...(a.endedAt !== undefined ? { endedAt: a.endedAt } : {}), running: false }, at) : crab(4, 2, costumeFor(a), true, false, 0.82)}
<circle cx="40" cy="${H / 2}" r="7" fill="${isStopped ? '#9a9a96' : ok ? DONE : '#D0453F'}"/>
${isStopped ? `<rect x="37.5" y="${H / 2 - 2.5}" width="5" height="5" rx="1" fill="#fff"/>` : ok ? `<path d="M36.5 ${H / 2}l2.5 2.5 4.5-5" fill="none" stroke="${inkOn(DONE)}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"${isPlain() && fresh(a.endedAt, at) ? ` class="cl-chk" style="animation-delay:${pin(a.endedAt as number)}"` : ''}/>` : `<path d="M37 ${H / 2 - 3}l6 6M43 ${H / 2 - 3}l-6 6" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>`}
<text class="s" x="54" y="${H / 2 + 4.5}" font-family="${FONT}" font-size="12.5" font-weight="600">${xml(fitText(a.description || a.type, 12.5, W - 54 - metaW - 8))}</text>
<text class="m" x="${W - 4}" y="${H / 2 + 4}" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${xml(meta)}</text>`,
  )
}

// A running agent past the cards, in one slim row: its crab (left out when `lite`),
// a pulsing dot, what it does, its bar and its clock against the budget. Over budget
// or quiet, the dot and the words turn the alarm red.
const liveRowSvg = (W: number, a: AgentRun, at: number, lite = false): string => {
  const H = FOLD_H - 8
  const alarm = isOver(a) || isQuiet(a)
  const color = alarm ? '#E5675E' : runRoleColor(a)
  // Whole minutes and no token count, read at the wall minute (when the pane redraws): the row
  // reads the same, and is not sent again, for a minute at a time, nor on a click mid-minute.
  const t0 = at - (at % 60_000)
  const progress = progressOf(a, t0)
  const x0 = 40
  // What the row's right side says, longest first: it gives way (the bar, the flag's word, the percent, the budget) until the
  // description keeps 40 px; the minutes, a working number, go last. Never drawn past the row's left.
  const forms = (full: boolean, pctOn: boolean, budgetOn: boolean): string => {
    const flag = isOver(a) ? ` · ⏱\uFE0E${full ? ` ${tkStr().overWord}` : ''}` : isQuiet(a) ? ` · ⚠${full ? ' quiet' : ''}` : ''
    return `${progress === null || !pctOn ? '' : `${Math.round(progress * 100)}% · `}${Math.floor(elapsed(a, t0) / 60_000)}m${a.budgetMin && budgetOn ? ` / ${a.budgetMin}m` : ''}${flag}`
  }
  const room = W - 4 - (x0 + 14) - 40
  const tries: [string, number][] = [[forms(true, true, true), 56], [forms(true, true, true), 0], [forms(false, true, true), 0], [forms(false, false, true), 0], [forms(false, false, false), 0]]
  const pick = tries.find(([m, b]) => textWidth(m, 11) + 6 + (b && progress !== null ? b + 8 : 0) <= room) ?? [fitText(forms(false, false, false), 11, Math.max(0, room - 6)), 0]
  const meta = pick[0]
  const metaW = textWidth(meta, 11) + 6
  const barW = progress === null ? 0 : pick[1]
  return stillSvg(
    W,
    H,
    `${lite ? '' : crab(4, 2, costumeFor(a), true, false, 0.82)}
<circle class="live" cx="${x0}" cy="${H / 2}" r="5" fill="${color}"/>
<text class="t" x="${x0 + 14}" y="${H / 2 + 4.5}" font-family="${FONT}" font-size="12.5" font-weight="600">${xml(fitText(a.description || a.type, 12.5, W - x0 - 14 - metaW - barW - 16))}</text>
${barW ? `<rect class="k" x="${W - 4 - metaW - barW - 4}" y="${H / 2 - 3}" width="${barW}" height="6" rx="3"/><rect x="${W - 4 - metaW - barW - 4}" y="${H / 2 - 3}" width="${Math.max(3, barW * (progress ?? 0)).toFixed(1)}" height="6" rx="3" fill="${color}"/>` : ''}
<text ${alarm ? 'fill="#E5675E"' : 'class="m"'} x="${W - 4}" y="${H / 2 + 4}" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${xml(meta)}</text>`,
  )
}

// Agents past what the pane can draw, in one slim row: how many, by role. The
// running ones pulse; finished ones get the done badge.
const moreByRole = (some: AgentRun[]): string =>
  [...some.reduce((m, a) => m.set(runRole(a), (m.get(runRole(a)) ?? 0) + 1), new Map<string, number>())].map(([role, n]) => `${role} ${n}`).join(' · ')
const moreAlt = (some: AgentRun[], isLive: boolean): string => `+${some.length} more agents ${isLive ? 'working' : 'finished'}: ${moreByRole(some)}`
const moreSvg = (W: number, some: AgentRun[], isLive: boolean): string => {
  const H = FOLD_H - 8
  const y = 4 + H / 2
  const head = `+${some.length} more ${isLive ? 'working' : 'finished'}`
  const headW = textWidth(head, 12.5) + 12
  return stillSvg(
    W,
    FOLD_H,
    `${isLive ? `<circle class="live" cx="${UNIT + 9}" cy="${y}" r="5" fill="${ACCENT}"/>` : `<circle cx="${UNIT + 9}" cy="${y}" r="7" fill="${DONE}"/><path d="M${UNIT + 5.5} ${y}l2.5 2.5 4.5-5" fill="none" stroke="${inkOn(DONE)}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`}
<text class="t" x="${UNIT + 22}" y="${y + 4.5}" font-family="${FONT}" font-size="12.5" font-weight="600">${xml(head)}</text>
<text class="m" x="${UNIT + 22 + headW}" y="${y + 4}" font-family="${FONT}" font-size="11">${xml(fitText(moreByRole(some), 11, W - UNIT - 22 - headW - 4))}</text>`,
  )
}

// The connectors of one row, then its own drawing nested at its depth.
// `plain` leaves out the card behind a role's own agent: a big crew's slim rows
// cost ~1K less each.
const treeRowSvg = (W: number, r: TreeRow, inner: string, plain = false): string => {
  const H = rowHeight(r)
  const mid = r.kind === 'role' ? ROLE_H / 2 : isSlim(r) ? FOLD_H / 2 : 31
  const segs: string[] = []
  for (let l = 0; l < r.depth - 1; l++) if (r.lines[l]) segs.push(`M${l * UNIT + 9} 0V${H}`)
  const x = (r.depth - 1) * UNIT + 9
  segs.push(`M${x} 0V${r.isLast ? mid : H}M${x} ${mid}H${x + 7}`)
  const nested = inner.replace('<svg ', `<svg x="${rowInnerX(r)}" y="${isBoxed(r) ? 4 : 0}" `)
  const color = r.kind === 'agent' && (isQuiet(r.a) || isOver(r.a)) ? '#E5675E' : r.color
  const x0 = r.depth * UNIT
  const cw = W - x0 - 1
  const isLive = r.kind === 'agent' && r.a.status === 'running'
  const isFolded = r.kind === 'agent' && Boolean(r.folded)
  // The card: a role's own agent on a gradient of the role's colour, its edge
  // pulsing and a sheen sweeping across while it works.
  const box = plain
    ? ''
    : isBoxed(r)
    ? `<defs>
<linearGradient id="bg" x1="0" x2="1"><stop offset="0" stop-color="${color}" stop-opacity=".22"/><stop offset=".55" stop-color="${color}" stop-opacity=".07"/><stop offset="1" stop-color="${color}" stop-opacity=".03"/></linearGradient>
<linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".10"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<clipPath id="cc">${cardShape(x0 + 0.5, 2.5, cw, H - 5, ``, 12)}</clipPath>
</defs>
${isLive ? `<style>.edge{animation:edge 1.6s ease-in-out infinite}@keyframes edge{50%{stroke-opacity:.9}}.sweep{animation:sweep 2.4s linear infinite}@keyframes sweep{from{transform:translateX(-160px)}to{transform:translateX(${W}px)}}@media (prefers-reduced-motion: reduce){.edge,.sweep{animation:none}}</style>` : ''}
${cardShape(x0 + 0.5, 2.5, cw, H - 5, `fill="url(#bg)"${isFolded ? ' opacity=".5"' : ''}`, 12)}
${isLive ? `<g clip-path="url(#cc)"><rect class="sweep" x="0" y="0" width="140" height="${H}" fill="url(#sh)"/></g>` : ''}
${cardShape(x0 + 0.5, 2.5, cw, H - 5, `class="${isLive ? 'edge' : ''}" fill="none" stroke="${color}" stroke-opacity="${isLive ? 0.45 : 0.28}" stroke-width="${isLive ? 1.4 : 1}"`, 12)}
${isFolded ? '' : `<rect x="${x0 + 0.5}" y="14" width="3" height="${H - 28}" rx="1.5" fill="${color}"/>`}`
    : r.kind === 'role'
      ? `<defs><linearGradient id="rg" x1="0" x2="1"><stop offset="0" stop-color="${color}" stop-opacity=".30"/><stop offset="1" stop-color="${color}" stop-opacity=".04"/></linearGradient></defs>
<rect x="${x0 - 2}" y="5" width="${W - x0 + 2}" height="${H - 10}" rx="${(H - 10) / 2}" fill="url(#rg)"/>`
      : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><path d="${segs.join('')}" fill="none" stroke="#8a8a86" stroke-opacity=".45" stroke-width="1.3" stroke-linecap="round"/>${box}${nested}</svg>`
}

const roleSvg = (W: number, r: Extract<TreeRow, { kind: 'role' }>): string => {
  const meta = `${r.count} ${r.count === 1 ? 'agent' : 'agents'}${r.running ? `  ·  ${r.running} working` : ''}`
  return stillSvg(
    W,
    ROLE_H,
    `<circle cx="10" cy="${ROLE_H / 2}" r="4" fill="${r.color}"/>
<text class="t" x="21" y="${ROLE_H / 2 + 4.5}" font-family="${FONT}" font-size="13" font-weight="600">${xml(r.role)}<tspan class="s" font-weight="400" font-size="11.5">   ${xml(meta)}</tspan></text>`,
  )
}

// Confetti over the manager card while the crew celebrates.
const CONFETTI = ['#F5C542', '#E58FB5', '#5EC8D8', '#9CCB6B', '#B58BE5', '#E5875E']
const confetti = (W: number, H: number): string =>
  `<style>.cf{animation:cf 1.6s linear infinite}@keyframes cf{from{transform:translateY(-20px) rotate(0)}to{transform:translateY(${H + 20}px) rotate(540deg)}}@media (prefers-reduced-motion: reduce){.cf{animation:none;opacity:0}}</style>` +
  Array.from({ length: 22 }, (_, i) => {
    const x = Math.round(((i * 97) % 100) / 100 * (W - 20)) + 10
    return `<rect class="cf" style="animation-delay:-${((i * 0.37) % 1.6).toFixed(2)}s;transform-box:fill-box" x="${x}" y="0" width="5" height="8" rx="1" fill="${CONFETTI[i % CONFETTI.length]}"/>`
  }).join('')

const MANAGER_BASE_H = 66 + 2 * (40 + 8) + 26 + 14

// The boss's frame: a gold-to-violet ring that turns around the card, a soft
// glow under it, faster while the manager works.
const bossFrame = (W: number, H: number, isWorking: boolean): string => {
  const cx = W / 2
  const cy = H / 2
  const dur = isWorking ? 3 : 7
  return `<defs>
<linearGradient id="boss" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="${H}">
${[0, 0.3, 0.55, 0.8, 1].map((o, i) => `<stop offset="${o}" stop-color="${SKIN.boss[i] ?? SKIN.colors.accent}"/>`).join('')}
<animateTransform attributeName="gradientTransform" type="rotate" from="0 ${cx} ${cy}" to="360 ${cx} ${cy}" dur="${dur}s" repeatCount="indefinite"/>
</linearGradient>
<linearGradient id="bossStill" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="${W}" y2="${H}">
${[0, 0.3, 0.55, 0.8, 1].map((o, i) => `<stop offset="${o}" stop-color="${SKIN.boss[i] ?? SKIN.colors.accent}"/>`).join('')}
</linearGradient>
<linearGradient id="bossbg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="${SKIN.boss[0]}" stop-opacity=".16"/><stop offset=".5" stop-color="${SKIN.boss[2]}" stop-opacity=".06"/><stop offset="1" stop-color="${SKIN.boss[3]}" stop-opacity=".10"/></linearGradient>
<filter id="glow" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="3.5"/></filter>
</defs>
<style>.bossglow{animation:bg ${isWorking ? 1.6 : 3.2}s ease-in-out infinite}@keyframes bg{50%{opacity:.25}}@media (prefers-reduced-motion: reduce){.bossglow{animation:none}}</style>
<g class="smil">${cardShape(4, 4, W - 8, H - 8, `class="bossglow" fill="none" stroke="url(#boss)" stroke-width="5" opacity=".55" filter="url(#glow)"`, 14)}</g><g class="still">${cardShape(4, 4, W - 8, H - 8, `fill="none" stroke="url(#bossStill)" stroke-width="5" opacity=".4" filter="url(#glow)"`, 14)}</g>
${cardShape(4, 4, W - 8, H - 8, `class="tile"`, 14)}
${cardShape(4, 4, W - 8, H - 8, `fill="url(#bossbg)"`, 14)}
<g class="smil">${cardShape(4, 4, W - 8, H - 8, `fill="none" stroke="url(#boss)" stroke-width="1.8"`, 14)}</g><g class="still">${cardShape(4, 4, W - 8, H - 8, `fill="none" stroke="url(#bossStill)" stroke-width="1.8"`, 14)}</g>`
}

// A pixel crown on the manager crab's head, in the crab's own 30×28 grid.
const crown = (x: number, y: number, scale: number): string => {
  if (SKIN.cast && CASTS[SKIN.cast]) return ''
  const px: string[] = []
  const f = (cx: number, cy: number, w: number, h: number, c: string) => px.push(`<rect x="${cx}" y="${cy}" width="${w}" height="${h}" fill="${c}"/>`)
  f(9, 7, 12, 3, '#F5C542')
  f(9, 4, 2, 3, '#F5C542')
  f(14, 2, 2, 5, '#F5C542')
  f(19, 4, 2, 3, '#F5C542')
  f(9, 9, 12, 1, '#C99A1E')
  f(14, 7, 2, 2, '#E5675E')
  f(10, 8, 1, 1, '#5EC8D8')
  f(19, 8, 1, 1, '#5EC8D8')
  f(14, 1, 2, 1, '#FFF3C4')
  return `<g transform="translate(${x},${y}) scale(${scale})" shape-rendering="crispEdges"><g class="crownbob">${px.join('')}</g></g>`
}
const LIMITS_H = 30
const managerHeight = (_info: Env): number => MANAGER_BASE_H

// The usage card sits above the manager: the account's limits row by row, then
// the models this session has used and the tokens each has burned.
const LIMIT_ROW_H = 34
const MODEL_ROW_H = 22
const hasLimits = (info: Env): boolean => (info.limits ?? []).length > 0 || Object.keys(info.modelTokens ?? {}).length > 0

// `seven_day_fable` → "Weekly · Fable"; the plain windows read as the app names them.
const limitName = (kind: string): string => {
  if (kind === 'five_hour') return 'Session limit'
  if (kind === 'seven_day') return 'Weekly · all models'
  if (kind === 'spend_limit') return 'Spend limit'
  const m = /^seven_day_(.+)$/.exec(kind)
  const tail = (m ? m[1] : kind) ?? kind
  const word = tail.replace(/[_-]+/g, ' ').replace(/^./, c => c.toUpperCase())
  return m ? `Weekly · ${word}` : word
}
const limitRank = (kind: string): number => (kind === 'five_hour' ? 0 : kind === 'seven_day' ? 1 : kind.startsWith('seven_day') ? 2 : 3)

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
// Under a day away: "Resets in 4 hr 12 min"; further: "Resets Sat 7:00 PM".
const resetLabel = (iso: string | undefined, at: number): string => {
  const when = iso ? Date.parse(iso) : NaN
  if (!Number.isFinite(when) || when <= at) return ''
  const mins = Math.round((when - at) / 60000)
  if (mins < 1440) {
    const h = Math.floor(mins / 60)
    const m = mins % 60
    return `Resets in ${h ? `${h} hr ` : ''}${m} min`
  }
  const d = new Date(when)
  const hour = d.getHours() % 12 || 12
  return `Resets ${DAYS[d.getDay()]} ${hour}:${String(d.getMinutes()).padStart(2, '0')} ${d.getHours() < 12 ? 'AM' : 'PM'}`
}

const sortedLimits = (info: Env) => [...(info.limits ?? [])].sort((x, y) => limitRank(x.kind) - limitRank(y.kind))
const sortedModels = (info: Env): [string, number][] =>
  Object.entries(info.modelTokens ?? {})
    .filter(([, n]) => n > 0)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 8)

const sortedAll = (all: AllTime): [string, number][] =>
  Object.entries(all.models)
    .filter(([, n]) => n > 0)
    .sort((x, y) => y[1] - x[1])
    .slice(0, 6)

// The usage card read aloud; before any limit or token is known it says so, not "Usage: . ".
const usageAlt = (info: Env): string => {
  const limits = sortedLimits(info).map(l => `${limitName(l.kind)} ${Math.round(l.percentUsed)}%`)
  const models = sortedModels(info).map(([m, n]) => `${modelName(m)} ${fmtTokens(n)} tokens`)
  return limits.length || models.length ? `Usage: ${[limits.join(', '), models.join(', ')].filter(Boolean).join('. ')}` : 'Usage: no data yet'
}

const usageHeight = (info: Env, all: AllTime = { since: '', models: {} }): number => {
  const limits = sortedLimits(info).length
  const models = sortedModels(info).length
  const every = sortedAll(all).length
  // Before the first reply there is nothing to show yet: one line says so.
  return 34 + (limits ? limits * LIMIT_ROW_H : 22) + (models ? 30 + models * MODEL_ROW_H : 0) + (every ? 30 + every * MODEL_ROW_H : 0) + 8
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const shortDate = (iso: string): string => {
  const d = new Date(iso)
  return Number.isFinite(d.getTime()) ? `${MONTHS[d.getMonth()]} ${d.getDate()}` : ''
}

// A limit as a HUD gauge: segments that fill toward a glowing tip, ticks at the
// quarters, the share in the gauge's own colour.
const segmentBar = (x: number, y: number, w: number, pct: number, tone: string): string => {
  const gap = 2
  const n = Math.max(12, Math.floor(w / 9))
  const sw = (w - gap * (n - 1)) / n
  const lit = Math.round((n * Math.max(0, Math.min(100, pct))) / 100)
  const segs = Array.from({ length: n }, (_, i) => {
    const sx = (x + i * (sw + gap)).toFixed(1)
    if (i >= lit) return `<rect x="${sx}" y="${y}" width="${sw.toFixed(1)}" height="8" rx="1" class="k"/>`
    const isTip = i === lit - 1
    const alpha = (0.45 + 0.55 * ((i + 1) / Math.max(1, lit))).toFixed(2)
    return `<rect x="${sx}" y="${y}" width="${sw.toFixed(1)}" height="8" rx="1" fill="${tone}" fill-opacity="${isTip ? 1 : alpha}"${isTip ? ' class="live"' : ''}/>`
  }).join('')
  const ticks = [25, 50, 75].map(q => `<rect x="${(x + (w * q) / 100).toFixed(1)}" y="${y + 10}" width="1" height="3" fill="${tone}" fill-opacity=".35"/>`).join('')
  return segs + ticks
}

// The band's gauge while its share is a guess that climbs with the time: drawn at the
// minute's start, and each segment that lights within the minute switches on inside
// the image at its own second, so the gauge fills without a redraw.
const liveSegmentBar = (x: number, y: number, w: number, at: number, pctAt: (t: number) => number, tone: string): string => {
  const t0 = at - (at % 60_000)
  const gap = 2
  const n = Math.max(12, Math.floor(w / 9))
  const sw = (w - gap * (n - 1)) / n
  const litOf = (pct: number) => Math.round((n * Math.max(0, Math.min(100, pct))) / 100)
  let lit = litOf(pctAt(t0))
  const later: string[] = []
  for (let i = 1; i < LIVE_N; i++) {
    const t = t0 + i * 1000
    const next = litOf(pctAt(t))
    for (; lit < next; lit++) later.push(`<rect x="${(x + lit * (sw + gap)).toFixed(1)}" y="${y}" width="${sw.toFixed(1)}" height="7" rx="1" fill="${tone}" opacity="0"><set attributeName="opacity" to="1" begin="${pin(t)}" fill="freeze"/></rect>`)
  }
  return `${segmentBar(x, y, w, pctAt(t0), tone).replace(/height="8"/g, 'height="7"')}${later.join('')}`
}

// A heading's short rail: the accent, or the skin's trim (yellow with an ink edge on Invincible's classic suit).
const railSvg = (x: number, y: number, h: number): string =>
  SKIN.trim ? `<rect x="${x}" y="${y}" width="3" height="${h}" rx="1" fill="${SKIN.trim.hi}" stroke="${SKIN.trim.ink}" stroke-width="1" paint-order="stroke"/>` : `<rect x="${x}" y="${y}" width="3" height="${h}" rx="1" fill="${SKIN.colors.accent}"/>`
// A section's heading: a short rail in the accent, the title, a note at the right.
const usageHead = (x: number, y: number, w: number, title: string, note: string): string =>
  `<line class="ln" x1="${x}" y1="${y + 4.5}" x2="${x + w}" y2="${y + 4.5}"/>
${railSvg(x, y + 13, 12)}
<text class="s" x="${x + 9}" y="${y + 23}" font-family="${FONT}" font-size="11.5" font-weight="600">${xml(title)}</text>
<text class="m" x="${x + w}" y="${y + 23}" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${xml(note)}</text>`

// Model rows: the family's colour, a gradient that brightens to a glowing cap,
// the model's share of the list and its tokens.
const modelRows = (x: number, y: number, w: number, rows: [string, number][], id: string): { body: string; defs: string; height: number } => {
  const most = rows[0]?.[1] ?? 1
  const total = rows.reduce((a, r) => a + r[1], 0) || 1
  const nameW = Math.min(140, Math.round(w * 0.32))
  const barX = x + nameW + 8
  const barW = Math.max(40, w - nameW - 8 - 108)
  const defs: string[] = []
  const body = rows
    .map(([model, n], i) => {
      const name = modelName(model)
      const col = modelColor(name)
      const ry = y + i * MODEL_ROW_H
      const fill = Math.max(6, (barW * n) / most)
      const share = Math.round((n / total) * 100)
      defs.push(`<linearGradient id="${id}${i}" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity=".18"/><stop offset="1" stop-color="${col}"/></linearGradient>`)
      return `<circle cx="${x + 3}" cy="${ry + 10}" r="3" fill="${col}"/>
<text class="t" x="${x + 11}" y="${ry + 14}" font-family="${FONT}" font-size="12" font-weight="600">${xml(fitText(name, 12, nameW - 11))}</text>
<rect class="k" x="${barX}" y="${ry + 7}" width="${barW}" height="6" rx="3"/>
<rect x="${barX}" y="${ry + 7}" width="${fill.toFixed(1)}" height="6" rx="3" fill="url(#${id}${i})"/>
<circle cx="${(barX + fill - 3).toFixed(1)}" cy="${ry + 10}" r="3.5" fill="${col}"/>
<text class="m" x="${x + w - 64}" y="${ry + 14}" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${share}%</text>
<text class="t" x="${x + w}" y="${ry + 14}" text-anchor="end" font-family="${FONT}" font-size="12.5" font-weight="700" font-variant-numeric="tabular-nums">${fmtTokens(n)}</text>`
    })
    .join('\n')
  return { body, defs: defs.join(''), height: rows.length * MODEL_ROW_H }
}

const usageSvg = (W: number, info: Env, at: number, all: AllTime = { since: '', models: {} }): string => {
  const H = usageHeight(info, all)
  const x0 = 14
  const w = W - 28
  const out: string[] = []
  const defs: string[] = []
  let y = 34
  for (const l of sortedLimits(info)) {
    const pct = Math.max(0, Math.min(100, l.percentUsed))
    const tone = pct >= 90 ? SKIN.colors.alert : pct >= 70 ? SKIN.colors.warn : SKIN.colors.meter
    const full = resetLabel(l.resetsAt, at)
    const nameW = textWidth(limitName(l.kind), 12.5) * 1.05
    const resetRoom = w - 46 - nameW - 14
    const reset = [full, full.replace(/^Resets (in )?/, '')].find(r => textWidth(r, 11) <= resetRoom) ?? ''
    out.push(`<text class="t" x="${x0}" y="${y + 11}" font-family="${FONT}" font-size="12.5" font-weight="600">${xml(fitText(limitName(l.kind), 12.5, w - 46 - 8))}</text>
<text class="m" x="${x0 + w - 46}" y="${y + 11}" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${xml(reset)}</text>
<text x="${x0 + w}" y="${y + 12}" text-anchor="end" font-family="${FONT}" font-size="15" font-weight="800" fill="${tone}" font-variant-numeric="tabular-nums">${Math.round(l.percentUsed)}%</text>
${segmentBar(x0, y + 17, w, pct, tone)}`)
    y += LIMIT_ROW_H
  }
  const models = sortedModels(info)
  if (models.length) {
    out.push(usageHead(x0, y, w, 'Models used this session', `${fmtTokens(models.reduce((a, r) => a + r[1], 0))} tokens`))
    y += 30
    const rows = modelRows(x0, y, w, models, 'ms')
    out.push(rows.body)
    defs.push(rows.defs)
    y += rows.height
  }
  // Every session, the history counted in: the same rows, the totals since the first.
  const every = sortedAll(all)
  if (every.length) {
    const total = Object.values(all.models).reduce((x, y) => x + y, 0)
    const since = all.since ? shortDate(all.since) : ''
    out.push(usageHead(x0, y, w, `All sessions${since ? ` since ${since}` : ''}`, `${fmtTokens(total)} in all`))
    y += 30
    const rows = modelRows(x0, y, w, every, 'ma')
    out.push(rows.body)
    defs.push(rows.defs)
    y += rows.height
  }
  return svg(
    W,
    H,
    `<defs>${defs.join('')}</defs>
${cardShape(0.5, 0.5, W - 1, H - 1, `class="tile"`, 14)}
${railSvg(x0, 11, 14)}
<text class="t gl" x="${x0 + 9}" y="23" font-family="${FONT}" font-size="14" font-weight="800" letter-spacing=".4">Usage</text>
${sortedLimits(info).length ? '' : `<text class="m" x="${x0}" y="48" font-family="${FONT}" font-size="12">${xml(fitText("Your limits show up after Claude's first reply.", 12, w))}</text>`}
${out.join('\n')}`,
  )
}

const LIMIT_NAMES: Record<string, string> = { five_hour: 'Session', seven_day: 'Weekly', spend_limit: 'Spend' }
const LIMIT_ORDER = ['five_hour', 'seven_day', 'spend_limit']

// "resets in 4h 1m", "resets in 2d 5h"; nothing once the time has passed.
const resetsIn = (iso: string | undefined, at: number): string => {
  const when = iso ? Date.parse(iso) : NaN
  if (!Number.isFinite(when) || when <= at) return ''
  const mins = Math.round((when - at) / 60000)
  const d = Math.floor(mins / 1440)
  const h = Math.floor((mins % 1440) / 60)
  const m = mins % 60
  return `resets in ${d ? `${d}d ${h}h` : h ? `${h}h ${m}m` : `${m}m`}`
}

const limitsSvg = (x: number, y: number, w: number, info: Env, at: number): string => {
  const shown = [...(info.limits ?? [])].sort((a, b) => LIMIT_ORDER.indexOf(a.kind) - LIMIT_ORDER.indexOf(b.kind)).slice(0, 2)
  const gap = 14
  const colW = (w - gap * (shown.length - 1)) / Math.max(1, shown.length)
  return shown
    .map((l, i) => {
      const cx = x + i * (colW + gap)
      const pct = Math.max(0, Math.min(100, l.percentUsed))
      const color = gaugeColor(pct)
      const reset = resetsIn(l.resetsAt, at)
      return `<text class="t" x="${cx}" y="${y + 10}" font-family="${FONT}" font-size="11.5" font-weight="600">${xml(LIMIT_NAMES[l.kind] ?? l.kind)}<tspan fill="${color}" font-variant-numeric="tabular-nums">  ${Math.round(l.percentUsed)}%</tspan></text>
${reset ? `<text class="m" x="${cx + colW}" y="${y + 10}" text-anchor="end" font-family="${FONT}" font-size="10.5" font-variant-numeric="tabular-nums">${xml(fitText(reset, 10.5, colW / 2))}</text>` : ''}
<rect class="k" x="${cx}" y="${y + 16}" width="${colW}" height="5" rx="2.5"/>
<rect x="${cx}" y="${y + 16}" width="${Math.max(pct ? 3 : 0, (colW * pct) / 100).toFixed(1)}" height="5" rx="2.5" fill="${color}"/>`
    })
    .join('')
}

const managerStats = (info: Env, t: ReturnType<typeof totals>, crew: number, m: Manager, at: number): Stat[] => [
  { k: 'Model', v: info.model ? modelName(info.model) : '—', color: info.model ? modelColor(modelName(info.model)) : undefined },
  effortStat(info.effort ?? 'default'),
  { k: 'Context', v: info.contextWindow ? `${info.contextPct}%` : '—', viz: info.contextWindow ? { kind: 'ring', pct: info.contextPct } : undefined },
  { k: 'Sub-agents', v: String(crew) },
  { k: 'Agent cost', v: `≈${fmtCost(t.cost)}` },
  m.budgetMin && m.task && m.startedAt
    ? { k: 'Time · budget', v: `${fmtTime(Math.max(0, (m.doneAt ?? at) - m.startedAt))} / ${m.budgetMin}m`, color: budgetTone((m.doneAt ?? at) - m.startedAt, m.budgetMin) || undefined, ...(m.doneAt ? {} : { live: { at, read: tt => `${fmtTime(Math.max(0, tt - m.startedAt))} / ${m.budgetMin}m` } }) }
    : { k: 'Time', v: m.isWorking && m.startedAt ? fmtTime(Math.max(0, at - m.startedAt)) : '—', ...(m.isWorking && m.startedAt ? { live: { at, read: tt => fmtTime(Math.max(0, tt - m.startedAt)) } } : {}) },
]

const managerSvg = (
  W: number,
  m: Manager,
  info: Env,
  flowTitle: string,
  t: ReturnType<typeof totals>,
  crew: number,
  at: number,
  progress: number | null,
  waitingOn = 0,
  estimate?: (t: number) => number,
): string => {
  const textW = W - 68 - 18
  const isParty = (m.celebrateUntil ?? 0) > at
  const status = isParty ? 'Done!' : m.isWorking ? 'Working' : waitingOn ? tr().bgWait : outcomeWord(m) || 'Idle'
  // Held open by background work: the bar stops short of whole.
  if (waitingOn && progress !== null) progress = Math.min(0.95, progress)
  const pillW = Math.round(20 + textWidth(status, 11))
  const H = managerHeight(info)
  return svg(
    W,
    H,
    `${bossFrame(W, H, m.isWorking)}
${dancing(`${crab(14, 26, 'boss', false, m.isWorking, 1.45)}${crown(14, 26, 1.45)}`, isParty)}
${isParty ? confetti(W, H) : ''}
<text x="68" y="24" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${SKIN.boss[0]}" class="gl">Manager<tspan class="s" font-weight="400">${m.isWorking && m.activity ? `  ▸ ${xml(fitText(m.activity, 11.5, textW - pillW - 80))}` : waitingOn ? `  ⧗\uFE0E ${xml(fitText(tr().bgWaiting(waitingOn), 11.5, textW - pillW - 80))}` : flowTitle ? `  ·  ${xml(fitText(flowTitle, 11.5, textW - pillW - 80))}` : ''}</tspan></text>
${((pill: string) => (isPlain() && m.outcome === 'error' && !m.isWorking ? shake(pill, m.doneAt, at) : pill))(`<rect x="${W - 18 - pillW}" y="13" width="${pillW}" height="18" rx="9" fill="${m.isWorking ? ACCENT : '#8a8a86'}" fill-opacity="${m.isWorking ? 1 : 0.25}"/>
<text${m.isWorking ? '' : ' class="t"'} x="${W - 18 - pillW / 2}" y="25.5" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="600"${m.isWorking ? ` fill="${inkOn(ACCENT)}"` : ''}>${status}</text>`)}
<text class="${m.task ? 't' : 'm'}" x="68" y="50" font-family="${FONT}" font-size="14" font-weight="600">${xml(fitText(m.task || 'Waiting for your next request', 14, textW))}</text>
${statGrid(68, 66, W - 68 - 18, managerStats(info, t, crew, m, at))}
${progressBar(68, 66 + statGridHeight(6), W - 68 - 18, progress, '#F5C542', m.isWorking, 'Overall progress', false, estimate && !waitingOn ? { at, read: estimate } : undefined)}`,
  )
}

// The manager's whole job: the plan's accepted share, else its sub-agents' share
// (each running one at its own estimate), else whole once its work is over. A
// background agent still running keeps the job short of whole after the turn ends.
const managerProgress = (f: Flow | null, list: AgentRun[], m: Manager, at = 0): number | null => {
  if (f && !f.isFinished && f.total) return ratio(f)
  const isBusy = m.isWorking || list.some(a => a.status === 'running')
  const fromPlan = planProgress(m.plan)
  if (fromPlan !== null) return isBusy ? fromPlan : 1
  const top = list.filter(a => !a.parentAgentId)
  if (top.some(a => a.status === 'running')) return top.reduce((sum, a) => sum + (a.status === 'running' ? Math.min(0.95, progressOf(a, at) ?? 0) : 1), 0) / top.length
  // No list to count: climb toward 90% over a couple of minutes, never stalling at 0.
  if (m.isWorking) return m.startedAt && at > m.startedAt ? Math.min(0.9, 1 - Math.exp(-(at - m.startedAt) / 90_000)) : 0
  return m.task ? 1 : 0
}
// The same reading as a function of the time, when it is a guess that climbs with it
// (the manager's own clock, or its crew's estimates); undefined when only news moves it.
const managerEstimate = (f: Flow | null, list: AgentRun[], m: Manager, at = 0): ((t: number) => number) | undefined => {
  const read = (t: number) => managerProgress(f, list, m, t) ?? 0
  return at && read(at) !== read(at + 60_000) ? read : undefined
}

// Terminal: the tree as text, `├─` and `└─` like a file listing.
const treePrefix = (r: TreeRow): string =>
  r.lines.slice(0, r.depth - 1).map(isOn => (isOn ? '│ ' : '  ')).join('') + (r.isLast ? '└─ ' : '├─ ')

// --- the workflow card: each step of the work in hand, with its own bar. The
// plan's tasks when a flow is reported, else the sub-agents at work, else the
// manager's own request.

type StepState = 'done' | 'running' | 'failed' | 'stopped' | 'waiting'
type WorkStep = { key: string; title: string; color: string; state: StepState; progress: number | null; note: string; est?: (t: number) => number }

const stepOfRun = (a: AgentRun, at?: number): Pick<WorkStep, 'state' | 'progress' | 'note' | 'est'> => ({
  state: a.status === 'running' ? 'running' : a.status === 'failed' ? 'failed' : a.status === 'stopped' ? 'stopped' : 'done',
  progress: progressOf(a, at),
  note: a.stepNote ?? '',
  ...(at && isEstimated(a) ? { est: (t: number) => estimateOf(a, t) } : {}),
})

const workSteps = (f: Flow | null, list: AgentRun[], boss: Manager, at?: number): WorkStep[] => {
  if (f && !f.isFinished && f.tasks.length) {
    return f.tasks.map((t, i) => {
      const run = [...list].reverse().find(a => norm(a.description) === norm(t.title))
      const tier = t.tier in TIER_COLOR ? t.tier : 'other'
      const base = { key: `task-${i}`, title: `${i + 1}. ${t.title}`, color: colorOf(tier) }
      return run ? { ...base, ...stepOfRun(run, at) } : { ...base, state: 'waiting' as const, progress: null, note: '' }
    })
  }
  if (boss.plan?.length) {
    return boss.plan.map((st, i) => ({
      key: `plan-${i}`,
      title: `${i + 1}. ${st.content}`,
      color: ACCENT,
      state: st.status === 'completed' ? ('done' as const) : st.status === 'in_progress' ? ('running' as const) : ('waiting' as const),
      progress: st.status === 'completed' ? 1 : null,
      note: '',
    }))
  }
  const top = crewOrder(list, false)
    .filter(a => !a.parentAgentId)
    .slice(0, 8)
  if (top.length) return top.map(a => ({ key: a.id, title: a.description || a.type, color: runRoleColor(a), ...stepOfRun(a, at) }))
  if (boss.task) {
    return [{ key: 'main', title: boss.task, color: ACCENT, state: boss.isWorking ? 'running' : 'done', progress: boss.isWorking ? null : 1, note: '' }]
  }
  return []
}

const STEP_H = 26
const WORK_HEAD = 46
// Every step is listed, however long the plan: only past what one Svg can be tall
// (4096px) does it show a window of rows and a count.
const MAX_STEPS = 150
const LIVE_STEPS = 8
const DONE_FOLD = 'done-fold'
// With finished work folded, the done steps become one line ahead of the rest.
const foldSteps = (steps: WorkStep[], foldDone: boolean): WorkStep[] => {
  const done = steps.filter(st => st.state === 'done').length
  if (!foldDone || !done) return steps
  const fold: WorkStep = { key: DONE_FOLD, title: `${done} finished ${done === 1 ? 'step' : 'steps'}`, color: DONE, state: 'done', progress: null, note: '' }
  return [fold, ...steps.filter(st => st.state !== 'done')]
}
const shownSteps = (steps: WorkStep[], foldDone = false): WorkStep[] => {
  const all = foldSteps(steps, foldDone)
  if (all.length <= MAX_STEPS) return all
  const firstOpen = Math.max(0, all.findIndex(st => st.state !== 'done'))
  const start = Math.min(firstOpen, all.length - MAX_STEPS)
  return all.slice(start, start + MAX_STEPS)
}
const workflowHeight = (steps: WorkStep[], foldDone = false): number =>
  WORK_HEAD + Math.max(1, shownSteps(steps, foldDone).length) * STEP_H + (foldSteps(steps, foldDone).length > MAX_STEPS ? 18 : 0) + 10

const stepMark = (st: WorkStep, y: number): string => {
  if (st.state === 'done')
    return `<path d="M19 ${y + 13}l3.5 3.5 6.5-7" fill="none" stroke="${DONE}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`
  if (st.state === 'failed') return `<path d="M20 ${y + 9}l8 8M28 ${y + 9}l-8 8" stroke="#D0453F" stroke-width="1.8" stroke-linecap="round"/>`
  if (st.state === 'stopped') return `<rect x="20.5" y="${y + 9.5}" width="7" height="7" rx="1.5" fill="#8a8a86"/>`
  if (st.state === 'running') return `<circle class="live" cx="24" cy="${y + 13}" r="4" fill="${st.color}"/>`
  return `<circle cx="24" cy="${y + 13}" r="4.5" fill="none" stroke="#8a8a86" stroke-width="1.4"/>`
}

const workflowSvg = (W: number, f: Flow | null, steps: WorkStep[], at = 0, foldDone = false): string => {
  const H = workflowHeight(steps, foldDone)
  const isPlan = Boolean(f && !f.isFinished && f.tasks.length)
  const doneCount = steps.filter(st => st.state === 'done').length
  const overall = isPlan && f ? ratio(f) : steps.length ? doneCount / steps.length : 0
  const head = isPlan && f ? f.title : steps.length ? 'Current work' : 'Nothing running'
  const right = steps.length ? `${doneCount}/${steps.length} done` : ''
  const barW = W - 28
  const rowBarW = Math.min(140, Math.round(W * 0.28))
  const bx = W - 14 - rowBarW
  const visible = shownSteps(steps, foldDone)
  const hidden = foldSteps(steps, foldDone).length - visible.length
  // A long plan with many steps at work: only the first few count up inside the image
  // (~2K each); the rest show their share as plain text.
  const counting = new Set(visible.filter(st => st.est).slice(0, LIVE_STEPS).map(st => st.key))
  const rows = visible.map((st, i) => {
    const y = WORK_HEAD + i * STEP_H
    if (st.key === DONE_FOLD)
      return `${stepMark(st, y)}
<text class="s" x="36" y="${y + 17}" font-family="${FONT}" font-size="12.5">${xml(st.title)}</text>`
    const textW = W - 36 - rowBarW - 56
    const label = st.note ? `${st.title} — ${st.note}` : st.title
    const pct = st.progress === null ? null : Math.round(st.progress * 100)
    // A running step that reports no progress gets a sweeping segment instead of a number.
    let fill = ''
    const widthOf = (p: number) => Math.max(p ? 3 : 0, (rowBarW * p) / 100)
    // An estimate glides and counts inside the image; a reported share glides from the last one.
    const est = st.est && at && counting.has(st.key) ? st.est : undefined
    if (st.state !== 'waiting' && pct === null) {
      fill = `<rect x="${bx}" y="${y + 10}" width="${Math.round(rowBarW * 0.3)}" height="6" rx="3" fill="${st.color}" class="smil"><animate attributeName="x" values="${bx};${bx + rowBarW * 0.7};${bx}" dur="1.8s" repeatCount="indefinite"/></rect>`
    } else if (pct !== null && est) {
      const live = liveWidth(at, t => widthOf(Math.round(est(t) * 100)))
      fill = `<rect x="${bx}" y="${y + 10}" width="${live.start}" height="6" rx="3" fill="${st.color}">${live.animate}</rect>`
    } else if (pct !== null) {
      fill = `<rect x="${bx}" y="${y + 10}" width="${widthOf(pct).toFixed(1)}" height="6" rx="3" fill="${st.state === 'done' ? DONE : st.color}">${glide(`wf-${st.key}`, widthOf(pct))}</rect>`
    }
    const side = pct === null ? (st.state === 'waiting' ? 'waiting' : '') : `${pct}%`
    const sideAttrs = `class="m" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums"`
    return `${stepMark(st, y)}
<text class="${st.state === 'waiting' ? 's' : 't'}" x="36" y="${y + 17}" font-family="${FONT}" font-size="12.5"${st.state === 'running' ? ' font-weight="600"' : ''}>${xml(fitText(label, 12.5, textW))}</text>
<rect class="k" x="${bx}" y="${y + 10}" width="${rowBarW}" height="6" rx="3"/>${fill}
${pct !== null && est ? liveText(bx - 8, y + 17, at, 11, sideAttrs, t => `${Math.round(est(t) * 100)}%`) : `<text x="${bx - 8}" y="${y + 17}" ${sideAttrs}>${side}</text>`}`
  })
  const empty = `<text class="m" x="14" y="${WORK_HEAD + 16}" font-family="${FONT}" font-size="12">Steps show up here when Claude starts working.</text>`
  return svg(
    W,
    H,
    `${cardShape(0.5, 0.5, W - 1, H - 1, `class="tile"`, 14)}
<text class="t" x="14" y="22" font-family="${FONT}" font-size="13" font-weight="600">Workflow<tspan class="s" font-weight="400" font-size="12">   ${xml(fitText(head, 12, W - 200))}</tspan></text>
<text class="m" x="${W - 14}" y="22" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${right}</text>
<rect class="k" x="14" y="30" width="${barW}" height="4" rx="2"/>
<rect x="14" y="30" width="${(barW * overall).toFixed(1)}" height="4" rx="2" fill="${overall >= 1 ? DONE : ACCENT}">${glide('wf-all', barW * overall)}</rect>
${steps.length ? rows.join('\n') : empty}
${hidden ? `<text class="m" x="36" y="${WORK_HEAD + visible.length * STEP_H + 12}" font-family="${FONT}" font-size="11">+${hidden} more steps</text>` : ''}`,
  )
}

const STEP_GLYPH: Record<StepState, string> = { done: '✓', running: '●', failed: '✗', stopped: '■', waiting: '○' }

// --- the hierarchy: the whole crew as a pyramid, the manager on top, its roles
// fanned out beneath, each role's agents under it and anything they started below.

type OrgNode = {
  isStuck?: boolean
  /** What the agent has cost so far: its price tag in the tree. */
  costUsd?: number
  /** Running but silent: drawn still, so the motion never says "working" when the text says "quiet". */
  isQuiet?: boolean
  party?: boolean
  id: string
  label: string
  color: string
  costume?: string
  kind: 'manager' | 'role' | 'agent' | 'more' | 'tokens'
  status?: AgentStatus
  children: OrgNode[]
  x?: number
  depth?: number
}

const ORG_MAX_PER_ROLE = 6
const ORG_MAX_DEPTH = 5

// The crew of the request in hand, as the crew rows count it (background agents
// carried in from an earlier prompt too); before any request, the most recent dozen.
// A whole session's crews would not fit one drawing.
const currentCrew = (list: AgentRun[], boss: Manager): AgentRun[] => (boss.startedAt ? crewOf(list, boss) : list.slice(-12))

// The agents of the request in hand: started since its task began; before any
// request, every agent there is.
// Background agents and workflow runs outlive the prompt that started them: one
// still running belongs to the job in hand too, so a new prompt neither hides it
// nor calls the job done under it.
// An earlier job carried here keeps its agents in the crew after they finish, with
// their cost: the carried job ends only once they are all in.
const crewOf = (all: AgentRun[], boss: Manager): AgentRun[] => {
  if (!boss.startedAt) return all
  const carried = new Set(boss.carried?.ids ?? [])
  return all.filter(a => a.startedAt >= boss.startedAt - 1000 || a.status === 'running' || carried.has(a.id))
}
// The safety net never lets go on its own: a running agent holds the job open until
// it reports back or the person releases it (/missioncontrol release). After an hour
// of silence it checks in with the person instead, then once more each quiet hour.
const CHECKIN_MS = 60 * 60_000
const lastSeen = (a: AgentRun): number => a.lastProgressAt ?? a.startedAt
const isHolding = (a: AgentRun): boolean => a.status === 'running'
// When it was last heard from: a tool call still in flight (a long build, a
// permission prompt) is a sign of life now, and so is a busy sub-agent it waits on.
const heardAt = (a: AgentRun, list: readonly AgentRun[], at: number, depth = 0): number => {
  // A held agent (its loop waits on work of its own) is checked with the engine each second.
  if (a.toolsInFlight || a.heldAt) return at
  const kids = a.agentId && depth < 5 ? list.filter(k => k.parentAgentId === a.agentId && k.status === 'running') : []
  return Math.max(lastSeen(a), ...kids.map(k => heardAt(k, list, at, depth + 1)))
}
// How old a streaming agent's sign of life may get before it is stamped again.
const STAMP_STALE_MS = 30_000
const isDueCheckIn = (a: AgentRun, list: readonly AgentRun[], at: number): boolean => isHolding(a) && at - Math.max(heardAt(a, list, at), a.checkedInAt ?? 0) >= CHECKIN_MS
// Flagged quiet and still running: a finished agent is never drawn as stuck.
const isQuiet = (a: AgentRun): boolean => a.status === 'running' && Boolean(a.isStuck)

// A finished job shows through its celebration, then the panel starts clean:
// no old crew, plan or pyramid until the next request.
// Work Claude starts after that (a follow-up agent, a schedule's) is never hidden.
const isCleared = (boss: Manager, at: number): boolean => Boolean(boss.doneAt) && !boss.isWorking && at > (boss.doneAt ?? 0) + CELEBRATE_MS
const visibleCrew = (all: AgentRun[], boss: Manager, at: number): AgentRun[] =>
  isCleared(boss, at) ? all.filter(a => a.status === 'running' || a.startedAt > (boss.doneAt ?? 0)) : crewOf(all, boss)
const managerView = (boss: Manager, at: number): Manager => (isCleared(boss, at) ? { ...boss, task: '', plan: [], activity: '' } : boss)
// How a job that ended short reads in place of "Idle" until the next request.
// A small job that ended well keeps a still "Done" until the next prompt: no hop, no confetti.
const outcomeWord = (boss: Manager): string => (boss.outcome === 'error' ? 'Error' : boss.outcome === 'stopped' ? 'Stopped' : boss.settled ? 'Done' : '')

const orgTree = (all: AgentRun[], boss: Manager, at = 0, mood: 0 | 1 | 2 = 0): OrgNode => {
  const list = currentCrew(all, boss)
  const ids = new Set(list.map(a => a.agentId).filter(Boolean))
  const ordered = crewOrder(list, false)
  const agentNode = (a: AgentRun, depth: number): OrgNode => ({
    id: a.id,
    // The role is drawn above it: "Designer: palette ideas" reads "palette ideas".
    label: (a.description || a.type).replace(NAMED_ROLE_PREFIX, ''),
    color: runRoleColor(a),
    costume: costumeFor(a),
    isStuck: isQuiet(a) || isOver(a),
    isQuiet: isQuiet(a),
    costUsd: a.costUsd,
    kind: 'agent',
    status: a.status,
    children: depth >= ORG_MAX_DEPTH ? [] : ordered.filter(k => a.agentId && k.parentAgentId === a.agentId).map(k => agentNode(k, depth + 1)),
  })
  const top = ordered.filter(a => !a.parentAgentId || !ids.has(a.parentAgentId))
  const roles = [...new Set(top.map(runRole))]
  return {
    id: 'manager',
    label: 'Manager',
    color: '#F5C542',
    kind: 'manager',
    status: boss.isWorking ? 'running' : 'done',
    party: (boss.celebrateUntil ?? 0) > at,
    children: [
      // The token manager always stands right under the boss.
      { id: 'org-tokens', label: 'Token Manager', color: MOOD_COLOR[mood], costume: 'banker', kind: 'tokens' as const, status: boss.isWorking ? ('running' as const) : ('done' as const), children: [] },
      ...roles.map(role => {
      const members = top.filter(a => runRole(a) === role)
      const shown = members.slice(0, ORG_MAX_PER_ROLE).map(a => agentNode(a, 3))
      const more = members.length - shown.length
      return {
        id: `org-role-${role}`,
        label: role,
        color: members[0] ? runRoleColor(members[0]) : ACCENT,
        costume: members[0] ? costumeFor(members[0]) : 'other',
        kind: 'role' as const,
        status: members.some(a => a.status === 'running') ? ('running' as const) : ('done' as const),
        children: more ? [...shown, { id: `org-more-${role}`, label: `+${more} more`, color: '#8a8a86', kind: 'more' as const, children: [] }] : shown,
      }
    }),
    ],
  }
}

const orgLeaves = (n: OrgNode): number => (n.children.length ? n.children.reduce((sum, c) => sum + orgLeaves(c), 0) : 1)
const orgDepth = (n: OrgNode): number => 1 + Math.max(0, ...n.children.map(orgDepth))

const ORG_LEVEL_H = 104
// The boss is drawn larger: the levels under it start this much lower.
const BOSS_EXTRA = 40
const ORG_TOP = 18
const BOSS_SCALE = 1.7
const CREW_SCALE = 1.15
// The engine refuses an Svg source over 131072 characters, and then draws
// nothing of the pane: past this, the pyramid falls back to its light drawing.
const SVG_MAX = 120_000
const orgSource = (W: number, root: OrgNode): string => {
  const full = orgSvg(W, root)
  return full.length <= SVG_MAX ? full : orgSvg(W, root, true)
}

const orgHeight = (root: OrgNode): number => ORG_TOP + (orgDepth(root) > 1 ? BOSS_EXTRA : 0) + (orgDepth(root) - 1) * ORG_LEVEL_H + 76 + 14

// Leaves get equal slots left to right; a parent sits centred over its children.
const orgLayout = (root: OrgNode, W: number): number => {
  const slot = W / Math.max(1, orgLeaves(root))
  let cursor = 0
  const place = (n: OrgNode, depth: number) => {
    n.depth = depth
    if (!n.children.length) {
      n.x = Math.round((cursor + 0.5) * slot * 10) / 10
      cursor += 1
      return
    }
    n.children.forEach(c => place(c, depth + 1))
    n.x = Math.round(((n.children[0]?.x ?? 0) + (n.children.at(-1)?.x ?? 0)) * 5) / 10
  }
  place(root, 0)
  return slot
}

// Sparks thrown off a working crab: three pixels that rise and fade, out of step.
// Drawn once in the hierarchy's defs (ORG_MARKS) and placed, in the crab's colour.
const sparks = (x: number, y: number, color: string): string => `<use href="#spk" x="${r2(x)}" y="${r2(y)}" color="${color}"/>`
// The marks every crab of the hierarchy shares: its sparks and its done or failed badge.
const orgMarks = (): string =>
  `<g id="spk">${[0, 1, 2].map(i => `<rect class="spark s${i}" x="${i * 6 - 6}" width="3" height="3" fill="${i === 1 ? '#F5C542' : 'currentColor'}"/>`).join('')}</g>
<g id="bok"><circle r="6" fill="${DONE}"/><path d="M-3 0l2 2 4-4.5" fill="none" stroke="${inkOn(DONE)}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g>
<g id="bno"><circle r="6" fill="#D0453F"/><path d="M-2.5 -2.5l5 5M2.5 -2.5l-5 5" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></g>`

// The pane's crew view stands in each Cyberpunk skin's own place, behind the crew: Night City in the rain (2077), the
// tower turning (Arasaka), the moon turning (Lucy), the stage (SAMURAI). Stepped loops, no filters, under every label.
const cyberPane = (egg: CyberEgg, W: number, H: number, working: boolean): string => {
  const one = (x: { svg: string; css: string }) => `<style>${x.css}</style>${x.svg}`
  if (egg === 'runners') return one(city({ id: 'cpps', W, y: H - 44, h: 44, sc: 2, rain: 0.2, rainH: H }))
  if (egg === 'corpo') return `<g opacity=".85">${one(tower({ id: 'arpt', x: W - 34, y: H - 6, sc: 1.4, period: 20 }))}</g>`
  if (egg === 'netrun') return one(moon({ id: 'lupm', x: W - 46, y: 42, sc: 1.1, views: [0, 1, 2, 3, 4, 5, 6, 7], period: 32 }))
  return `${one(stage({ id: 'smps', W, y: H - 62, h: 60, working, lamps: [Math.round(W * 0.28), Math.round(W * 0.72)], sc: 1.8 }))}${one(relic({ id: 'smpr', x: W - 30, y: 26, sc: 0.8 }))}`
}

const orgSvg = (W: number, root: OrgNode, isLight = false): string => {
  // A theme may draw the hierarchy in its own hand (Caliper: pins and a spine).
  const own = themeOf()?.org
  if (own) return own(W, root)
  const isParty = Boolean(root.party)
  const slot = orgLayout(root, W)
  const H = orgHeight(root)
  const yOf = (n: OrgNode) => ORG_TOP + (n.depth ? BOSS_EXTRA : 0) + (n.depth ?? 0) * ORG_LEVEL_H
  // The crab's box per kind: the boss is drawn larger.
  // Price tags: the priciest agent so far is drawn a size larger, its tag in the warn colour.
  const costs: number[] = []
  const gather = (n: OrgNode): void => {
    if (n.kind === 'agent' && (n.costUsd ?? 0) > 0) costs.push(n.costUsd ?? 0)
    n.children.forEach(gather)
  }
  gather(root)
  const priciest = costs.length > 1 ? Math.max(...costs) : Infinity
  const isPriciest = (n: OrgNode) => n.kind === 'agent' && (n.costUsd ?? 0) >= priciest && priciest >= 0.01
  const crabSize = (n: OrgNode) => {
    const base = n.kind === 'manager' ? BOSS_SCALE : slot < 46 ? 0.8 : CREW_SCALE
    const sc = isPriciest(n) ? base * 1.15 : base
    return { sc, w: r2(CRAB_BOX * sc), h: r2(28 * sc) }
  }
  const bottomOf = (n: OrgNode) => yOf(n) + crabSize(n).h + (n.kind === 'role' || n.kind === 'manager' || n.kind === 'tokens' ? 30 : 22)
  const edges: string[] = []
  const nodes: string[] = []
  let packet = 0
  const walk = (n: OrgNode) => {
    const x = n.x ?? 0
    const y0 = bottomOf(n)
    for (const c of n.children) {
      const cx = c.x ?? 0
      const cy = yOf(c) - 4
      const midY = (y0 + cy) / 2
      const path = `M${x.toFixed(1)} ${y0}C${x.toFixed(1)} ${midY.toFixed(1)} ${cx.toFixed(1)} ${midY.toFixed(1)} ${cx.toFixed(1)} ${cy}`
      const isLive = c.status === 'running' && !c.isQuiet
      edges.push(`<path class="${isLive ? 'oe flow' : 'oe'}" d="${path}" stroke="${c.color}"/>`)
      // Work travels down the line: a glowing packet from boss to worker.
      if (isLive && !isLight) {
        const delay = ((packet++ % 4) * 0.3).toFixed(1)
        edges.push(`<circle class="smil" r="3.2" fill="${c.color}" filter="url(#pglow)"><animateMotion dur="1.4s" begin="-${delay}s" repeatCount="indefinite" path="${path}"/></circle>`)
      }
      walk(c)
    }
    const { sc, w, h } = crabSize(n)
    const y = yOf(n)
    const left = r2(x - w / 2)
    const isWorking = n.status === 'running' && !n.isQuiet

    if (n.kind === 'manager') {
      // The boss: a pulsing gold aura, a big crab, the crown.
      nodes.push(`<circle class="aura" cx="${x}" cy="${y + h / 2 + 2}" r="${w * 0.78}" fill="url(#aura)"/>
<circle class="still" cx="${x}" cy="${y + h / 2 + 2}" r="${w * 0.62}" fill="none" stroke="url(#ring)" stroke-width="2"/><circle class="smil" cx="${x}" cy="${y + h / 2 + 2}" r="${w * 0.62}" fill="none" stroke="url(#ring)" stroke-width="2"><animateTransform attributeName="transform" type="rotate" from="0 ${x} ${y + h / 2 + 2}" to="360 ${x} ${y + h / 2 + 2}" dur="${isWorking ? 3 : 8}s" repeatCount="indefinite"/></circle>
${(() => {
  const egg = cyberOf()
  const th = themeOf()
  // The Cyberpunk bosses' idle frames ride inside the figure (a blink, lit optics, a rim, a strum); Saburo never trails.
  const figure = `${crab(left, y, 'boss', false, isWorking, sc, false, egg && !isLight ? bossIdle(egg, isWorking) : '')}${crown(left, y, sc)}`
  if ((!egg && !th?.afterimages) || !isWorking || egg === 'corpo') return dancing(figure, isParty)
  // David's Sandevistan (the themed skins' own trails): the boss leaves afterimages while the job runs.
  const sv = egg ? sandevistan(figure, egg) : (th as ThemeEggs).afterimages?.(figure, { x: left, y, w, h })
  return sv ? `<defs>${sv.defs}</defs>${sv.svg}${dancing(figure, isParty)}` : dancing(figure, isParty)
})()}
<text x="${x}" y="${y + h + 20}" text-anchor="middle" font-size="13" font-weight="800" fill="${SKIN.boss[0]}" letter-spacing=".3" class="gl">Manager</text>`)
      return
    }
    if (n.kind === 'more') {
      nodes.push(`<text class="m" x="${x}" y="${y + 20}" text-anchor="middle" font-size="11" font-weight="600">${xml(n.label)}</text>`)
      return
    }
    // A role stands on a lit plinth in its colour, its name on a banner. Drawn
    // light, a dot stands in for the figure; the banner stays.
    if (n.kind === 'role' || n.kind === 'tokens') {
      // Its span is its slot times its children: the banner (name, 11 px each side) keeps inside it, and bold 800 is measured
      // wide. Too small a span for a letter and an ellipsis: a bare colour tab, no name.
      const span = slot * Math.max(1, n.children.length) - 4
      const label = span - 22 >= 20 ? fitText(n.label, 12, (span - 22) / 1.12) : ''
      const bw = label ? Math.round(textWidth(label, 12) * 1.12 + 22) : Math.max(8, Math.min(20, span))
      // The banner is centred on its role but never past the drawing's edges.
      const bx = Math.max(bw / 2 + 2, Math.min(W - bw / 2 - 2, x))
      const figure = isLight
        ? `<circle cx="${x}" cy="${y + h / 2}" r="10" fill="${n.color}" fill-opacity="${isWorking ? 1 : 0.45}"${isWorking ? ' class="live"' : ''}/>`
        : `<ellipse cx="${x}" cy="${y + h + 1}" rx="${r2(w * 0.7)}" ry="4" fill="${n.color}" fill-opacity="${isWorking ? 0.55 : 0.25}"${isWorking ? ' class="live"' : ''}/>
${dancing(crab(left, y, `role:${n.costume ?? 'other'}`, !isWorking && n.status !== 'done', isWorking, sc), isParty)}`
      nodes.push(`${figure}
<rect x="${(bx - bw / 2).toFixed(1)}" y="${y + h + 7}" width="${bw}" height="20" rx="10" fill="${n.color}"/>
<text x="${bx}" y="${y + h + 21}" text-anchor="middle" font-size="12" font-weight="800" fill="${inkOn(n.color)}">${xml(label)}</text>`)
      return
    }
    // A worker drawn light: its dot and its task.
    if (isLight) {
      nodes.push(`<circle cx="${x}" cy="${y + h / 2}" r="7" fill="${n.color}" fill-opacity="${isWorking ? 1 : 0.45}"${isWorking ? ' class="live"' : ''}/>
${slot >= 46 ? `<text${isWorking ? ' class="t"' : ' class="s"'} x="${x}" y="${y + h + 15}" text-anchor="middle" font-size="11" font-weight="${isWorking ? 700 : 500}">${xml(fitText(n.label, 11, Math.max(30, slot - 8)))}</text>` : ''}`)
      return
    }
    // A worker (or the token manager): its crab, sparks while it works, a badge once
    // it is done, its task under it.
    const label = fitText(n.label, 11, Math.max(30, slot - 8))
    const tag = n.kind === 'agent' && (n.costUsd ?? 0) >= 0.005 && slot >= 46
      ? `<text x="${r2(x + w / 2 + (n.status === 'done' || n.status === 'failed' ? 16 : 2))}" y="${r2(y + 6)}" font-size="9.5" font-weight="${isPriciest(n) ? 800 : 600}" font-variant-numeric="tabular-nums"${isPriciest(n) ? ` fill="${SKIN.colors.warn}"` : ' class="m"'}>≈${fmtCost(n.costUsd ?? 0)}</text>`
      : ''
    const badge = n.status === 'done' || n.status === 'failed' ? `<use href="#${n.status === 'done' ? 'bok' : 'bno'}" x="${r2(left + w - 2)}" y="${y + 4}"/>` : ''
    nodes.push(`<ellipse cx="${x}" cy="${y + h + 1}" rx="${r2(w * 0.45)}" ry="2.5" fill="#000" fill-opacity=".25"/>
${dancing(crab(left, y, n.costume ?? 'other', n.status === 'done' && n.kind !== 'tokens', isWorking, sc), isParty)}${n.isStuck ? `<circle${n.isQuiet ? ' stroke-opacity=".9"' : ' class="live"'} cx="${x}" cy="${y + h / 2}" r="${(w * 0.62).toFixed(1)}" fill="none" stroke="#E5675E" stroke-width="2"/><path d="M${left + 4} ${y + 6}q-2 4 0 5q2 -1 0 -5z" fill="#5EC8D8"/>` : ''}
${isWorking ? sparks(x + w * 0.25, y + 2, n.color) : ''}${badge}${tag}
${slot >= 46 ? `<text${isWorking ? ' class="t"' : ' class="s"'} x="${x}" y="${y + h + 15}" text-anchor="middle" font-size="11" font-weight="${isWorking ? 700 : 500}">${xml(label)}</text>` : ''}`)
  }
  castGrow = CAST_GROW
  const figures = new Map<string, string>()
  figureDefs = figures
  try {
    walk(root)
  } finally {
    castGrow = 1
    figureDefs = null
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" font-family="${FONT}">${PANE_CSS}${CRAB_CSS}${cyberOf() ? `<style>${EGG_CSS}${IDLE_CSS}</style>` : themeOf() ? `<style>${themeOf()?.css}</style>` : ''}
<defs>${figureDefsMarkup(figures)}${isLight ? '' : orgMarks()}
<radialGradient id="aura"><stop offset="0" stop-color="${SKIN.boss[0]}" stop-opacity=".45"/><stop offset=".6" stop-color="${SKIN.boss[0]}" stop-opacity=".12"/><stop offset="1" stop-color="${SKIN.boss[0]}" stop-opacity="0"/></radialGradient>
<linearGradient id="ring" x1="0" x2="1"><stop offset="0" stop-color="${SKIN.boss[0]}"/><stop offset=".5" stop-color="${SKIN.boss[2]}" stop-opacity=".2"/><stop offset="1" stop-color="${SKIN.boss[3]}"/></linearGradient>
<filter id="pglow" x="-150%" y="-150%" width="400%" height="400%"><feGaussianBlur stdDeviation="1.6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
</defs>
<style>.oe{fill:none;stroke-opacity:.28;stroke-width:1.3}.oe.flow{stroke-opacity:.7;stroke-width:2;stroke-dasharray:6 5}
.flow{animation:flow .9s linear infinite}@keyframes flow{to{stroke-dashoffset:-22}}
.aura{animation:aura 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes aura{50%{opacity:.55;transform:scale(1.08)}}
.spark{animation:spark 1.1s ease-out infinite;opacity:0}.s1{animation-delay:-.37s}.s2{animation-delay:-.74s}
@keyframes spark{0%{opacity:1;transform:translateY(0)}100%{opacity:0;transform:translateY(-12px)}}
@media (prefers-reduced-motion: reduce){.flow,.aura,.spark{animation:none}.spark{opacity:0}}</style>
${themeOf()?.pane && !isLight ? themeOf()?.pane?.backdrop(W, H, 0, SKIN.colors) : ''}
${cyberOf() && !isLight ? cyberPane(cyberOf() as CyberEgg, W, H, isParty || Boolean(root.status === 'running')) : ''}
${edges.join('\n')}
${nodes.join('\n')}${SKIN.effects.scanlines && !isLight ? scanlines(W, H) : ''}</svg>`
}

// --- the token manager: watches the spend and says how to spend less. Pure
// arithmetic in this module: it costs no tokens of its own.

// `cmd`: what Tab-to-Save proposes in the prompt box for this tip.
type Tip = { level: 0 | 1 | 2; text: string; cmd?: string }
type TokenReport = { mood: 0 | 1 | 2; tips: Tip[]; burnPerMin: number; taskTokens: number; taskCost: number; cachedPct: number | null; budget: number }

const BURN_WINDOW = 600_000
const sumTokens = (info: Env): number => Object.values(info.modelTokens ?? {}).reduce((a, b) => a + b, 0)

// The coach's what-if over this session's agents (hooks/coach.ts), priced by the table above.
const coachWhatIf = (info: Env, list: AgentRun[], w: Watch, warm?: { promptTokens: number; model: string }) =>
  whatIf({
    agents: list,
    totalUsd: info.costUsd,
    todayUsd: todayCostUsd,
    priceOf: (m, n) => priceOf(m, n),
    staffFor,
    flags: { autopilot: w.autopilot, staffing: smartStaffing, warm: (w.warm ?? BLANK_WARM).on },
    ...(warm ? { warm: { ...warm, contextPct: info.contextPct, call: (price, tokens, pct) => warmCall(price, tokens, false, pct) } } : {}),
  })

// A quiet agent's rescue buttons: start it again on Haiku, or ask it for a status.
const rescueRow = ($: EngineInterface, a: AgentRun, { Box, Button }: ReturnType<EngineInterface['ui']['resolve']>) =>
  isQuiet(a) ? (
    <Box key={`rescue-${a.id}`} flexDirection="row" gap={2}>
      <Button key={`retry-${a.id}`} label="↻ Retry on Haiku" plain onPress={async () => $.ui.toast((await retryOnHaiku($, a)).text)} />
      {canNudge(a) && <Button key={`nudge-${a.id}`} label="✋ Nudge" plain onPress={async () => $.ui.toast(await nudge($, a))} />}
    </Box>
  ) : null

const tokenReport = (info: Env, list: AgentRun[], boss: Manager, w: Watch, at: number): TokenReport => {
  const tips: Tip[] = []
  if (stopNow) tips.push({ level: 2, text: stopText(stopNow, fmtCost) })
  const burnPerMin = w.burn.filter(b => b.at > at - 60_000).reduce((sum, b) => sum + b.n, 0)
  const taskTokens = Math.max(0, sumTokens(info) - (boss.tokensAtStart ?? 0))
  const taskCost = Math.max(0, info.costUsd - (boss.costAtStart ?? info.costUsd))
  const cachedPct = w.promptAll > 50_000 ? Math.round((w.cacheRead / w.promptAll) * 100) : null

  if (w.budgetUsd > 0) {
    const pct = (taskCost / w.budgetUsd) * 100
    if (pct >= 100) tips.push({ level: 2, text: `Over budget: ≈${fmtCost(taskCost)} of ${fmtCost(w.budgetUsd)} on this task` })
    else if (pct >= 80) tips.push({ level: 1, text: `${Math.round(pct)}% of the ${fmtCost(w.budgetUsd)} budget used on this task` })
  }
  if (dailyCapUsd > 0) {
    const pct = (todayCostUsd / dailyCapUsd) * 100
    if (pct >= 100) tips.push({ level: 2, text: `Daily cap hit: ≈${fmtCost(todayCostUsd)} of ${fmtCost(dailyCapUsd)} today` })
    else if (pct >= 80) tips.push({ level: 1, text: `${Math.round(pct)}% of today's ${fmtCost(dailyCapUsd)} cap used` })
  }
  if (info.contextPct >= 85) tips.push({ level: 2, text: `Context ${info.contextPct}%: /compact now, every request re-reads it`, cmd: '/compact' })
  else if (info.contextPct >= 70) tips.push({ level: 1, text: `Context ${info.contextPct}%: /compact soon to cut each request's cost`, cmd: '/compact' })
  for (const l of info.limits ?? []) {
    const name = limitName(l.kind)
    if (l.percentUsed >= 90) tips.push({ level: 2, text: `${name} at ${Math.round(l.percentUsed)}%` })
    else if (l.percentUsed >= 75) tips.push({ level: 1, text: `${name} at ${Math.round(l.percentUsed)}%: lighter models stretch it` })
  }
  const running = list.filter(a => a.status === 'running')
  const pricey = running.find(a => (a.type === 'Explore' || /researcher|explorer|tester/i.test(namedRole(a) ?? '')) && /opus|fable/i.test(a.model))
  if (pricey) {
    tips.push({
      level: 1,
      text: `"${clip(pricey.description || pricey.type, 26)}" reads on ${modelName(pricey.model)}: Haiku does read-only work ~5× cheaper${w.autopilot ? '' : ' (/tokens autopilot on)'}`,
      ...(w.autopilot ? {} : { cmd: '/tokens autopilot on' }),
    })
  }
  const heavy = [...list].sort((x, y) => y.tokens - x.tokens)[0]
  if (heavy && heavy.tokens > 400_000) tips.push({ level: 1, text: `"${clip(heavy.description || heavy.type, 28)}" burned ${fmtTokens(heavy.tokens)} tokens` })
  if (burnPerMin > 150_000) tips.push({ level: 1, text: `Burning ${fmtTokens(burnPerMin)} tokens a minute` })
  if (cachedPct !== null && cachedPct < 50) tips.push({ level: 1, text: `Only ${cachedPct}% cached: long pauses and early edits break the cache`, ...((w.warm ?? BLANK_WARM).on ? {} : { cmd: '/tokens warm on' }) })
  if (running.length > 6) tips.push({ level: 0, text: `${running.length} agents at once: each re-reads its own context` })
  if (w.autopilot) tips.push({ level: 0, text: 'Autopilot on: explorers run on Haiku' })
  const kw = w.warm ?? BLANK_WARM
  if (kw.on) tips.push({ level: 0, text: kw.halted ? `Keep-warm paused: ${kw.halted}` : kw.count ? `Keep-warm: ${kw.count} refresh${kw.count === 1 ? '' : 'es'}, saved ≈${fmtCost(Math.max(0, kw.savedUsd))}` : 'Keep-warm on: the cache is refreshed before it lapses' })
  // The coach's "what if": a cheaper setup that would save over a fifth of the session.
  const coachTip = whatIfTip(coachWhatIf(info, list, w), fmtCost)
  if (coachTip) tips.push(coachTip)
  if (isApiCredits(BILLING)) tips.push({ level: 0, text: spendLine(API_SPEND, dayOf(at), fmtCost) })
  const mood = tips.reduce<0 | 1 | 2>((m, tp) => (tp.level > m ? tp.level : m), 0)
  if (!tips.some(tp => tp.level > 0)) tips.unshift({ level: 0, text: 'Lean and on budget ✓' })
  return { mood, tips: tips.sort((a, b) => b.level - a.level).slice(0, 3), burnPerMin, taskTokens, taskCost, cachedPct, budget: w.budgetUsd }
}

// The job's receipt, as markdown for a PR or a chat: the task, its time and cost, and
// one row per agent with its model, effort, tokens and cost. Costs are estimates.
const receiptText = (boss: Manager, all: AgentRun[], info: Env, at: number): string => {
  const crew = crewOf(all, boss)
  const total = Math.max(0, info.costUsd - (boss.costAtStart ?? info.costUsd))
  const ms = boss.startedAt ? Math.max(0, (boss.doneAt ?? at) - boss.startedAt) : 0
  const rows = [...crew].sort((x, y) => y.costUsd - x.costUsd).map(a => `| ${(a.description || a.type).replace(/\|/g, '/')} | ${modelName(a.model)} · ${effortLabel(runEffort(a), a.isUltra)} | ${fmtTokens(a.tokens)} | ≈${fmtCost(a.costUsd)} |`)
  return [
    `**Claude Code receipt**${boss.task ? ` · ${clip(boss.task.replace(/\s+/g, ' '), 80)}` : ''}`,
    '',
    `Time ${fmtTime(ms)} · ${crew.length} ${crew.length === 1 ? 'agent' : 'agents'} · total ≈${fmtCost(total)}`,
    ...(rows.length ? ['', '| Agent | Model · effort | Tokens | Cost |', '|---|---|---|---|', ...rows] : []),
    '',
    '_Estimated by Mission Control from token counts._',
  ].join('\n')
}

let MOOD_COLOR: readonly [string, string, string] = ['#5fbf8f', '#E9B44C', '#E5675E']
const MOOD_WORD = ['Healthy', 'Watch it', 'Act now'] as const

// --- Smart Keep-Warm (hooks/warm.ts): one side request over the session's own
// transcript, shortly before the hour-long cache lapses. The fork's turn is left
// out of the session's counts; a prompt resets the refreshes; a lapsed or refused
// refresh pauses it until the next prompt.
const warmTurns = new Set<string>()
let isRefreshing = false
// What the next prompt saves when it finds the cache warm: a lapsed cache's rewrite.
// Counted as saved once, when that prompt comes, however many refreshes kept it warm.
let warmPendingUsd = 0

async function keepWarm($: EngineInterface): Promise<void> {
  if (isRefreshing) return
  isRefreshing = true
  // `savedUsd` is net: every refresh's cost comes off it, a wasted one's too.
  const halt = (why: string, spent = 0) => update($, watch, prev => ({ ...prev, warm: { ...(prev.warm ?? BLANK_WARM), halted: why, spentUsd: (prev.warm ?? BLANK_WARM).spentUsd + spent, savedUsd: (prev.warm ?? BLANK_WARM).savedUsd - spent } }))
  try {
    const [st, w, list, bg, info] = await Promise.all([read($, session), read($, watch), read($, agents), read($, background), read($, env)])
    const kw = w.warm ?? BLANK_WARM
    if (!kw.on || kw.halted || !st.promptTokens || !st.model) return
    // Work still running is a sure return; its own requests do not warm the main cache.
    const isLikely = list.some(a => a.status === 'running') || bg.tasks.length + bg.crons.length > 0
    if (warmLimitHit(isLikely, kw.idle, kw.busy)) return void (await halt(isLikely ? 'refresh limit reached' : 'idle limit reached'))
    const call = warmCall(priceOf(st.model, st.promptTokens), st.promptTokens, isLikely, info.contextPct, undefined, fmtCost)
    if (!call.isWarm) {
      await halt(call.reason ?? 'does not pay')
      // Keep-Warm explains itself: the one time it decides not to, it says why in money.
      appToast($, `🧊 Keep-warm ${call.reason ?? 'skipped: it would not pay'}`, { timeoutMs: 15000 })
      return
    }
    const reply = await $.model.fork({ prompt: WARM_PROMPT }).catch((err: unknown) => (err instanceof Error ? err : new Error(String(err))))
    if (reply instanceof Error) return void (await halt(`refused: ${clip(reply.message, 40)}`))
    if (!reply.isAnswered && reply.reason === 'nothing-to-fork') return void (await halt('nothing to refresh'))
    const usage = reply.usage
    const cost = costOf(st.model, usage, true)
    const at = await $.clock.now()
    if (!isWarmed(usage.cache_read_input_tokens || 0, st.promptTokens)) {
      // The cache went before its hour: the earlier refreshes kept nothing for the next prompt.
      warmPendingUsd = 0
      await halt(reply.isAnswered ? 'the cache had already lapsed' : `refresh failed (${reply.reason})`, cost)
      appToast($, `🧊 Keep-warm: the cache had lapsed · ${fmtCost(cost)}`, { timeoutMs: 15000 })
      return
    }
    const saved = call.missUsd - cost
    await update($, session, prev => ({ ...prev, cacheUntil: at + CACHE_TTL_MS, cacheLeft: CACHE_TTL_MS / 1000, warned: 0 }))
    await update($, watch, prev => {
      const p = prev.warm ?? BLANK_WARM
      return { ...prev, warm: { ...p, idle: p.idle + (isLikely ? 0 : 1), busy: p.busy + (isLikely ? 1 : 0), count: p.count + 1, spentUsd: p.spentUsd + cost, savedUsd: p.savedUsd - cost } }
    })
    warmPendingUsd = call.missUsd
    appToast($, `🧊 Cache kept warm · ${fmtCost(cost)} · saves ≈${fmtCost(Math.max(0, saved))} on your next prompt`, { timeoutMs: 15000 })
  } finally {
    isRefreshing = false
  }
}
// The band's HEAT stars and its burn readout both read the burn rate: none while
// nothing burns, five past 150k tokens a minute, the token manager's own line.
const burnStars = (perMin: number): number => (perMin <= 0 ? 0 : perMin < 20_000 ? 1 : perMin < 50_000 ? 2 : perMin < 100_000 ? 3 : perMin <= 150_000 ? 4 : 5)
const burnMood = (perMin: number): 0 | 1 | 2 => (perMin > 300_000 ? 2 : perMin > 150_000 ? 1 : 0)

// What the replay card shows, for a reader: the beat picked, or the live tail.
const braindanceAlt = (beats: Beat[], pick: number): string => {
  const b = pick >= 0 ? beats[pick] : undefined
  if (!b) return `Replay: live, ${beats.length} tool calls`
  const sec = Math.max(0, Math.round((b.at - (beats[0]?.at ?? b.at)) / 1000))
  const time = [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60].map(n => String(n).padStart(2, '0')).join(':')
  return `Replay: beat ${pick + 1} of ${beats.length}, ${time}, ${b.who}, ${b.tool}${b.text ? `: ${b.text}` : ''}`
}

// A Mermaid chart, for a reader: its kind and its title or first nodes.
const mermaidAlt = (src: string): string => {
  const lines = src.trim().split('\n').map(l => l.trim()).filter(Boolean)
  const first = lines[0] ?? ''
  if (/^pie\b/i.test(first)) {
    const title = /^pie\s+(?:showData\s+)?title\s+(.+)$/i.exec(first)?.[1] ?? lines.find(l => /^title\s/i.test(l))?.replace(/^title\s+/i, '')
    const slices = lines.filter(l => /^"[^"]+"\s*:/.test(l)).map(l => l.replace(/^"([^"]+)"\s*:\s*/, '$1 '))
    return clip(`Pie chart${title ? `: ${title}` : ''}${slices.length ? `. ${slices.join(', ')}` : ''}`, 300)
  }
  const names = [...new Set([...src.matchAll(/[[({]+"?([^\])}"]+)"?[\])}]+/g)].map(m => (m[1] ?? '').trim()).filter(Boolean))]
  return clip(`Flowchart${names.length ? ` of ${names.length} steps: ${names.join(', ')}` : ''}`, 300)
}
const TIP_H = 21
// The tips' room only grows: a tip that comes and goes would move every card under it.
let tipRowsSeen = 1
const tipRows = (r: TokenReport): number => (tipRowsSeen = Math.max(tipRowsSeen, Math.min(3, r.tips.length)))
const tokenHeight = (r: TokenReport): number => 46 + statGridHeight(3) + tipRows(r) * TIP_H + 10

const tokenSvg = (W: number, r: TokenReport, isWatching: boolean): string => {
  const H = tokenHeight(r)
  const color = MOOD_COLOR[r.mood]
  const word = MOOD_WORD[r.mood]
  const pillW = Math.round(22 + textWidth(word, 11))
  // A themed skin shows its heat (the Mentalist's red smileys) when the spend runs high.
  const th = themeOf()
  // ...and only where it clears the "Token Manager" title: a narrow pane drew it over the title.
  const heatOn = Boolean(th?.pane) && r.mood > 0 && W - 14 - pillW - (th?.pane?.heatW ?? 0) - 8 >= 50 + textWidth('Token Manager', 13)
  const stats: Stat[] = [
    { k: 'Burn rate', v: `${fmtTokens(r.burnPerMin)}/min`, color: r.burnPerMin > 150_000 ? '#E9B44C' : undefined },
    { k: isApiCredits(BILLING) ? (r.budget ? `API credits · of ${fmtCost(r.budget)}` : 'API credits · task') : r.budget ? `This task · of ${fmtCost(r.budget)}` : 'This task', v: `${fmtTokens(r.taskTokens)} · ≈${fmtCost(r.taskCost)}`, color: r.budget && r.taskCost >= r.budget ? '#E5675E' : undefined },
    { k: 'Cached', v: r.cachedPct === null ? '—' : `${r.cachedPct}%`, viz: r.cachedPct === null ? undefined : { kind: 'ring', pct: 100 - r.cachedPct } },
  ]
  const tips = r.tips
    .map((tp, i) => {
      const y = 46 + statGridHeight(3) + i * TIP_H
      return `<circle cx="20" cy="${y + 7}" r="3.5" fill="${MOOD_COLOR[tp.level]}"${tp.level === 2 ? ' class="live"' : ''}/>
<text class="${tp.level ? 't' : 's'}" x="30" y="${y + 11}" font-family="${FONT}" font-size="12"${tp.level ? ' font-weight="600"' : ''}>${xml(fitText(tp.text, 12, (W - 44) / (tp.level ? 1.08 : 1)))}</text>`
    })
    .join('\n')
  return svg(
    W,
    H,
    `${cardShape(0.5, 0.5, W - 1, H - 1, `class="tile"`, 14)}
${cardShape(0.5, 0.5, W - 1, H - 1, `fill="none" stroke="${color}" stroke-opacity=".55"`, 14)}
<rect x="0.5" y="14" width="3" height="${H - 28}" rx="1.5" fill="${color}"/>
${crab(10, 4, 'role:banker', false, isWatching, 1.05)}
<text x="50" y="22" font-family="${FONT}" font-size="13" font-weight="800" fill="${color}" class="gl">Token Manager<tspan class="s" font-weight="400" font-size="11.5">${(() => {
  const room = W - 14 - pillW - 8 - 50 - textWidth('Token Manager', 13) - 12 - (heatOn ? (th?.pane?.heatW ?? 0) : 0)
  return room >= 60 ? `   ${xml(fitText(isApiCredits(BILLING) ? 'paid with API credits: real money' : 'watching every token, at no cost', 11.5, room))}` : ''
})()}</tspan></text>
${heatOn && th?.pane ? th.pane.heat(W - 14 - pillW - th.pane.heatW, 24, r.mood === 2 ? 5 : 3, SKIN.colors) : ''}
<rect x="${W - 14 - pillW}" y="10" width="${pillW}" height="18" rx="9" fill="${color}"/>
<text x="${W - 14 - pillW / 2}" y="22.5" text-anchor="middle" font-family="${FONT}" font-size="11" font-weight="700" fill="${inkOn(color)}">${word}</text>
${statGrid(50, 38, W - 50 - 14, stats)}
${tips}`,
  )
}

// --- the spend card: what the period cost (Today unless another is picked) --------

type SpendView = ReturnType<typeof spendCard> & { isReading: boolean }
const TODAY_H = 30 + 48
const todaySvg = (W: number, d: Today, v: SpendView): string => {
  const sw = tr().spend
  // Today keeps its scoreboard; another period shows what it cost, in tokens, over how many days.
  const right = v.isReading ? sw.reading : v.isToday ? `≈${fmtCost(v.cost)} spent` : ''
  const stats = v.isToday
    ? [
        { k: sw.tasks, v: String(d.tasks) },
        { k: sw.agents, v: String(d.agents) },
        { k: tr().tokens, v: fmtTokens(v.tokens) },
      ]
    : [
        { k: tr().cost, v: `≈${fmtCost(v.cost)}` },
        { k: tr().tokens, v: fmtTokens(v.tokens) },
        { k: sw.days, v: String(v.days) },
      ]
  return svg(
    W,
    TODAY_H,
    `${cardShape(0.5, 0.5, W - 1, TODAY_H - 1, `class="tile"`, 14)}
<text class="t" ${startText(W, 14, 22)} font-family="${FONT}" font-size="13" font-weight="600">${xml(fitText(v.label, 13, W - 28 - (right ? textWidth(right, 11) + 12 : 0)))}</text>${
      right ? `\n<text class="m" ${endText(W, W - 14, 22, v.isReading)} font-family="${FONT}" font-size="11">${xml(right)}</text>` : ''
    }
${statGrid(14, 30, W - 28, stats)}`,
  )
}

// --- background work: shells, subagents, monitors and workflows left running, and
// the wake-ups scheduled for later, as the engine last listed them.

// The engine caps each text at 1,000 characters; a row never shows that much.
const BG_KEPT = 50
const BG_TEXT = 300
const bgText = (v: unknown, max = BG_TEXT): string => (typeof v === 'string' ? clip(v.replace(/\s+/g, ' ').trim(), max) : '')

// The engine's list, cleaned: only strings kept, and a field left out when empty
// (state carries no `undefined`). `skip` is a subagent that is stopping right now.
const cleanBgTasks = (v: unknown, skip?: string): BgTask[] =>
  (Array.isArray(v) ? v : [])
    .flatMap((raw): BgTask[] => {
      if (!raw || typeof raw !== 'object') return []
      const o = raw as Record<string, unknown>
      const id = bgText(o.id, 120)
      const type = bgText(o.type, 40) || 'task'
      if (!id || (type === 'subagent' && id === skip)) return []
      const extra = { command: bgText(o.command), agentType: bgText(o.agent_type, 80), server: bgText(o.server, 80), tool: bgText(o.tool, 80), name: bgText(o.name, 120) }
      return [{ id, type, status: bgText(o.status, 40), description: bgText(o.description), ...Object.fromEntries(Object.entries(extra).filter(([, x]) => x)) }]
    })
    .slice(0, BG_KEPT)

const cleanBgCrons = (v: unknown): BgCron[] =>
  (Array.isArray(v) ? v : [])
    .flatMap((raw): BgCron[] => {
      if (!raw || typeof raw !== 'object') return []
      const o = raw as Record<string, unknown>
      const id = bgText(o.id, 120)
      return id ? [{ id, schedule: bgText(o.schedule, 80), recurring: o.recurring === true, prompt: bgText(o.prompt) }] : []
    })
    .slice(0, BG_KEPT)

// What a Stop or SubagentStop hook says is in the background. A list the engine
// left out keeps its last value; an unchanged empty list is not written again.
// A task listed before keeps what Mission Control knows of it: since when its status
// stood, the last check-in, a release. A new status counts as a sign of progress.
async function noteBackground($: EngineInterface, e: { background_tasks?: unknown; session_crons?: unknown }, stopping?: string): Promise<void> {
  if (e.background_tasks === undefined && e.session_crons === undefined) return
  const prev = await read($, background)
  const at = await $.clock.now()
  const known = new Map(prev.tasks.map(t => [t.id, t]))
  const tasks =
    e.background_tasks === undefined
      ? prev.tasks
      : cleanBgTasks(e.background_tasks, stopping).map((t): BgTask => {
          const was = known.get(t.id)
          if (!was || was.status !== t.status) return { ...t, seenAt: at, ...(was?.released ? { released: true } : {}) }
          return { ...t, seenAt: was.seenAt ?? at, ...(was.checkedInAt ? { checkedInAt: was.checkedInAt } : {}), ...(was.released ? { released: true } : {}) }
        })
  const crons = e.session_crons === undefined ? prev.crons : cleanBgCrons(e.session_crons)
  if (!tasks.length && !crons.length && !prev.tasks.length && !prev.crons.length) return
  await update($, background, () => ({ tasks, crons, at }))
}

// A finished task's notification names it by id: drop it now, not at the next stop.
// Whole ids only, so a short one never matches inside another word.
async function dropNotified($: EngineInterface, text: string): Promise<void> {
  const isNamed = (id: string) => id.length >= 4 && new RegExp(`(?<![\\w-])${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![\\w-])`).test(text)
  const prev = await read($, background)
  if (!prev.tasks.some(t => isNamed(t.id))) return
  await update($, background, b => ({ ...b, tasks: b.tasks.filter(t => !isNamed(t.id)) }))
}

type BgRow = { key: string; kind: string; label: string; text: string; detail: string; status: string; isLive: boolean; isCode: boolean }
const BG_KINDS = new Set(['shell', 'subagent', 'monitor', 'workflow', 'scheduled'])
const BG_GLYPH: Record<string, string> = { shell: '❯', subagent: '◈', monitor: '◉', workflow: '⇶', scheduled: '◷', other: '•' }
const bgWord = (map: Record<string, string>, k: string): string => map[k] ?? k

// One row per task, then one per wake-up: what it is, what it does, how it stands.
const bgRows = (b: Background): BgRow[] => {
  const s = tr()
  const tasks = b.tasks.map((t): BgRow => {
    const kind = BG_KINDS.has(t.type) ? t.type : 'other'
    const detail =
      kind === 'shell' ? (t.command ?? '') : kind === 'workflow' ? (t.name ?? '') : kind === 'subagent' ? (t.agentType ?? '') : [t.server, t.tool].filter(Boolean).join(' · ')
    return {
      key: `t-${t.id}`,
      kind,
      label: kind === 'other' ? t.type : bgWord(s.bgKind, kind),
      // A task with no description is named by its detail instead, never twice.
      text: t.description || detail || t.type,
      detail: t.description ? detail : '',
      // A task the person released no longer holds the job; its row says so.
      status: t.released ? s.bgStatus.released : bgWord(s.bgStatus, t.status),
      isLive: t.status === 'running' && !t.released,
      isCode: kind === 'shell' && Boolean(t.description),
    }
  })
  const crons = b.crons.map((c): BgRow => ({
    key: `c-${c.id}`,
    kind: 'scheduled',
    label: s.bgKind.scheduled,
    text: c.prompt || c.schedule,
    detail: c.prompt ? c.schedule : '',
    status: c.recurring ? s.bgStatus.repeats : s.bgStatus.once,
    isLive: false,
    isCode: true,
  }))
  return [...tasks, ...crons]
}

const bgAgo = (at: number, clockNow: number): string => tr().bgAgo(Math.max(0, Math.floor((clockNow - at) / 60_000)))

// A row each for the first few; the rest is one "+N more" line, so a long list keeps the card short.
const BG_MAX = 6
const BG_HEAD = 34
const BG_ROW_H = 38
const BG_MORE_H = 18
const MONO = 'ui-monospace,SFMono-Regular,Menlo,Consolas,monospace'
const bgHeight = (n: number): number => BG_HEAD + Math.min(n, BG_MAX) * BG_ROW_H + (n > BG_MAX ? BG_MORE_H : 0) + 6

const bgAlt = (rows: BgRow[], ago: string): string => {
  const s = tr()
  const shown = rows.slice(0, BG_MAX).map(r => `${r.label} ${clip(r.text, 40)} (${r.status})`)
  const more = rows.length > BG_MAX ? `, +${rows.length - BG_MAX} ${s.bgMore}` : ''
  return clip(`${s.bgTitle}: ${rows.length}. ${shown.join(', ')}${more}. ${ago}`, 600)
}

const bgSvg = (W: number, rows: BgRow[], ago: string): string => {
  const s = tr()
  const H = bgHeight(rows.length)
  const shown = rows.slice(0, BG_MAX)
  const more = rows.length - shown.length
  const statusW = Math.min(110, Math.round(W * 0.22))
  const textW = W - 36 - statusW - 22
  const live = rows.filter(r => r.isLive).length
  const body = shown.map((r, i) => {
    const y = BG_HEAD + i * BG_ROW_H
    const tone = r.isLive ? ACCENT : SKIN.colors.muted
    const kind = r.label.toUpperCase()
    const kindW = textWidth(kind, 10) * 1.06 + 10
    return `<text ${startText(W, 14, y + 15, false)} font-family="${FONT}" font-size="13" font-weight="700" fill="${tone}">${BG_GLYPH[r.kind] ?? BG_GLYPH.other}</text>
<text class="m" ${startText(W, 36, y + 15)} font-family="${FONT}" font-size="10" font-weight="700" letter-spacing=".4">${xml(fitText(kind, 10, 110))}</text>
<text class="t" ${startText(W, 36 + Math.min(120, kindW), y + 15)} font-family="${FONT}" font-size="12.5" font-weight="600">${xml(fitText(r.text, 12.5, Math.max(40, textW - Math.min(120, kindW))))}</text>
${r.detail ? `<text class="s" ${startText(W, 36, y + 31, !r.isCode)} font-family="${r.isCode ? MONO : FONT}" font-size="11">${xml(fitText(r.detail, r.isCode ? 12 : 11, textW))}</text>` : ''}
${r.isLive ? `<circle class="live" cx="${mx(W, W - 18)}" cy="${y + 11}" r="3.5" fill="${ACCENT}"/>` : ''}
<text class="m" ${endText(W, W - 14 - (r.isLive ? 12 : 0), y + 15, true)} font-family="${FONT}" font-size="11">${xml(fitText(r.status, 11, statusW))}</text>
${i < shown.length - 1 ? `<line class="ln" x1="14" y1="${y + BG_ROW_H - 2.5}" x2="${W - 14}" y2="${y + BG_ROW_H - 2.5}" stroke-opacity=".5"/>` : ''}`
  })
  const head = `${s.bgTitle} · ${rows.length}${live ? ` · ${live} ${bgWord(s.bgStatus, 'running')}` : ''}`
  return svg(
    W,
    H,
    `${cardShape(0.5, 0.5, W - 1, H - 1, `class="tile"`, 14)}
<rect x="0.5" y="12" width="3" height="${H - 24}" rx="1.5" fill="${live ? ACCENT : SKIN.colors.line}"/>
<text class="t" ${startText(W, 14, 22)} font-family="${FONT}" font-size="13" font-weight="600">${xml(fitText(head, 13, W - 28 - Math.min(200, textWidth(ago, 11) + 12)))}</text>
<text class="m" ${endText(W, W - 14, 22, true)} font-family="${FONT}" font-size="11">${xml(fitText(ago, 11, 200))}</text>
${body.join('\n')}
${more ? `<text class="m" ${startText(W, 36, BG_HEAD + shown.length * BG_ROW_H + 10)} font-family="${FONT}" font-size="11">+${more} ${s.bgMore}</text>` : ''}`,
  )
}

// Background work keeps the job open: a listed task that has not finished blocks
// "done" (a scheduled wake-up does not; it is no work in hand). Never let go on its
// own: it holds until a stop no longer lists it or the person releases it.
const BG_FINISHED = new Set(['completed', 'failed', 'killed', 'stopped', 'done', 'cancelled'])
const bgBlocking = (b: Background): BgTask[] => b.tasks.filter(t => !t.released && !BG_FINISHED.has(t.status))
// Quiet: no new status since it was listed, or since the last check-in. Each quiet
// hour (CHECKIN_MS, as for agents) asks the person once.
const bgQuietSince = (b: Background, t: BgTask): number => Math.max(t.seenAt ?? b.at, t.checkedInAt ?? 0)
const bgDueCheckIn = (b: Background, at: number): BgTask[] => bgBlocking(b).filter(t => at - bgQuietSince(b, t) >= CHECKIN_MS)
const bgName = (t: BgTask): string => clip(t.description || t.command || t.name || t.type, 40)

// What a tool call is doing, in a few words: the live activity line.
const baseName = (p: unknown): string => String(p ?? '').split(/[\\/]/).filter(Boolean).at(-1) ?? ''
const activityOf = (e: Record<string, unknown>): string => {
  const tool = String(e.tool ?? '')
  if (tool === 'Read') return `reading ${baseName(e.file_path)}`
  if (tool === 'Edit' || tool === 'MultiEdit') return `editing ${baseName(e.file_path)}`
  if (tool === 'Write') return `writing ${baseName(e.file_path)}`
  if (tool === 'Grep') return `searching "${clip(String(e.pattern ?? ''), 22)}"`
  if (tool === 'Glob') return `finding ${clip(String(e.pattern ?? ''), 22)}`
  if (tool === 'Bash' || tool === 'PowerShell') return `running ${clip(String(e.command ?? '').trim().split(/\s+/).slice(0, 2).join(' '), 26)}`
  if (tool === 'Agent') return `briefing ${clip(String(e.description ?? 'an agent'), 26)}`
  if (tool === 'WebFetch') return 'fetching a page'
  if (tool === 'WebSearch') return 'searching the web'
  if (tool === 'ToolSearch') return 'loading tools'
  if (tool.startsWith('mcp__')) {
    const [, server = '', name = ''] = tool.split('__')
    return `${prettyServer(server)}: ${name.replace(/[_-]+/g, ' ')}`
  }
  return tool ? `using ${tool}` : ''
}

// The panel's own wrapper for a crab that dances while the crew celebrates.
const dancing = (drawn: string, isOn: boolean): string => (isOn ? `<g class="dance">${drawn}</g>` : drawn)

// --- the skin picker: a banner (the worn skin's crew, "Skins", the count and the skin worn),
// then one card per skin under its group (skinslook.ts): a still picture, a mini pane in the
// skin's own colours and shape with its mascot standing in it, the name in bold, a tagline, a
// WEARING badge, beside a native Wear button (the desktop draws a Button's label and nothing
// inside it, so every visual lives in the picture). Only skins that can be worn are listed, as
// in /skin and the picker; nothing hints at anything else. No redraw while Claude works.

const SKINS_PANE = 'crab-skins'
// Settings and billing live in a pane of their own: the main pane redraws many times a
// turn, and an open dropdown cannot survive that. This one reads only the quiet atoms.
const SETTINGS_PANE = 'crab-settings'
const SETTINGS_TITLE = 'Settings'
const SKIN_CARD_H = 76
// The mini pane at the left of a card, and where the text starts after it.
const MINI = { x: 8, y: 8, w: 108, h: SKIN_CARD_H - 16 }
const CARD_TX = MINI.x + MINI.w + 14

// A skin's own card shape, whichever skin is worn: rounded, or cut at two corners like a HUD panel.
const shapeOf =
  (k: Skin) =>
  (x: number, y: number, w: number, h: number, attrs: string, radius = 12): string => {
    if (k.corners !== 'chamfer') return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" ${attrs}/>`
    const cut = Math.min(radius, h / 3)
    return `<path d="M${r2(x + cut)} ${r2(y)}H${r2(x + w)}V${r2(y + h - cut)}L${r2(x + w - cut)} ${r2(y + h)}H${r2(x)}V${r2(y + cut)}Z" ${attrs}/>`
  }

// The skin's mascot standing still in a crab box (30 wide, feet at 27) scaled by `scale`: its
// cast's boss, or the crab. Given `col` it is a flat shape in that colour, with no rim and no face.
const mascotOf = (k: Skin, x: number, y: number, scale: number, col?: string): string => {
  const cast = k.cast ? CASTS[k.cast] : undefined
  const at = `transform="translate(${r2(x)},${r2(y)}) scale(${scale})" shape-rendering="crispEdges"`
  if (cast) {
    const boss = cast.boss
    const sp = col ? { rows: boss.rows, pal: Object.fromEntries(Object.keys(boss.pal).map(ch => [ch, col])), float: boss.float, rim: false } : boss
    return `<g ${at}>${spriteMarkup(sp, col ?? k.roles[0] ?? k.colors.accent, CRAB_BOX)}</g>`
  }
  const rects: string[] = []
  crabBody((cx, cy, w, h, c) => rects.push(`<rect x="${cx}" y="${cy}" width="${w}" height="${h}" fill="${col ?? c}"/>`))
  return `<g ${at}>${rects.join('')}</g>`
}

// A small badge at the card's top right: "WEARING" in the accent.
const cardBadge = (shape: ReturnType<typeof shapeOf>, right: number, text: string, fill: string, font: string): { markup: string; w: number } => {
  const w = Math.ceil(textWidth(text, 10) * 1.12) + 16
  const x = right - w
  return {
    w,
    markup: `${shape(x, 10, w, 18, `fill="${fill}"`, 9)}<text x="${r2(x + w / 2)}" y="23" text-anchor="middle" font-family="${font}" font-size="10" font-weight="800" letter-spacing=".4" fill="${inkOn(fill)}">${xml(text)}</text>`,
  }
}

type SkinCardFlags = { isOn: boolean; mode?: string }
// One skin's card, in that skin's own colours, font and shape: its mini pane (backdrop, a band
// in the accent, two lines, a meter, the mascot), the name in bold, a tagline, six swatches of
// its palette, and the badges. The card paints its own tile, so the text is the skin's own.
const skinCardSvg = (W: number, k: Skin, tagline: string, flags: SkinCardFlags): string => {
  const c = k.colors
  const H = SKIN_CARD_H
  const shape = shapeOf(k)
  const m = MINI
  const badges: string[] = []
  let right = W - 10
  for (const b of [flags.isOn ? { text: flags.mode ? `WEARING · ${flags.mode}` : 'WEARING', fill: c.accent } : null]) {
    if (!b) continue
    const drawn = cardBadge(shape, right, b.text, b.fill, k.font)
    badges.push(drawn.markup)
    right -= drawn.w + 6
  }
  const nameMax = Math.max(60, right - CARD_TX - 6)
  const meterW = 46
  const swatches = [c.accent, c.accent2, c.done, c.warn, c.alert, c.meter]
    .map((col, i) => `<rect x="${CARD_TX + i * 13}" y="55" width="9" height="9" rx="${k.corners === 'chamfer' ? 1 : 4.5}" fill="${col}"/>`)
    .join('')
  const scan = k.effects.scanlines
    ? `<defs><pattern id="pscan" width="4" height="3" patternUnits="userSpaceOnUse"><rect width="4" height="1" fill="#ffffff" fill-opacity=".05"/></pattern></defs>${shape(0.5, 0.5, W - 1, H - 1, 'fill="url(#pscan)"')}`
    : ''
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
${shape(0.5, 0.5, W - 1, H - 1, `fill="${c.tile}" stroke="${flags.isOn ? c.accent : c.line}" stroke-width="${flags.isOn ? 2 : 1}"`)}
${shape(m.x, m.y, m.w, m.h, `fill="${k.backdrop.fill || c.track}"`, 8)}
<rect x="${m.x + 6}" y="${m.y + 7}" width="40" height="4" rx="2" fill="${c.accent}"/>
<rect x="${m.x + 6}" y="${m.y + 16}" width="30" height="3" rx="1.5" fill="${c.text}" fill-opacity=".55"/>
<rect x="${m.x + 6}" y="${m.y + 22}" width="22" height="3" rx="1.5" fill="${c.subtext}" fill-opacity=".5"/>
<rect x="${m.x + 6}" y="${m.y + m.h - 13}" width="${meterW}" height="5" rx="2.5" fill="${c.grid}"/>
<rect x="${m.x + 6}" y="${m.y + m.h - 13}" width="${r2(meterW * 0.62)}" height="5" rx="2.5" fill="${c.meter}"/>
${mascotOf(k, m.x + m.w - 48, m.y + m.h - 3 - 27 * 1.5, 1.5)}
<text x="${CARD_TX}" y="28" font-family="${k.font}" font-size="14" font-weight="700" fill="${c.text}">${xml(fitText(k.name, 14, nameMax))}</text>
<text x="${CARD_TX}" y="46" font-family="${k.font}" font-size="11.5" fill="${c.subtext}">${xml(fitText(tagline, 11.5, W - CARD_TX - 12))}</text>
${swatches}
${badges.join('')}
${scan}
</svg>`
}

// The Settings pane's banner: the skin's own crew standing small at the left (the boss
// between two of its workers), the title, and what is set now as chips in the colours of
// the cards they come from. Drawn still: no motion CSS, so a redraw never replays anything.
const SETTINGS_BANNER_H = 88
const settingsBannerSvg = (W: number, chips: readonly { text: string; tone: string }[], title = SETTINGS_TITLE): string => {
  const H = SETTINGS_BANNER_H
  const c = SKIN.colors
  // The crew needs ~150 px; a narrow pane keeps the boss alone.
  const isWide = W >= 420
  const crew = isWide
    ? `${crab(10, 36, 'role:explore', false, false, 1.5)}${crab(46, 21, 'boss', false, false, 2)}${crab(104, 36, 'role:heavy', false, false, 1.5, true)}`
    : crab(10, 26, 'boss', false, false, 1.8)
  const x0 = isWide ? 164 : 76
  // The chips at 12 px, or a size smaller when that lets all of them fit; what still does not fit is left out.
  const widthAt = (size: number) => (chip: { text: string }) => Math.ceil(textWidth(chip.text, size) * 1.06) + (size > 11 ? 20 : 14)
  const size = chips.map(widthAt(12)).reduce((sum, w) => sum + w + 6, x0) <= W - 12 ? 12 : 11
  let x = x0
  const pills: string[] = []
  for (const chip of chips) {
    const w = widthAt(size)(chip)
    if (x + w > W - 12) break
    pills.push(`${cardShape(x, 50, w, 24, `fill="${chip.tone}"`, 12)}<text x="${r2(x + w / 2)}" y="${size > 11 ? 66.5 : 66}" text-anchor="middle" font-family="${FONT}" font-size="${size}" font-weight="700" fill="${inkOn(chip.tone)}">${xml(chip.text)}</text>`)
    x += w + 6
  }
  return stillSvg(
    W,
    H,
    `${cardShape(0.5, 0.5, W - 1, H - 1, `class="tile" stroke="${c.accent}" stroke-opacity=".55"`, 14)}
<rect x="0.5" y="16" width="3" height="${H - 32}" rx="1.5" fill="${c.accent}"/>
${crew}
<text class="t" x="${x0}" y="37" font-family="${FONT}" font-size="22" font-weight="800">${xml(title)}</text>
${pills.join('')}`,
  )
}

// One Settings row's picture, drawn beside its native control: the card's accent stripe, an
// icon on a tile in the card's colour, the bold label, then a drawn switch (a track and a knob,
// green and right when on, grey and left when off) or a read-only value as a pill, and one
// short hint under it. Still, as the banner: nothing in it moves.
type SettingsRowArt = { icon: string; label: string; hint: string; tone: string; isOn?: boolean; onText?: string; pill?: string }
const SETTINGS_ROW_H = 46
const settingsRowSvg = (W: number, a: SettingsRowArt): string => {
  const c = SKIN.colors
  const H = SETTINGS_ROW_H
  const lx = 50
  const label = fitText(a.label, 13.5, W - lx - 70)
  let x = r2(lx + textWidth(label, 13.5) * 1.08 + 9)
  let value = ''
  if (a.isOn !== undefined) {
    const word = a.isOn ? (a.onText ?? 'ON') : 'OFF'
    const fill = a.isOn ? c.done : c.muted
    const ink = inkOn(fill)
    const w = Math.max(48, Math.ceil(textWidth(word, 10.5) * 1.12) + 30)
    const knob = a.isOn ? x + w - 10 : x + 10
    const tx = a.isOn ? x + 9 : x + 21
    value = `<rect x="${x}" y="6" width="${w}" height="20" rx="10" fill="${fill}"/><circle cx="${r2(knob)}" cy="16" r="7" fill="${ink}" fill-opacity=".92"/><text x="${r2(tx)}" y="19.8" font-family="${FONT}" font-size="10.5" font-weight="800" fill="${ink}">${xml(word)}</text>`
  } else if (a.pill) {
    const text = fitText(a.pill, 11.5, Math.max(40, W - x - 24))
    const w = Math.ceil(textWidth(text, 11.5) * 1.08) + 16
    value = `${cardShape(x, 6, w, 20, `fill="${a.tone}"`, 10)}<text x="${r2(x + w / 2)}" y="19.8" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${inkOn(a.tone)}">${xml(text)}</text>`
  }
  // Text in the skin's own colours on a dark skin; on the others, in the app's light or dark scheme.
  const style = SKIN.dark
    ? `<style>.t{fill:${c.text}}.m{fill:${c.muted}}</style>`
    : `<style>.t{fill:#1f1f1f}.m{fill:#6e6e6a}@media (prefers-color-scheme: dark){.t{fill:${c.text}}.m{fill:${c.muted}}}</style>`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${style}
<rect x="0" y="5" width="3" height="${H - 10}" rx="1.5" fill="${a.tone}"/>
${cardShape(11, 8, 30, 30, `fill="${a.tone}" fill-opacity=".2" stroke="${a.tone}" stroke-opacity=".75"`, 8)}
<text x="26" y="28.5" text-anchor="middle" font-size="15">${xml(a.icon)}</text>
<text class="t" x="${lx}" y="20.5" font-family="${FONT}" font-size="13.5" font-weight="700">${xml(label)}</text>
${value}
<text class="m" x="${lx}" y="37.5" font-family="${FONT}" font-size="11.5">${xml(fitText(a.hint, 11.5, W - lx - 6))}</text>
</svg>`
}

// --- the chat, in the skin: tool rows as small cards with a status rail, an
// icon, the skin's verb and what the call is about; spinner words in the skin's
// voice. The Default skin leaves both as the app draws them.

const TOOL_ICONS: Record<string, string> = {
  Read: '▤',
  Edit: '✎',
  MultiEdit: '✎',
  Write: '✚',
  NotebookEdit: '✎',
  Bash: '❯',
  PowerShell: '❯',
  Grep: '⌕',
  Glob: '⌕',
  Agent: '◆',
  WebFetch: '⇣',
  WebSearch: '⌕',
  ToolSearch: '⚙',
  Skill: '✦',
}

// What a call is about, in a few words: the file, the command, the pattern.
const callTarget = (tool: string, input: unknown): string => {
  const e = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const pick = (k: string) => (typeof e[k] === 'string' ? (e[k] as string) : '')
  if (pick('file_path')) return baseName(pick('file_path'))
  if (pick('notebook_path')) return baseName(pick('notebook_path'))
  if (pick('command')) return clip(pick('command').replace(/\s+/g, ' ').trim(), 80)
  if (pick('pattern')) return clip(pick('pattern'), 60)
  if (pick('description')) return clip(pick('description'), 70)
  if (pick('url')) return clip(pick('url').replace(/^https?:\/\//, ''), 60)
  if (pick('query')) return clip(pick('query'), 60)
  if (pick('skill')) return pick('skill')
  return ''
}

const toolLabel = (tool: string): { verb: string; real: string } => {
  const real = tool.startsWith('mcp__') ? (() => {
    const [, server = '', name = ''] = tool.split('__')
    return `${prettyServer(server)}: ${name.replace(/[_-]+/g, ' ')}`
  })() : tool
  const egg = eggOf()
  return { verb: (egg ? EGG_TOOLS[egg][tool] : undefined) ?? SKIN.toolWords[tool] ?? real, real }
}

// What an edit changed, as one hunk: Edit's old and new text, MultiEdit's edits one
// after another, a Write's first lines. Capped so a row never floods the chat.
const DIFF_LINES = 40
const editDiff = (
  tool: string,
  input: unknown,
): { source: string; added: number; removed: number; path: string; isNew: boolean; more: number } | null => {
  const e = (input && typeof input === 'object' ? input : {}) as Record<string, unknown>
  const path = typeof e.file_path === 'string' ? e.file_path : ''
  const cap = (src: string) => {
    const lines = src.split('\n')
    return { source: lines.slice(0, DIFF_LINES).join('\n'), more: Math.max(0, lines.length - DIFF_LINES) }
  }
  if (tool === 'Edit' && typeof e.old_string === 'string' && typeof e.new_string === 'string') {
    const d = unifiedDiff(e.old_string, e.new_string)
    const { more } = cap(d.source)
    return { ...d, path, isNew: false, more, source: more ? cap(d.source).source : d.source }
  }
  if (tool === 'MultiEdit' && Array.isArray(e.edits)) {
    const parts = (e.edits as Record<string, unknown>[])
      .filter(x => typeof x.old_string === 'string' && typeof x.new_string === 'string')
      .map(x => unifiedDiff(String(x.old_string), String(x.new_string)))
    if (!parts.length) return null
    const source = parts.map(d => d.source).join('\n')
    const capped = cap(source)
    return { source: capped.source, added: parts.reduce((a, d) => a + d.added, 0), removed: parts.reduce((a, d) => a + d.removed, 0), path, isNew: false, more: capped.more }
  }
  if (tool === 'Write' && typeof e.content === 'string') {
    const capped = cap(e.content)
    return { source: capped.source, added: e.content.split('\n').length, removed: 0, path, isNew: true, more: capped.more }
  }
  return null
}

// The spinner's word for this turn: the skin's, picked steadily from the engine's own.
const skinWord = (engineWord: string): string => {
  const egg = eggOf()
  const words = egg ? [...SKIN.words, ...EGG_WORDS[egg]] : SKIN.words
  if (!words.length) return engineWord
  const h = [...engineWord].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7)
  return words[h % words.length] ?? engineWord
}

// --- the band, as a HUD strip: the boss crab, the task and what it is doing on
// top; the progress gauge, a heartbeat while it works, and three readouts below.

// A header line on top; then the crab, the task, the gauge and the readouts;
// then crew, steps and tokens; then two lines kept spare for what comes next.
const HUD_HEAD = 24
const HUD_TOP = 48
const HUD_SPARE = 0
// The band is drawn this much larger than its layout, so its text reads at a glance.
const HUD_SCALE = 1.28
// The body under the header: two top lines, then crew, steps, tokens and session.
const HUD_BODY = 148
const HUD_H = HUD_HEAD + HUD_BODY + HUD_SPARE * 26 + 8
// Room between the frame and its content, so text clears the corner brackets.
const HUD_PAD = 12
const HUD_OUT_H = HUD_H + HUD_PAD * 2

type HudData = {
  title: string
  status: string
  activity: string
  progress: number | null
  /** The progress as a function of the time, when it is a guess that climbs with it. */
  progressAt?: (t: number) => number
  isWorking: boolean
  isParty: boolean
  /** When the job finished: the cheer is pinned to it, so a redraw resumes it instead of replaying it. */
  partyAt?: number
  /** When the job failed (its outcome an error): the plain skins' status pill shakes once, pinned to it. */
  failAt?: number
  /** The plain skins' 3-row band: what is happening, the crew, the cost. */
  simple?: boolean
  taskUsd?: number
  todayUsd?: number
  ctxPct: number
  limitPct: number | null
  burnPerMin: number
  mood: 0 | 1 | 2
  /** Line 3: the crew at work, one small crab each, and a count per role. */
  crew: { costume: string; color: string; status: AgentStatus; isQuiet?: boolean; startedAt?: number; endedAt?: number }[]
  roles: { role: string; color: string; count: number }[]
  /** Line 4: the manager's steps as pips, and the one in hand. */
  steps: StepState[]
  stepText: string
  /** Line 5: the token manager's top tip, and today's totals. */
  tip: Tip
  today: Today
  /** The header: crew mode's reason, the model, its effort, the folder, how long the task has run. */
  crewMode: string
  /** Now, for the radio's station of the hour. */
  at: number
  /** Drawn light: crew as dots, no trails or skyline, for a band that grew too big. */
  lite?: boolean
  model: string
  effort: string
  folder: string
  taskMs: number
  /** When the task's clock started: the band's clock ticks inside the image from it. */
  taskFrom?: number
  /** The timekeeper's reading for the job: time used and its budget. */
  budget?: { usedMs: number; min: number }
  /** How many background tasks and wake-ups the engine last listed: a chip in the header. */
  bg: number
  /** Line 6: the turn, the speed, what the turn and the session cost, the cache's hour. */
  session: { turn: number; speed: number | null; turnCost: number; total: number; cacheLeft: number | null; isBusy: boolean; cacheUntil?: number | null }
}

// A pulse line that runs left to right while work goes on: a heartbeat.
const heartbeat = (x: number, y: number, w: number, color: string): string => {
  const pts: string[] = []
  for (let i = 0; i <= w; i += 4) {
    const k = (i / w) * 6
    const beat = Math.abs((k % 1) - 0.5) < 0.08 ? (Math.floor(k) % 2 ? -7 : 6) : Math.sin(i / 5) * 1.2
    pts.push(`${(x + i).toFixed(1)},${(y + beat).toFixed(1)}`)
  }
  const d = `M${pts.join('L')}`
  return `<path d="${d}" fill="none" stroke="${color}" stroke-opacity=".25" stroke-width="1"/>
<path class="ekg" d="${d}" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="40 ${w * 2}"/>`
}

// The simple band (default and Crab Classic): three rows a newcomer reads at a glance.
// 1. What is happening: the boss, the status, the action, the gauge and its percent.
// 2. Who is on it: the crew's crabs and one plain count.
// 3. What it costs: this task, the session's total, and how full the context is.
// The full readouts stay in the pane; Settings brings the full band back.
const SIMPLE_H = 100
// The plain skins' status pill: on a job done a check draws itself in it (Default and Crab Classic), on a failure it shakes once.
const plainPill = (x: number, y: number, h: number, d: HudData, tone: string, ty: number): { svg: string; w: number } => {
  const c = SKIN.colors
  const check = isPlain() && d.isParty
  const pillW = Math.round(20 + textWidth(d.status, 10.5)) + (check ? 12 : 0)
  const on = d.isWorking || d.isParty
  const ink = on ? inkOn(tone) : c.text
  const pill = `<rect x="${x}" y="${y}" width="${pillW}" height="${h}" rx="${h / 2}" fill="${tone}" fill-opacity="${on ? 0.95 : 0.25}"/>${check ? checkMark(x + 8, ty - 4, ink, d.partyAt, d.at, 1.6) : ''}
<text x="${x + pillW / 2 + (check ? 6 : 0)}" y="${ty}" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="800" fill="${ink}">${xml(d.status)}</text>`
  return { svg: isPlain() ? shake(pill, d.failAt ?? PLAIN_SHAKE_AT, d.at) : pill, w: pillW }
}
// The plain skins' pane entrance: the top cards fade up once, pinned to when the pane was opened (the first draw, a draw after
// 10 quiet minutes, or the pane opened by the plugin). `play cards` / `play shake` replay the entrance and the failed nudge.
let PANE_OPEN_AT: number | undefined
let PANE_LAST_DRAW = 0
let PLAIN_SHAKE_AT: number | undefined
const notePaneDraw = (at: number): void => {
  if (PANE_OPEN_AT === undefined || at - PANE_LAST_DRAW > 10 * 60_000) PANE_OPEN_AT = at
  PANE_LAST_DRAW = at
}
const riseTree = <T,>(tree: T, at: number): T => {
  const open = PANE_OPEN_AT
  if (!isPlain() || open === undefined || !fresh(open, at)) return tree
  let i = 0
  const walk = (x: unknown): unknown => {
    if (Array.isArray(x)) return x.map(walk)
    if (!x || typeof x !== 'object') return x
    const n = x as { type?: unknown; props?: Record<string, unknown>; children?: unknown }
    if (n.type === 'Svg' && typeof n.props?.source === 'string') {
      if (n.props.width !== undefined || i >= RISE_CARDS) return n
      return { ...n, props: { ...n.props, source: riseInto(n.props.source, open, i++, at) } }
    }
    return Array.isArray(n.children) ? { ...n, children: n.children.map(walk) } : n
  }
  return walk(tree) as T
}
for (const id of [DEFAULT_SKIN.id, CRAB_SKIN.id]) {
  registerPlay(id, { name: 'cards', what: 'the pane cards rising in', run: at => { PANE_OPEN_AT = at } })
  registerPlay(id, { name: 'shake', what: 'the failed pill\'s nudge', run: at => { PLAIN_SHAKE_AT = at } })
}
// Crab Classic's boss: on a job done it raises both claws and clacks twice, and bubbles rise (a replay too: `play clack`).
let CRAB_CLACK_AT: number | undefined
const clackAt = (d: HudData): number | undefined => (!isCrabSkin() ? undefined : CRAB_CLACK_AT !== undefined && fresh(CRAB_CLACK_AT, d.at) && d.at < CRAB_CLACK_AT + CLACK_MS ? CRAB_CLACK_AT : d.isParty && d.partyAt !== undefined && d.at < d.partyAt + CLACK_MS ? d.partyAt : undefined)
const plainBoss = (x: number, y: number, d: HudData): string => {
  const at = clackAt(d)
  const boss = at === undefined ? crab(x, y, 'boss', false, d.isWorking, 1.05) : `<g style="${clackVar(at)}">${crab(x, y, 'clack', false, false, 1.05)}</g>`
  return dancing(`${boss}${crown(x, y, 1.05)}`, d.isParty)
}
// The claw-off: Crab Classic's rare duel (classics.ts), one per 30-45 min while working, or `/missioncontrol play claw-off`.
const CRAB_DIR = crabDirector()
let CRAB_PLAY: { startAt: number; endAt: number } | undefined
playsFrom(CRAB_SKIN.id, CRAB_DIR, sl => { CRAB_PLAY = sl }, () => 'the claw-off: two crabs, one coin')
registerPlay(CRAB_SKIN.id, { name: 'clack', what: "the boss's claw clack and bubbles", run: at => { CRAB_CLACK_AT = at } })
const clawOffAt = (d: HudData): number | undefined => {
  if (!isCrabSkin() || d.isParty || d.lite) return undefined
  if (CRAB_PLAY && d.at < CRAB_PLAY.endAt && d.at >= CRAB_PLAY.startAt - 60_000) return CRAB_PLAY.startAt
  return CRAB_DIR.at(d.at, { working: d.isWorking }, 60_000)?.startAt
}
const SIMPLE_OUT_H = SIMPLE_H + HUD_PAD * 2
const SIMPLE_CRABS = 6
const hudSimpleSvg = (OW: number, d: HudData): string => {
  const c = SKIN.colors
  const OH = SIMPLE_OUT_H
  const W = OW - HUD_PAD * 2
  const edge = d.isParty ? c.done : d.isWorking ? c.accent : c.line
  const tone = d.isParty ? c.done : d.isWorking ? c.accent : c.muted
  const left = 52
  const titleW = Math.min(180, textWidth(d.title, 13) + 4)
  // The Timekeeper's clock (elapsed/budget) sits at the right of row 1 while a job has a budget; it takes room from the action text.
  const clockTxt = d.budget ? `⏱\uFE0E ${budgetLabel(d.budget.usedMs, d.budget.min)}` : ''
  const clockW = clockTxt ? textWidth(clockTxt, 11.5) + 20 : 0
  const pct = d.progress === null ? null : Math.round(d.progress * 100)
  const barW = Math.max(40, W - left - 64)
  const gaugeY = 28
  const climb = d.progressAt
  const gauge =
    pct !== null && climb
      ? liveSegmentBar(left, gaugeY, barW, d.at, t => Math.round(climb(t) * 100), c.accent)
      : pct !== null
      ? segmentBar(left, gaugeY, barW, pct, d.isParty ? c.done : c.accent).replace(/height="8"/g, 'height="7"')
      : `<rect x="${left}" y="${gaugeY}" width="${barW}" height="7" rx="1" class="k"/>`
  const pctText =
    pct !== null && climb
      ? liveText(left + barW + 10, gaugeY + 7, d.at, 12, `class="t" font-family="${FONT}" font-size="12" font-weight="800" font-variant-numeric="tabular-nums"`, t => `${Math.round(climb(t) * 100)}%`)
      : `<text class="t" x="${left + barW + 10}" y="${gaugeY + 7}" font-family="${FONT}" font-size="12" font-weight="800" font-variant-numeric="tabular-nums">${pct === null ? (d.isWorking ? '···' : '') : `${pct}%`}</text>`
  // Row 2: the crew and one count, quiet ones named.
  const y2 = 46
  const working = d.crew.filter(m => m.status === 'running' && !m.isQuiet).length
  const quiet = d.crew.filter(m => m.isQuiet).length
  const done = d.crew.filter(m => m.status !== 'running').length
  const count = d.crew.length ? [working ? `${working} working` : '', quiet ? `${quiet} quiet` : '', done ? `${done} done` : ''].filter(Boolean).join(' · ') : 'Just Claude on this one'
  const countW = textWidth(count, 12) + 8
  // A drawn crab is several kB of Svg; the engine refuses a picture over 131072 characters (the whole band then
  // goes missing), so at most SIMPLE_CRABS are drawn, the busy ones first, and the rest are the "+N".
  const room = Math.min(SIMPLE_CRABS, Math.max(0, Math.floor((W - 14 - countW - 16 - left) / 22)))
  const rank = (m: HudData['crew'][number]): number => (m.status === 'running' && !m.isQuiet ? 0 : m.isQuiet ? 1 : 2)
  const shown = d.crew.map((m, i) => ({ m, i })).sort((a, b) => rank(a.m) - rank(b.m) || a.i - b.i).slice(0, room).map(x => x.m)
  const crabs = shown.map((m, i) => {
    const x = left + i * 22
    const drawn = crab(x, y2, m.costume, m.status !== 'running', m.status === 'running' && !m.isQuiet, 0.68)
    return `${isCrabSkin() ? scuttle(drawn, { ...(m.startedAt !== undefined ? { startedAt: m.startedAt } : {}), ...(m.endedAt !== undefined ? { endedAt: m.endedAt } : {}), running: m.status === 'running' }, d.at) : drawn}${m.isQuiet ? `<circle cx="${x + 10}" cy="${y2 + 10}" r="11" fill="none" stroke="${c.alert}" stroke-width="1.5"/>` : ''}`
  }).join('')
  const more = d.crew.length > room && room > 0 ? `<text class="m" x="${left + room * 22 + 2}" y="${y2 + 14}" font-family="${FONT}" font-size="11">+${d.crew.length - room}</text>` : ''
  // Row 3: the money and the context, in words.
  const y3 = 86
  const ctxTone = gaugeColor(d.ctxPct)
  // The row shows the SESSION's total (the same figure as the full band's "$ TOTAL"). The daily cap still measures TODAY's spend
  // across sessions, so it is not painted on the total: a small dot beside it turns the warn colour from 80% of the cap, the
  // alert colour from 100% (hover for the day's figure).
  const capPct = dailyCapUsd > 0 ? ((d.todayUsd ?? 0) / dailyCapUsd) * 100 : 0
  const capFill = capPct >= 100 ? c.alert : capPct >= 80 ? c.warn : ''
  const capDot = capFill ? `<tspan fill="${capFill}"> ●<title>${xml(`Today ≈${fmtCost(d.todayUsd ?? 0)} of the ${fmtCost(dailyCapUsd)} daily cap`)}</title></tspan>` : ''
  const totalPart = `Total <tspan font-weight="800">≈${fmtCost(d.session.total)}</tspan>${capDot}`
  const taskPart = `This task <tspan font-weight="800">≈${fmtCost(d.taskUsd ?? 0)}</tspan><tspan class="m">   ·   </tspan>`
  // On a narrow band the task figure gives way first: the total and the context stay.
  const ctxW = textWidth(`Context ${d.ctxPct}%`, 12) + 14
  const costRoom = W - 14 - ctxW - left - 16
  const costText = textWidth(`This task ≈${fmtCost(d.taskUsd ?? 0)}   ·   Total ≈${fmtCost(d.session.total)} ●`, 12.5) <= costRoom ? `${taskPart}${totalPart}` : totalPart
  const label = (y: number, text: string) => `<text class="m" x="14" y="${y}" font-family="${FONT}" font-size="10" font-weight="700" letter-spacing=".6">${text}</text>`
  const pill = plainPill(left + titleW + 8, 6, 15, d, tone, 17)
  // The claw-off's ring: row 2 between the last crab (and its "+N") and the count, clear of every text and both rules.
  const clawAt = clawOffAt(d)
  const ring = { x0: HUD_PAD + left + shown.length * 22 + (more ? 26 : 0) + 8, x1: HUD_PAD + W - 14 - countW - 10, y0: HUD_PAD + y2 - 4, y1: HUD_PAD + y2 + 22 }
  const duel = clawAt !== undefined && ring.x1 - ring.x0 >= CLAWOFF_MIN_W ? clawOff(OW, OH, ring, clawAt) : ''
  const clack = clackAt(d)
  return svg(
    OW,
    OH,
    `<style>.cur{animation:cur 1.1s steps(1) infinite}@keyframes cur{50%{opacity:0}}@media (prefers-reduced-motion: reduce){.cur{animation:none}}</style>
${cardShape(0.5, 0.5, OW - 1, OH - 1, `class="tile"`, 10)}
${cardShape(0.5, 0.5, OW - 1, OH - 1, `fill="none" stroke="${edge}" stroke-opacity=".6" stroke-width="1.2"`, 10)}
<rect x="0.5" y="12" width="3" height="${OH - 24}" rx="1.5" fill="${edge}"/>
<g transform="translate(${HUD_PAD} ${HUD_PAD})">
${plainBoss(10, 6, d)}
<text x="${left}" y="17" font-family="${FONT}" font-size="13" font-weight="800" fill="${c.accent}">${xml(fitText(d.title, 13, titleW))}</text>
${pill.svg}
<text class="s" x="${left + titleW + pill.w + 18}" y="17" font-family="${FONT}" font-size="11.5">${xml(fitText(d.activity ? `▸ ${d.activity}` : '', 11.5, Math.max(0, W - (left + titleW + pill.w + 18) - 14 - clockW)))}</text>
${d.budget && clockTxt ? `<text class="m" x="${W - 14}" y="17" text-anchor="end" font-family="${FONT}" font-size="11.5" font-variant-numeric="tabular-nums">${budgetClock([clockTxt], clockTxt, d.budget)}</text>` : ''}
${gauge}
${pctText}
<line x1="12" y1="${y2 - 6.5}" x2="${W - 12}" y2="${y2 - 6.5}" stroke="${c.line}"/>
${label(y2 + 14, 'CREW')}
${crabs}${more}
<text class="s" x="${W - 14}" y="${y2 + 14}" text-anchor="end" font-family="${FONT}" font-size="12">${xml(count)}</text>
${label(y3, 'COST')}
<text class="t" x="${left}" y="${y3}" font-family="${FONT}" font-size="12.5" font-variant-numeric="tabular-nums">${costText}</text>
<text class="s" x="${W - 14}" y="${y3}" text-anchor="end" font-family="${FONT}" font-size="12">Context <tspan font-weight="800" fill="${ctxTone}">${d.ctxPct}%</tspan></text>
</g>${clack !== undefined ? bubbles(OW, OH, HUD_PAD + 10, HUD_PAD + 6, 1.05, clack) : ''}${duel}`,
  )
}

// The slim band of The Mentalist and Red John (themes.ts `slimBand`): 132 high, four type sizes
// (9.5 caps labels, 11.5 body, 13 values, 15 title) in two weights. Header, task row, then two
// info rows; nothing decorative (no skin chip, beam or brackets), the hidden smiley in a corner of its own.
const SLIM_H = 132
const slimHeight = (): number => themeOf()?.slim?.h ?? SLIM_H
// Edgerunners 2's modes on the pane: each card's drawing gets the whole-panel glitch (CAPRI mode; one per card, the cascade
// starting at the first) and, for 2 s after a switch, the possession transition (the first five cards, a cascade 60 ms apart;
// the lower ones lean). A card with a set width (a chip) is left alone. The size budget is held by the lean cards.
const TRANSITION_CARDS = 5
const GLITCH_CARDS = 9
const modeTree = <T,>(tree: T, th: ThemeEggs | undefined, at: number, ctxPct: number, party: boolean): T => {
  if (!th?.mode) return tree
  let i = 0
  const walk = (x: unknown): unknown => {
    if (Array.isArray(x)) return x.map(walk)
    if (!x || typeof x !== 'object') return x
    const n = x as { type?: unknown; props?: Record<string, unknown>; children?: unknown }
    if (n.type === 'Svg' && typeof n.props?.source === 'string') {
      if (n.props.width !== undefined) return n
      const idx = i++
      let src = idx < GLITCH_CARDS ? glitchPanel(n.props.source, th, { at, ctxPct, party, i: idx }) : n.props.source
      if (idx < TRANSITION_CARDS) src = transitionInto(src, th, { since: ER2.since, now: at, i: idx, lean: idx > 1, party })
      return { ...n, props: { ...n.props, source: src } }
    }
    return Array.isArray(n.children) ? { ...n, children: n.children.map(walk) } : n
  }
  return walk(tree) as T
}
/** `fg` lightened toward white until it has `min`:1 contrast on `bg` (unchanged when it already has). */
const liftContrast = (fg: string, bg: string, min = 4.5): string => {
  const m = /^#([0-9a-f]{6})$/i.exec(fg)
  if (!m) return fg
  const ch = (i: number) => parseInt((m[1] as string).slice(i, i + 2), 16)
  let [r, g, b] = [ch(0), ch(2), ch(4)]
  for (let i = 0; i < 12 && (contrast(`#${[r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`, bg) ?? 21) < min; i++) [r, g, b] = [r + (255 - r) * 0.12, g + (255 - g) * 0.12, b + (255 - b) * 0.12]
  return `#${[r, g, b].map(v => Math.round(v).toString(16).padStart(2, '0')).join('')}`
}
// Chuck "unplugs" when 4 or more agents are running (the tool-call burst is noticed in trackTool): once per UNPLUG_GAP_MS.
const noteUnplug = (at: number): void => {
  if (BCS_UNPLUG_AT === undefined || at - BCS_UNPLUG_AT >= UNPLUG_GAP_MS) BCS_UNPLUG_AT = at
}
const running4 = (running: number, at: number): void => {
  if (isBcs() && shouldUnplug([], at, running)) noteUnplug(at)
  if (isBoys()) {
    const was = tbInFlight()
    setInFlight(running, at)
    // E13: 4+ in flight sends A-Train across (TURBO RUSH); the streak stays while they run.
    if (running >= 4 && was < 4) boysEvent('turbo', { at, mode: boysWorn() })
  }
  if (isNvFam()) setNvFeed({ inFlight: running })
  if (isNv()) {
    // E14: 5 or more sub-agents running queue up behind the gamer (its toast waits for the next tick: no `$` here)
    const t = nvAgents(running, at)
    if (t) NV_TOASTS.push(t)
  }
}
// A pane card with the theme's per-card roaming acts (Mike peeks at the log, sits on the task card) and rare eggs spliced in.
const paneCard = (src: string, th: ThemeEggs, card: 'cred' | 'task' | 'log', at: number, ctxPct: number, party: boolean, working = false): string => {
  if (!th.extras && !th.roamer?.cardOf) return src
  return paneFinish(th.roamer?.cardOf ? overlayInto(src, th, { at, ctxPct, party, card }) : src, th, card, at, ctxPct, party, working)
}
// The rare eggs and the camera shake of a card whose roaming act (if any) is already drawn (the level card draws its own).
const paneFinish = (over: string, th: ThemeEggs, card: 'cred' | 'task' | 'log', at: number, ctxPct: number, party: boolean, working = false): string => {
  if (!th.extras) return over
  const fx = activeFx()
  const swapAt = swapAtNow()
  const drawn = extrasInto(over, th, { at, ctxPct, card, party, working, ...(BCS_UNPLUG_AT !== undefined ? { unplugAt: BCS_UNPLUG_AT } : {}), ...(fx ? { fx } : {}), ...(swapAt !== undefined ? { swapAt } : {}) })
  const root = /^<svg\b[^>]*>/.exec(drawn)?.[0]
  const W = Number(/\bwidth="([\d.]+)"/.exec(root ?? '')?.[1])
  const H = Number(/\bheight="([\d.]+)"/.exec(root ?? '')?.[1])
  return th.shake && Number.isFinite(W) && Number.isFinite(H) ? shakeInto(drawn, th, { W, H, surface: 'pane', at, card, working, party, ...(fx ? { fx } : {}), ...(swapAt !== undefined ? { swapAt } : {}) }) : drawn
}
const slimBandSvg = (OW: number, d: HudData): string => {
  const c = SKIN.colors
  const th = themeOf() as ThemeEggs
  const W = OW
  const sl = th.slim
  const H = slimHeight()
  const sw = sl?.sw ?? serifW
  // A theme with its own sans measures it itself, in bold where the design says so; the Mentalist's call is unchanged.
  const bold = Boolean(sl)
  const fitW = (text: string, size: number, max: number, isBold = false): string => (sl ? sansClipTo(sw, text, size, max, isBold) : fitText(text, size, max))
  const RJ = '#E0261F'
  const edge = d.isParty ? c.done : d.isWorking ? c.accent : c.line
  // Text in a skin colour (the title, the role pills) is lifted toward white until it reads at 4.5:1 on the tile.
  const lift = (fg: string): string => liftContrast(fg, c.tile)
  const x0 = 20
  const xr = W - 20
  const Lb = (x: number, y: number, text: string, anchor = 'start', fill = c.muted) =>
    `<text x="${r2(x)}" y="${y}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''} font-family="${FONT}" font-size="9.5" font-weight="700" letter-spacing=".8" fill="${fill}">${xml(text)}</text>`
  const Vl = (x: number, y: number, text: string, fill = c.text, anchor = 'start') =>
    `<text x="${r2(x)}" y="${y}"${anchor !== 'start' ? ` text-anchor="${anchor}"` : ''} font-family="${FONT}" font-size="13" font-weight="700" fill="${fill}" font-variant-numeric="tabular-nums">${xml(text)}</text>`
  const Bd = (x: number, y: number, text: string, fill = c.subtext, extra = '') => `<text x="${r2(x)}" y="${y}" font-family="${FONT}" font-size="11.5" fill="${fill}" ${extra}>${xml(text)}</text>`
  const s: string[] = []
  s.push(`<style>.tea{animation:tea 1.6s ease-in-out infinite}@keyframes tea{50%{opacity:.6}}.rjs{animation:rjs2 3.6s ease-in-out infinite}@keyframes rjs2{50%{opacity:.12}}@media (prefers-reduced-motion: reduce){.tea,.rjs{animation:none}}${th.css}</style>`)
  // A theme that draws its own edge (a chamfered glass tile) leaves out the engine's rounded one.
  if (!sl?.ownEdge) s.push(`<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" class="tile"/><rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="10" fill="none" stroke="${edge}" stroke-opacity=".5"${d.isWorking ? ' class="hedge"' : ''}/>`)
  const overBudget = Boolean(d.budget && d.budget.usedMs > d.budget.min * 60_000)
  const tctx: ThemeCtx = { ctxPct: d.ctxPct, overBudget, isWorking: d.isWorking, capri: roamOnBand(th, d.at, d.ctxPct), totalUsd: d.session.total, at: d.at, party: d.isParty, ...(d.partyAt === undefined ? {} : { partyAt: d.partyAt }), ...(d.isWorking && d.taskFrom ? { jobAt: d.taskFrom } : {}) }
  if (sl) s.push(sl.foot(W, H, c, tctx))
  if (!sl?.ownEdge) s.push(`<rect x=".5" y="14" width="3" height="${H - 28}" rx="1.5" fill="${edge}"/>`)
  // ---- header (baseline 22)
  const y = 22
  const lead = sl ? sl.head(x0, y, c, FONT) : { svg: '', w: 0 }
  if (lead.svg) s.push(lead.svg)
  const nx = lead.w ? x0 + lead.w + 10 : x0
  // The task row's readouts (decided here: the header's context chip leans on them). Below 1100 px the three shrink to short
  // labels and values (no bars), so they stay on screen; under 520 px there are none.
  const tx = 64
  const compact = W < 1100
  const rw = compact ? 62 : sl ? 100 : 92
  const pillW = Math.round(sw(d.status, 11.5, 0, bold) + 18)
  const natTitle = Math.ceil(sw(d.title, 15, 0, bold) * 1.04) + 4
  const hasReadouts = compact ? W >= 520 : W >= tx + Math.min(300, natTitle) + pillW + 80 + rw * 3 + 40
  // One gap between the header's items (the chip, CREW MODE, the background count, the model): they read as one even row.
  const HG = 12
  // The header row's rule: the name, the theme's chip, CREW MODE, the background count and the model run left to right; the
  // clock is pinned right, the episode and the theme's gauge beside it. Each is measured before any is drawn, and while the row
  // is short (under 24 px between the two sides) they give way in a set order, a shorter form first (HEADER_ORDER). The clock,
  // a working number, stays: nothing overlaps it or runs past the edge.
  // A theme may draw the name in its own hand (a paper label, a patch, a line of identity); a narrower W gives its shorter form.
  const nameAt = (w: number) => sl?.name?.(x0, y, w, c, FONT, tctx)
  let own = nameAt(W)
  const nameEnd = (): number => (own ? x0 + own.w + 14 : nx + sw('MISSION CONTROL', 9.5, 1.6, true) + 16)
  const chipW = th.chip(0, y, d.ctxPct, c, FONT, W).w
  const tagW = (label: string) => Math.round(sw(label, 9.5, 0.8, true) + 14)
  const crewTags = d.crewMode ? ['CREW MODE', 'CREW'] : []
  const bgTags = d.bg ? [`${d.bg} BACKGROUND`, `${d.bg} BG`] : []
  let showChip = chipW > 0
  let crewForm = 0
  let bgForm = 0
  const tagsW = (): number => (showChip ? chipW + HG : 0) + (crewTags[crewForm] ? tagW(crewTags[crewForm] as string) + HG : 0) + (bgTags[bgForm] ? tagW(bgTags[bgForm] as string) + HG : 0)
  const model = [PROVIDER, d.model, d.effort].filter(Boolean).join(' · ')
  const modelW = sw(model, 11.5)
  const clockTxt = d.budget ? `${fmtTime(d.budget.usedMs)} / ${d.budget.min}m` : d.taskMs > 0 ? fmtTime(d.taskMs) : ''
  const clockW = clockTxt ? sw(clockTxt, 11.5) + 4 : 0
  const epm = /^(?:\S+\s+)?(S\d+E\d+|EP \d+)\s+(.*)$/.exec(th.ticker(d.at))
  const ep: [string, string] = epm ? [epm[1] as string, epm[2] as string] : ['', '']
  // The episode shrinks to its code (S1E4) before it goes.
  const epWFull = ep[0] ? (sl?.ep ? sl.ep.w(ep[0], ep[1], true) : sw(ep[0], 9.5, 0.8, true) + sw(ep[1], 11.5) + 12) : 0
  const epWCode = ep[0] ? (sl?.ep ? sl.ep.w(ep[0], ep[1], false) : sw(ep[0], 9.5, 0.8, true) + 2) : 0
  let epMode: 0 | 1 | 2 = epWFull > 0 ? 0 : 2
  const epWof = (): number => (epMode === 0 ? epWFull : epMode === 1 ? epWCode : 0)
  const rightEdge = (withEp: boolean) => xr - clockW - (withEp && epWof() ? epWof() + (clockW ? 28 : 0) : 0)
  let showModel = Boolean(model)
  const pg0 = sl?.gauge(0, y, d.isWorking, d.steps.filter(st => st === 'done').length, d.steps.length, c, FONT, tctx)
  const gW = pg0 ? pg0.w + 26 : 0
  let showGauge = Boolean(pg0)
  const shorterName = (w: number) => () => { if (own) own = nameAt(Math.min(W, w)) }
  // HEADER_ORDER: the gauge, the model, the episode (its code, then gone), "2 BG" and CREW for the two state chips, the name's
  // shorter forms, the theme's chip, then the background count and crew mode themselves. A theme whose chip stays (`chipStays`:
  // CAPRI IN CONTROL) lets the background count and crew mode go before its chip.
  const dropChip = () => { showChip = false }
  // With no readouts on the band (under 520 px) the chip is the only place the context's number shows: a working number, so it
  // stays past CREW and the background count, as CAPRI's does.
  const tail: (() => void)[] = th.chipStays || !hasReadouts ? [() => { bgForm = 2 }, () => { crewForm = 2 }, dropChip] : [dropChip, () => { bgForm = 2 }, () => { crewForm = 2 }]
  const order: (() => void)[] = [() => { showGauge = false }, () => { showModel = false }, () => { if (epMode === 0) epMode = 1 }, () => { epMode = 2 }, () => { bgForm = Math.min(bgForm + 1, 1) }, () => { crewForm = Math.min(crewForm + 1, 1) }, shorterName(1099), shorterName(899), shorterName(699), shorterName(499), ...tail]
  for (const give of order) {
    if (rightEdge(true) - (showGauge ? gW : 0) - (nameEnd() + tagsW() + (showModel ? modelW + 24 : 0)) >= 24) break
    give()
  }
  const showEp = epMode < 2
  s.push(own ? own.svg : Lb(nx, y, 'MISSION CONTROL', 'start', c.accent2).replace('letter-spacing=".8"', 'letter-spacing="1.6"'))
  let hx = nameEnd()
  const chipX = hx
  const chip = showChip ? th.chip(hx, y, d.ctxPct, c, FONT, W) : { svg: '', w: 0 }
  s.push(chip.svg)
  if (chip.w) hx += chip.w + HG
  const smallChip = (x: number, label: string, tip: string, live: boolean) => {
    const w = tagW(label)
    s.push(`<rect${live ? ' class="live"' : ''} x="${x}" y="${y - 10.5}" width="${w}" height="14" rx="3" fill="none" stroke="${c.subtext}" stroke-opacity=".4"/><text x="${x + w / 2}" y="${y}" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="700" letter-spacing=".8" fill="${c.subtext}"><title>${xml(tip)}</title>${xml(label)}</text>`)
    return w + HG
  }
  if (crewTags[crewForm]) hx += smallChip(hx, crewTags[crewForm] as string, d.crewMode, true)
  if (bgTags[bgForm]) hx += smallChip(hx, bgTags[bgForm] as string, `${d.bg} ${tr().bgBand}`, false)
  const baseEnd = showModel ? hx + modelW + 24 : hx
  if (showModel) s.push(Bd(hx, y, model, c.muted))
  const tone = d.budget ? budgetTone(d.budget.usedMs, d.budget.min, c.subtext) : c.subtext
  if (clockTxt) {
    s.push(!d.budget && d.taskFrom
      ? liveText(xr, y, d.at, 11.5, `text-anchor="end" font-family="${FONT}" font-size="11.5" fill="${tone}" font-variant-numeric="tabular-nums"`, t => fmtTime(Math.max(0, t - (d.taskFrom ?? t))))
      : `<text x="${xr}" y="${y}" text-anchor="end" font-family="${FONT}" font-size="11.5" fill="${tone}" font-variant-numeric="tabular-nums">${xml(clockTxt)}</text>`)
  }
  let epLeft = xr - clockW
  if (showEp) {
    const ex = xr - clockW - 14
    if (clockW) s.push(`<line x1="${r2(ex + 7)}" y1="${y - 10}" x2="${r2(ex + 7)}" y2="${y + 2}" stroke="${c.line}"/>`)
    const epText = `<text x="${r2(clockW ? ex - 4 : xr)}" y="${y}" text-anchor="end" font-family="${FONT}" font-size="11.5" fill="${c.muted}"><tspan font-size="9.5" font-weight="700" letter-spacing=".8">${xml(ep[0])}</tspan>${epMode === 0 ? `  <tspan font-style="italic" fill="${c.subtext}">${xml(ep[1])}</tspan>` : ''}</text>`
    if (sl?.ep) s.push(sl.ep.draw(clockW ? ex - 4 : xr, y, ep[0], ep[1], epMode === 0, c))
    else s.push(epText)
    epLeft = (clockW ? ex - 4 : xr) - epWof()
    // A theme's flicker on the episode (the Mentalist's red smiley): an overlay in the gap before it, never on the title.
    if (!sl?.ep && th.epGlitch) s.push(th.epGlitch(epText, epLeft, y))
  }
  if (showGauge && sl) s.push(sl.gauge(epLeft - 26, y, d.isWorking, d.steps.filter(st => st === 'done').length, d.steps.length, c, FONT, tctx).svg)
  const cold = th.coldLine?.(d.title) ?? ''
  const crRight = epLeft - 28
  if (cold && crRight - baseEnd > 220) s.push(`<text x="${r2(crRight)}" y="${y}" text-anchor="end" font-family="${FONT}" font-size="11.5" font-style="italic" fill="${c.muted}">${xml(serifClip(`“${cold}”`, 11.5, crRight - baseEnd))}</text>`)
  s.push(sl?.rule ? sl.rule(14, 32.5, W - 14, 32.5) : `<line x1="14" y1="32.5" x2="${W - 14}" y2="32.5" stroke="${c.line}"/>`)
  // ---- task row
  const fig = sl ? sl.figure({ at: d.at, ctxPct: d.ctxPct, party: d.isParty, working: d.isWorking, ...(d.progress === null ? {} : { progress: Math.round(d.progress * 100) }), ...(activeFx() && th.extras ? { fx: activeFx() as { kind: string; at: number } } : {}), ...(d.partyAt === undefined ? {} : { partyAt: d.partyAt }) })
    : th.figure ? th.figure({ at: d.at, ctxPct: d.ctxPct, party: d.isParty, working: d.isWorking, failed: !d.isWorking && !d.isParty && d.steps.includes('failed'), ...(d.partyAt === undefined ? {} : { partyAt: d.partyAt }) }) : `${crab(14, 38, 'boss', false, d.isWorking, 1.05)}${crown(14, 38, 1.05)}`
  s.push(dancing(fig, d.isParty))
  const r0 = hasReadouts ? W - 20 - rw * 3 : W - 14
  // The title, the Tasks pill and the action sit together on the left; a narrow band lets the title have 55% of the room.
  const leftRoom = (hasReadouts ? r0 - 18 : W - 14) - 20 - tx
  const titleCap = W > 1300 ? Math.max(300, Math.floor((leftRoom - pillW - 24) * 0.5)) : 300
  const titleW = Math.min(titleCap, natTitle, Math.max(90, Math.floor((leftRoom - pillW - 24) * (compact ? 0.55 : 1))))
  // The plain title, always: a glitch on the band once hid it (a ☺ stayed, the title never came back).
  s.push(`<text x="${tx}" y="54" font-family="${FONT}" font-size="15" font-weight="700" fill="${th.face ? c.text : lift(c.accent)}">${xml(fitW(d.title, 15, titleW, bold))}</text>`)
  const px = tx + titleW + 12
  const statusOn = d.isWorking || d.isParty
  const pillFill = d.isParty ? c.done : d.isWorking ? c.accent : c.muted
  s.push(`${sl?.pill ? sl.pill(px, 41, pillW, 18, pillFill, statusOn ? 1 : 0.25) : `<rect x="${px}" y="41" width="${pillW}" height="18" rx="9" fill="${pillFill}" fill-opacity="${statusOn ? 1 : 0.25}"/>`}<text x="${px + pillW / 2}" y="54" text-anchor="middle" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${statusOn ? inkOn(pillFill) : c.text}">${xml(d.status)}</text>`)
  const ax = px + pillW + 12
  const actRoom = Math.max(0, (hasReadouts ? r0 - 18 : W - 14) - ax - 12)
  // The band's own words inside the act span (the activity, the step's words, the tip line), as boxes: an act that routes its
  // figures around the words (stage/keep.ts `BandStage.text`) never walks over them.
  const words: [number, number, number, number][] = []
  const said = (x: number, yy: number, text: string, anchor = 'start'): string => {
    const w = sw(text, 11.5)
    words.push([Math.round(anchor === 'end' ? x - w - 2 : x - 2), yy - 11, Math.round(w + 4), 14])
    return text
  }
  if (d.activity && actRoom >= 60) s.push(Bd(ax, 54, said(ax, 54, `› ${fitW(d.activity, 11.5, Math.max(0, actRoom - 14))}`)))
  if (hasReadouts) {
    s.push(sl?.rule ? sl.rule(r0 - 18, 40, r0 - 18, 76) : `<line x1="${r0 - 18}" y1="40" x2="${r0 - 18}" y2="76" stroke="${c.line}"/>`)
    const ctxTone = d.ctxPct >= 95 ? c.alert : d.ctxPct >= 85 ? c.warn : c.text
    const lim = d.limitPct === null ? null : Math.round(d.limitPct)
    const limTone = (lim ?? 0) >= 90 ? c.alert : (lim ?? 0) >= 70 ? c.warn : c.text
    const cols: [string, string, string, number | null][] = [[compact ? 'CTX' : 'CONTEXT', `${d.ctxPct}%`, ctxTone, d.ctxPct], [compact ? '5H' : '5-HOUR LIMIT', lim === null ? '—' : `${lim}%`, limTone, lim], [compact ? 'BURN' : 'BURN / MIN', fmtTokens(d.burnPerMin), c.text, null]]
    cols.forEach(([k, v, tn, pct], i) => {
      const rx = r0 + i * rw
      s.push(Lb(rx, 50, k))
      s.push(Vl(rx, 70, v, tn))
      if (pct !== null && !compact) {
        const bx = rx + sw(v, 13, 0, bold) + 8
        const fill = tn === c.text ? c.accent : tn === c.alert ? (sl ? c.alert : RJ) : tn
        s.push(`<rect x="${r2(bx)}" y="63" width="34" height="4" fill="${c.track}"/><rect x="${r2(bx)}" y="63" width="${r2((34 * Math.min(100, pct)) / 100)}" height="4" fill="${fill}"/>`)
      }
    })
  }
  // gauge
  const idle = !d.isWorking && !d.isParty && th.idle
  const gw = (hasReadouts ? r0 - 18 : W - 14) - 20 - tx - 44 - (idle ? 30 : 0)
  const segs = Math.max(0, Math.floor(gw / 6))
  const pct = d.progress === null ? null : Math.round(d.progress * 100)
  const climb = d.progressAt
  const gy = 66
  const litN = pct === null ? 0 : Math.round((pct / 100) * segs)
  if (segs > 0) {
    if (sl?.tear) s.push(sl.tear(tx, 64, segs * 6 - 2, pct ?? 0, c, tctx))
    else if (pct !== null && climb) s.push(liveSegmentBar(tx, gy, segs * 6 - 2, d.at, t => Math.round(climb(t) * 100), d.isParty ? c.done : c.accent).replace(/height="8"/g, 'height="6"'))
    else s.push(`<g shape-rendering="crispEdges">${Array.from({ length: segs }, (_, i) => `<rect x="${tx + i * 6}" y="${gy}" width="4" height="6" fill="${i < litN ? (d.isParty ? c.done : c.accent) : c.track}"/>`).join('')}</g>`)
    if (pct !== null && climb && !sl?.tear) s.push(liveText(tx + segs * 6 + 8, 73, d.at, 13, `font-family="${FONT}" font-size="13" font-weight="700" fill="${c.text}" font-variant-numeric="tabular-nums"`, t => `${Math.round(climb(t) * 100)}%`))
    else s.push(Vl(tx + segs * 6 + 8, 73, pct === null ? (d.isWorking ? '···' : '') : `${pct}%`))
    if (idle) s.push(th.idle?.(tx + segs * 6 + 8 + 44, 56, c) ?? '')
  }
  s.push(sl?.rule ? sl.rule(14, 84.5, W - 14, 84.5) : `<line x1="14" y1="84.5" x2="${W - 14}" y2="84.5" stroke="${c.line}"/>`)
  // ---- row A: steps left, crew right. The step dots always stay; role pills give way first, and the "+N" shows only after four figures.
  const ya = 103
  const stepDone = d.steps.filter(st => st === 'done').length
  const nSteps = d.steps.length
  const pipsN = Math.min(16, nSteps)
  const cnt = `${stepDone}/${nSteps}`
  const cntW = sw(cnt, 13, 0, bold)
  const pitch = d.lite ? 20 : sl ? 13 : 24
  const stepFloor = nSteps && d.stepText ? Math.max(90, Math.min(150, Math.ceil(sw(d.stepText, 11.5))) + 12 + 26) : 90
  const leftEnd = x0 + (nSteps ? pipsN * 13 + 10 + cntW + 10 : sw('No steps yet', 11.5)) + stepFloor
  const figMin = Math.min(d.crew.length, 4) * pitch + 8
  let cx = xr
  const pills: string[] = []
  for (const r of [...d.roles].reverse().slice(0, 4)) {
    const txt = `${r.role} ${r.count}`
    const w = Math.round(sw(txt, 11.5) + 18)
    if (cx - w < leftEnd + figMin + 8) break
    cx -= w
    pills.push(`${sl?.pill ? sl.pill(cx, ya - 12, w, 16, r.color, 0.14, r.color) : `<rect x="${cx}" y="${ya - 12}" width="${w}" height="16" rx="8" fill="${r.color}" fill-opacity=".14" stroke="${r.color}" stroke-opacity=".55"/>`}<text x="${cx + w / 2}" y="${ya}" text-anchor="middle" font-family="${FONT}" font-size="11.5" fill="${lift(r.color)}">${xml(txt)}</text>`)
    cx -= 6
  }
  s.push(...pills.reverse())
  let crewLeft = cx
  if (d.crew.length) {
    cx -= 8
    const avail = cx - leftEnd
    let room = Math.max(0, Math.floor(avail / pitch))
    if (room < d.crew.length && room >= 4) room = Math.max(4, Math.floor((avail - 26) / pitch))
    const shown = d.crew.slice(0, room)
    shown.forEach((m, i) => {
      const fx = cx - (shown.length - i) * pitch
      if (sl && !d.lite) s.push(sl.crew(fx, ya - 14, m.color, m.status === 'running' && !m.isQuiet))
      else if (d.lite) s.push(`<circle cx="${fx + 9}" cy="${ya - 4}" r="4.5" fill="${m.color}" fill-opacity="${m.status === 'running' ? 1 : 0.4}"/>`)
      else s.push(crab(fx, ya - 23, m.costume, m.status !== 'running', m.status === 'running' && !m.isQuiet, 0.75) + (m.isQuiet ? `<circle cx="${fx + 11}" cy="${ya - 9.5}" r="10.5" fill="none" stroke="${c.alert}" stroke-width="1.3"/>` : ''))
    })
    crewLeft = cx - shown.length * pitch
    if (d.crew.length > shown.length && shown.length >= 4) {
      s.push(Bd(crewLeft - 26, ya, `+${d.crew.length - shown.length}`, c.muted))
      crewLeft -= 26
    }
  } else s.push(Bd(xr, ya, said(xr, ya, 'No crew on this job yet', 'end'), c.muted, 'text-anchor="end"'))
  // steps
  if (!nSteps) s.push(Bd(x0, ya, said(x0, ya, 'No steps yet'), c.muted))
  else {
    d.steps.slice(0, pipsN).forEach((st, i) => {
      const px2 = x0 + 5 + i * 13
      const py = ya - 4
      s.push(sl ? sl.pip(st, px2, py, c) : st === 'done' ? `<circle cx="${px2}" cy="${py}" r="4.2" fill="${c.done}"/>`
        : st === 'running' ? `<circle cx="${px2}" cy="${py}" r="3.9" fill="none" stroke="${c.accent}" stroke-width="1.3"/><circle class="live" cx="${px2}" cy="${py}" r="1.9" fill="${c.accent}"/>`
        : st === 'failed' ? `<path d="M${px2 - 3.2} ${py - 3.2}l6.4 6.4M${px2 + 3.2} ${py - 3.2}l-6.4 6.4" stroke="${c.alert}" stroke-width="1.8" stroke-linecap="round"/>`
        : st === 'stopped' ? `<rect x="${px2 - 3.2}" y="${py - 3.2}" width="6.4" height="6.4" rx="1.2" fill="${c.muted}"/>`
        : `<circle cx="${px2}" cy="${py}" r="4" fill="none" stroke="${c.muted}" stroke-width="1.3"/>`)
    })
    const sx = x0 + pipsN * 13 + 10
    s.push(Vl(sx, ya, cnt))
    // fitted with 8% to spare: a theme sans drawn heavier than its model (Edgerunners 2) still keeps clear of the crew and "+N"
    s.push(Bd(sx + cntW + 10, ya, said(sx + cntW + 10, ya, fitW(d.stepText, 11.5, Math.max(0, crewLeft - 12 - (sx + cntW + 10)) / 1.08))))
  }
  // ---- row B: tip left, totals right; the corner is the smiley's
  const yb = 123
  const ss = d.session
  const left = ss.cacheLeft
  const cacheTone = ss.isBusy || left === null ? c.accent2 : left <= 600 ? c.alert : left <= 1200 ? c.warn : c.accent2
  const until = !ss.isBusy && left ? ss.cacheUntil : null
  const leftAt = (t: number) => Math.max(0, Math.floor(((until ?? t) - t) / 1000))
  const cacheText = cacheTextOf(ss.isBusy, left)
  const barW = 36
  const barX = xr - 24 - barW
  const cacheShare = ss.isBusy ? 1 : left === null ? 0 : Math.min(1, left / (CACHE_TTL_MS / 1000))
  const live = until ? liveWidth(d.at, t => barW * Math.min(1, leftAt(t) / (CACHE_TTL_MS / 1000))) : null
  const tipX = x0 + 14
  const parts: [string, string][] = [['TODAY', `${d.today.tasks} ${d.today.tasks === 1 ? 'task' : 'tasks'} · ≈${fmtCost(d.today.costUsd)}`], ['TURN', `${ss.turn} · ${fmtCost(ss.turnCost)}`]]
  // What goes on the right, from the right: CACHE, then the session TOTAL (the same figure as the full band's "$ TOTAL"),
  // then TURN, then TODAY, as long as the tip keeps 160px. The total is the first to stay when room is short.
  const totalText = fmtCost(ss.total)
  const rights: string[] = []
  let rx = barX - 8
  const swB = (t: string) => sw(t, 11.5, 0, true)
  const cacheW = swB(cacheText) + 6
  const place = (label: string, value: string | null, valueW: number): boolean => {
    const need = valueW + 7 + sw(label, 9.5, 0.8, true) + 22
    if (rx - need < tipX + 160) return false
    if (value !== null) rights.push(`<text x="${r2(rx)}" y="${yb}" text-anchor="end" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${c.text}" font-variant-numeric="tabular-nums">${xml(value)}</text>`)
    rx -= valueW + 7
    rights.push(Lb(rx, yb, label, 'end'))
    rx -= sw(label, 9.5, 0.8, true) + 22
    return true
  }
  const cacheOk = rx - (cacheW + 7 + sw('CACHE', 9.5, 0.8, true)) > tipX + 160
  if (cacheOk) {
    if (until) rights.push(liveText(rx, yb, d.at, 11.5, `text-anchor="end" font-family="${FONT}" font-size="11.5" font-weight="700" font-variant-numeric="tabular-nums"`, t => cacheTextOf(false, leftAt(t)), cacheTone))
    else rights.push(`<text x="${r2(rx)}" y="${yb}" text-anchor="end" font-family="${FONT}" font-size="11.5" font-weight="700" fill="${cacheTone}" font-variant-numeric="tabular-nums">${xml(cacheText)}</text>`)
    rx -= cacheW + 7
    rights.push(Lb(rx, yb, 'CACHE', 'end'))
    rx -= sw('CACHE', 9.5, 0.8, true) + 22
    rights.push(`<rect class="k" x="${barX}" y="${yb - 7}" width="${barW}" height="4"/><rect x="${barX}" y="${yb - 7}" width="${live ? live.start : r2(barW * cacheShare)}" height="4" fill="${sl?.cache ? sl.cache.fill : cacheTone}"${left !== null && left <= 600 && !ss.isBusy ? ' class="live"' : ''}>${live ? live.animate : ''}</rect>${sl?.cache?.core && !live ? `<rect x="${barX}" y="${yb - 5.5}" width="${r2(barW * cacheShare)}" height="1" fill="${sl.cache.core}" opacity=".8"/>` : ''}`)
  } else rx = xr - 24 // no cache bar: the corner (the smiley's) stays free
  // A theme whose name already draws the total in its own hand (Better Call Saul, GENE) skips the generic readout: one total, not two.
  const totalOk = sl?.ownsTotal ? true : place('TOTAL', totalText, swB(totalText) + 2)
  if (cacheOk && totalOk) for (const [k, v] of [parts[1], parts[0]] as [string, string][]) if (!place(k, v, swB(v) + 2)) break
  s.push(...rights)
  const tipLive = d.tip.level === 2
  s.push(`<circle${tipLive ? ' class="live"' : ''} cx="${x0 + 4}" cy="${yb - 4}" r="3.5" fill="${MOOD_COLOR[d.tip.level]}"/>`)
  s.push(Bd(tipX, yb, said(tipX, yb, fitW(d.tip.text, 11.5, Math.max(0, rx - tipX - 12))), tipLive ? c.text : c.subtext))
  // The tip's mood dot belongs to its line.
  if (words.length) { const t = words[words.length - 1] as [number, number, number, number]; words[words.length - 1] = [x0 - 2, t[1], t[0] + t[2] - (x0 - 2), t[3]] }
  if (!sl && (d.ctxPct >= 95 || overBudget)) s.push(th.corner ? th.corner(W, H, tctx) : flatSmiley(W - 21, H - 19, 9, RJ, 0.3, 'rjs'))
  // A roaming character (a walk, a peek at the episode, a sit on the gauge, now and then a takeover) goes last, over the celebration.
  const roam = th.roamer
    ? roamOverlay(th, { W, H, surface: 'band', at: d.at, ctxPct: d.ctxPct, party: d.isParty, spots: { ...(showEp && sl?.ep ? { peek: { x: epLeft, y: 22 } } : {}), ...(th.roamer.bandSpots?.(W, H) ?? {}), ...((sl?.tear || th.roamer.sitBar) && !th.roamer.sit && segs > 0 ? { sit: { x: tx + ((segs * 6 - 2) * (pct ?? 0)) / 100, y: sl?.tear ? 64 : gy } } : {}) } })
    : ''
  // After a switch of Edgerunners 2's mode the possession transition plays over the band (2 s, pinned to the switch), and in
  // CAPRI mode a glitch now and then takes the whole panel (CSS on one root group).
  const trLayer = transitionLayer(th, { W, H, surface: 'band', since: ER2.since, now: d.at, party: d.isParty, ...(chip.w ? { chip: { x: chipX, y: y - 11.5, w: chip.w, h: 16 } } : {}) })
  // Rare scheduled eggs (a car, a face, a dim): from the clock, over the band and under the roamer.
  if (th.extras && !d.isParty) running4(d.crew.filter(m => m.status === 'running').length, d.at)
  // Where a band act may play (stage/keep.ts): the clear span on the left, up to the first readout on the right in the task row,
  // the step row and the info line, and the readouts inside that span (the Tasks chip, the step count) for its keep-out holes.
  const pctX = segs > 0 ? tx + segs * 6 + 4 : W
  // The step count's hole is as wide as keep.ts's generous text estimate (0.66 em a glyph), so a narrow theme sans keeps its margin.
  const stepEnd = nSteps ? x0 + pipsN * 13 + 10 + Math.max(cntW, cnt.length * 13 * 0.66) + 6 : x0
  const stage: BandStage = {
    x1: Math.round(Math.min(crewLeft - 6, pctX - 6, rx - 2, hasReadouts ? r0 - 24 : W)),
    keep: [[px - 3, 39, pillW + 6, 22], [x0 - 8, 88, stepEnd - x0 + 8, 21]],
    // Further right, each row only up to its own first readout: the task row to the percent, the step row to the crew, the tip
    // line to the totals (each row's right part is a hole), and never into the readout column.
    wide: { x2: Math.round(Math.min(Math.max(crewLeft - 6, pctX - 6, rx - 2), hasReadouts ? r0 - 24 : W - 14)), keep: [[pctX - 6, 34, W, 50], [crewLeft - 6, 79, W, 31], [rx - 2, 110, W, 24]] },
    // The task title's box: a fight that can stand clear of it (a lane right of it) never crosses it (wave 4).
    title: [tx - 3, 39, titleW + 6, 22],
    // The band's words in the span (the activity, the step's words, the tip): an act that can route around them does.
    text: words,
  }
  if (isNvFam()) {
    setNvFeed({ at: d.at, ctxPct: d.ctxPct, limitPct: d.limitPct ?? 0, burn: d.burnPerMin, totalUsd: d.session.total })
    if (NV_STEPS_DONE >= 0 && stepDone > NV_STEPS_DONE && d.isWorking) nvFx('step', d.at, { i: stepDone - 1 })
    NV_STEPS_DONE = stepDone
  }
  const extras = th.extras ? th.extras({ W, H, surface: 'band', stage, at: d.at, ctxPct: d.ctxPct, ...(d.isWorking && d.taskFrom ? { job: { at: d.taskFrom, n: d.today.tasks } } : {}), ...(d.isParty ? { party: true, ...(d.partyAt !== undefined ? { partyAt: d.partyAt } : {}) } : {}), ...(BCS_UNPLUG_AT !== undefined ? { unplugAt: BCS_UNPLUG_AT } : {}), ...(activeFx() ? { fx: activeFx() as { kind: string; at: number } } : {}), working: d.isWorking, ...(swapAtNow() !== undefined ? { swapAt: swapAtNow() } : {}), task: d.title, titleW }) : ''
  const body = `${s.join('\n')}${extras}${d.isParty ? th.cheer(W, H, FONT, c, d.partyAt, stage) : ''}${d.isParty && th.roamer?.hushParty ? '' : roam}${trLayer}`
  return shakeInto(glitchPanel(svg(W, H, body), th, { at: d.at, ctxPct: d.ctxPct, party: d.isParty }), th, { W, H, surface: 'band', at: d.at, working: d.isWorking, party: d.isParty, fx: activeFx(), ...(swapAtNow() !== undefined ? { swapAt: swapAtNow() } : {}) })
}

// The four Cyberpunk skins' ground, each its own (cyber-motion.ts), under every readout: 2077's Night City in depth with
// rain; Arasaka's turning tower and its laser ID scan; Lucy's 3D moon and, while a job works, the faint Net floor she
// dived into; SAMURAI's stage (sweeping lights, the crowd on the beat, the Relic). The job-start acts' grounds and the
// daily "2023" gig ride here too, pinned (a redraw resumes them).
const CB_STRIP = 26
const cyberGround = (egg: CyberEgg, OW: number, OH: number, d: HudData): string => {
  const y = OH - CB_STRIP
  let css = IDLE_CSS
  const out: string[] = []
  const add = (x: { svg: string; css: string }) => { out.push(x.svg); css += x.css }
  if (egg === 'runners') add(city({ id: 'cpsk', W: OW, y: y + 4, h: CB_STRIP - 4 }))
  else out.push(skyline(OW, OH - 16, 14, egg, true))
  if (egg === 'corpo') {
    // Under 760 px the tower and Lucy's moon would sit under the readouts' labels (CACHE, $ TOTAL): the skyline carries them.
    if (OW >= 760) add(tower({ id: 'artw', x: Math.round(OW * 0.72), y: OH - 2, sc: 0.75 }))
    add(idScan({ W: OW, H: OH, tick: { x: OW - 18, y: OH - 7 }, font: FONT }))
  }
  if (egg === 'netrun') {
    if (d.isWorking) out.push(netGrid({ W: OW, y: OH * 0.42, h: OH * 0.58, color: '#FF5CF0', op: 0.08 }))
    if (OW >= 760) add(moon({ id: 'lumn', x: Math.round(OW * 0.55), y: OH - 14, sc: 0.5, glow: true }))
  }
  if (egg === 'samurai') {
    add(stage({ id: 'smst', W: OW, y: y - 4, h: CB_STRIP + 2, working: d.isWorking, lamps: [Math.round(OW * 0.6), Math.round(OW * 0.76)] }))
    add(relic({ id: 'smrc', x: OW - 44, y: OH - 14, sc: 0.55 }))
  }
  const start = jobStart(egg, d)
  if (egg === 'runners' && start !== undefined) out.push(sandevistanAct({ at: start, W: OW, H: OH, fig: 'cbfig', fx: 0, fy: 0 }).bg)
  if (egg === 'netrun' && start !== undefined) out.push(diveAct({ at: start, W: OW, H: OH, y: OH * 0.42, h: OH * 0.58 }))
  if (egg === 'samurai') {
    const gig = gigAt(d.at, d.isWorking)
    if (gig && d.at < gig.endAt) out.push(gigAct({ at: gig.startAt, W: OW, H: OH, font: FONT, ...gigSpots(OH), strip: { y, h: CB_STRIP } }).bg)
  }
  return `<style>${css}</style>${out.join('')}`
}
// Johnny's place on the band (the boss figure's middle, in the band's and in the inner group's coordinates).
const gigSpots = (OH: number) => ({ john: { x: HUD_PAD + 26, y: HUD_PAD + HUD_HEAD - 2 + 22 }, fig: { x: 26, y: 22 }, OH })
// A job's start as an act's pin: the job's own start (drawn on the redraw the start makes), else a replay of the act.
const jobStart = (egg: CyberEgg, d: HudData): number | undefined => {
  const kind = egg === 'runners' ? 'sandevistan' : egg === 'netrun' ? 'dive' : ''
  if (!kind) return undefined
  const replay = playing(kind, d.at)
  if (replay !== undefined) return replay
  const ms = (ACT_MS as Record<string, number>)[kind] ?? 0
  return d.isWorking && d.taskFrom && d.at < d.taskFrom + ms ? d.taskFrom : undefined
}
// The front pieces of the acts (over the boss figure, in the inner group): the Sandevistan's afterimages, the gig's scanlines.
const cyberFront = (egg: CyberEgg, OW: number, OH: number, d: HudData): string => {
  if (d.lite) return ''
  const start = egg === 'runners' ? jobStart(egg, d) : undefined
  if (start !== undefined) return sandevistanAct({ at: start, W: OW, H: OH, fig: 'cbfig', fx: 0, fy: 0 }).fg
  if (egg === 'samurai') {
    const gig = gigAt(d.at, d.isWorking)
    if (gig && d.at < gig.endAt) return gigAct({ at: gig.startAt, W: OW, H: OH, font: FONT, ...gigSpots(OH), strip: { y: OH - CB_STRIP, h: CB_STRIP } }).fg
  }
  return ''
}
// The cheer, each skin its own: 2077's neon PREEM, Arasaka's hanko, Lucy's moon, SAMURAI's shockwave (or a replay of it).
const cyberCheer = (egg: CyberEgg, OW: number, OH: number, d: HudData): string => {
  const at = cheerAt(egg, d.at, d.isParty ? d.partyAt ?? d.at : undefined)
  return at === undefined ? '' : cheerOf(egg, { at, W: OW, H: OH, font: FONT })
}

const hudBandSvg = (OW: number, d: HudData): string => {
  const c = SKIN.colors
  const any = eggOf()
  const egg = cyberOf()
  const th = themeOf()
  if (d.simple && !any) return hudSimpleSvg(OW, d)
  if (th?.slimBand) return slimBandSvg(OW, d)
  // The frame takes the whole box; the content sits inside it, padded.
  const OH = HUD_OUT_H
  const W = OW - HUD_PAD * 2
  const edge = d.isParty ? c.done : d.isWorking ? c.accent : c.line
  const statusTone = d.isParty ? c.done : d.isWorking ? c.accent : c.muted
  const left = 52
  const pillW = Math.round(20 + textWidth(d.status, 10.5))
  const titleW = Math.min(220, textWidth(d.title, 13) + 4)
  const fullPill = plainPill(left + titleW + 8, 9, 15, d, statusTone, 20)
  // The three readouts need 256px beside the title and its pill; a narrow band drops them.
  const hasReadouts = W >= left + titleW + fullPill.w + 80 + 256
  const right = hasReadouts ? 256 : 14
  const barW = Math.max(40, W - left - right - 74)
  const pct = d.progress === null ? null : Math.round(d.progress * 100)
  // Readouts at the right: context as a ring, the five-hour limit as a small gauge, the burn.
  const rx = W - right + 14
  const ring = (cx: number, cy: number, value: number, tone: string) => {
    const r = 9
    const arc = 2 * Math.PI * r
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c.track}" stroke-width="3"/>
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${tone}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${((arc * value) / 100).toFixed(1)} ${arc.toFixed(1)}" transform="rotate(-90 ${cx} ${cy})"/>`
  }
  const limitTone = (d.limitPct ?? 0) >= 90 ? c.alert : (d.limitPct ?? 0) >= 70 ? c.warn : c.meter
  const readouts = `${ring(rx + 10, 24, d.ctxPct, gaugeColor(d.ctxPct))}
<text class="m" x="${rx + 26}" y="20" font-family="${FONT}" font-size="9.5" letter-spacing=".4">CTX</text>
<text class="t" x="${rx + 26}" y="33" font-family="${FONT}" font-size="12" font-weight="800" font-variant-numeric="tabular-nums">${d.ctxPct}%</text>
<line x1="${rx + 64}" y1="14" x2="${rx + 64}" y2="34" stroke="${c.line}" stroke-opacity=".6"/>
<text class="m" x="${rx + 74}" y="20" font-family="${FONT}" font-size="9.5" letter-spacing=".4">5H LIMIT</text>
${d.limitPct === null ? `<text class="m" x="${rx + 74}" y="33" font-family="${FONT}" font-size="11">—</text>` : `${segmentBar(rx + 74, 27, 54, d.limitPct, limitTone).replace(/height="8"/g, 'height="5"').replace(/height="3"/g, 'height="0"')}<text x="${rx + 134}" y="33" font-family="${FONT}" font-size="12" font-weight="800" fill="${limitTone}" font-variant-numeric="tabular-nums">${Math.round(d.limitPct)}%</text>`}
<line x1="${rx + 168}" y1="14" x2="${rx + 168}" y2="34" stroke="${c.line}" stroke-opacity=".6"/>
<text class="m" x="${rx + 178}" y="20" font-family="${FONT}" font-size="${th?.heat ? 8.5 : 9.5}" letter-spacing=".4">${egg ? 'HEAT' : th?.heat ? th.heatLabel ?? 'HEAT' : 'BURN/MIN'}</text>
${egg ? heatStars(rx + 178, 43, burnStars(d.burnPerMin), egg) : th?.heat ? th.heat(rx + 178, 43, Math.max(burnStars(d.burnPerMin), th.heatFromTime?.(d.taskMs) ?? 0), c) : ''}
<path d="M${rx + 183} 24l-4 6h3l-1.5 5l5-7h-3l1.5-4z" fill="${MOOD_COLOR[burnMood(d.burnPerMin)]}"/>
<text x="${rx + 188}" y="33" font-family="${FONT}" font-size="12" font-weight="800" fill="${MOOD_COLOR[burnMood(d.burnPerMin)]}" font-variant-numeric="tabular-nums">${fmtTokens(d.burnPerMin)}</text>`
  // The gauge: the real share when there is one, else a scanner sweeping while it works.
  const gaugeY = 31
  const climb = d.progressAt
  const gauge =
    pct !== null && climb
      ? liveSegmentBar(left, gaugeY, barW, d.at, t => Math.round(climb(t) * 100), c.accent)
      : pct !== null
      ? `${segmentBar(left, gaugeY, barW, pct, d.isParty ? c.done : c.accent).replace(/height="8"/g, 'height="7"')}`
      : `<rect x="${left}" y="${gaugeY}" width="${barW}" height="7" rx="1" class="k"/>${d.isWorking ? `<rect class="hscan" x="${left}" y="${gaugeY}" width="${Math.round(barW * 0.22)}" height="7" rx="1" fill="${c.accent}"/>` : ''}`
  const css = `<style>
.ekg{animation:ekg 1.8s linear infinite}@keyframes ekg{from{stroke-dashoffset:${barW * 2}}to{stroke-dashoffset:0}}
.hscan{animation:hscan 1.6s ease-in-out infinite alternate}@keyframes hscan{to{transform:translateX(${Math.round(barW * 0.78)}px)}}
.hedge{animation:hedge 1.8s ease-in-out infinite}@keyframes hedge{50%{stroke-opacity:.95}}
.beam{animation:beam ${d.isWorking ? 3.2 : 9}s linear infinite}@keyframes beam{from{transform:translateX(-180px)}to{transform:translateX(${OW + 180}px)}}
.brk{animation:brk 2.4s ease-in-out infinite}@keyframes brk{50%{opacity:.35}}
.shine{animation:shine 2.2s ease-in-out infinite}@keyframes shine{from{transform:translateX(-30px);opacity:0}30%{opacity:1}to{transform:translateX(${Math.max(40, Math.round((barW * (pct ?? 0)) / 100))}px);opacity:0}}
.cur{animation:cur 1.1s steps(1) infinite}@keyframes cur{50%{opacity:0}}
@media (prefers-reduced-motion: reduce){.ekg,.hscan,.hedge,.beam,.brk,.shine,.cur{animation:none}}
${egg ? EGG_CSS : th ? th.css : ''}
</style>`
  // A beam of light that crosses the card, clipped to its shape.
  const beam = `<defs><clipPath id="hudclip">${cardShape(0.5, 0.5, OW - 1, OH - 1, '', 10)}</clipPath>
<linearGradient id="hudbeam" x1="0" x2="1"><stop offset="0" stop-color="${c.accent2}" stop-opacity="0"/><stop offset=".5" stop-color="${c.accent2}" stop-opacity="${d.isWorking ? 0.14 : 0.07}"/><stop offset="1" stop-color="${c.accent2}" stop-opacity="0"/></linearGradient></defs>
<g clip-path="url(#hudclip)"><g transform="skewX(-18)"><rect class="beam" x="0" y="0" width="160" height="${OH}" fill="url(#hudbeam)"/></g></g>`
  // Corner brackets, a HUD's viewfinder.
  const L = 10
  const brackets = [
    [5, 5, 1, 1],
    [OW - 5, 5, -1, 1],
    [5, OH - 5, 1, -1],
    [OW - 5, OH - 5, -1, -1],
  ]
    .map(([x, y, sx, sy], i) => `<path class="brk" style="animation-delay:${i * 0.3}s" d="M${x} ${y + sy * L}V${y}H${x + sx * L}" fill="none" stroke="${c.accent2}" stroke-width="1.6" stroke-linecap="square"/>`)
    .join('')
  // A shine that runs along the filled part of the gauge while it works.
  const shine = d.isWorking && pct !== null && pct > 0
    ? `<rect class="shine" x="${left}" y="${gaugeY - 1}" width="26" height="9" rx="1" fill="#ffffff" fill-opacity=".55"/>`
    : ''
  // Where a Cyberpunk fight may play (stage/keep.ts), in the band's own coordinates: the clear span left of the gauge's percent
  // and the readout column, and the status pill inside it as a keep-out hole. The fight keeps under the header's line.
  const rowY = HUD_PAD + HUD_HEAD - 2
  const x1 = Math.round(Math.min(HUD_PAD + left + barW + 8 - 6, hasReadouts ? HUD_PAD + W - right - 6 : OW - 14))
  // Wide (wave 4): the title row AND the crew row under it, right of the row labels, up to the crew's role chips (and never past
  // the gauge's percent): a fight drawn there is about 1.7x as tall. The crew's "+N" count, when the row has one, is a hole.
  const chips = crewChipsLeft(W, d)
  const stage: BandStage = {
    x1,
    keep: [[HUD_PAD + left + titleW + 8 - 3, rowY + 9 - 3, fullPill.w + 6, 21]],
    wide: { x2: Math.round(Math.min(x1, HUD_PAD + chips.left - 6)), keep: chips.more ? [[HUD_PAD + chips.more - 3, rowY + HUD_TOP + 8 + 2, 34, 16]] : [] },
    // The task title's box (wave 4 final): no act ever crosses it, at every width.
    title: [HUD_PAD + left - 3, rowY + 9 - 3, Math.round(titleW + 6), 21],
  }
  return svg(
    OW,
    OH,
    `${css}
${cardShape(0.5, 0.5, OW - 1, OH - 1, `class="tile"`, 10)}
${cardShape(0.5, 0.5, OW - 1, OH - 1, `fill="none" stroke="${edge}" stroke-opacity="${d.isWorking ? 0.45 : 0.6}" stroke-width="1.2"${d.isWorking ? ' class="hedge"' : ''}`, 10)}
${egg && !d.lite ? `<g clip-path="url(#hudclip)">${cyberGround(egg, OW, OH, d)}</g>` : th?.skyline && !d.lite ? `<g clip-path="url(#hudclip)">${th.skyline(OW, OH - 16, 14, c)}</g>` : ''}
${beam}
${brackets}
<rect x="0.5" y="12" width="3" height="${OH - 24}" rx="1.5" fill="${edge}"/>
<g transform="translate(${HUD_PAD} ${HUD_PAD})">
${hudHead(W, d)}
<g transform="translate(0 ${HUD_HEAD - 2})">
<line x1="12" y1="${HUD_TOP + 0.5}" x2="${W - 12}" y2="${HUD_TOP + 0.5}" stroke="${c.line}"/>
${(() => {
  if (!egg) return isPlain() ? plainBoss(10, 9, d) : dancing(`${crab(10, 9, 'boss', false, d.isWorking, 1.05)}${crown(10, 9, 1.05)}`, d.isParty)
  // The four Cyberpunk skins: the boss drawn once (a def) with its idle frames, every trail and afterimage a <use> of it.
  // David's Sandevistan (trails while he works, the time-slow when a job starts); never on Saburo: Arasaka has no noise.
  const figure = `<defs><g id="cbfig">${crab(10, 9, 'boss', false, d.isWorking, 1.05, false, d.lite ? '' : bossIdle(egg, d.isWorking))}${crown(10, 9, 1.05)}</g></defs>`
  const one = '<use href="#cbfig"/>'
  const trail = egg !== 'corpo' && d.isWorking && !d.lite ? sandevistan(one, egg) : undefined
  return `${figure}${trail ? `<defs>${trail.defs}</defs>${trail.svg}` : ''}${cyberFront(egg, OW, OH, d)}${dancing(one, d.isParty)}`
})()}
${egg && SKIN.effects.glitch !== false ? relicText(left, 20, fitText(d.title, 13, titleW), `font-family="${FONT}" font-size="13" font-weight="800" fill="${c.accent}"`, egg) : th?.glitch ? th.glitch(left, 20, fitText(d.title, 13, titleW), `font-family="${FONT}" font-size="13" font-weight="800" fill="${c.accent}"`, titleW) : `<text x="${left}" y="20" font-family="${FONT}" font-size="13" font-weight="800" class="ac gl">${xml(fitText(d.title, 13, titleW))}</text>`}
${th?.mark ? th.mark(left - 15, 7) : ''}
${fullPill.svg}
<text class="s" x="${left + titleW + fullPill.w + 18}" y="20" font-family="${FONT}" font-size="11.5">${xml(fitText(d.activity ? `▸ ${d.activity}` : '', 11.5, Math.max(0, W - right - (left + titleW + fullPill.w + 18) - 8)))}</text>
${gauge}
${shine}
${pct !== null && climb
  ? liveText(left + barW + 8, gaugeY + 7, d.at, 12, `class="t" font-family="${FONT}" font-size="12" font-weight="800" font-variant-numeric="tabular-nums"`, t => `${Math.round(climb(t) * 100)}%`)
  : `<text class="t" x="${left + barW + 8}" y="${gaugeY + 7}" font-family="${FONT}" font-size="12" font-weight="800" font-variant-numeric="tabular-nums">${pct === null ? (d.isWorking ? '···' : '') : `${pct}%`}</text>`}
${d.isWorking ? heartbeat(left + barW + 44, gaugeY + 3, 22, c.accent2) : ''}
${hasReadouts ? `<line x1="${W - right}" y1="9" x2="${W - right}" y2="${HUD_TOP - 7}" stroke="${c.line}"/>
${readouts}` : ''}
${hudLines(W, d)}
</g>
${hudSpare(W)}
</g>
${egg && !d.lite ? cyberCheer(egg, OW, OH, d) : egg && d.isParty ? celebration(OW, OH, egg, FONT, d.partyAt) : ''}
${egg && !d.isParty ? cyberFightBand(egg, OW, d.at, d.isWorking, stage) : ''}
${egg === 'samurai' && !d.isParty ? gigFinale(OW, d.at, gigAt(d.at, d.isWorking)?.startAt, stage) : ''}
${th && d.isParty ? th.cheer(OW, OH, FONT, c, d.partyAt, stage) : ''}
${th?.corner ? th.corner(OW, OH, { ctxPct: d.ctxPct, overBudget: Boolean(d.budget && d.budget.usedMs > d.budget.min * 60_000) }) : ''}`,
  )
}

// The header: the dashboard's name and skin, the model and effort, the folder, the task's clock.
const hudHead = (W: number, d: HudData): string => {
  const c = SKIN.colors
  const y = 16
  const name = 'MISSION CONTROL'
  // The name's letter-spacing (.9 a letter) and its cursor (▮) take room too: a wide font
  // (a serif skin) would otherwise run the name into the skin's chip.
  const nameW = textWidth(name, 10.5) * 1.08 + name.length * 0.9 + textWidth('▮', 10.5) + 4
  const skin = SKIN.name.toUpperCase()
  const skinW = Math.round(textWidth(skin, 9.5) + 14)
  // Small tiles beside the name (Breaking Bad's Br and Ba), when the band has room for them.
  const tiles = themeOf()?.tiles?.(24 + nameW + 8, y, c, FONT)
  const hasTiles = Boolean(tiles) && W >= 24 + nameW + 8 + (tiles?.w ?? 0) + skinW + 220
  const sx = 24 + nameW + 8 + (hasTiles && tiles ? tiles.w + 8 : 0)
  // The header row's rule: the chips (the skin, crew mode, the background count, the theme's) run left to right and the clock is
  // pinned right. All are measured first; while the chips would reach within 16 px of the clock they give way in a set order:
  // the skin's chip, the theme's chip, CREW MODE to CREW, the background count, then crew mode. The clock stays.
  const crewTags = d.crewMode ? ['⚑ CREW MODE', '⚑ CREW'] : []
  let crewForm = 0
  const crewLabel = (): string => crewTags[crewForm] ?? ''
  const crewW = (): number => (crewLabel() ? Math.round(textWidth(crewLabel(), 9.5) + 16) : 0)
  // The skin's chip only when it fits the band.
  let hasSkinChip = sx + skinW <= W - 14
  const cx = (): number => (hasSkinChip ? sx + skinW + 8 : sx)
  // The background count sits in the band's own drawing, so it never moves the buttons beside it.
  const bgLabel = d.bg ? `⧗\uFE0E ${d.bg}` : ''
  let bgW = bgLabel ? Math.round(textWidth(bgLabel, 9.5) + 14) : 0
  const bx = (): number => cx() + (crewW() ? crewW() + 8 : 0)
  const mxOf = (): number => (bgW ? bx() + bgW + 12 : cx() + (crewW() ? crewW() + 12 : 4))
  const egg = cyberOf()
  const th = themeOf()
  const chipOf = (x: number) => (egg ? psychoChip(x, y, d.ctxPct, FONT) : th ? th.chip(x, y, d.ctxPct, c, FONT) : { svg: '', w: 0 })
  let psyW = chipOf(0).w
  const model = [PROVIDER, d.model, d.effort].filter(Boolean).join(' · ')
  const clock = d.budget ? `⏱\uFE0E ${budgetLabel(d.budget.usedMs, d.budget.min)}` : d.taskMs > 0 ? `⏱\uFE0E ${fmtTime(d.taskMs)}` : ''
  const clockW = clock ? textWidth(clock, 11) + 8 : 0
  for (const give of [() => { hasSkinChip = false }, () => { psyW = 0 }, () => { crewForm = 1 }, () => { bgW = 0 }, () => { crewForm = 2 }]) {
    if (mxOf() + (psyW ? psyW + 10 : 0) + 16 <= W - 14 - clockW) break
    give()
  }
  const mx = mxOf()
  const psy = psyW ? chipOf(mx) : { svg: '', w: 0 }
  const mx2 = mx + (psy.w ? psy.w + 10 : 0)
  const parts = [egg ? `♪ ${radio(d.at)}` : th ? th.ticker(d.at) : '', d.folder ? `▤ ${d.folder}` : '', clock].filter(Boolean)
  const widthOf = (xs: string[]) => (xs.length ? textWidth(xs.join('   '), 11) + 8 : 0)
  while (parts.length > (clock ? 1 : 0) && W - 14 - widthOf(parts) < mx2 + 60) parts.shift()
  const right = parts.join('   ')
  const rightW = widthOf(parts)
  const done = d.steps.filter(st => st === 'done').length
  // The breach ticker takes the middle when there is room for it.
  const breachX = W - 14 - rightW - BREACH_W - 24
  const coldX = W - 14 - rightW - (th?.readout.w ?? 0) - 24
  const hasBreach = Boolean(egg) && breachX > mx2 + 120
  const hasCold = Boolean(th) && coldX > mx2 + 120
  return `${th?.logo ? th.logo(10, y - 11) : `<rect x="14" y="${y - 7}" width="5" height="5" fill="${c.accent2}" transform="rotate(45 16.5 ${y - 4.5})"/>`}
<text x="24" y="${y}" font-family="${FONT}" font-size="10.5" font-weight="800" letter-spacing=".9" fill="${c.accent2}">${name}<tspan class="cur">▮</tspan></text>
${egg ? `<text x="24" y="${y + 7}" font-family="${FONT.replace(/,?sans-serif$/, '')},${CJK_FONT}" font-size="7" letter-spacing="1.2" fill="${c.accent2}" fill-opacity=".5">${KATAKANA[egg]}</text>` : th?.glyphs ? th.glyphs(24, y + 7, nameW, c, FONT) : ''}
${hasTiles && tiles ? tiles.svg : ''}
${hasBreach && egg ? breachTicker(breachX, y, d.isWorking, done, d.steps.length, egg, FONT) : ''}
${hasCold && th ? th.readout.draw(coldX, y, d.isWorking, done, d.steps.length, c, FONT) : ''}
${psy.svg}
${hasSkinChip ? `<rect x="${sx}" y="${y - 10}" width="${skinW}" height="13" rx="2" fill="none" stroke="${c.accent2}" stroke-opacity=".55"/>
<text x="${sx + skinW / 2}" y="${y - 0.5}" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="700" letter-spacing=".4" fill="${c.accent2}">${xml(skin)}</text>` : ''}
${crewW() ? `<rect class="live" x="${cx()}" y="${y - 10}" width="${crewW()}" height="13" rx="2" fill="${c.accent}"/><text x="${cx() + crewW() / 2}" y="${y - 0.5}" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="800" letter-spacing=".4" fill="${inkOn(c.accent)}"><title>${xml(d.crewMode)}</title>${crewLabel()}</text>` : ''}
${bgW ? `<rect x="${bx()}" y="${y - 10}" width="${bgW}" height="13" rx="2" fill="none" stroke="${c.accent}" stroke-opacity=".8"/><text x="${bx() + bgW / 2}" y="${y - 0.5}" text-anchor="middle" font-family="${FONT}" font-size="9.5" font-weight="800" letter-spacing=".4" fill="${c.accent}"><title>${d.bg} ${xml(tr().bgBand)}</title>${bgLabel}</text>` : ''}
<text class="s" x="${mx2}" y="${y}" font-family="${FONT}" font-size="11">${xml(fitText(model, 11, Math.max(0, (hasBreach ? breachX : hasCold ? coldX : W - rightW - 14) - mx2 - 16)))}</text>
${!d.budget && clock && d.taskFrom
  ? // The seconds tick inside the image: the band is not drawn again for them.
    liveText(W - 14, y, d.at, 11, `class="m" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums"`, t => [...parts.slice(0, -1), `⏱\uFE0E ${fmtTime(Math.max(0, t - (d.taskFrom ?? t)))}`].join('   '))
  : `<text class="m" x="${W - 14}" y="${y}" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${d.budget && clock ? budgetClock(parts, clock, d.budget) : xml(right)}</text>`}
<line x1="12" y1="${HUD_HEAD + 0.5}" x2="${W - 12}" y2="${HUD_HEAD + 0.5}" stroke="${c.line}"/>`
}

// Two lines kept free for what comes next: faint guides, so the space reads as on purpose.
const hudSpare = (W: number): string =>
  Array.from({ length: HUD_SPARE }, (_, i) => {
    const y = HUD_HEAD - 2 + HUD_BODY + 8 + i * 26
    return `<line x1="14" y1="${y + 0.5}" x2="${W - 14}" y2="${y + 0.5}" stroke="${SKIN.colors.line}" stroke-opacity=".5" stroke-dasharray="2 5"/>`
  }).join('\n')

// Lines three to five: the crew, the steps, the tip and today.
/**
 * Where the classic band's crew row hands its right part to the role chips (inner x, as hudLines lays them out: the row's end
 * when there are none), and the x of its "+N" count when the crabs overflow. A fight on the wide stage stops left of the chips.
 */
const crewChipsLeft = (W: number, d: HudData): { left: number; more?: number } => {
  const crabX = 14 + 64
  if (!d.crew.length) return { left: W - 14 }
  let rx = W - 14
  let left = W - 14
  for (const r of [...d.roles].reverse().slice(0, 4)) {
    const w = Math.round(textWidth(`${r.role} ${r.count}`, 10.5) + 16)
    if (rx - w < crabX + 24 + 28) break
    rx -= w
    left = rx
    rx -= 6
  }
  const room = Math.max(1, Math.floor((rx - 8 - 24 - crabX) / 24))
  return d.crew.length > room ? { left, more: crabX + room * 24 + 2 } : { left }
}
const hudLines = (W: number, d: HudData): string => {
  const c = SKIN.colors
  const x0 = 14
  const label = (y: number, text: string) => `<text class="m" x="${x0}" y="${y}" font-family="${FONT}" font-size="10" font-weight="700" letter-spacing=".6">${text}</text>`
  const out: string[] = []
  // Crew: small crabs in costume, then a count per role.
  const y3 = HUD_TOP + 8
  out.push(label(y3 + 14, 'CREW'))
  const crabX = x0 + 64
  if (!d.crew.length) {
    out.push(`<text class="s" x="${crabX}" y="${y3 + 14}" font-family="${FONT}" font-size="11.5">No crew on this job yet</text>`)
  } else {
    let rx = W - 14
    const pills: string[] = []
    for (const r of [...d.roles].reverse().slice(0, 4)) {
      const t = `${r.role} ${r.count}`
      const w = Math.round(textWidth(t, 10.5) + 16)
      if (rx - w < crabX + 24 + 28) break
      rx -= w
      pills.push(`<rect x="${rx}" y="${y3 + 3}" width="${w}" height="16" rx="8" fill="${r.color}" fill-opacity=".18" stroke="${r.color}" stroke-opacity=".6"/>
<text x="${rx + w / 2}" y="${y3 + 14.5}" text-anchor="middle" font-family="${FONT}" font-size="10.5" font-weight="700" fill="${r.color}">${xml(t)}</text>`)
      rx -= 6
    }
    out.push(...pills)
    // The figures stop short of the pills, leaving room for a "+N".
    const room = Math.max(1, Math.floor((rx - 8 - 24 - crabX) / 24))
    d.crew.slice(0, room).forEach((m, i) => {
      if (d.lite) {
        out.push(`<circle cx="${crabX + i * 24 + 10}" cy="${y3 + 10}" r="5" fill="${m.color}" fill-opacity="${m.status === 'running' ? 1 : 0.4}"/>`)
        // Quiet: a still ring in the skin's alert colour, so the band says it too.
        if (m.isQuiet) out.push(`<circle cx="${crabX + i * 24 + 10}" cy="${y3 + 10}" r="8" fill="none" stroke="${c.alert}" stroke-width="1.5"/>`)
        return
      }
      out.push(crab(crabX + i * 24, y3, m.costume, m.status !== 'running', m.status === 'running' && !m.isQuiet, 0.72))
      if (m.isQuiet) out.push(`<circle cx="${crabX + i * 24 + 10}" cy="${y3 + 10}" r="11" fill="none" stroke="${c.alert}" stroke-width="1.5"/>`)
      else if (m.status === 'running') out.push(`<circle class="live" cx="${crabX + i * 24 + 21}" cy="${y3 + 2}" r="2.2" fill="${m.color}"/>`)
    })
    if (d.crew.length > room) out.push(`<text class="m" x="${crabX + room * 24 + 2}" y="${y3 + 14}" font-family="${FONT}" font-size="11">+${d.crew.length - room}</text>`)
  }
  // Steps: one pip each, the current step named.
  const y4 = HUD_TOP + 34
  out.push(label(y4 + 14, 'STEPS'))
  if (!d.steps.length) {
    out.push(`<text class="s" x="${crabX}" y="${y4 + 14}" font-family="${FONT}" font-size="11.5">No steps yet</text>`)
  } else {
    // As many pips as fit beside the count.
    const pips = Math.max(0, Math.min(16, Math.floor((W - crabX - 50) / 13)))
    d.steps.slice(0, pips).forEach((st, i) => {
      const cx = crabX + 5 + i * 13
      const cy = y4 + 10
      // Shape tells them apart, not colour alone: done filled, running a ring with a
      // live dot, failed a cross, waiting an empty ring.
      out.push(
        st === 'done'
          ? `<circle cx="${cx}" cy="${cy}" r="4.2" fill="${c.done}"/>`
          : st === 'running'
            ? `<circle class="tr" cx="${cx}" cy="${cy}" r="3.9" fill="none" stroke-width="1.3"/><circle class="live" cx="${cx}" cy="${cy}" r="1.9" fill="${c.accent}"/>`
            : st === 'failed'
              ? `<path d="M${cx - 3.2} ${cy - 3.2}l6.4 6.4M${cx + 3.2} ${cy - 3.2}l-6.4 6.4" stroke="${c.alert}" stroke-width="1.8" stroke-linecap="round"/>`
              : st === 'stopped'
                ? `<rect x="${cx - 3.2}" y="${cy - 3.2}" width="6.4" height="6.4" rx="1.2" fill="${c.muted}"/>`
                : `<circle cx="${cx}" cy="${cy}" r="4" fill="none" stroke="${c.muted}" stroke-width="1.3"/>`,
      )
    })
    const done = d.steps.filter(st => st === 'done').length
    const tx = crabX + Math.min(pips, d.steps.length) * 13 + 10
    out.push(`<text class="t" x="${tx}" y="${y4 + 14}" font-family="${FONT}" font-size="12" font-weight="700" font-variant-numeric="tabular-nums">${done}/${d.steps.length}<tspan class="s" font-weight="400">  ${xml(fitText(d.stepText, 11.5, W - tx - 60))}</tspan></text>`)
  }
  // The tip on the left, today's totals on the right.
  const y5 = HUD_TOP + 60
  out.push(label(y5 + 14, 'TOKENS'))
  const fullToday = `today ${d.today.tasks} ${d.today.tasks === 1 ? 'task' : 'tasks'} · ${fmtTokens(d.today.tokens)} · ≈${fmtCost(d.today.costUsd)}`
  const todayText = W - crabX - 14 - (textWidth(fullToday, 11) + 8) - 20 >= 120 ? fullToday : ''
  const todayW = todayText ? textWidth(todayText, 11) + 8 : 0
  out.push(`<circle cx="${crabX + 4}" cy="${y5 + 10}" r="3.5" fill="${MOOD_COLOR[d.tip.level]}"${d.tip.level === 2 ? ' class="live"' : ''}/>
<text class="${d.tip.level === 2 ? 't' : 's'}" x="${crabX + 14}" y="${y5 + 14}" font-family="${FONT}" font-size="11.5" font-weight="${d.tip.level === 2 ? 600 : 500}">${xml(fitText(d.tip.text, 11.5, W - crabX - 14 - todayW - 20))}</text>
<text class="m" x="${W - 14}" y="${y5 + 14}" text-anchor="end" font-family="${FONT}" font-size="11" font-variant-numeric="tabular-nums">${xml(todayText)}</text>`)
  // Session: turn, speed and cost on the left; the cache draining on the right.
  const y6 = HUD_TOP + 86
  const ss = d.session
  out.push(label(y6 + 14, 'SESSION'))
  const cells: [string, string, string][] = [
    ['TURN', `${ss.turn}`, c.text],
    ['SPEED', ss.speed === null ? '—' : `${ss.speed} tok/s`, c.accent2],
    ['$ TURN', fmtCost(ss.turnCost), c.done],
    ['$ TOTAL', fmtCost(ss.total), c.text],
  ]
  const left = ss.cacheLeft
  const cacheText0 = ss.isBusy ? 'warm' : left === null ? '—' : left === 0 ? 'expired' : left > 600 ? '60 min' : '00:00'
  const cacheStart = W - 14 - 64 - 8 - textWidth(cacheText0, 12) - 10 - textWidth('⧗ CACHE', 9.5) - 14
  // The key is drawn letter-spaced (.4 a glyph): its value starts past that too.
  const keyW = (k: string) => textWidth(k, 9.5) + [...k].length * 0.4
  const cellW = ([k, v]: [string, string, string]) => keyW(k) + 6 + textWidth(v, 12) + 22
  // Drop the least needed first: the turn's cost, then the speed, then the total.
  const keep = [...cells]
  const fits = () => crabX + keep.reduce((n, cell) => n + cellW(cell), 0) - 22 <= cacheStart
  for (const drop of ['$ TURN', 'SPEED', '$ TOTAL']) {
    if (fits()) break
    keep.splice(keep.findIndex(cell => cell[0] === drop), 1)
  }
  const hasCache = fits()
  let cx = crabX
  for (const [k, v, tone] of keep) {
    if (!hasCache && cx + cellW([k, v, tone]) - 22 > W - 14) break
    out.push(`<text class="m" x="${cx}" y="${y6 + 14}" font-family="${FONT}" font-size="9.5" letter-spacing=".4">${xml(k)}</text>
<text x="${cx + keyW(k) + 6}" y="${y6 + 14}" font-family="${FONT}" font-size="12" font-weight="800" ${tone === c.text ? 'class="t"' : `fill="${tone}"`} font-variant-numeric="tabular-nums">${xml(v)}</text>`)
    cx += cellW([k, v, tone])
  }
  if (!hasCache) return out.join('\n')
  const cacheTone = ss.isBusy || left === null ? c.accent2 : left <= 600 ? c.alert : left <= 1200 ? c.warn : c.accent2
  const cacheText = cacheTextOf(ss.isBusy, left)
  const share = ss.isBusy ? 1 : left === null ? 0 : left / (CACHE_TTL_MS / 1000)
  const barW = 64
  const bx = W - 14 - barW
  const tw = textWidth(cacheText, 12)
  // Draining, the countdown and the bar move inside the image: no redraw each second.
  const until = !ss.isBusy && left ? ss.cacheUntil : null
  const leftAt = (t: number) => Math.max(0, Math.floor(((until ?? t) - t) / 1000))
  const valueAttrs = `text-anchor="end" font-family="${FONT}" font-size="12" font-weight="800" font-variant-numeric="tabular-nums"`
  const live = until ? liveWidth(d.at, t => barW * Math.min(1, leftAt(t) / (CACHE_TTL_MS / 1000))) : null
  out.push(`<text class="m" x="${bx - 8 - tw - 10}" y="${y6 + 14}" text-anchor="end" font-family="${FONT}" font-size="9.5" letter-spacing=".4">⧗ CACHE</text>
${until ? liveText(bx - 8, y6 + 14, d.at, 12, valueAttrs, t => cacheTextOf(false, leftAt(t)), cacheTone) : `<text x="${bx - 8}" y="${y6 + 14}" ${valueAttrs} fill="${cacheTone}">${cacheText}</text>`}
<rect class="k" x="${bx}" y="${y6 + 8}" width="${barW}" height="5" rx="1"/>
<rect x="${bx}" y="${y6 + 8}" width="${live ? live.start : (barW * Math.max(0, Math.min(1, share))).toFixed(1)}" height="5" rx="1" fill="${cacheTone}"${left !== null && left <= 600 && !ss.isBusy ? ' class="live"' : ''}>${live ? live.animate : ''}</rect>`)
  return out.join('\n')
}

// The cache's reading: "warm" while a turn runs, its minutes, then its last ten as mm:ss.
const cacheTextOf = (isBusy: boolean, left: number | null): string =>
  isBusy ? 'warm' : left === null ? '—' : left === 0 ? 'expired' : left > 600 ? `${Math.ceil(left / 60)} min` : `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`

const sessionAlt = (e: Env, rules: string[]): string =>
  `${splitCwd(e.cwd).name}, ${e.model ? modelName(e.model) + ', ' : ''}context ${e.contextPct}%, ${e.connectors.length} connectors, ${rules.length} answer rules`

// --- terminal drawing: the same rows in text.

const ctxBar = (pct: number, width: number): string => {
  const filled = Math.round((width * pct) / 100)
  return '█'.repeat(filled) + '░'.repeat(Math.max(0, width - filled))
}

const STATUS_GLYPH: Record<string, string> = { running: '●', done: '✓', failed: '✗', stopped: '■', planned: '◷' }
// The terminal's colour for an agent's mark: an Esc-ed one is grey, never the error's red.
const statusColor = (a: AgentRun, fallback: string): string | undefined =>
  a.status === 'failed' ? 'red' : a.status === 'done' ? 'green' : a.status === 'stopped' ? 'gray' : isQuiet(a) ? '#E5675E' : fallback

// Closes the agents pane when it is in front; otherwise brings it up, from behind
// another tab or undrawn too. True when it ends up shown.
async function togglePane($: EngineInterface): Promise<boolean> {
  const row = (await $.ui.panes()).find(p => p.id === PANE) as { isShown?: boolean; isPlaced?: boolean } | undefined
  if (row && row.isShown !== false && row.isPlaced !== false) {
    await $.ui.close({ id: PANE })
    return false
  }
  const at = await $.clock.now()
  await update($, now, () => at)
  await showPane($, PANE, SKIN.tabs.mission)
  return true
}

async function autoOpen($: EngineInterface, key: string): Promise<void> {
  const p = await read($, panel)
  if (p.autoOpenedFor === key) return
  await update($, panel, prev => ({ ...prev, autoOpenedFor: key }))
  void $.ui.open({ id: PANE, title: SKIN.tabs.mission })
}

// The whole job is done once the manager's turn is over and none of its crew still
// runs: background agents can outlive the turn. Then, once: the cheer, the chime,
// the notification, and the clock for clearing the panel.
// The last jobs done, newest first: the Afterlife's drinks, Mikoshi's engrams.
const LEGENDS_KEPT = 5
const cleanLegends = (v: unknown): Legend[] =>
  (Array.isArray(v) ? v : [])
    .filter((l): l is Legend => Boolean(l) && typeof (l as Legend).task === 'string' && typeof (l as Legend).at === 'number')
    .map(l => ({ task: clip(l.task, 60), costUsd: Number(l.costUsd) || 0, at: l.at, ms: Number(l.ms) || 0 }))
    .slice(0, LEGENDS_KEPT)
// Cyberpsychosis is warned of once per climb past 85% context.
let psyWarned = false
// MaxTac's siren sounds once per climb past 95%.
let sirenPlayed = false
// A full context or a long plan calls the crew once per climb, not on every prompt.
let crewCalled = false
// The most tools any request has offered: the main loop's list is the longest.
let mostTools = 0

// A plan with steps not yet completed: Claude stopped half-way to ask, not done.
const hasOpenPlan = (plan: PlanStep[] | undefined): boolean => Boolean(plan?.length) && (plan ?? []).some(st => st.status !== 'completed')
// An agent that failed and was not tried again with success in the same job.
const isUnresolved = (a: AgentRun, crew: AgentRun[]): boolean =>
  a.status === 'failed' && !crew.some(b => b !== a && b.status === 'done' && b.startedAt >= a.startedAt && norm(b.description) === norm(a.description))

// Where the engine says each agent's loop stands, by id; null when the list cannot be
// read. Live (isLiveAgent): running a turn, settling one, or waiting on work of its own.
async function agentLoops($: EngineInterface): Promise<Map<string, string> | null> {
  try {
    const listed = await $.agent.list()
    return new Map((Array.isArray(listed) ? listed : []).map(a => [a.id, String(a.status)]))
  } catch {
    return null
  }
}
const isLoopLive = (loops: Map<string, string> | null, id: string): boolean => isLiveAgent(loops?.get(id) ?? '')

// What an agent's real end does besides its row: The Boys' cheer, its staffing savings saved.
async function agentEnded($: EngineInterface, agentId: string, at: number, isAnswer: boolean): Promise<void> {
  if (isBoys() && isAnswer) for (const t of boysEvent('agent-done', { at, mode: boysWorn() })) tbToast($, t)
  if (isNv() && isAnswer) await nvSay($, 'agent-done').catch(() => undefined)
  if (staffBaseline.delete(agentId)) await $.store.set(STAFF_SAVED_KEY, staffSaved.total).catch(() => undefined)
}

// Held agents the engine no longer keeps end now, done as of their last answer; the
// tick asks while any is held. A list that cannot be read lets them all end, as before.
async function settleHeld($: EngineInterface, at: number): Promise<void> {
  const loops = await agentLoops($)
  const ended = (await read($, agents)).filter(a => a.status === 'running' && a.heldAt && !isLoopLive(loops, a.agentId ?? a.id))
  if (!ended.length) return
  // Killed while it waited: stopped (neutral); failed: failed; else its answer stands.
  const endOf = (a: AgentRun): AgentRun['status'] => {
    const st = loops?.get(a.agentId ?? a.id)
    return st === 'failed' ? 'failed' : st === 'killed' ? 'stopped' : 'done'
  }
  const ids = new Set(ended.map(a => a.id))
  await update($, agents, list => list.map(a => (ids.has(a.id) && a.status === 'running' && a.heldAt ? { ...a, status: endOf(a), endedAt: a.heldAt, heldAt: undefined, isStuck: false, toolsInFlight: 0 } : a)))
  for (const a of ended) if (a.agentId) await agentEnded($, a.agentId, at, endOf(a) === 'done')
  // A background agent's report now waits on the main loop: not done until answered.
  if (ended.some(a => a.isBackground) && (await read($, manager)).task) await update($, manager, prev => (prev.doneAt ? prev : { ...prev, reportDue: at }))
  await update($, now, () => at)
  await finishIfIdle($).catch(() => undefined)
}

async function finishIfIdle($: EngineInterface): Promise<void> {
  const boss = await read($, manager)
  if (boss.isWorking || !boss.task || boss.doneAt) return
  const crew = crewOf(await read($, agents), boss)
  if (crew.some(isHolding)) return
  // A shell, monitor or workflow still in the background: not done yet. The stop
  // that lists none, or a release, calls this again.
  if (bgBlocking(await read($, background)).length) return
  const at = await $.clock.now()
  // A background agent's report is not answered yet: the main turn that reads it
  // ends the job (the clock lets it go when no such turn comes).
  if (boss.reportDue && at - boss.reportDue < REPORT_WAIT_MS) return
  // The job that finishes: an earlier one its background work carried here names it.
  const job = boss.carried ?? boss
  // Esc, an API error or a refusal, or an agent that failed for good: shown as such, never cheered.
  const outcome = boss.outcome ?? (crew.some(a => isUnresolved(a, crew)) ? 'error' : undefined)
  const isAsking = !outcome && hasOpenPlan(boss.plan)
  const isQuietEnd = Boolean(outcome) || isAsking || Boolean(boss.isFollowUp)
  const isWorthACheer = !isQuietEnd && (crew.length > 0 || at - job.startedAt > 20_000)
  // The Boys, OFF BOOK: a long job ending green after a red run gets F2 OFF THE BOOKS instead of the cheer, once a day.
  const comeback = isWorthACheer && isBoys() && tbComebackDue(at, boysWorn(), at - job.startedAt)
  // Claimed in one atomic step: two agents finishing together run this twice, and
  // only the first may cheer and pay out.
  let isMine = false
  await update($, manager, prev => {
    isMine = false
    if (prev.doneAt || prev.isWorking || prev.task !== boss.task) return prev
    isMine = true
    return { ...prev, doneAt: at, activity: '', reportDue: undefined, ...(isQuietEnd ? { outcome } : isWorthACheer && !comeback ? { celebrateUntil: at + CELEBRATE_MS } : { settled: true }) }
  })
  if (!isMine) return
  if (comeback) {
    tbMarkComeback(at)
    setBoysFx('offthebooks', at + 300)
  }
  // A follow-up Claude started after the job was done ends as quietly as it began.
  if (isBoys() && outcome === 'stopped') for (const t of boysEvent('cancel', { at, mode: boysWorn() })) tbToast($, t)
  if (isNv() && outcome === 'stopped') await nvSay($, 'cancel').catch(() => undefined)
  if (boss.isFollowUp || outcome === 'stopped') return
  if (!outcome && isWorthACheer) bcsToast($, SKIN.id === 'gene' && mcgillNow(at) ? 'mcgill' : 'done', at)
  if (outcome === 'error') {
    appToast($, `⚠ Ended with an error: ${clip(job.task, 60)}`, undefined, true)
    void $.ui.notify(`Claude hit an error: ${clip(job.task, 80)}`).catch(() => undefined)
    return
  }
  if (isAsking) {
    appToast($, `⏸ Claude needs you: ${clip(job.task, 60)}`, undefined, true)
    void $.ui.notify(`Claude needs you: ${clip(job.task, 80)}`).catch(() => undefined)
    return
  }
  const isLong = at - job.startedAt >= 180_000
  const isCrew = crew.length >= 5
  // Every finished job pays, a quick solo one too; only the cheer is kept for the bigger ones.
  const paid = bumpCred($, c => ({
    ...c,
    jobs: c.jobs + 1,
    longJobs: c.longJobs + (isLong ? 1 : 0),
    crewJobs: c.crewJobs + (isCrew ? 1 : 0),
    nightJobs: c.nightJobs + (new Date(at).getHours() < 5 ? 1 : 0),
    jobTimes: [...(c.jobTimes ?? []), at].slice(-3),
    xp: c.xp + 10 + (isLong ? 15 : 0) + (isCrew ? 10 : 0),
  }), isWorthACheer)
  if (isBoys()) {
    boysEvent('job-done', { at, mode: boysWorn() })
    if (isLong) for (const t of boysEvent('long-job', { at, mode: boysWorn() })) tbToast($, t)
  }
  if (isNv()) {
    await nvSay($, 'job-done').catch(() => undefined)
    if (isLong) await nvSay($, 'long-job').catch(() => undefined)
    // The review: KITCHEN KEYNOTE's second unlock (nvidia-EGGS.md H2), a single job of 10+ min: "the oven was preheated long enough".
    // It finds its own flag (the badge, the veiled die) and says how to wear it; it never switches the skin by itself.
    if (at - job.startedAt >= NV_KITCHEN_JOB_MS && !foundOf(await read($, cred).catch(() => BLANK_CRED), 'nv-kitchen')) {
      await bumpCred($, c => withFound(c, 'nv-kitchen'), true).catch(() => false)
      $.ui.toast(NV_KITCHEN_FOUND)
    }
  }
  if (!isWorthACheer) {
    await paid
    return
  }
  const info = await read($, env)
  const legend: Legend = { task: clip(job.task.replace(/\s+/g, ' '), 60), costUsd: Math.max(0, info.costUsd - (job.costAtStart ?? info.costUsd)), at, ms: Math.max(0, at - job.startedAt) }
  const kept = cleanLegends(await $.store.get('legends').catch(() => []))
  await $.store.set('legends', [legend, ...kept].slice(0, LEGENDS_KEPT)).catch(() => undefined)
  const egg = eggOf()
  const th = themeOf()
  // A long job makes a legend: the Afterlife names a drink after it.
  if (th && legend.ms >= 180_000) appToast($, typeof th.legends.toast === 'function' ? th.legends.toast(legend.task) : th.legends.toast)
  else if (egg && legend.ms >= 180_000) $.ui.toast(egg === 'corpo' ? `▣ Engram filed in Mikoshi: ${clip(legend.task, 40)}` : `🍸 The Afterlife named a drink after you: The ${clip(legend.task, 40)}`)
  appToast($, `🎉 Done: ${clip(job.task, 60)}`)
  void $.ui.notify(`Claude finished: ${clip(job.task, 80)}`).catch(() => undefined)
  // Spoken status (opt-in): the crew, then what the job cost, after the chime.
  if ((await read($, settings)).voice) {
    const who = crew.length ? `${crew.length} ${crew.length === 1 ? 'agent' : 'agents'}, ` : ''
    void $.audio.speak(`Job done. ${who}about ${fmtCost(legend.costUsd)}.`).catch(() => undefined)
  }
  // One chime, not two cut short: the level-up's when the job earned one, else the skin's.
  const isCheer = await paid.catch(() => false)
  void play($, !egg || th ? 'assets/done.wav' : isCheer ? `${ADDON}/assets/levelup.wav` : `${ADDON}/assets/done-${egg}.wav`)
}

// What everyone is doing right now, from each tool call: the live activity line,
// the heartbeat the stuck alarm reads, and the replay. Runs beside the call.
async function trackTool($: EngineInterface, e: { tool: unknown; agentId?: string }): Promise<void> {
  try {
    const text = activityOf(e as unknown as Record<string, unknown>)
    const at = await $.clock.now()
    if (e.agentId) {
      const id = e.agentId
      // One more call in flight: while it runs (a long build, a permission prompt) the agent is not quiet.
      if ((await read($, agents)).some(a => a.agentId === id))
        await update($, agents, list => list.map(a => (a.agentId === id ? { ...a, activity: text || a.activity, lastProgressAt: at, isStuck: false, toolsInFlight: (a.toolsInFlight ?? 0) + 1 } : a)))
    } else if (text && !String(e.tool).startsWith('mcp__ccd_')) {
      if ((await read($, manager)).activity !== text) await update($, manager, prev => ({ ...prev, activity: text }))
    }
    // Every tool call lands on the replay, but the app's own bookkeeping.
    const tool = String(e.tool)
    if (!tool.startsWith('mcp__ccd_')) {
      const a = e.agentId ? (await read($, agents)).find(x => x.agentId === e.agentId) : undefined
      const who = e.agentId ? (a ? runRole(a) : 'Agent') : 'Manager'
      const name = tool.startsWith('mcp__') ? tool.split('__').slice(1).join(': ') : tool
      let dropped = 0
      await update($, timeline, prev => {
        const all = [...prev, { at, tool: clip(name, 80), text: clip(text || '', 300), who }]
        dropped = Math.max(0, all.length - BEATS_KEPT)
        return all.slice(-BEATS_KEPT)
      })
      if (dropped) await update($, bdPick, i => shiftPick(i, dropped))
      // Better Call Saul: four calls inside ten seconds make Chuck "unplug" (the band and the pad dim to lantern light for 4 s).
      if (isBcs()) {
        BCS_CALLS = [...BCS_CALLS.filter(t => t > at - 10_000), at]
        if (shouldUnplug(BCS_CALLS, at, 0)) noteUnplug(at)
      }
    }
  } catch {
    // A drawing aid only.
  }
}

// The call is over: one fewer in flight, and its end is a sign of life too.
async function endTool($: EngineInterface, agentId: string): Promise<void> {
  try {
    const at = await $.clock.now()
    if (!(await read($, agents)).some(a => a.agentId === agentId && a.toolsInFlight)) return
    await update($, agents, list => list.map(a => (a.agentId === agentId ? { ...a, toolsInFlight: Math.max(0, (a.toolsInFlight ?? 0) - 1), lastProgressAt: at, isStuck: false } : a)))
  } catch {
    // A drawing aid only.
  }
}

// A typed slash command (a skill, /code-review) runs a model turn: its first main
// turn takes it as the job. Any other prompt in between cancels the wait.
let pendingCommand = ''

// The main loop at work on a turn no person typed (a report to answer, a schedule,
// a peer): Working, not idle. A job already done reopens to follow it, quietly.
async function mainAtWork($: EngineInterface): Promise<void> {
  const prev = await read($, manager)
  if (prev.isWorking && !prev.reportDue && !prev.doneAt) return
  await update($, manager, p => ({
    ...p,
    isWorking: true,
    reportDue: undefined,
    ...(p.doneAt ? { doneAt: undefined, celebrateUntil: undefined, settled: undefined, isFollowUp: true } : {}),
  }))
}

// A typed request, or a slash command's turn, becomes the manager's job.
async function startJob($: EngineInterface, asked: string): Promise<void> {
  const at = await $.clock.now()
  const [info, prev, all, bg] = await Promise.all([read($, env), read($, manager), read($, agents), read($, background)])
  // The job before still held open by background work (an agent, a shell, a report
  // to answer) is carried: it is the one that finishes, under its own name. One the
  // person stopped (or that failed) is over: it is never carried to a cheer.
  const isOpen = Boolean(prev.task) && !prev.doneAt && !prev.outcome
  const before = isOpen ? crewOf(all, prev) : []
  const isHeld = isOpen && (before.some(isHolding) || bgBlocking(bg).length > 0 || Boolean(prev.reportDue))
  const carried: Manager['carried'] = isHeld
    ? {
        task: prev.carried?.task ?? prev.task,
        startedAt: prev.carried?.startedAt ?? prev.startedAt,
        costAtStart: prev.carried ? prev.carried.costAtStart : prev.costAtStart,
        ids: [...new Set([...(prev.carried?.ids ?? []), ...before.map(a => a.id)])].slice(-50),
      }
    : undefined
  // The engine keeps the frequent fights out of a job's first moments (its job-start act plays then).
  setJobStart(at)
  await update($, manager, () => ({
    task: clip(asked.replace(/\s+/g, ' '), 300),
    isWorking: true,
    startedAt: at,
    plan: [],
    costAtStart: info.costUsd,
    tokensAtStart: sumTokens(info),
    ...(carried ? { carried, reportDue: prev.reportDue } : {}),
  }))
  // A reported flow belongs to the job it was reported for: an unrelated request
  // starts clean, not under an old title (finished, half done or stopped).
  if (!carried && (await read($, flow))) await update($, flow, () => null)
  await bumpToday($, { tasks: 1 })
  const auto = await readAutoCrew($)
  const big = auto.on ? bigJobReason(asked, 0, 0, 101) : ''
  const reason = big || (auto.always ? EVERY_JOB : '')
  await update($, session, p => ({ ...p, crewMode: reason }))
  if (big) appToast($, `🦀 Big job (${big}): summoning the crew`)
}

// What the band draws, from the state: one reading for its drawing and for the tick,
// so the tick moves exactly when the drawing would change. `isFull` reads what only
// the desktop's picture shows.
type BandInput = {
  reported: Flow | null
  boss: Manager
  all: AgentRun[]
  info: Env
  bg: Background
  watch?: Watch
  sess?: SessionStats
  day?: Today
}
const bandInput = async ($: EngineInterface, isFull: boolean): Promise<BandInput> => ({
  reported: await read($, flow),
  boss: await read($, manager),
  all: await read($, agents),
  info: await read($, env),
  bg: await read($, background),
  ...(isFull ? { watch: await read($, watch), sess: await read($, session), day: await read($, today) } : {}),
})

const bandView = (i: BandInput, bandAt: number, isWorkingProp: boolean) => {
  const { reported } = i
  const info = liveEnv(i.info, bandAt)
  const bandBoss = i.boss
  const f = reported ?? idleFlow()
  const tkBand = bandBudget(bandBoss, bandAt)
  const list = visibleCrew(i.all, bandBoss, bandAt)
  const crew = list.length + plannedOf(f, list).length
  const isWorking = isWorkingProp || list.some(a => a.status === 'running')
  const bgCount = i.bg.tasks.length + i.bg.crons.length
  // A job over but held open by background work reads "Waiting on N", never idle or done.
  const waitingOn = !isWorking && bandBoss.task && !bandBoss.doneAt ? bgBlocking(i.bg).length : 0
  const idleText = reported ? undefined : isWorking ? tr().working : waitingOn ? tr().bgWaiting(waitingOn) : tr().idle
  const base = { list, info, crew, isWorking, bgCount, waitingOn, idleText, tkBand }
  if (!i.watch || !i.sess || !i.day) return { ...base, hud: undefined }
  const sess = i.sess
  const boss = managerView(bandBoss, bandAt)
  const isParty = (bandBoss.celebrateUntil ?? 0) > bandAt
  const report = tokenReport(info, list, bandBoss, i.watch, bandAt)
  noteTypicalRun(list)
  const bandSteps = workSteps(reported, list, boss, bandAt)
  const five = (info.limits ?? []).find(l => l.kind === 'five_hour')
  const hud: HudData = {
    // A cast's boss goes by their own name.
    title: reported ? f.title : (SKIN.cast ? CASTS[SKIN.cast]?.bossName : undefined) ?? 'Claude',
    status: isParty ? 'Done!' : reported ? label(f) : isWorking ? 'Working' : waitingOn ? tr().bgWait : outcomeWord(bandBoss) || 'Idle',
    // The manager's own tool while its turn runs, else what a running agent does.
    activity: isWorking ? boss.activity || (list.find(a => a.status === 'running' && a.activity)?.activity ?? '') : waitingOn ? tr().bgWaiting(waitingOn) : boss.task ? '' : 'Waiting for your next request',
    progress: reported ? ratio(f) : isWorking ? managerProgress(null, list, boss, bandAt) : isParty ? 1 : null,
    progressAt: !reported && isWorking && !isParty ? managerEstimate(null, list, boss, bandAt) : undefined,
    isWorking,
    isParty,
    partyAt: isParty ? bandBoss.doneAt : undefined,
    ...(bandBoss.outcome === 'error' && bandBoss.doneAt !== undefined && !isWorking ? { failAt: bandBoss.doneAt } : {}),
    taskUsd: report.taskCost,
    todayUsd: todayOn(i.day, bandAt).costUsd,
    ctxPct: info.contextPct,
    limitPct: five ? five.percentUsed : null,
    burnPerMin: report.burnPerMin,
    mood: report.mood,
    crew: list
      .slice(-24)
      .map(a => ({ costume: costumeFor(a), color: runRoleColor(a), status: a.status, isQuiet: isQuiet(a), startedAt: a.startedAt, ...(a.endedAt !== undefined ? { endedAt: a.endedAt } : {}) })),
    roles: [...new Set(list.map(runRole))].map(role => {
      const members = list.filter(a => runRole(a) === role)
      return { role, color: members[0] ? runRoleColor(members[0]) : SKIN.colors.accent, count: members.length }
    }),
    steps: bandSteps.map(st => st.state),
    stepText: (bandSteps.find(st => st.state === 'running') ?? bandSteps.find(st => st.state === 'waiting') ?? bandSteps.at(-1))?.title.replace(/^\d+\.\s*/, '') ?? '',
    tip: report.tips[0] ?? { level: 0, text: 'Lean and on budget ✓' },
    today: todayOn(i.day, bandAt),
    crewMode: sess.crewMode ?? '',
    at: bandAt,
    model: info.model ? modelName(info.model) : '',
    effort: info.effort ? effortWord(info.effort) : '',
    folder: (info.cwd ?? '').split(/[\\/]/).filter(Boolean).at(-1) ?? '',
    taskMs: isWorking && boss.startedAt ? Math.max(0, bandAt - boss.startedAt) : 0,
    taskFrom: isWorking && boss.startedAt ? boss.startedAt : undefined,
    budget: tkBand,
    bg: bgCount,
    session: {
      turn: sess.turn,
      speed: sess.speed,
      turnCost: Math.max(0, info.costUsd - sess.costAtStart),
      total: info.costUsd,
      cacheLeft: sess.cacheUntil === null ? null : Math.max(0, Math.floor((sess.cacheUntil - bandAt) / 1000)),
      // The main conversation's cache: a background agent's requests do not keep it warm.
      isBusy: isWorkingProp || sess.isBusy,
      cacheUntil: sess.cacheUntil,
    },
  }
  return { ...base, hud }
}

// The band's reading of the time, as drawn: what self-ticking strips show is left out
// (they hold for their minute), what a second can change is kept as the band words it.
const bandReading = (v: ReturnType<typeof bandView>, at: number): string => {
  const hud = v.hud
  if (!hud) return JSON.stringify([v.crew, v.isWorking, v.idleText, v.tkBand && [budgetLabel(v.tkBand.usedMs, v.tkBand.min), budgetTone(v.tkBand.usedMs, v.tkBand.min)]])
  const ss = hud.session
  const left = ss.cacheLeft
  const cache = ss.isBusy || left === null || left === 0 ? cacheTextOf(ss.isBusy, left) : [left > 600, left > 1200]
  // A strip covers its wall minute: while one is drawn, each minute is a new drawing.
  const hasStrip = Boolean((!hud.budget && hud.taskMs > 0) || (!ss.isBusy && left) || hud.progressAt)
  return JSON.stringify([
    hasStrip || eggOf() ? wallMinute(at) : 0,
    dayOf(at),
    // A theme's act coming due (its id and pinned start): the band draws it ahead, so it begins on time even at rest.
    themeOf()?.tick?.(at, hud.isWorking) ?? '',
    {
      ...hud,
      at: 0,
      taskMs: hud.taskMs > 0,
      taskFrom: 0,
      budget: hud.budget && [budgetLabel(hud.budget.usedMs, hud.budget.min), budgetTone(hud.budget.usedMs, hud.budget.min)],
      session: { ...ss, cacheLeft: cache },
      // A climbing guess steps inside the image: only news moves the reading.
      progress: hud.progressAt ? 'live' : hud.progress === null ? null : Math.round(hud.progress * 100),
      progressAt: 0,
    },
  ])
}

// The pane's reading of the time, as its pictures word it: the minute while a strip
// runs, and every label or threshold a second can move (a reset's minutes, a budget's
// tone, the burn, the clearing after the cheer).
const paneReading = (all: AgentRun[], rawBoss: Manager, info: Env, w: Watch, bg: Background, at: number, isLive: boolean): string => {
  const list = visibleCrew(all, rawBoss, at)
  const boss = managerView(rawBoss, at)
  info = liveEnv(info, at)
  const report = tokenReport(info, list, boss, w, at)
  const usedOf = (a: AgentRun) => elapsed(a, at)
  return JSON.stringify([
    isLive ? wallMinute(at) : 0,
    dayOf(at),
    // A theme's act coming due (the pane's echo of it, pinned): drawn ahead, so it begins on time.
    themeOf()?.tick?.(at, Boolean(boss.isWorking)) ?? '',
    isCleared(rawBoss, at),
    (rawBoss.celebrateUntil ?? 0) > at,
    (info.limits ?? []).map(l => [resetLabel(l.resetsAt, at), resetsIn(l.resetsAt, at)]),
    report.mood,
    report.tips.map(tp => tp.text),
    fmtTokens(report.burnPerMin),
    report.burnPerMin > 150_000,
    bg.at ? bgAgo(bg.at, at) : '',
    list.map(a => [a.isStuck ? Math.floor((at - (a.lastProgressAt ?? a.startedAt)) / 60_000) : 0, a.budgetMin ? budgetTone(usedOf(a), a.budgetMin) : '']),
    boss.budgetMin && boss.task && boss.startedAt ? budgetTone((boss.doneAt ?? at) - boss.startedAt, boss.budgetMin) : '',
  ])
}

// Moves the band's and the pane's ticks when, and only when, what they draw from the
// time reads differently: a second passing alone draws nothing on the desktop.
// Handed what the tick already read. The rest is read every few seconds: a write
// redraws its readers by itself, so the tick only has to catch what the time moves.
const TICK_READ_EVERY = 5
let restTicks = 0
let tickRead: { reported: Flow | null; info: Env; w: Watch; n: number } | null = null
async function retick($: EngineInterface, at: number, isLive: boolean, got: Pick<BandInput, 'boss' | 'all' | 'bg' | 'sess'>): Promise<void> {
  if (!tickRead || ++tickRead.n >= TICK_READ_EVERY) {
    const [reported, info, w] = await Promise.all([read($, flow), read($, env), read($, watch)])
    tickRead = { reported, info, w, n: 0 }
  }
  const { reported, info, w } = tickRead
  // Today's counts are data, never the time's: left out of the reading.
  const band = bandView({ ...got, reported, info, watch: w, day: BLANK_TODAY }, at, isLive)
  if (isNewReading('band', bandReading(band, at))) await update($, bandTick, () => at)
  if (isNewReading('pane', paneReading(got.all, got.boss, info, w, got.bg, at, isLive))) await update($, paneTick, () => at)
}

// Every slash command and tool Mission Control offers, in one place. session.start runs it
// first, before anything there that can fail or run long, and the prompt.submit check in
// `register` runs it again whenever /missioncontrol is missing from the menu (on 25 Oct the
// commands and both tools vanished mid-session while the Mac was under heavy load, and only
// a new session brought them back). Registering a name again replaces it, so a second run
// is harmless.
async function registerEntryPoints($: EngineInterface): Promise<void> {
  await $.tool.register({
    name: 'progress',
    description:
      'Optional: show a multi-agent plan in Mission Control (the band above the prompt and the pane). ' +
      'Send the plan once it is set (title, total, tasks), then update done as tasks finish, tasks when the plan changes, ' +
      'and finished: true at the end. Any field you leave out keeps its last value. ' +
      'Main session only; subagents report their own progress with `step`.',
    inputSchema: {
      type: 'object',
      properties: {
        title: { type: 'string', description: 'Short name of the overall task, a few words.' },
        total: { type: 'integer', minimum: 0, description: 'Number of planned worker tasks.' },
        done: { type: 'integer', minimum: 0, description: 'How many tasks are finished.' },
        phase: { type: 'string', enum: [...PHASES] },
        finished: { type: 'boolean', description: 'True once the plan is done.' },
        minutes: { type: 'integer', minimum: 1, description: 'Time budget for the whole job, in minutes. Mission Control alerts at 80% and when it is passed.' },
        tasks: {
          type: 'array',
          description:
            'The planned worker tasks in order, numbered from 1. Each title must equal the Agent tool `description` the task will be delegated with, so the panel can match runs to tasks.',
          items: {
            type: 'object',
            properties: {
              title: { type: 'string', description: 'A few words; reused verbatim as the Agent description.' },
              tier: { type: 'string', enum: [...TIERS], description: 'Worker size: fable, heavy, careful, medium or light.' },
              after: { type: 'array', items: { type: 'integer' }, description: 'Numbers of the tasks this one waits for.' },
              ultra: { type: 'boolean', description: ULTRA_TASK_HINT },
              model: { type: 'string', enum: ['haiku', 'sonnet', 'opus', 'fable'], description: 'The model you picked for this worker (fable only when the user named it). Pass the same on the Agent call.' },
              effort: { type: 'string', enum: ['low', 'medium', 'high', 'xhigh', 'max'], description: 'The effort you picked for this worker. Pass the same on the Agent call.' },
              why: { type: 'string', description: 'One short line: why this model and effort.' },
              minutes: { type: 'integer', minimum: 1, description: "Time budget for this task, in minutes; its sub-agent is flagged once it runs past it. Without the plan's own `minutes`, the tasks' sum is the job's budget." },
            },
            required: ['title', 'tier'],
          },
        },
      },
    },
  }).catch(() => undefined)
  await $.tool.register({
    name: 'step',
    description:
      'For subagents: show progress on your own task in Mission Control. ' +
      'Once you know your plan, send `total` (3 to 8 steps) with `done: 0`, ' +
      'then send `done` again after each step. It only moves a progress bar; nothing else happens.',
    inputSchema: {
      type: 'object',
      properties: {
        done: { type: 'integer', minimum: 0, description: 'Steps finished so far.' },
        total: { type: 'integer', minimum: 1, description: 'Steps planned; may change if the plan changes.' },
        note: { type: 'string', description: 'The step in progress, a few words.' },
      },
      required: ['done'],
    },
    // In every agent's tool list, not behind ToolSearch: workers do not go looking for it.
    isDeferred: false,
  }).catch(() => undefined)
  await $.command.register({
    name: 'missioncontrol',
    description: 'Open Mission Control: usage, workflow, the manager and its sub-agents, your answer rules and settings',
  }).catch(() => undefined)
  await $.command.register({
    name: 'prefs',
    description: 'Memory: how Claude should answer you, in every session. /prefs, /prefs add <rule>, /prefs remove <n>, /prefs clear',
  }).catch(() => undefined)
  await $.command.register({
    name: 'skins',
    description: 'Open the skin picker: every skin as a live preview, one click to put it on',
  }).catch(() => undefined)
  await $.command.register({
    name: 'skin',
    description: 'Skins: /skin to list, /skin <name> to switch, /skin new <idea> to draft one, /skin check <file>, /skin reload after editing a file in Custom Claude Skins',
  }).catch(() => undefined)
  await $.command.register({
    name: 'autocrew',
    description: 'Crew mode: /autocrew for its state, /autocrew on|off, /autocrew always (every job, small ones too), /autocrew <context %> to call the crew',
  }).catch(() => undefined)
  await $.command.register({
    name: 'tokens',
    description: 'Token Manager: /tokens for a report, budget <dollars|off>, daily <dollars|off>, autopilot <on|off>, staffing <on|off>, brain <on|off>, ultra <manager|me|add|remove|list|off> <role>, warm <on|off>, receipt, pr, whatif, rescue, spend today|week|month|<from> <to>, export [period], model <id> <model>',
  }).catch(() => undefined)
  await $.command.register(TIMEKEEPER_COMMAND).catch(() => undefined)
}

// Puts the commands and tools back when /missioncontrol is missing from the menu. One
// `$.command.list()` per prompt.
async function healEntryPoints($: EngineInterface): Promise<void> {
  const listed = await $.command.list()
  if (!listed.some(c => c.name === 'missioncontrol')) await registerEntryPoints($)
}

// The Skin kit, shared by /skin and the Skins pane's footer. The listing (▸ marks the worn skin)
// shows the skins that can be worn, a hidden one only while it is worn.
const skinListing = (): string =>
  [...SKINS.values()]
    .filter(k => canWear(k) && (!k.hidden || k.id === SKIN.id))
    .map(k => `${k.id === SKIN.id ? '▸' : ' '} ${k.id}  ${k.name}${k.id === 'caliper' ? ` (${CAL_MODE.mode === 'auto' ? `auto → ${calFace()}` : CAL_MODE.mode})` : ''}${k.description ? ` · ${k.description}` : ''}`)
    .join('\n')
// /skin reload: re-reads the folder and the add-on; a skin from an add-on that is gone falls back to the crab.
async function skinReload($: EngineInterface): Promise<string> {
  const { folder, loaded, skipped } = await loadSkins($)
  await checkAddon($)
  const found = SKINS.get(SKIN.id)
  const current = found && canWear(found) ? found : CRAB_SKIN
  applySkin(current)
  await update($, skin, () => `${current.id}`)
  return folder ? `Reloaded ${loaded} skin file(s) from ${folder}.${skipped.length ? `\nSkipped: ${skipped.join('; ')}` : ''}\n${skinListing()}` : `No "${SKINS_FOLDER}" folder found.\n${skinListing()}`
}
// /skin new <idea> and /skin check <file>: skinkit.ts does the work; a saved draft is loaded at once.
async function skinKitRun($: EngineInterface, kind: 'new' | 'check', arg: string): Promise<string> {
  const reload = async () => {
    await loadSkins($)
    const found = SKINS.get(SKIN.id)
    if (found) applySkin(found)
  }
  const deps = { folderName: SKINS_FOLDER, taken: () => new Set(SKINS.keys()), reload }
  return kind === 'new' ? skinNew($, arg, deps) : skinCheck($, arg, deps)
}

export const register: Register = (on, options) => {
  timekeeperHooks(on)
  on('session.start', async ($, e, next) => {
    // A new session starts the Better Call Saul skins' little memory afresh (trigger word, unplug, toasts).
    BCS_FX = undefined
    BCS_SWAP = 0
    BCS_UNPLUG_AT = undefined
    BCS_CALLS = []
    BCS_BASH = { testFails: 0, lintFailed: false }
    for (const k of Object.keys(BCS_TOAST_AT)) delete BCS_TOAST_AT[k as ToastKey]
    // The Boys: 50/50 approval, an empty wire, no scoreboard; phase 3's once-a-session eggs and memory too.
    resetBoys()
    tbResetShow()
    tbResetEvents()
    TB_CTX = 0
    TB_COST = 0
    TB_IDLE = { from: 0, ten: false }
    TB_LINT_FAILED = false
    resetNvEggEvents()
    NV_SESSION_SEEN = false
    const started = await next(e)
    await registerEntryPoints($)
    await loadModelAliases($).catch(() => undefined)
    await loadProvider($).catch(() => undefined)
    await refreshBilling($).catch(() => undefined)
    dailyCapUsd = Number(await $.store.get(DAILY_KEY).catch(() => 0)) || 0
    void loadGuard($).catch(() => undefined)
    lang = await detectLang($, options.language)
    // One ticker for every drawing. `now` moves each second only while something on
    // screen moves (work, a crew, the party, the cache's last ten minutes), else once a
    // minute; the cache's minutes and the stuck alarm ride on the same tick.
    $.clock.every(1000, () => {
      void (async () => {
        const at = await $.clock.now()
        const [st, list, boss, last, bg] = await Promise.all([read($, session), read($, agents), read($, manager), read($, now), read($, background)])
        const left = st.cacheUntil === null ? null : Math.max(0, Math.floor((st.cacheUntil - at) / 1000))
        const isRunning = list.some(a => a.status === 'running')
        const isParty = (boss.celebrateUntil ?? 0) > at - 2000 || (Boolean(boss.doneAt) && at < (boss.doneAt ?? 0) + CELEBRATE_MS + 2000)
        // Past expiry it ticks once more, so the band reaches "expired" rather than stopping at 00:01.
        const isCacheClose = st.cacheUntil !== null && left !== null && left <= 600 && !st.isBusy && last < st.cacheUntil
        const isLive = boss.isWorking || st.isBusy || isRunning || isParty || isCacheClose
        if (isLive || at - last >= 60_000) await update($, now, () => at)
        if (isEnvStale) await refreshEnv($)
        await keepTime($, at)
        if (list.some(a => a.status === 'running' && a.heldAt)) await settleHeld($, at).catch(() => undefined)
        if (isBoys()) await boysTick($, at, boss.isWorking || st.isBusy || isRunning).catch(() => undefined)
        if (isNv()) await nvTick($, at, boss.isWorking || st.isBusy || isRunning).catch(() => undefined)
        await watchStop($, at, list, boss).catch(() => undefined)
        // Free RAM is looked at only while work runs.
        if (boss.isWorking || st.isBusy || isRunning) void sampleGuard($, at, list.filter(a => a.status === 'running').length)
        else if (mgLive) void idleGuard($, at)
        // At rest only minute labels move: a look every few seconds is soon enough.
        if (isLive || ++restTicks % TICK_READ_EVERY === 0) await retick($, at, isLive, { boss, all: list, bg, sess: st }).catch(() => undefined)
        const due = CACHE_WARN_MIN.filter(m => left !== null && left > 0 && left <= m * 60)
        if (due.length && !st.isBusy) {
          const minutes = Math.min(...due)
          if (st.warned === 0 || st.warned > minutes) {
            await update($, session, prev => ({ ...prev, warned: minutes }))
            const isWarming = (await read($, watch)).warm?.on
            appToast($, `⧗ Prompt cache expires in ${Math.ceil((left ?? 0) / 60)} min${isWarming ? '' : ' · /tokens warm on keeps it warm'}`, { timeoutMs: 30000 })
          }
        }
        if (!st.isBusy && isWarmDue(st.cacheUntil, at) && (await read($, watch)).warm?.on) void keepWarm($).catch(() => undefined)
        // Check in about agents that have been silent an hour: the job stays open, the
        // person decides. Once per quiet hour per agent.
        // A report no main turn came to answer lets the job finish after all.
        if (boss.reportDue && !boss.isWorking && !boss.doneAt && at - boss.reportDue >= REPORT_WAIT_MS) await finishIfIdle($).catch(() => undefined)
        const quietDue = list.filter(a => isDueCheckIn(a, list, at))
        if (quietDue.length) {
          const dueIds = new Set(quietDue.map(a => a.id))
          await update($, agents, l => l.map(a => (dueIds.has(a.id) ? { ...a, checkedInAt: at } : a)))
          const what = quietDue.length === 1 ? `"${clip(quietDue[0]?.description || quietDue[0]?.type || 'An agent', 40)}" has` : `${quietDue.length} agents have`
          appToast($, `⧗ ${what} been quiet for ${fmtTime(at - lastSeen(quietDue[0] as AgentRun))}. Still holding the job open. /missioncontrol release lets it go.`, { timeoutMs: 60000 }, true)
          void $.ui.notify(`Mission Control: ${what} been quiet for an hour. Is it still working?`).catch(() => undefined)
        }
        // The same for background work holding a job open: no new status for an hour
        // asks the person, once per quiet hour; it is never let go on its own.
        const bgDue = boss.task && !boss.doneAt ? bgDueCheckIn(bg, at) : []
        if (bgDue.length) {
          const dueIds = new Set(bgDue.map(t => t.id))
          await update($, background, b => ({ ...b, tasks: b.tasks.map(t => (dueIds.has(t.id) ? { ...t, checkedInAt: at } : t)) }))
          const first = bgDue[0] as BgTask
          const what = bgDue.length === 1 ? `Background ${first.type} "${bgName(first)}" has` : `${bgDue.length} background tasks have`
          appToast($, `⧗ ${what} been quiet for ${fmtTime(at - (first.seenAt ?? bg.at))}. Still holding the job open. /missioncontrol release lets it go.`, { timeoutMs: 60000 }, true)
          void $.ui.notify(`Mission Control: ${what} been quiet for an hour. Is it still working?`).catch(() => undefined)
        }
        const stuck = list.filter(a => a.status === 'running' && !a.isStuck && at - heardAt(a, list, at) > STUCK_MS)
        if (!stuck.length) return
        const ids = new Set(stuck.map(a => a.id))
        await update($, agents, l => l.map(a => (ids.has(a.id) ? { ...a, isStuck: true } : a)))
        for (const a of stuck) appToast($, `🦀 "${clip(a.description || a.type, 40)}" has gone quiet for 2 min: it may be stuck`, undefined, true)
      })()
    })
    const rules = await loadRules($)
    await update($, memory, () => rules)
    await refreshEnv($, true)
    // A reload, or a resumed session, starts counting mid-conversation: the turn count
    // picks up from the prompts already sent, and the turn's cost from what is already
    // spent. Left at zero, the band read "TURN 0" beside the whole session's cost.
    const spentAtLoad = (await read($, env)).costUsd
    const isReload = (await read($, session)).turn > 0 || (await read($, today)).date !== ''
    const promptsSoFar = isReload ? 0 : await $.session
      .messages()
      .then(ms => (Array.isArray(ms) ? ms.filter(m => m.role === 'user' && !m.toolResults?.length && m.text.trim() !== '').length : 0))
      .catch(() => 0)
    await update($, session, prev => (prev.turn ? prev : { ...prev, turn: promptsSoFar, costAtStart: spentAtLoad }))
    await loadSkins($)
    await checkAddon($)
    const chosen = await $.store.get('skin').catch(() => undefined)
    // The mode comes back from the store (not its transition: `since` starts at 0). A saved CAPRICORN is CAPRI mode.
    const savedMode = await $.store.get('er2Mode').catch(() => undefined)
    const wasCapri = chosen === 'capricorn' || (typeof savedMode === 'object' && savedMode !== null && (savedMode as { mode?: unknown }).mode === 'capri')
    ER2 = { mode: wasCapri ? 'capri' : 'd', since: 0, auto: wasCapri && Boolean((savedMode as { auto?: unknown } | undefined)?.auto) }
    er2Dismissed = false
    await update($, er2Mode, () => er2Pack(ER2))
    INV_ERA = { era: (await $.store.get('invEra').catch(() => undefined)) === 2 ? 2 : 1, since: 0 }
    INV_FX = undefined
    INV_CTX = 0
    await update($, invEra, () => invPack(INV_ERA))
    BOYS_MODE = { mode: (await $.store.get('boysMode').catch(() => undefined)) === 'book' ? 'book' : 'brand', since: 0 }
    BOYS_GOLD_SINCE = 0
    BOYS_SPOILERS = (await $.store.get('boysSpoilers').catch(() => undefined)) === true
    setFightLevel(cleanFightLevel(await $.store.get('fightLevel').catch(() => undefined)))
    await update($, boysModeAtom, () => `${BOYS_MODE.mode}|0`)
    NV_MODE = { mode: (await $.store.get('nvMode').catch(() => undefined)) === 'rtx' ? 'rtx' : 'keynote', since: 0 }
    setNvModeState(NV_MODE.mode, 0)
    NV_STEPS_DONE = -1
    await update($, nvModeAtom, () => `${NV_MODE.mode}|0`)
    const savedCal = await $.store.get('calMode').catch(() => undefined)
    CAL_MODE = { mode: savedCal === 'dark' || savedCal === 'light' ? savedCal : 'auto', since: 0 }
    APP_LIGHT = await readAppLight($)
    await update($, calMode, () => calPack(CAL_MODE, APP_LIGHT))
    const worn = typeof chosen === 'string' ? SKINS.get(chosen === 'capricorn' ? 'edgerunners-2' : chosen) : undefined
    // A cyberpunk skin saved before the add-on was removed falls back to the classic.
    if (worn && canWear(worn)) {
      applySkin(worn)
      if (chosen === 'capricorn') await $.store.set('skin', worn.id).catch(() => undefined)
      await update($, skin, () => worn.id)
      await er2ContextRule($, er2Ctx).catch(() => undefined)
    } else if (worn) {
      applySkin(CRAB_SKIN)
      await update($, skin, () => CRAB_SKIN.id)
    }
    const greet = eggOf()
    if (greet && !isReload) $.ui.toast(GREETING[greet])
    await startTimekeeper($).catch(() => undefined)
    const autopilot = (await $.store.get('autopilot').catch(() => false)) === true
    smartStaffing = (await $.store.get(STAFF_KEY).catch(() => false)) === true
    brainOn = (await $.store.get(BRAIN_KEY).catch(() => undefined)) !== false
    lastAsked = '' // a new session carries no earlier ask for a model or effort
    brainPicks.clear()
    staffSaved = { session: staffSaved.session, total: Number(await $.store.get(STAFF_SAVED_KEY).catch(() => 0)) || 0 }
    ultraRules = cleanUltraRules(await $.store.get(ULTRA_KEY).catch(() => undefined))
    oneShotMode = cleanOneShot(await $.store.get(ONESHOT_KEY).catch(() => undefined))
    ultraBy = cleanUltraBy(await $.store.get(ULTRA_BY_KEY).catch(() => undefined))
    const budget = Number(await $.store.get('budgetUsd').catch(() => 0)) || 0
    const keepWarmOn = (await $.store.get('keepWarm').catch(() => false)) === true
    await update($, watch, prev => ({ ...prev, autopilot, budgetUsd: budget, warm: { ...(prev.warm ?? BLANK_WARM), on: keepWarmOn } }))
    await update($, settings, prev => ({ ...prev, autopilot, budgetUsd: budget, keepWarm: keepWarmOn }))
    if (!isReload) await loadAllTime($)
    const savedDay = (await $.store.get('today').catch(() => undefined)) as Today | undefined
    const startedAt = await $.clock.now()
    // A reload keeps the counts $.state still holds: the store is only written at a turn's end.
    if (!isReload || (await read($, today)).date !== dayOf(startedAt)) {
      const day = savedDay && savedDay.date === dayOf(startedAt) ? savedDay : { ...BLANK_TODAY, date: dayOf(startedAt) }
      await update($, today, () => day)
      // What the store held: this session's later saves add only their own share to it.
      await update($, saved, prev => ({ ...prev, today: day }))
    }
    // The pane opens with the session unless the person turned that off in Settings.
    const prefs = await readSettings($)
    await update($, settings, () => prefs)
    todayCostUsd = todayOn(await read($, today), await $.clock.now()).costUsd
    const view = await readPaneView($)
    await update($, panel, prev => ({ ...prev, ...view }))
    const savedCred = cleanCred(await $.store.get('cred').catch(() => undefined))
    await update($, cred, () => savedCred)
    if (prefs.openOnStart && !isReload) void $.ui.open({ id: PANE, title: SKIN.tabs.mission }).catch(() => undefined)
    // Asked once, ever: a failed read counts as asked, so nobody is nagged.
    if (!isReload && !autopilot && !keepWarmOn && !smartStaffing && (await $.store.get(OFFER_KEY).catch(() => true)) !== true) {
      await $.store.set(OFFER_KEY, true).catch(() => undefined)
      $.ui.toast(
        '💡 3 money savers are off until you turn them on: /tokens staffing on (the cheapest model that fits each agent), /tokens autopilot on (explorers on Haiku), /tokens warm on (keeps the prompt cache warm). Tab takes the first.',
        { timeoutMs: 30000 },
      )
      void $.prompt.suggest({ text: '/tokens staffing on' }).catch(() => undefined)
    }
    // The spend card: the kept pick and ledger now; the transcripts are read in the
    // background, never holding the start up.
    await loadSpend($, spendIo).catch(() => undefined)
    void (async () => readSpend($, spendIo, await spendDirs($), true))().catch(() => undefined)

    return started
  })

  on('command.run', { command: 'missioncontrol' }, async ($, e) => {
    // A key pasted after the command is refused before anything echoes it, and never saved.
    if (looksLikeKey(e.args ?? '')) return { text: KEY_IN_COMMAND }
    // Anything starting with "currency" is a currency request: a bad one gets an error, never "opened".
    const money = /^currency(?:\s+(\S+))?(?:\s+(\S+))?(\s.*)?$/i.exec((e.args ?? '').trim())
    if (money) {
      if (!money[1]) return { text: `Currency: ${currencyLabel(CURRENCY)}\nPick one: ${CURRENCIES.map(c => c.code).join(', ')} — /missioncontrol currency <code> [rate per US dollar]` }
      const found = CURRENCIES.find(c => c.code === money[1]?.toUpperCase() || c.symbol === money[1])
      if (!found) return { text: `Unknown currency "${money[1]}". Pick one: ${CURRENCIES.map(c => c.code).join(', ')}` }
      if (money[3]) return { text: `Too many words. Use /missioncontrol currency <code> [rate per US dollar].` }
      const rate = money[2] ? Number(money[2]) : undefined
      if (money[2] && !(/^\d+(\.\d+)?$|^\.\d+$/.test(money[2]) && Number.isFinite(rate) && (rate as number) > 0)) {
        return { text: `"${money[2]}" is not a rate: give a positive number of ${found.code} per US dollar, e.g. /missioncontrol currency ${found.code.toLowerCase()} 0.92` }
      }
      await setCurrency($, currencyOf(found.code, rate))
      return { text: `Costs now show in ${currencyLabel(CURRENCY)}.` }
    }
    // `/missioncontrol oneshot on|off|ask`: what to do once a roadmap is approved.
    const shot = /^oneshot(?:\s+(\S+))?\s*$/i.exec((e.args ?? '').trim())
    if (shot) {
      const mode = parseOneShot(shot[1] ?? '')
      if (!mode) return { text: `One-shot is ${oneShotWord(cleanOneShot((await read($, settings)).oneShot))}. Use /missioncontrol oneshot on, off or ask.` }
      await setOneShot($, mode)
      return { text: oneShotSaid(mode) }
    }
    // `/missioncontrol spoilers on|off`: The Boys' finale and death eggs (OFF by default; also a switch in Settings while worn).
    const spoil = /^spoilers(?:\s+(on|off))?\s*$/i.exec((e.args ?? '').trim())
    if (spoil) {
      if (!spoil[1]) return { text: `The Boys' spoilers are ${BOYS_SPOILERS ? 'on' : 'off'}. Use /missioncontrol spoilers on or off.` }
      await setFlag($, 'boysSpoilers', spoil[1].toLowerCase() === 'on')
      return { text: BOYS_SPOILERS ? 'Spoilers on: The Boys’ finale eggs can play (S5).' : 'Spoilers off: no finale or death eggs.' }
    }
    // `/missioncontrol fights often|normal|rare|off`: how often the fights (and stand-offs) play by themselves, in every skin
    // (stage/director.ts: every fight lane follows it). Saved in the store; `often` by default. Replays play at every level.
    const fights = /^fights?(?:\s+(\S+))?\s*$/i.exec((e.args ?? '').trim())
    if (fights) {
      if (!fights[1]) return { text: `Fights: ${fightLevel()} (${FIGHT_SAID[fightLevel()]}). Use /missioncontrol fights often, normal, rare or off.` }
      const level = fights[1].toLowerCase() as FightLevel
      if (!FIGHT_LEVELS.includes(level)) return { text: `"${fights[1].slice(0, 20)}" is not a level. Pick one: often, normal, rare or off.` }
      setFightLevel(level)
      await $.store.set('fightLevel', level).catch(() => undefined)
      const at = await $.clock.now().catch(() => Date.now())
      await update($, bandTick, () => at)
      await update($, paneTick, () => at)
      return { text: `Fights: ${level} (${FIGHT_SAID[level]}).` }
    }
    // Unlisted on purpose: `/missioncontrol play <name>` replays one of the worn skin's acts now (no help text names it). The shared
    // registry first (stage/replay.ts: every skin's fights), then The Boys' and Invincible's own lists.
    const replay = /^play(?:\s+(\S+))?\s*$/i.exec((e.args ?? '').trim())
    if (replay) {
      const name = (replay[1] ?? '').toLowerCase()
      const at = await $.clock.now().catch(() => Date.now())
      const shared = name ? await runPlay(SKIN.id, name, at).catch(() => undefined) : undefined
      const nvAsk = isNv() ? takeNvMode() : undefined
      if (nvAsk && !(await setNvMode($, nvAsk).catch(() => false))) return { text: nvAsk === 'rtx' ? 'RTX is already on.' : 'Already on the keynote.' }
      if (shared !== undefined) {
        await update($, bandTick, () => at)
        await update($, paneTick, () => at)
        return { text: shared }
      }
      if (isBoys()) return { text: await boysReplay($, name) }
      const own = playsOf(SKIN.id)
      if (own.length && !isInv()) return { text: `Play which? ${SKIN.name} has ${own.length}: ${own.map(p => p.name).join(', ')}` }
      return { text: await invReplay($, name) }
    }
    // Billing: how to pay with API credits instead of the plan, in four steps (nothing is edited).
    if (/^billing$/i.test((e.args ?? '').trim())) {
      await refreshBilling($).catch(() => undefined)
      const b = await read($, billing)
      return { text: [guideText($.plugin.root, b.mode), '', keyStatus(b), 'Typing it in your own terminal instead: ' + terminalAlternative()].join('\n') }
    }
    // `/missioncontrol` and `/missioncontrol open` open the panel, or bring it forward
    // from behind another tab, without toggling it. Anything else gets the usage line.
    const verb = (e.args ?? '').trim()
    // Release: the person lets go of running agents that went silent, so the job can finish.
    if (verb.toLowerCase() === 'release') {
      const at = await $.clock.now()
      const all = await read($, agents)
      const quiet = all.filter(a => a.status === 'running' && at - heardAt(a, all, at) >= STUCK_MS)
      // Background tasks too: one with no new status for as long is let go (still
      // listed, marked released) so it stops holding the job.
      const bgNow = await read($, background)
      const quietBg = bgBlocking(bgNow).filter(t => at - (t.seenAt ?? bgNow.at) >= STUCK_MS)
      if (!quiet.length && !quietBg.length) return { text: 'No quiet agents to release: everything still running has reported in the last 2 minutes.' }
      const ids = new Set(quiet.map(a => a.id))
      // Let go by the person: stopped, not failed, so the job is not marked an error.
      if (ids.size) await update($, agents, l => l.map(a => (ids.has(a.id) ? { ...a, status: 'stopped', endedAt: at, isStuck: false, activity: 'released: no word back' } : a)))
      const bgIds = new Set(quietBg.map(t => t.id))
      if (bgIds.size) await update($, background, b => ({ ...b, tasks: b.tasks.map(t => (bgIds.has(t.id) ? { ...t, released: true } : t)) }))
      await finishIfIdle($).catch(() => undefined)
      const said = [
        quiet.length ? `Released ${quiet.length} quiet agent${quiet.length === 1 ? '' : 's'}: ${quiet.map(a => clip(a.description || a.type, 30)).join(', ')}.` : '',
        quietBg.length ? `Released ${quietBg.length} background task${quietBg.length === 1 ? '' : 's'}: ${quietBg.map(bgName).join(', ')}.` : '',
      ]
      return { text: said.filter(Boolean).join(' ') }
    }
    if (verb !== '' && verb.toLowerCase() !== 'open') return { text: `Unknown option "${verb}". Use /missioncontrol, /missioncontrol open, /missioncontrol release, /missioncontrol oneshot <on|off|ask>, /missioncontrol billing or /missioncontrol currency <code> [rate per US dollar].` }
    const at = await $.clock.now()
    await update($, now, () => at)
    const shown = await showPane($, PANE, SKIN.tabs.mission)
    return { text: shown.isPlaced ? tr().opened : `Mission Control is open but not shown: ${shown.reason}` }
  })

  on('tool.call', { tool: TOOL }, async ($, e) => {
    // The flow is the main session's: a call from a worker's loop carries its agentId
    // and changes nothing, or any subagent could rename, finish or reset the flow.
    if (e.agentId) return { result: 'ignored: only the main session reports the flow' }
    const input = e as unknown as ProgressInput
    // A new title keeps the request's agents: a scout that finished before the plan
    // was reported is still part of this job, its tokens and cost too.
    const next = await update($, flow, p => merge(p, input))
    await notePlanBudget($, next)
    if (next && input.tasks?.length) await autoOpen($, next.title)
    return { result: `ok: ${label(next ?? blank())}` }
  })

  // A worker's own progress: the call runs in the worker's loop, so agentId names it.
  on('tool.call', { tool: STEP_TOOL }, async ($, e) => {
    const input = e as unknown as { done?: number; total?: number; note?: string }
    const agentId = e.agentId
    if (!agentId) return { result: 'ignored: only subagents report steps' }
    let matched = false
    await update($, agents, list =>
      list.map(a => {
        if (a.agentId !== agentId) return a
        matched = true
        const total = Math.max(0, Math.round(input.total ?? a.stepTotal ?? 0))
        const done = Math.max(0, Math.round(input.done ?? a.stepDone ?? 0))
        return { ...a, stepTotal: total, stepDone: total ? Math.min(total, done) : done, stepNote: input.note?.trim() || undefined }
      }),
    )
    return { result: matched ? 'ok' : `ignored: no panel row for agent ${agentId}` }
  })

  // What everyone is doing right now, from each tool call: the live activity line,
  // and the heartbeat the stuck alarm reads. Never in the way of the call itself.
  on('tool.call', async ($, e, next) => {
    const tracking = trackTool($, e)
    // The Boys: the call's clock (a call over 60 s is the PREMIERE FACE), and whether a Write makes a new file (E19).
    const tbTool = isBoys() && !e.agentId ? String((e as { tool?: string }).tool ?? 'A tool') : ''
    const tbId = `${(e as { tool_use_id?: string }).tool_use_id ?? ''}|${tbTool}|${Math.random()}`
    const tbPath = tbTool === 'Write' ? String((e as { file_path?: string }).file_path ?? '') : ''
    const tbNew = tbPath ? !(await $.fs.exists(tbPath).catch(() => true)) : false
    if (tbTool) tbToolStart(tbId, await $.clock.now().catch(() => Date.now()))
    // NVIDIA phase 2A: the same moments for its event eggs (the oven after 90 s, a new file, a refused tool and its later success).
    const nvTool = isNv() && !e.agentId ? String((e as { tool?: string }).tool ?? 'A tool') : ''
    const nvId = `${(e as { tool_use_id?: string }).tool_use_id ?? ''}|nv|${Math.random()}`
    const nvPath = nvTool === 'Write' ? String((e as { file_path?: string }).file_path ?? '') : ''
    const nvNew = nvPath ? !(await $.fs.exists(nvPath).catch(() => true)) : false
    if (nvTool) nvToolStart(nvId, nvTool, await $.clock.now().catch(() => Date.now()))
    try {
      const [result] = await Promise.all([next(e), tracking])
      if (nvTool) await nvAfterTool($, nvTool, result, nvNew, nvPath).catch(() => undefined)
      if (tbTool) {
        await boysSpin($, tbTool, result).catch(() => undefined)
        const r = result as { isError?: boolean; deny?: unknown } | null
        const ok = !(r && typeof r === 'object' && (r.isError === true || r.deny !== undefined))
        const at = await $.clock.now().catch(() => Date.now())
        const evs = ok && tbTool === 'ExitPlanMode' ? boysEvent('plan', { at, mode: boysWorn(), tool: tbTool }) : ok && tbNew ? boysEvent('new-file', { at, mode: boysWorn(), tool: tbTool, text: tbPath }) : []
        for (const t of evs) tbToast($, t)
      }
      return result
    } finally {
      if (tbTool) tbToolEnd(tbId)
      if (nvTool) nvToolEnd(nvId)
      if (e.agentId) await tracking.then(() => endTool($, e.agentId as string))
    }
  })

  // Machine Guard's heavy-command lock: one type check, test run or build at a time across the
  // main loop and every sub-agent. A second waits for the first (up to 5 minutes), then is refused;
  // a new one is also refused while Claude is over its RAM limit. A command run in the background
  // returns at once, so its lock is released at once: only its start is serialised, not its run.
  // Anything that is not heavy goes straight through. Registered after the activity tracker, so a
  // command waiting for the lock still shows as running (not as a quiet agent).
  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    const input = e as unknown as { command?: string; tool_use_id?: string; run_in_background?: boolean }
    const label = heavyCommand(input.command)
    if (!label) return next(e)
    const owner = `${input.tool_use_id ?? 'call'}:${e.agentId ?? 'main'}:${await $.clock.now()}`
    const stoppedBefore = mgKillSeq
    try {
      const deny = await takeHeavy($, owner, label, next.signal)
      if (deny) return { deny }
      if (input.run_in_background === true) mgNoLearnUntil = (await $.clock.now()) + LOCK_STALE_MS
      const done = await next(e)
      // The kill switch stopped a process while this ran: the model reads why, so it does not just run it again.
      return mgKillSeq !== stoppedBefore && 'result' in done ? { ...done, context: [...(done.context ?? []), killContext(label)] } : done
    } finally {
      await releaseHeavy($, owner)
    }
  })

  // Better Call Saul: a few toasts from how Bash commands end (a test that fails twice, a force push, a clean lint after a failure).
  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    if (!isBcs()) return next(e)
    const kind = cmdKind(String((e as unknown as { command?: string }).command ?? ''))
    const res = await next(e)
    if (!kind) return res
    try {
      const { toast, state } = bashToast(kind, kind === 'force' ? false : resultFailed(res), BCS_BASH)
      BCS_BASH = state
      const now = await $.clock.now()
      if (toast) bcsToast($, toast, now)
      // Three failed test runs in a row: the bar hearing (once a day; never over an egg already playing).
      if (hearingAfterFails(state.testFails, BCS_FAILS_DAY, now) && !(BCS_FX && now < BCS_FX.at + 9_000)) {
        BCS_FAILS_DAY = bcsDayOf(now)
        BCS_FX = { kind: 'chicanery', at: now }
        await update($, bandTick, () => now)
        await update($, paneTick, () => now)
      }
    } catch {
      // A garnish only.
    }
    return res
  })

  // The Boys: a test command lights the 7SPN scoreboard and moves the APPROVAL by its pass rate (a failure hijacks the VNN crawl
  // with BREAKING); a force push breaks news too. A garnish only: never in the way of the call.
  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    if (!isBoys()) return next(e)
    const input = e as unknown as { command?: string; run_in_background?: boolean }
    const said = cmdKind(String(input.command ?? ''))
    // A run sent to the background answers "started" here and reports later: no scoreboard and no verdict from it.
    const kind = said !== 'force' && input.run_in_background === true ? null : said
    if (kind === 'test') boysEvent('test-start', { at: await $.clock.now().catch(() => Date.now()), mode: boysWorn() })
    // A run that never comes back (cancelled, aborted) leaves no LIVE scoreboard behind.
    const res = await next(e).catch((err: unknown) => {
      if (kind === 'test') tbScoreStop()
      throw err
    })
    if (!kind) return res
    // A denied run never ran: nothing to judge.
    if ((res as { deny?: unknown } | null)?.deny !== undefined) {
      if (kind === 'test') tbScoreStop()
      return res
    }
    if (kind === 'lint') {
      // E21: a lint or type check that passes after one failed.
      const bad = resultFailed(res)
      if (!bad && TB_LINT_FAILED) for (const t of boysEvent('lint-fixed', { at: await $.clock.now().catch(() => Date.now()), mode: boysWorn() })) tbToast($, t)
      TB_LINT_FAILED = bad
      return res
    }
    try {
      const at = await $.clock.now().catch(() => Date.now())
      const mode = boysWorn()
      let toasts: string[] = []
      if (kind === 'force') toasts = boysEvent('force-push', { at, mode })
      else {
        const r = res as { result?: unknown; isError?: boolean; is_error?: boolean; error?: unknown }
        const text = typeof r?.result === 'string' ? r.result : JSON.stringify(r?.result ?? '')
        const n = parseCounts(text)
        // The runner's own counts decide when it printed some ("42 passed, 0 errors" is green), with the error flag; else the text.
        const flagged = r?.isError === true || r?.is_error === true || Boolean(r?.error)
        const failed = n && n.pass + n.fail > 0 ? n.fail > 0 || flagged : resultFailed(res)
        toasts = boysEvent(failed ? 'test-fail' : 'test-pass', { at, mode, pass: n?.pass ?? 0, fail: n?.fail ?? (failed ? 1 : 0) })
      }
      for (const t of toasts) tbToast($, t)
      await update($, bandTick, () => at)
    } catch {
      // A garnish only.
    }
    return res
  })
  // NVIDIA phase 2A: a test run (BENCHMARK, then RTX OFF / RTX ON), a lint fixed, a git push (CLEARED CUSTOMS) or a force push.
  on('tool.call', { tool: 'Bash' }, async ($, e, next) => {
    if (!isNv()) return next(e)
    const input = e as unknown as { command?: string; run_in_background?: boolean }
    const said = nvCmd(String(input.command ?? ''))
    const kind = said !== 'force' && said !== 'push' && input.run_in_background === true ? undefined : said
    if (kind === 'test') await nvSay($, 'test-start').catch(() => undefined)
    const res = await next(e)
    if (!kind || (res as { deny?: unknown } | null)?.deny !== undefined) return res
    try {
      if (kind === 'lint') { if (nvLint(resultFailed(res))) await nvSay($, 'lint-fixed') }
      else if (kind === 'push' || kind === 'force') { if (!resultFailed(res)) await nvSay($, kind === 'force' ? 'force-push' : 'push') }
      else {
        const r = res as { result?: unknown; isError?: boolean; is_error?: boolean; error?: unknown }
        const n = parseCounts(typeof r?.result === 'string' ? r.result : JSON.stringify(r?.result ?? ''))
        const flagged = r?.isError === true || r?.is_error === true || Boolean(r?.error)
        const failed = n && n.pass + n.fail > 0 ? n.fail > 0 || flagged : resultFailed(res)
        await nvSay($, failed ? 'test-fail' : 'test-clean', { n: n?.fail ?? 0 })
      }
    } catch {
      // a garnish only
    }
    return res
  })
  // The manager's task list, followed as the plan tool is called; wrap-up closes it.
  on('tool.call', { tool: PLAN_TOOL }, async ($, e, next) => {
    // Never in the way: a failure here must not block the plan tool itself.
    if (!e.agentId) {
      const completed = (plan: PlanStep[] | undefined) => (plan ?? []).filter(st => st.status === 'completed').length
      let isStep = false
      await update($, manager, prev => {
        const plan = applyPlan(prev.plan ?? [], e as unknown as PlanInput)
        isStep = completed(plan) > completed(prev.plan)
        return { ...prev, plan }
      }).catch(() => undefined)
      if (isStep && cyberOf()) void play($, `${ADDON}/assets/step.wav`)
    }
    return next(e)
  })
  on('tool.call', { tool: WRAP_TOOL }, async ($, e, next) => {
    if (!e.agentId) await update($, manager, prev => ({ ...prev, plan: (prev.plan ?? []).map(st => ({ ...st, status: 'completed' as const })) })).catch(() => undefined)
    return next(e)
  })

  // Staffing brain: the Agent call is where its effort is seen. The pick is made here, set on
  // the call (model and effort), and kept for the spawn. Off: the call goes through untouched.
  on('tool.call', { tool: 'Agent' }, async ($, e, next) => {
    const call = e as unknown as { model?: string; effort?: string; description?: string; subagent_type?: string; tool_use_id?: string }
    const type = String(call.subagent_type ?? 'general-purpose')
    if (!brainOn || type === 'fork') return next(e)
    const description = String(call.description ?? '')
    const given = { model: call.model, effort: call.effort }
    const pick = await brainFor($, { model: given.model, effort: given.effort, type, description }).catch(() => undefined)
    if (!pick) return next(e)
    for (const k of brainKey(call.tool_use_id, description)) brainPicks.set(k, { pick, given })
    // The tool takes an alias; a full id the Manager gave and kept stays as it was.
    const alias = pick.model && familyOf(pick.model) === pick.model ? pick.model : undefined
    const was = given.model ?? workerModel(type)
    const model = alias && alias !== was ? alias : undefined
    const effort = pick.effort && pick.effort !== given.effort ? pick.effort : undefined
    return next(model || effort ? ({ ...e, ...(model ? { model } : {}), ...(effort ? { effort } : {}) } as typeof e) : e)
  })

  // Safety net: mc-* launches move the faint layer even if the main session forgets to report.
  on('tool.call', { tool: 'Agent' }, async ($, e, next) => {
    const type = String(e.subagent_type ?? '')
    if (!isWorker(type)) return next(e)

    await update($, flow, prev => {
      const base = prev && !prev.isFinished ? { ...blank(), ...prev } : blank()
      return { ...base, running: base.running + 1, phase: base.phase === 'plan' ? 'delegate' : base.phase }
    })
    try {
      return await next(e)
    } finally {
      await update($, flow, prev => (prev ? { ...prev, running: Math.max(0, prev.running - 1) } : prev))
    }
  })

  on('agent.spawn', async ($, e, next) => {
    // Machine Guard: refuse a NEW sub-agent when the crew is full or RAM is short, before anything else
    // counts it. A resumed agent is no new one. A guard that throws lets the agent start.
    const gate: { deny?: string; at?: number } = e.resume ? {} : await guardSpawn($).catch(() => ({}))
    if (gate.deny) return { deny: gate.deny }
    const isUnbriefed = isWorker(e.subagentType) && !e.prompt.includes(STEP_TOOL)
    const briefed = isUnbriefed ? { ...e, prompt: e.prompt + STEP_BRIEF } : e
    // Autopilot: read-only explorers go to Haiku, unless a model was chosen for them.
    const w = await read($, watch)
    const isReadOnly = e.subagentType === 'Explore'
    // While the Staffing brain is on it owns model and effort; Autopilot and Smart staffing are its last fill-in (brainFor).
    const piloted = !brainOn && w.autopilot && isReadOnly && !e.model ? { ...briefed, model: 'haiku' } : briefed
    if (piloted !== briefed) appToast($, `Token Manager: "${clip(e.description, 30)}" runs on Haiku`)
    const staff = !brainOn && smartStaffing && !e.model && !isWorker(e.subagentType) && piloted === briefed ? staffFor(e.subagentType, e.description) : null
    // Ultra: a role with a rule gets a deep-check brief and max effort from its first request.
    const ultraRule = matchUltra(ultraRules, e.subagentType, e.description)
    // Manager mode: the plan's task with this description may carry the Manager's `ultra: true`.
    // Matched as the panel matches runs to tasks. The person's ⚡ button still beats it later.
    const plan = ultraBy === 'manager' && !ultraRule ? await read($, flow) : null
    const livePlan = plan && !plan.isFinished ? plan : null
    // Staffing brain: the pick the Agent call made (it saw the call's effort), else one made
    // here (a plugin's or a workflow's spawn). Never for a resumed agent or a fork, which inherits.
    const useBrain = brainOn && !e.resume && !e.fork
    // A kept pick is this spawn's only if the model came through as the call had it, or as the pick set it.
    const took = useBrain ? takeBrainPick(e.tool_use_id, e.description) : undefined
    const kept = took && (e.model === took.given.model || e.model === took.pick.model) ? took : undefined
    const given = kept?.given ?? { model: e.model }
    const pick = useBrain ? (kept?.pick ?? (await brainFor($, { model: e.model, type: e.subagentType, description: e.description }).catch(() => undefined))) : undefined
    const was = given.model ?? workerModel(e.subagentType)
    const brainModel = pick?.model && pick.model !== was ? pick.model : undefined
    const isBrainChange = Boolean(brainModel) || Boolean(pick?.effort && pick.effort !== given.effort)
    const routed0 = brainModel ? { ...piloted, model: brainModel } : staff?.model ? { ...piloted, model: staff.model } : piloted
    const byManager = managerPicks(ultraBy, planTaskFor(livePlan, e.description))
    const isUltraSpawn = Boolean(ultraRule) || byManager
    const routed = isUltraSpawn ? { ...routed0, prompt: withUltraBrief(routed0.prompt) } : routed0
    const started = await next(routed).finally(() => releaseSpawn(gate.at))
    // A workflow's agent is not in $.agent.list(): Machine Guard counts it from here.
    if (e.workflow && started.agentId && started.deny === undefined) mgWorkflow.set(started.agentId, gate.at ?? 0)
    if (started.deny !== undefined) return started
    if (!e.resume) bcsToast($, 'agent', await $.clock.now())
    if (!e.resume && isBoys()) for (const t of boysEvent('agent-spawn', { at: await $.clock.now().catch(() => Date.now()), mode: boysWorn() })) tbToast($, t)
    if (!e.resume && isNv()) {
      const at = await $.clock.now().catch(() => Date.now())
      nvFx('spawn', at)
      for (const t of nvEvent('agent-spawn', { at, mode: NV_MODE.mode })) $.ui.toast(t)
    }
    rememberTask(started.agentId, { prompt: e.prompt, description: e.description, subagentType: e.subagentType })
    if (isUltraSpawn && started.agentId) {
      ultraFlag.set(started.agentId, true)
      if (byManager && livePlan) {
        // Once per job: how many of the plan's tasks the Manager put on Ultra.
        if (ultraToastFor !== livePlan.title) {
          ultraToastFor = livePlan.title
          appToast($, ultraPlanToast(livePlan.tasks))
        }
      } else appToast($, `⚡ Ultra: "${clip(e.description, 30)}" runs at max effort with a deep check`)
    }
    if (pick && started.agentId) {
      // Its effort rides every request (turn.step); the person's ⚡ and an Ultra rule still beat it.
      if (pick.effort) staffEffort.set(started.agentId, pick.effort)
      if (brainModel) {
        // Counted as for staffing: the requests priced at the model the call (or the session) would have used, less the one it ran on.
        const base = was ? baselineModel(was, FAMILY_LATEST) : (await read($, env)).model || (await read($, session)).model
        if (base) staffBaseline.set(started.agentId, base)
      }
      if (isBrainChange) {
        brainCount += 1
        appToast($, brainNote(clip(e.description, 30), pick))
      }
    }
    if (staff && started.agentId) {
      staffEffort.set(started.agentId, staff.effort)
      const base = (await read($, env)).model || (await read($, session)).model
      if (staff.model && base) staffBaseline.set(started.agentId, base)
      appToast($, `Staffing: "${clip(e.description, 30)}" is ${staff.why}: ${staff.model ? `${staff.model[0]?.toUpperCase()}${staff.model.slice(1)}` : 'session model'} · ${staff.effort} effort`)
    }

    const at = await $.clock.now()
    const boss = await read($, manager)
    let isNew = false
    let isRetry = false
    // A resumed agent (SendMessage, a teammate woken) is the same row going back to
    // work: its tokens, cost, clock and round kept, and no new agent counted.
    const resumed = e.resume?.agentId
    await update($, agents, list => {
      const was = resumed ? list.find(a => a.agentId === resumed || a.id === resumed) : undefined
      if (was) {
        isNew = false
        return list.map(a => (a === was ? { ...a, status: 'running' as const, endedAt: undefined, heldAt: undefined, isStuck: false, toolsInFlight: 0, lastProgressAt: at } : a))
      }
      // A retry is the same task tried again in this job after an earlier try ended:
      // a workflow's parallel workers and repeats from other prompts are none.
      const since = boss.startedAt ? boss.startedAt - 1000 : 0
      const tries = e.workflow || !e.description ? [] : list.filter(a => a.startedAt >= since && a.status !== 'running' && norm(a.description) === norm(e.description))
      const round = 1 + tries.length
      isNew = !list.some(a => a.id === (started.agentId ?? e.tool_use_id))
      isRetry = round > 1
      const run: AgentRun = {
        id: started.agentId ?? e.tool_use_id,
        agentId: started.agentId,
        type: e.subagentType,
        description: e.description,
        model: started.model,
        status: 'running',
        startedAt: at,
        contextTokens: 0,
        contextMax: windowOf(started.model),
        tokens: 0,
        costUsd: 0,
        steps: 0,
        round,
        parentAgentId: e.parentAgentId,
        ...(isUltraSpawn ? { isUltra: true } : {}),
        ...(byManager ? { isUltraByManager: true } : {}),
        ...(pick?.effort ? { effort: pick.effort } : {}),
        ...(pick?.why ? { why: pick.why } : {}),
        // Its end queues a report the main loop answers in a turn of its own (one an
        // agent started reports to that agent, a workflow's to its script).
        ...(e.background && !e.workflow && !e.parentAgentId ? { isBackground: true } : {}),
      }
      return [...list.filter(a => a.id !== run.id), run].slice(-200)
    })
    // Street Cred counts each agent that really started once; a retry of the same job earns no XP.
    if (isNew) await bumpCred($, c => ({ ...c, agents: c.agents + 1, xp: c.xp + (isRetry ? 0 : 2) })).catch(() => false)
    await update($, now, () => at)
    if (isNew) await bumpToday($, { agents: 1 })
    if (isWorker(e.subagentType)) {
      const f = await read($, flow)
      await autoOpen($, f && !f.isFinished ? f.title : 'mission-control')
    } else if (options.autoOpen === 'any') {
      await autoOpen($, 'any-agent')
    }
    return started
  })

  // Each model request of a subagent: live context, tokens and cost.
  on('turn.start', async ($, e, next) => {
    // Keep-Warm's own refresh is no turn of the session's: nothing to count.
    if (!e.agentId && (e.text ?? '').startsWith(WARM_TAG)) {
      warmTurns.add(e.turnId)
      return next(e)
    }
    if (!e.agentId) {
      // A prompt: the refreshes count again from zero. One that finds the cache the
      // refreshes kept warm is what they saved.
      const promptAt = await $.clock.now()
      const cacheUntil = (await read($, session)).cacheUntil
      const gain = warmPendingUsd > 0 && cacheUntil !== null && promptAt < cacheUntil ? warmPendingUsd : 0
      warmPendingUsd = 0
      await update($, watch, prev => ({ ...prev, warm: { ...(prev.warm ?? BLANK_WARM), idle: 0, busy: 0, halted: '', savedUsd: (prev.warm ?? BLANK_WARM).savedUsd + gain } }))
      const total = (await $.session.usage().catch(() => null))?.cost?.usd ?? (await read($, env)).costUsd
      await update($, session, prev => ({ ...prev, turn: prev.turn + 1, costAtStart: total, isBusy: true }))
      // A slash command's turn is its job; any other main turn is the manager at work.
      if (pendingCommand) {
        const task = pendingCommand
        pendingCommand = ''
        await startJob($, task).catch(() => undefined)
      } else await mainAtWork($).catch(() => undefined)
    }
    return next(e)
  })

  on('turn.step', async function* ($, e, next) {
    if (warmTurns.has(e.turnId)) return yield* next(e)
    // A staffed agent asks for the effort its job was given (where the model takes one).
    const staffed = e.agentId ? staffEffort.get(e.agentId) : undefined
    // Order: the person's ⚡ button > an Ultra rule > the Staffing brain (or Smart staffing) > the engine's own.
    const ultra = e.agentId ? isUltraAgent(ultraExplicit.get(e.agentId), ultraFlag.get(e.agentId) === true) : false
    const wanted = resolveEffort(e.effort, staffed, ultra)
    // Timed from the response's first chunk, so the wait for the first token is left out.
    const stream = next(wanted !== e.effort ? { ...e, effort: wanted as typeof e.effort } : e)
    let firstAt: number | null = null
    let stampedAt = 0
    let step = await stream.next()
    while (!step.done) {
      const chunkAt = await $.clock.now()
      if (firstAt === null) firstAt = chunkAt
      // An agent streaming one long response is at work: a sign of life every 10 s.
      if (e.agentId && chunkAt - stampedAt >= 10_000) {
        stampedAt = chunkAt
        const id = e.agentId
        // Each stamp redraws the crew, and a fresh one is not drawn: stamp only once the
        // last sign of life is half a minute old, well inside the alarm's two minutes.
        const run = (await read($, agents).catch(() => [] as AgentRun[])).find(a => a.agentId === id)
        if (run && (run.isStuck || chunkAt - lastSeen(run) >= STAMP_STALE_MS))
          await update($, agents, list => (list.some(a => a.agentId === id) ? list.map(a => (a.agentId === id ? { ...a, lastProgressAt: chunkAt, isStuck: false } : a)) : list)).catch(() => undefined)
      }
      yield step.value
      step = await stream.next()
    }
    const result = step.value
    const agentId = e.agentId
    if (!agentId && firstAt !== null && result.usage) {
      const out = result.usage.output_tokens || 0
      const seconds = ((await $.clock.now()) - firstAt) / 1000
      const speed = out / seconds
      if (out >= SPEED_MIN_TOKENS && seconds >= SPEED_MIN_SECONDS && speed <= 1000) await update($, session, prev => ({ ...prev, speed: Math.round(speed) }))
    }
    const usage = result.usage
    if (usage) {
      const burned =
        (usage.input_tokens || 0) + (usage.output_tokens || 0) + (usage.cache_read_input_tokens || 0) + (usage.cache_creation_input_tokens || 0)
      const stepAt = await $.clock.now()
      const prompt = (usage.input_tokens || 0) + (usage.cache_read_input_tokens || 0) + (usage.cache_creation_input_tokens || 0)
      await update($, watch, prev => ({
        ...prev,
        burn: [...prev.burn.filter(b => b.at > stepAt - BURN_WINDOW), { at: stepAt, n: burned }].slice(-400),
        cacheRead: prev.cacheRead + (usage.cache_read_input_tokens || 0),
        promptAll: prev.promptAll + prompt,
      }))
      await bumpToday($, { tokens: burned })
      const model = usage.model || e.model
      if (burned && model) {
        await update($, env, prev => ({ ...prev, modelTokens: { ...(prev.modelTokens ?? {}), [model]: ((prev.modelTokens ?? {})[model] ?? 0) + burned } }))
        await update($, allTime, prev => ({ since: prev.since || new Date(stepAt).toISOString(), models: { ...prev.models, [model]: (prev.models[model] ?? 0) + burned } }))
      }
      const base = agentId ? staffBaseline.get(agentId) : undefined
      if (base && model) {
        const usd = costOf(base, usage, true) - costOf(model, usage, true)
        staffSaved = { session: staffSaved.session + usd, total: staffSaved.total + usd }
      }
    }
    if (!agentId) {
      if (usage) {
        const promptTokens = (usage.input_tokens || 0) + (usage.cache_read_input_tokens || 0) + (usage.cache_creation_input_tokens || 0)
        const model = usage.model || e.model
        if (promptTokens && model) await update($, session, prev => ({ ...prev, promptTokens, model }))
      }
      await refreshEnv($)
      const egg = eggOf()
      const ctx = (await read($, env)).contextPct
      if (ctx >= 90 && !(await read($, cred)).chromed) await bumpCred($, c => (c.chromed ? c : { ...c, chromed: true, xp: c.xp + 20 })).catch(() => false)
      if (ctx < 90) sirenPlayed = false
      else if (cyberOf() && ctx >= 95 && !sirenPlayed) {
        sirenPlayed = true
        void play($, `${ADDON}/assets/maxtac.wav`)
        // On 2077 the raid itself rolls in with the siren (at most once per 30 min; cyber-fights.ts).
        if (cyberOf() === 'runners') {
          const now = await $.clock.now().catch(() => Date.now())
          if (maxtacClimb(now)) await update($, bandTick, () => now)
        }
      }
      if (ctx < 80) psyWarned = false
      else if (egg && ctx >= 85 && !psyWarned) {
        psyWarned = true
        $.ui.toast(themeOf() ? (themeOf() as ThemeEggs).warning(ctx) : `⚠ Cyberpsychosis risk: context ${ctx}%. Take your immunosuppressants: /compact`)
      }
      if (typeof e.effort === 'string') {
        const effort = e.effort
        if ((await read($, env)).effort !== effort) await update($, env, prev => ({ ...prev, effort }))
      }
      return result
    }
    // A sub-agent's spend moves the session's cost, budget and limits too.
    await refreshEnv($)
    if (!usage) return result

    const model = usage.model || e.model
    const seenAt = await $.clock.now()
    await update($, agents, list =>
      list.map((a): AgentRun =>
        a.agentId !== agentId
          ? a
          : {
              ...a,
              model,
              effort: typeof wanted === 'string' ? wanted : a.effort,
              status: 'running',
              endedAt: undefined,
              heldAt: undefined,
              contextTokens:
                (usage.input_tokens || 0) +
                (usage.cache_read_input_tokens || 0) +
                (usage.cache_creation_input_tokens || 0) +
                (usage.output_tokens || 0),
              contextMax: windowOf(model),
              tokens:
                a.tokens +
                (usage.input_tokens || 0) +
                (usage.output_tokens || 0) +
                (usage.cache_read_input_tokens || 0) +
                (usage.cache_creation_input_tokens || 0),
              costUsd: a.costUsd + costOf(model, usage, true),
              steps: a.steps + 1,
              lastProgressAt: seenAt,
              isStuck: false,
            },
      ),
    )
    return result
  })

  on('turn.complete', async ($, e, next) => {
    if (warmTurns.delete(e.turnId)) return next(e)
    const agentId = e.agentId
    if (!agentId) {
      const doneAt = await $.clock.now()
      await update($, session, prev => ({ ...prev, cacheUntil: doneAt + CACHE_TTL_MS, cacheLeft: CACHE_TTL_MS / 1000, isBusy: false, warned: 0 }))
      void suggestSaving($, doneAt).catch(() => undefined)
    }
    if (agentId) {
      const at = await $.clock.now()
      // A turn's answer is not the agent's end while the engine keeps its loop: it waits on
      // work of its own (a background shell, an agent it started) and wakes for another
      // turn, or it is still settling this one. It runs on at its share; the tick ends it
      // once the engine lets it go. Not listed (a workflow's agent), or no list: it ends here.
      const isHeld = e.reason === 'answer' && isLoopLive(await agentLoops($), agentId)
      let reported = false
      await update($, agents, list =>
        list.map((a): AgentRun => {
          if (a.agentId !== agentId) return a
          // A run whose steps went unseen still gets the turn's own sum.
          const fallback = a.steps === 0 && e.usage
          if (!isHeld && a.isBackground && a.status === 'running') reported = true
          const ended: AgentRun = {
            ...a,
            // Esc ends it stopped (neutral); an API error or a refusal, failed.
            status: e.reason === 'answer' ? 'done' : e.reason === 'aborted' ? 'stopped' : 'failed',
            endedAt: at,
            heldAt: undefined,
            isStuck: false,
            toolsInFlight: 0,
            ...(fallback && e.usage
              ? {
                  model: e.usage.model || a.model,
                  tokens:
                    e.usage.input_tokens +
                    e.usage.output_tokens +
                    e.usage.cache_read_input_tokens +
                    e.usage.cache_creation_input_tokens,
                  costUsd: costOf(e.usage.model || a.model, e.usage, false),
                }
              : {}),
          }
          return isHeld ? { ...ended, status: 'running', endedAt: undefined, heldAt: at, lastProgressAt: at } : ended
        }),
      )
      if (!isHeld) await agentEnded($, agentId, at, e.reason === 'answer')
      // A background agent's report now waits on the main loop: not done until answered.
      if (reported && (await read($, manager)).task) await update($, manager, prev => (prev.doneAt ? prev : { ...prev, reportDue: at }))
      await update($, now, () => at)
    }
    const done = await next(e)
    if (!agentId) {
      await refreshEnv($)
      // Esc ends the job stopped; an API error or a refusal, in error. Never cheered.
      const outcome = e.reason === 'aborted' ? 'stopped' : e.reason === 'error' || e.reason === 'refusal' ? 'error' : undefined
      await update($, manager, prev => ({ ...prev, isWorking: false, activity: '', ...(outcome && prev.task && !prev.doneAt ? { outcome: prev.outcome ?? outcome } : {}) }))
    }
    // Saved at every end, a sub-agent's too: its tokens are no less spent.
    await saveTotals($)
    await finishIfIdle($).catch(() => undefined)
    // The session's own transcript grew: the spend ledger catches up, once a minute at most.
    if (!agentId && isRescanDue(await $.clock.now().catch(() => 0))) void (async () => readSpend($, spendIo, await spendDirs($), false))().catch(() => undefined)
    return done
  })

  // The session ends (an exit, a /clear, a signal): today's share is saved first. A
  // /clear (or an in-process resume) goes on as another conversation: start clean.
  on('session.end', async ($, e, next) => {
    await saveTotals($)
    await forgetSession($)
    if (e.reason === 'clear' || e.reason === 'resume') {
      pendingCommand = ''
      await update($, session, () => ({ ...BLANK_SESSION, costAtStart: 0 }))
      await update($, manager, () => BLANK_MANAGER)
      await update($, agents, () => [])
      await update($, flow, () => null)
      await update($, timeline, () => [])
      await update($, bdPick, () => -1)
    }
    return next(e)
  })

  // The engine says the usage moved (a sub-agent's spend, a limit window): read it now.
  // A busy crew pushes one after each request, right after the step that already read
  // it: a push within a second of the last reading waits for the tick's (one a second).
  on('session.measure', async ($, e, next) => {
    const measured = await next(e)
    const at = await $.clock.now().catch(() => Infinity)
    const since = at - envReadAt
    if (since >= 0 && since < ENV_EVERY_MS) isEnvStale = true
    else await refreshEnv($)
    return measured
  })

  // Only these two hooks list the background work. Observers: they note the lists,
  // finish a job the last task held open, and hand the event on untouched. A hook
  // that throws or overruns anyway is caught and the stop passed on as it came.
  on('classic.Stop', async ($, e, next) => {
    await noteBackground($, e).catch(() => undefined)
    await finishIfIdle($).catch(() => undefined)
    return next(e)
  }).catch(($, e, next) => next(e))
  on('classic.SubagentStop', async ($, e, next) => {
    // The subagent that is stopping may still be listed as running: leave it out.
    await noteBackground($, e, e.agent_id).catch(() => undefined)
    await finishIfIdle($).catch(() => undefined)
    return next(e)
  }).catch(($, e, next) => next(e))

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    await useSkin($)
    const s = tr()
    const ui = $.ui.resolve(e)
    const { Box, Text, Button } = ui
    const allAgents = await read($, agents)
    const rawBoss = await read($, manager)
    // The real time, for the reset countdowns and the clearing: `now` only moves while agents run.
    const clockNow = await $.clock.now().catch(() => Math.max(0, ...allAgents.map(a => a.startedAt)))
    const list = visibleCrew(allAgents, rawBoss, clockNow)
    const boss = managerView(rawBoss, clockNow)
    const f = await read($, flow)
    const p: Panel = await read($, panel)
    // The desktop's tick moves only when what the pane draws from the time changes;
    // its clocks tick inside the images. The terminal's text clocks read each second.
    const isPicture = e.surface === 'desktop' && 'Svg' in ui
    const at = isPicture ? ((await read($, paneTick)), clockNow) : Math.max(await read($, now), ...list.map(a => a.startedAt), 0)

    const running = list.filter(a => a.status === 'running').reverse()
    const finished = list.filter(a => a.status !== 'running').reverse()
    const planned = plannedOf(f, list)
    const t = totals(list, at)
    const info = liveEnv(await read($, env), clockNow)
    const rules = await read($, memory)
    const opened = new Set((p.expanded ?? []).filter(id => allAgents.some(a => a.id === id)))
    const shut = new Set((p.collapsed ?? []).filter(id => !opened.has(id)))
    const rows = buildTree(list, p.isDoneCollapsed)
    // On a desktop only the first few running agents get a card; each of the rest
    // gets a slim live row, so a big crew stays listed in full and under the app's
    // size limit. A card that ends hands its place to the next. A running agent the
    // person opened keeps its card over and above those; one the person collapsed
    // keeps its slim row, never a card handed on by that rule.
    // The finished rows kept in a row of their own: the newest few (and any opened, or standing over work
    // still going); the rest are one "+N more finished" chip, so a long session does not grow the pane.
    const recency = new Map(finished.map((a, i) => [a.id, i]))
    const trimDone = (all: TreeRow[], keep: number): TreeRow[] => {
      const units: { id: string; rank: number }[] = []
      let reach = -1
      all.forEach((r, i) => {
        if (i <= reach || r.kind !== 'agent' || !r.folded) return
        const end = all.findIndex((n, j) => j > i && n.depth <= r.depth)
        const under = all.slice(i + 1, end < 0 ? undefined : end)
        if (!under.every(n => n.kind === 'agent' && n.folded)) return
        reach = end < 0 ? all.length : end - 1
        units.push({ id: r.a.id, rank: Math.min(...[r, ...under].map(n => (n.kind === 'agent' ? recency.get(n.a.id) ?? 0 : 0))) })
      })
      const drop = new Set(units.sort((a, b) => a.rank - b.rank).slice(keep).map(u => u.id))
      return drop.size ? withoutRows(all, drop) : all
    }
    const treeWith = (cards: number, keep = DONE_SHOWN): TreeRow[] => {
      const live = rows.flatMap(r => (r.kind === 'agent' && r.a.status === 'running' && !opened.has(r.a.id) ? [r.a.id] : []))
      const slim = new Set(e.surface === 'desktop' ? [...live.filter(id => shut.has(id)), ...live.filter(id => !shut.has(id)).slice(cards)] : [])
      return trimDone(rows.map(r => (r.kind === 'agent' ? { ...r, folded: r.a.status !== 'running' && !opened.has(r.a.id), slim: slim.has(r.a.id) } : r)), keep)
    }
    const tree = treeWith(MAX_CARDS)
    // Finished agents with no row of their own (folded away by the person, or past the newest few): one summary chip stands for them.
    const missingDone = (shown: TreeRow[]): AgentRun[] => {
      const listed = new Set(shown.flatMap(r => (r.kind === 'agent' ? [r.a.id] : [])))
      return finished.filter(a => !listed.has(a.id))
    }
    // Open and Collapse each set what their button says: a second press, or one on a drawing
    // a moment old, never turns it back. A collapse is remembered as one (see `shut`).
    const setOpen = (id: string, isOpen: boolean) =>
      setPaneView($, prev => {
        const open = new Set(prev.expanded ?? [])
        const closed = new Set(prev.collapsed ?? [])
        open.delete(id)
        closed.delete(id)
        ;(isOpen ? open : closed).add(id)
        return { expanded: [...open].slice(-50), collapsed: [...closed].slice(-50) }
      })
    noteTypicalRun(allAgents)
    const steps = workSteps(f, list, boss, clockNow)
    const tw = await read($, watch)
    const every = await read($, allTime)
    const day = todayOn(await read($, today), clockNow)
    const sp = await read($, spend)
    const spent: SpendView = { ...spendCard(sp, { date: day.date, cost: day.costUsd, tokens: day.tokens }, clockNow, s.spend), isReading: sp.status === 'reading' }
    const legends = cleanLegends(await $.store.get('legends').catch(() => []))
    const prefs = await read($, settings)
    // Subscribed for the Token Manager's Plan / API credits wording (BILLING): a key saved or removed, or the guide opened, redraws this pane.
    void (await read($, billing))
    const shotMode = cleanOneShot(prefs.oneShot)
    const shotChip = oneShotChip(shotMode, shotMode === 'on' ? SKIN.colors.done : shotMode === 'off' ? SKIN.colors.accent2 : SKIN.colors.warn, FONT, SKIN.colors.text, textWidth)
    // Only the cyberpunk skins draw these: elsewhere each tool call's replay beat
    // would draw the pane again for nothing.
    const hasEggs = Boolean(eggOf())
    // The skin's own view: its secret badge only when its own secret is found (credFor).
    const streetCred = hasEggs ? credFor(await read($, cred), SKIN.cast) : BLANK_CRED
    const beats = hasEggs ? await read($, timeline) : []
    const pick = hasEggs ? await read($, bdPick) : -1
    const report = tokenReport(info, list, boss, tw, clockNow)
    const org = orgTree(list, boss, clockNow, report.mood)
    const bgList = await read($, background)
    const bg = bgRows(bgList)
    const ago = bgAgo(bgList.at, clockNow)
    // The job in hand is over but background work holds it open: say so, not "Idle".
    const waitingOn = boss.task && !boss.isWorking && !boss.doneAt ? bgBlocking(bgList).length : 0
    const isWorking = running.length > 0 || Boolean((e.props as { isWorking?: boolean }).isWorking)
    // The manager's card says Working while its crew still works, a background agent
    // after the turn too: the same as the band.
    const bossCard: Manager = !boss.isWorking && running.length ? { ...boss, isWorking: true } : boss
    const quietCount = running.filter(isQuiet).length
    // Machine Guard's one line: RAM and the crew while work runs, else what the machine allows.
    // The guard atom is written only when what it draws changes.
    const gd = await read($, guard)
    const guardText = paneLine(gd.limitGb, gd.usedGb, allAgents.filter(a => a.status === 'running').length + gd.others, gd.max, isWorking, gd.sessions)
    // The same pill as the One-shot chip, so the two sit side by side as one status row.
    const guardChip = pillChip(guardText, gd.isTight ? SKIN.colors.alert : SKIN.colors.subtext, FONT, SKIN.colors.text, textWidth)
    // The pane's title says "Agents"; inside, only the flow's own name.
    const title = f && !f.isFinished ? f.title : ''

    const toggleCompact = (
      <Button
        key="compact"
        label={p.isCompact ? s.expand : s.collapse}
        plain
        onPress={() => setPaneView($, () => ({ isCompact: !p.isCompact }))}
      />
    )
    // Settings and billing have a pane of their own (SETTINGS_PANE), so a dropdown there is
    // not redrawn away while this pane updates. One stable button leads to it, in every view.
    // The skin picker sits right under it: one press to a new look, from every view too.
    const settingsLinks = (
      <Box key="settings-links" flexDirection="column" alignItems={isRtl() ? 'flex-end' : undefined}>
        <Button key="open-settings" label="⚙ Settings and billing ▸" plain onPress={() => void showPane($, SETTINGS_PANE, SETTINGS_TITLE)} />
        <Button key="open-skins" label="🎨 Change skin ▸" plain onPress={() => void showPane($, SKINS_PANE, SKIN.tabs.skins)} />
      </Box>
    )
    const toggleDone = (
      <Button
        key="done"
        label={`${p.isDoneCollapsed ? (isRtl() ? '◂' : '▸') : '▾'} ${s.finished} · ${finished.length}`}
        plain
        onPress={() => setPaneView($, () => ({ isDoneCollapsed: !p.isDoneCollapsed }))}
      />
    )
    const isEmpty = list.length === 0 && planned.length === 0
    const summary = `≈${fmtCost(t.cost)}, ${fmtTokens(t.tokens)} ${s.tokensWord}, ${fmtTime(t.time)}`

    if (isPicture && 'Svg' in ui) {
      const { Svg } = ui
      // Each card keeps its source while it reads the same: no new image, no restart.
      notePaneDraw(clockNow)
      const keep = <T,>(tree: T): T => steadyTree(riseTree(switchTree(modeTree(tree, themeOf(), clockNow, info.contextPct, (boss.celebrateUntil ?? 0) > clockNow), clockNow, !(themeOf()?.paneReserve && (isWorking || boss.isWorking))), clockNow), `pane:${e.surface}`, clockNow)
      // Drawn wider than the pane's columns suggest, then shrunk to the pane by the app:
      // the cards fill it edge to edge instead of leaving a dark strip at the right.
      const W = Math.max(240, Math.min(1100, Math.round((e.props.bodyColumns || 40) * 10) - 8))
      // Section labels in the skin's colours; the classic skins keep the app's dim grey.
      const section = (key: string, text: string) =>
        SKIN.dark ? (
          <Box key={key} marginTop={1} marginBottom={1}>
            {SKIN.trim ? (
              <Text color={SKIN.colors.accent} bold>
                <Text color={SKIN.trim.hi}>▍</Text>
                {text}
              </Text>
            ) : (
              <Text color={SKIN.colors.accent} bold>
                {`▍${text}`}
              </Text>
            )}
          </Box>
        ) : (
          <Box key={key} marginTop={1} marginBottom={1}>
            <Text dimColor>{text}</Text>
          </Box>
        )

      // In Hebrew the column hugs the right edge: section heads and buttons right-aligned.
      const align = isRtl() ? 'flex-end' : undefined
      const guardRow = gd.isTight ? (
        <Text key="guard" color={SKIN.colors.alert}>{guardText}</Text>
      ) : SKIN.dark ? (
        <Text key="guard" color={SKIN.colors.subtext}>{guardText}</Text>
      ) : (
        <Text key="guard" dimColor>{guardText}</Text>
      )
      const orgPicture = (source: string) => (
        <Svg
          key="org"
          source={source}
          alt={`Hierarchy: Manager, then ${org.children.map(r => `${r.label} (${r.children.length})`).join(', ') || 'no roles yet'}`}
        />
      )
      // The short view. Forced when the full one is too big for the app to draw: it
      // keeps the crew's picture and offers the ways back to the full view.
      const compactView = (picture?: string) => (
        <Box flexDirection="column" gap={1} alignItems={align} {...(SKIN.backdrop.fill ? { backgroundColor: SKIN.backdrop.fill } : {})}>
          <Svg source={compactSvg(W, list, planned, t, clockNow)} alt={`${list.length} ${s.agentsCount}${quietCount ? `, ⚠ ${quietCount} quiet` : ''}, ${summary}`} />
          {picture === undefined ? (
            toggleCompact
          ) : (
            <Box flexDirection="column">
              <Text dimColor>Too much to draw in full at once: this is the short view.</Text>
              <Box flexDirection="row" gap={2}>
                {opened.size > 0 && <Button key="fold-all" label="Fold the opened agents" plain onPress={() => setPaneView($, prev => ({ expanded: [], collapsed: [...new Set([...(prev.collapsed ?? []), ...(prev.expanded ?? [])])].slice(-50) }))} />}
                {finished.length > 0 && !p.isDoneCollapsed && toggleDone}
              </Box>
            </Box>
          )}
          {picture ? orgPicture(picture) : null}
          <Svg source={sessionSvg(W, info, rules, isWorking)} alt={sessionAlt(info, rules)} />
          {guardRow}
          {settingsLinks}
        </Box>
      )
      // The crew the fallback is held for (paneHold): who is listed and running, the skin, the width, the fight's reserve.
      const crewKey = JSON.stringify([SKIN.id, W, isWorking || boss.isWorking, list.map(a => `${a.id}:${a.status}`)])
      if (isViewChanged) {
        isViewChanged = false
        paneHold = crewKey
      }
      if (p.isCompact) return keep(compactView())
      const egg = eggOf()
      const th = themeOf()
      // A skin with a backdrop paints the pane body behind the cards.
      const fill = SKIN.backdrop.fill
      // A row's own drawing does not change when the rows around it go: drawn once.
      const drawings = new Map<string, string>()
      const drawn = (key: string, draw: () => string): string => drawings.get(key) ?? drawings.set(key, draw()).get(key) ?? ''
      const moreRow = (some: AgentRun[], isLive: boolean) =>
        some.length > 0 && <Svg key={isLive ? 'more-working' : 'more-done'} source={moreSvg(W, some, isLive)} alt={moreAlt(some, isLive)} />
      // The cards stack in plain flow: the desktop pane draws nothing for a tree that
      // lays them over a full-height grid with an absolute Box.
      const full = (picture: string, shown: TreeRow[], lite = false, drop: ReadonlySet<string> = NO_DROP) => (
        <Box flexDirection="column" {...(fill ? { backgroundColor: fill } : {})}>
          <Box flexDirection="column" alignItems={align}>
            {egg && !drop.has('boot') ? (
              <Box key="boot" marginBottom={1}>
                <Svg
                  source={th ? (th.bootDraw ? th.bootDraw(W) : bootStrip(W, SKIN.colors, FONT, ...th.boot)) : bootStrip(W, SKIN.colors, FONT, 'JACKING IN…', egg === 'corpo' ? 'ARASAKA NETWORK › IDENTITY VERIFIED › ACCESS GRANTED' : egg === 'samurai' ? 'WAKE UP, SAMURAI › AMPS ON › LIVE AT THE ATLANTIS' : egg === 'netrun' ? 'JACKED IN › DIVING THE NET › ICE BYPASSED' : 'LINK ESTABLISHED › NEURAL HANDSHAKE OK › ICE BYPASSED')}
                  alt="Mission Control online"
                />
              </Box>
            ) : null}
            <Box key="usage" marginBottom={1}>
              <Svg
                source={usageSvg(W, info, clockNow, every)}
                alt={usageAlt(info)}
              />
            </Box>
            {drop.has('today') ? null : <Box key="today" flexDirection="column" marginBottom={1}>
              <Svg
                source={todaySvg(W, day, spent)}
                alt={`${spent.isToday ? `Today: ${day.tasks} tasks, ${day.agents} agents, ${fmtTokens(day.tokens)} tokens, ≈${fmtCost(day.costUsd)}` : `${spent.label}: ≈${fmtCost(spent.cost)}, ${fmtTokens(spent.tokens)} ${s.tokensWord}, ${spent.days} ${s.spend.days.toLowerCase()}`}${spent.isReading ? `. ${s.spend.reading}` : ''}`}
              />
            </Box>}
            {egg && !drop.has('cred') ? (
              <Box key="cred" marginBottom={1} flexDirection="column">
                <Svg
                  source={th ? paneFinish(((src: string) => (th.roamer ? overlayInto(src, th, { at: clockNow, ctxPct: info.contextPct, party: (boss.celebrateUntil ?? 0) > clockNow }) : src))(th.cred.card ? th.cred.card(W, streetCred, SKIN.colors, FONT, cardShape) : credCard(W, streetCred, SKIN.colors, FONT, cardShape, th.cred.title, '', th.cred.ranks, th.cred.words)), th, 'cred', clockNow, info.contextPct, (boss.celebrateUntil ?? 0) > clockNow, boss.isWorking) : credCard(W, streetCred, SKIN.colors, FONT, cardShape, egg === 'samurai' ? 'ROCKERBOY CRED' : 'STREET CRED', 'ストリートクレッド', egg === 'samurai' ? rockerRankOf : rankOf)}
                  alt={`Level ${levelOf(streetCred.xp)} ${(th ? th.cred.ranks : egg === 'samurai' ? rockerRankOf : rankOf)(levelOf(streetCred.xp))}, ${streetCred.xp} XP, ${streetCred.badges.length} badges`}
                />
                {th?.era && (foundOf(streetCred, 'invincible2') || th.era === 2) ? <Button key="inv-era" label={th.era === 2 ? '⇄\uFE0E CLASSIC SUIT' : '⇄\uFE0E NEW SUIT'} plain onPress={async () => { await setInvEra($, th.era === 2 ? 1 : 2) }} /> : null}
                {th?.face && SKIN.id === 'caliper' ? <Button key="cal-mode" label={`⇄\uFE0E ${calNext().toUpperCase()}`} plain onPress={async () => { await setCalMode($, calNext()) }} /> : null}
                {th?.mode && (foundOf(streetCred, 'capricorn') || th.mode === 'capri') ? <Button key="er2-mode" label={th.mode === 'capri' ? '⇄\uFE0E Back to D' : '⇄\uFE0E Let Capri in'} plain onPress={async () => { await setEr2Mode($, th.mode === 'capri' ? 'd' : 'capri', false) }} /> : null}
              </Box>
            ) : null}
            <Box key="workflow" marginBottom={1}>
              <Svg
                source={workflowSvg(W, f, steps, clockNow, p.isDoneCollapsed)}
                alt={`Workflow: ${steps.map(st => `${st.title} ${st.state}`).join(', ') || 'nothing running'}`}
              />
            </Box>
            {drop.has('status') ? null : <Box key="status" flexDirection="row" flexWrap="wrap" gap={2} marginBottom={1}>
              <Svg source={shotChip.svg} alt={`Plan mode: ${oneShotChipWord(shotMode)}`} width={shotChip.W} height={24} />
              <Svg source={guardChip.svg} alt={guardText} width={guardChip.W} height={24} />
            </Box>}
            {bg.length > 0 && !drop.has('status') && (
              <Box key="background" marginBottom={1}>
                <Svg source={bgSvg(W, bg, ago)} alt={bgAlt(bg, ago)} />
              </Box>
            )}
            {egg && !drop.has('breach') ? (
              <Box key="breach" marginBottom={1}>
                <Svg
                  source={th ? paneCard(th.card.draw(W, boss.task, boss.isWorking, steps.filter(st => st.state === 'done').length, steps.length, SKIN.colors, FONT, cardShape, legends, steps.map(st => ({ title: st.title, state: st.state, note: st.note }))), th, 'task', clockNow, info.contextPct, (boss.celebrateUntil ?? 0) > clockNow, boss.isWorking) : breachCard(W, steps.filter(st => st.state === 'done').length, steps.length, boss.isWorking, egg, FONT, cardShape).replace(/<\/svg>\s*$/, `${cyberFightEcho(egg as CyberEgg, clockNow, boss.isWorking)}</svg>`)}
                  alt={th ? th.card.alt(boss.isWorking, steps.filter(st => st.state === 'done').length, steps.length) : `Breach Protocol: ${steps.filter(st => st.state === 'done').length} of ${steps.length} steps`}
                />
              </Box>
            ) : null}
            {egg && !th?.legends.hidden && !drop.has('legends') ? (
              <Box key="legends" marginBottom={1}>
                <Svg
                  source={legendsCard(W, legends, egg, FONT, fmtCost, cardShape)}
                  alt={`${th ? th.legends.alt : egg === 'corpo' ? 'Mikoshi engrams' : 'Afterlife drinks'}: ${legends.map(l => l.task).join(', ') || 'none yet'}`}
                />
              </Box>
            ) : null}
            {egg && !drop.has('log') ? (
              <Box key="bd" flexDirection="column" marginBottom={1}>
                <Svg
                  source={th ? paneCard(hackInto(th.log.draw(W, beats, pick, SKIN.colors, FONT, cardShape, { at: clockNow, working: boss.isWorking, ...((boss.celebrateUntil ?? 0) > clockNow && boss.doneAt ? { doneAt: boss.doneAt } : {}) }), th, { at: clockNow, ctxPct: info.contextPct, card: 'log', party: (boss.celebrateUntil ?? 0) > clockNow }), th, 'log', clockNow, info.contextPct, (boss.celebrateUntil ?? 0) > clockNow, boss.isWorking) : braindanceCard(W, beats, pick, SKIN.colors, FONT, cardShape, egg === 'samurai' ? 'SETLIST' : 'BRAINDANCE', undefined, undefined, undefined, egg === 'runners' ? { at: clockNow } : undefined)}
                  alt={th?.log.alt ? th.log.alt(beats, pick) : th && !th.log.hasControls ? `Lab log: ${beats.length} tool calls` : braindanceAlt(beats, pick)}
                />
                {th && !th.log.hasControls ? null : <Box flexDirection="row" gap={2}>
                  <Button key="bd-first" label={'⏮\uFE0E First'} plain onPress={async () => { const n = (await read($, timeline)).length; await update($, bdPick, () => (n ? 0 : -1)) }} />
                  <Button key="bd-prev" label={'◀\uFE0E Back'} plain onPress={async () => { const n = (await read($, timeline)).length; await update($, bdPick, i => stepPick(i, n, -1)) }} />
                  <Button key="bd-next" label={'Next ▶\uFE0E'} plain onPress={async () => { const n = (await read($, timeline)).length; await update($, bdPick, i => stepPick(i, n, 1)) }} />
                  <Button key="bd-live" label="● Live" plain onPress={() => update($, bdPick, () => -1)} />
                </Box>}
              </Box>
            ) : null}
            <Svg
              key="manager"
              source={managerSvg(W, bossCard, info, title, t, list.length, clockNow, managerProgress(f, list, boss, clockNow), waitingOn, managerEstimate(f, list, boss, clockNow))}
              alt={`Manager: ${boss.task || 'idle'}${bossCard.isWorking ? ', working' : waitingOn ? `, ${s.bgWaiting(waitingOn)}` : outcomeWord(boss) ? `, ${outcomeWord(boss).toLowerCase()}` : ''}. ${summary}`}
            />
            {drop.has('tokens') ? null : <Box key="tokens" marginTop={1} marginBottom={1}>
              <Svg
                source={tokenSvg(W, report, boss.isWorking)}
                alt={`Token Manager: ${MOOD_WORD[report.mood]}. ${report.tips.map(tp => tp.text).join('. ')}`}
              />
            </Box>}
            {boss.task ? (
              <Box key="receipt" flexDirection="row" gap={2} marginBottom={1}>
                <Button
                  key="copy-receipt"
                  label="🧾 Copy receipt"
                  plain
                  onPress={async (press: { surface?: 'terminal' | 'desktop' | 'vscode' | 'mobile' }) => {
                    const text = receiptText(await read($, manager), await read($, agents), await read($, env), await $.clock.now())
                    const done = await $.ui.copy({ text, surface: press?.surface }).catch(() => ({ isCopied: false }))
                    $.ui.toast(done.isCopied ? '🧾 Receipt copied: paste it into a PR or a chat' : '🧾 Could not copy here: run /tokens receipt')
                  }}
                />
              </Box>
            ) : null}
            <Box key="toggles" flexDirection="row" gap={2} marginBottom={1}>
              {finished.length > 0 && toggleDone}
              {toggleCompact}
            </Box>
            {shown.map(r =>
              r.kind === 'role' ? (
                <Svg key={r.key} source={treeRowSvg(W, r, drawn(r.key, () => roleSvg(rowInnerW(W, r), r)))} alt={`${r.role}: ${r.count} agents, ${r.running} working`} />
              ) : r.slim ? (
                // A running agent's slim live row, opened to its card as a finished row is:
                // the drawing shrinks into what the button leaves, the button never.
                <Box key={r.key} flexDirection="column">
                  <Box flexDirection="row" alignItems="center">
                    <Box flexGrow={1} flexShrink={1} minWidth={0}>
                      <Svg
                        source={treeRowSvg(W - OPEN_W, r, drawn(`${lite ? 'lite' : 'slim'}:${r.key}`, () => liveRowSvg(rowInnerW(W - OPEN_W, r), r.a, at, lite)), lite)}
                        alt={`${r.a.description}: ${modelName(r.a.model)}, ${s.isRunning}${isQuiet(r.a) ? ', quiet' : ''}${isOver(r.a) ? `, ${tkStr().overWord}` : ''}`}
                      />
                    </Box>
                    <Box flexShrink={0}>
                      <Button key={`open-${r.key}`} label="Open ▸" plain onPress={() => setOpen(r.a.id, true)} />
                    </Box>
                  </Box>
                  {rescueRow($, r.a, ui)}
                </Box>
              ) : r.folded ? (
                // The drawing shrinks into what the button leaves (minWidth 0, as a card
                // shrinks to the pane), the button never: both end at the pane's edge.
                <Box key={r.key} flexDirection="row" alignItems="center">
                  <Box flexGrow={1} flexShrink={1} minWidth={0}>
                    <Svg
                      source={treeRowSvg(W - OPEN_W, r, drawn(`${lite ? 'lite-fold' : 'fold'}:${r.key}`, () => foldedSvg(rowInnerW(W - OPEN_W, r), r.a, at, lite)), lite)}
                      alt={`${r.a.description}: ${r.a.status === 'failed' ? s.failed : r.a.status === 'stopped' ? s.stopped : s.isFinished}, ${fmtTokens(r.a.tokens)} tokens`}
                    />
                  </Box>
                  <Box flexShrink={0}>
                    <Button key={`open-${r.key}`} label="Open ▸" plain onPress={() => setOpen(r.a.id, true)} />
                  </Box>
                </Box>
              ) : (
                <Box key={r.key} flexDirection="column">
                  <Svg
                    source={treeRowSvg(W, r, drawn(r.key, () => agentSvg(rowInnerW(W, r), r.a, at, !isBoxed(r))))}
                    alt={`${r.a.description}: ${modelName(r.a.model)}, ${r.a.status === 'running' ? s.isRunning : r.a.status === 'failed' ? s.failed : r.a.status === 'stopped' ? s.stopped : s.isFinished}${isOver(r.a) ? `, ${tkStr().overWord}` : ''}`}
                  />
                  <Button key={`close-${r.key}`} label="▴ Collapse" plain onPress={() => setOpen(r.a.id, false)} />
                  {rescueRow($, r.a, ui)}
                  {r.a.isUltra && r.a.isUltraByManager && <Text key={`ultra-by-${r.key}`} dimColor>{"⚡ Manager's call"}</Text>}
                  {r.a.status === 'running' && <Button key={`ultra-${r.key}`} label={r.a.isUltra ? '⚡ Turn Ultra off' : '⚡ Turn Ultra on'} plain onPress={() => toggleUltra($, r.a.id)} />}
                </Box>
              ),
            )}
            {moreRow(missingDone(shown), false)}
            {isEmpty && (SKIN.dark ? <Text color={SKIN.colors.subtext}>No sub-agents yet. They show up here, under the manager, by role.</Text> : <Text dimColor>No sub-agents yet. They show up here, under the manager, by role.</Text>)}
            {picture ? section('h-org', 'Hierarchy') : null}
            {picture ? orgPicture(picture) : null}
            {drop.has('session') ? null : section('h-session', 'Memory')}
            {drop.has('session') ? null : <Svg key="session" source={sessionSvg(W, info, rules, isWorking)} alt={sessionAlt(info, rules)} />}
            {settingsLinks}
          </Box>
        </Box>
      )
      // The app draws a blank pane for a tree past its size limit, so the pane steps down, one part at a time, to the
      // first layout that fits: every running agent stays in a row of its own for as long as one can be, the finished
      // ones are the newest few and a "+N more finished" chip. Down the steps: the slim rows without their crabs; fewer
      // cards; the hierarchy's light drawing; fewer finished rows; then the least important sections go, one group
      // at a time (the replay log, the legends and the boot line; the level and task cards; today; the hierarchy and
      // the memory card; the token manager and the status chips); the short view is the very last resort.
      const rich = orgSource(W, org)
      let lightOrg: string | undefined
      const light = (): string => (lightOrg ??= orgSvg(W, org, true))
      // Measured as sent, each source compacted once per drawing however many fallbacks hold it.
      // A theme's big eggs (THE FIGHT, the showdown) sit between `<!--dl-->` markers: not counted, a reserve is kept instead,
      // so the layout never changes as they come and go. Only while a job works (the fight plays only then), and only for
      // the theme that has them. The steps below make room for it, a part at a time.
      const reserve = th?.paneReserve && (isWorking || boss.isWorking) ? th.paneReserve : 0
      const sent = new Map<string, number>()
      const lengthOf = (src: string): number => sent.get(src) ?? sent.set(src, sentLength(src.includes('<!--dl-->') ? src.replace(/<!--dl-->[\s\S]*?<!--\/dl-->/g, '') : src)).get(src) ?? src.length
      const sizeOf = (v: unknown): number => drawnChars(v, lengthOf)
      // Level `level` of the fallbacks fits: with room to spare when richer than the last drawn.
      // Never richer while the person's last change holds it (paneHold): the click redraws its own card only.
      const fits = (level: number, size: number): boolean => (level >= paneLevel || paneHold !== crewKey) && size + reserve <= DRAW_MAX - (level < paneLevel ? DRAW_SLACK : 0)
      const take = <T,>(level: number, v: T, cards?: number): T => {
        paneLevel = level
        paneCards = cards
        return keep(v)
      }
      const stepView = (st: PaneStep) => full(st.org === 'rich' ? rich : st.org === 'light' ? light() : '', treeWith(st.cards, st.keep), st.lite, new Set(st.drop))
      // A crew with more slim rows than crabs can fit skips drawing them all to measure.
      const isCrowd = tree.filter(isSlim).length > MAX_CRAB_ROWS
      // Held by the person's own change (an Open on a full pane): the room for the card they opened comes out of the parts
      // (crabs, the hierarchy's drawing, finished rows, sections), never out of other agents' cards, and no step hands a card
      // out either: every step keeps exactly the cards drawn before the click. Only when nothing fits that way, the plain ladder.
      const held = paneHold === crewKey ? paneCards : undefined
      if (held !== undefined) {
        for (const [level, st] of PANE_STEPS.entries()) {
          if (st.cards < held || (level === 0 && isCrowd)) continue
          const view = stepView({ ...st, cards: held })
          if (fits(level, sizeOf(view))) return take(level, view, held)
        }
      }
      for (const [level, st] of PANE_STEPS.entries()) {
        if (level === 0 && isCrowd) continue
        const view = stepView(st)
        if (fits(level, sizeOf(view))) return take(level, view, st.cards)
      }
      const base = PANE_STEPS.length
      const short = compactView(rich)
      if (fits(base, sizeOf(short))) return take(base, short)
      const shorter = compactView(light())
      return fits(base + 1, sizeOf(shorter)) ? take(base + 1, shorter) : take(base + 2, compactView(''))
    }

    // Terminal: the same content in text rows.
    const cols = Math.max(24, e.props.bodyColumns || 40)
    const barW = Math.max(6, Math.min(20, cols - 34))
    const row = (a: AgentRun) => {
      const tier = tierOf(a.type)
      const color = colorOf(tier)
      const ctx = ctxOf(a)
      const progress = progressOf(a, at)
      const model = runModel(a)
      const steps = a.stepTotal ? `${a.stepDone ?? 0}/${a.stepTotal}${a.stepNote ? ' ' + a.stepNote : ''} · ` : ''
      return (
        <Box key={a.id} flexDirection="column" marginBottom={1}>
          <Box flexDirection="row" gap={1}>
            <Text color={color}>▣</Text>
            <Text bold wrap="truncate-end">
              {a.description || a.type}
            </Text>
            <Text color={statusColor(a, color)}>{isQuiet(a) ? '⚠' : STATUS_GLYPH[a.status]}</Text>
          </Box>
          <Text dimColor wrap="truncate-end">
            {'  '}
            {tier === 'other' ? a.type : tierWord(tier)} · {model} · {fmtTokens(a.tokens)} tokens used
            {a.why ? ` · 🧠 ${clip(a.why, 32)}` : ''}
            {isQuiet(a) ? ` · ⚠ quiet ${fmtTime(at - (a.lastProgressAt ?? a.startedAt))}` : a.status === 'running' && a.activity ? ` · ▸ ${a.activity}` : ''}
            {a.budgetMin ? ` · ⏱ ${budgetLabel(elapsed(a, at), a.budgetMin)}${isOver(a) ? ` ${tkStr().overWord}` : ''}` : ''}
            {a.round > 1 ? ` · ${s.round} ${a.round}` : ''}
          </Text>
          <Text wrap="truncate-end">
            {'  '}
            {progress === null ? <Text dimColor>{ctxBar(ctx, barW)}</Text> : <Text color={color}>{ctxBar(progress * 100, barW)}</Text>}
            <Text dimColor>
              {' '}
              {steps}{s.ctx} {ctx}% · {fmtTokens(a.contextTokens)} ≈{fmtCost(a.costUsd)} {fmtTime(elapsed(a, at))}
            </Text>
          </Text>
          {a.status === 'running' && <Button key={`ultra-${a.id}`} label={a.isUltra ? '  ⚡ Turn Ultra off' : '  ⚡ Turn Ultra on'} plain onPress={() => toggleUltra($, a.id)} />}
        </Box>
      )
    }

    return (
      <Box flexDirection="column">
        <Box flexDirection="row" justifyContent="space-between">
          <Text bold wrap="truncate-end">
            {title}
          </Text>
          {toggleCompact}
        </Box>
        <Text dimColor>
          ≈{fmtCost(t.cost)} · {fmtTokens(t.tokens)} {s.tokensWord} · {fmtTime(t.time)}
        </Text>
        {p.isCompact ? (
          <Text wrap="truncate-end">
            {[...running, ...finished].map(a => (
              <Text key={a.id} color={isQuiet(a) ? '#E5675E' : colorOf(tierOf(a.type))}>
                {isQuiet(a) ? '⚠' : STATUS_GLYPH[a.status]}{' '}
              </Text>
            ))}
            {quietCount ? <Text color="#E5675E">{quietCount} quiet </Text> : null}
            {planned.map(pl => (
              <Text key={`plan-${pl.n}`} dimColor>
                ◷{' '}
              </Text>
            ))}
          </Text>
        ) : (
          <Box flexDirection="column" marginTop={1}>
            <Text bold>Usage</Text>
            {sortedLimits(info).map(l => (
              <Text key={`lim-${l.kind}`} wrap="truncate-end">
                {'  '}
                {limitName(l.kind)} <Text color={gaugeColor(l.percentUsed)}>{ctxBar(Math.min(100, l.percentUsed), 12)}</Text> {Math.round(l.percentUsed)}%
                <Text dimColor> {resetLabel(l.resetsAt, clockNow)}</Text>
              </Text>
            ))}
            {sortedModels(info).map(([m, n]) => (
              <Text key={`mod-${m}`} wrap="truncate-end" dimColor>
                {'  '}
                {modelName(m)} {fmtTokens(n)} tokens
              </Text>
            ))}
            <Text dimColor>
              Today {day.tasks} tasks · {day.agents} agents · {fmtTokens(day.tokens)} tokens · ≈{fmtCost(day.costUsd)}
            </Text>
            {spent.isToday ? null : (
              <Text wrap="truncate-end">
                {spent.label} <Text bold>≈{fmtCost(spent.cost)}</Text>
                <Text dimColor> · {fmtTokens(spent.tokens)} {s.tokensWord}</Text>
              </Text>
            )}
            {spent.isReading ? <Text dimColor>{s.spend.reading}</Text> : null}
            <Text bold>Workflow{f && !f.isFinished ? ` ${f.title}` : ''}</Text>
            <Text dimColor>{'  '}⏩ {oneShotWord(shotMode)}</Text>
            {steps.length === 0 && <Text dimColor>  nothing running</Text>}
            {foldSteps(steps, p.isDoneCollapsed).map(st => (
              <Text key={`wf-${st.key}`} wrap="truncate-end">
                <Text color={st.state === 'done' ? DONE : st.state === 'failed' ? 'red' : st.state === 'stopped' ? 'gray' : st.color}>  {STEP_GLYPH[st.state]} </Text>
                <Text dimColor={st.state === 'waiting'}>{st.title}</Text>
                <Text dimColor>{st.progress === null ? (st.state === 'waiting' ? '  waiting' : '') : `  ${Math.round(st.progress * 100)}%`}</Text>
              </Text>
            ))}
            {bg.length > 0 && (
              <Text wrap="truncate-end">
                <Text bold>{s.bgTitle} · {bg.length}</Text>
                <Text dimColor> {ago}</Text>
              </Text>
            )}
            {bg.slice(0, BG_MAX).map(r => (
              <Text key={`bg-${r.key}`} wrap="truncate-end">
                <Text color={r.isLive ? ACCENT : undefined} dimColor={!r.isLive}>
                  {'  '}
                  {BG_GLYPH[r.kind] ?? BG_GLYPH.other}{' '}
                </Text>
                <Text dimColor>{r.label} </Text>
                {clip(r.text, 160)}
                {r.detail ? <Text dimColor> · {clip(r.detail, 160)}</Text> : null}
                <Text dimColor> · {r.status}</Text>
              </Text>
            ))}
            {bg.length > BG_MAX && (
              <Text dimColor>
                {'  '}+{bg.length - BG_MAX} {s.bgMore}
              </Text>
            )}
            <Text wrap="truncate-end">
              <Text color={bossCard.isWorking ? ACCENT : undefined}>{bossCard.isWorking ? '●' : '○'} </Text>
              <Text bold>Manager </Text>
              <Text>{boss.task || 'waiting for your next request'}</Text>
              {boss.budgetMin && boss.task ? <Text color={budgetTone((boss.doneAt ?? clockNow) - boss.startedAt, boss.budgetMin) || undefined}> ⏱ {budgetLabel((boss.doneAt ?? clockNow) - boss.startedAt, boss.budgetMin)}</Text> : null}
              {waitingOn ? <Text color={ACCENT}> · ⧗ {s.bgWaiting(waitingOn)}</Text> : null}
              {!bossCard.isWorking && !waitingOn && outcomeWord(boss) ? <Text dimColor> · {outcomeWord(boss)}</Text> : null}
            </Text>
            <Text wrap="truncate-end">
              <Text color={MOOD_COLOR[report.mood]} bold>
                {'  '}Token Manager {MOOD_WORD[report.mood]}
              </Text>
              <Text dimColor> {fmtTokens(report.burnPerMin)}/min</Text>
            </Text>
            {report.tips.map((tp, i) => (
              <Text key={`tip-${i}`} wrap="truncate-end">
                <Text color={MOOD_COLOR[tp.level]}>    ● </Text>
                {tp.text}
              </Text>
            ))}
            {isEmpty && <Text dimColor>  no sub-agents yet</Text>}
            {tree.map(r =>
              r.kind === 'role' ? (
                <Text key={r.key} wrap="truncate-end">
                  <Text dimColor>{treePrefix(r)}</Text>
                  <Text color={r.color} bold>
                    {r.role}
                  </Text>
                  <Text dimColor>
                    {' '}
                    {r.count} · {r.running} working
                  </Text>
                </Text>
              ) : (
                <Box key={r.key} flexDirection="row">
                  <Text dimColor>{treePrefix(r)}</Text>
                  {r.folded ? (
                    <Box flexDirection="row" gap={1}>
                      <Text color={statusColor(r.a, 'green')}>{STATUS_GLYPH[r.a.status]}</Text>
                      <Text dimColor wrap="truncate-end">
                        {r.a.description || r.a.type} · {fmtTokens(r.a.tokens)} tokens
                      </Text>
                      <Button key={`open-${r.key}`} label="open" plain onPress={() => setOpen(r.a.id, true)} />
                    </Box>
                  ) : (
                    <Box flexDirection="column">
                      {row(r.a)}
                      {r.a.status !== 'running' && <Button key={`close-${r.key}`} label="▴ collapse" plain onPress={() => setOpen(r.a.id, false)} />}
                    </Box>
                  )}
                </Box>
              ),
            )}
            {finished.length > 0 && toggleDone}
            {planned.length > 0 && <Text dimColor>{s.planned} · {planned.length}</Text>}
            {planned.map(pl => {
              const tier = pl.tier in TIER_COLOR ? pl.tier : 'other'
              return (
                <Box key={`plan-${pl.n}`} flexDirection="column" marginBottom={1}>
                  <Text dimColor wrap="truncate-end">
                    <Text color={colorOf(tier)}>▢</Text> {pl.n}. {pl.title} ◷
                  </Text>
                  <Text dimColor wrap="truncate-end">
                    {'  '}
                    {tierWord(tier)} · {plannedModel(pl)}
                    {pl.why ? ` · 🧠 ${clip(pl.why, 32)}` : ''}
                    {pl.after.length ? ` · ${s.after} ${pl.after.join(', ')}` : ''}
                  </Text>
                </Box>
              )
            })}
          </Box>
        )}
        <Box flexDirection="column" marginTop={1}>
          {settingsLinks}
        </Box>
        <Box flexDirection="column" marginTop={1}>
          <Text dimColor>Memory</Text>
          {rules.map((r, i) => (
            <Text key={`rule-${i}`} wrap="truncate-end">
              <Text color={KELP}>▍</Text>
              {r}
            </Text>
          ))}
        </Box>
      </Box>
    )
  })

  // Kept open: each prompt puts the pane back if it was closed.
  const PERSON_ORIGINS = new Set(['composer', 'bridge', 'sdk'])
  on('prompt.submit', async ($, e, next) => {
    // Self-heal first (see registerEntryPoints); it never costs the prompt.
    await healEntryPoints($).catch(() => undefined)
    // A typed request (not a slash command or a system note) is the manager's task.
    // Only the person's own words count: a task notification, a peer or a plugin's
    // prompt is no task of theirs.
    const isPersons = !e.origin || PERSON_ORIGINS.has(e.origin.kind)
    const isNote = e.origin?.kind === 'task-notification'
    if (isNote) await dropNotified($, e.text ?? '').catch(() => undefined)
    const asked = e.isMeta || e.command || !isPersons ? '' : e.text.trim()
    // The person's latest typed prompt: the Staffing brain reads a named model or effort from it, and lets Fable through only if it names Fable.
    if (asked) lastAsked = asked
    if (!e.isMeta) pendingCommand = isPersons && e.command ? `/${e.command.name}${e.command.args && !looksLikeKey(e.command.args) ? ` ${e.command.args}` : ''}` : '' // a pasted key never becomes a job's name
    // The way back: "patrick jane" typed while wearing Red John puts The Mentalist back on (its own switch plays). Red John's
    // secret flag stays found. The prompt goes on unchanged.
    if (asked && SKIN.id === 'red-john' && PATRICK_JANE_RE.test(asked)) {
      const found = SKINS.get('mentalist')
      if (found) {
        const from = SKIN
        applySkin(found)
        await $.store.set('skin', found.id).catch(() => undefined)
        await update($, skin, () => found.id)
        await retitle($).catch(() => undefined)
        $.ui.toast(THEMES.mentalist.greeting)
        await noteSwitch($, from).catch(() => undefined)
      }
    }
    // The hidden skin: "tyger tyger" typed while wearing The Mentalist. The prompt goes on unchanged. The band plays the
    // "Tyger Tyger" title card, pinned to now (`/missioncontrol play tyger-tyger` replays it).
    else if (asked && SKIN.id === 'mentalist' && TYGER_RE.test(asked)) {
      const found = SKINS.get('red-john')
      if (found) {
        setMentPlay({ kind: 'tyger', at: await $.clock.now().catch(() => Date.now()) })
        applySkin(found)
        await $.store.set('skin', found.id).catch(() => undefined)
        await update($, skin, () => found.id)
        await retitle($).catch(() => undefined)
        await foundSecret($, found).catch(() => undefined)
      }
    }
    // SAMURAI, the hidden Cyberpunk skin: "wake up, samurai" typed while wearing 2077, Arasaka or Lucy (2077's own greeting
    // says it, so the line a fan types back now does something). The prompt goes on unchanged.
    if (asked && cyberOf() && SKIN.id !== 'samurai' && WAKE_SAMURAI_RE.test(asked)) {
      const found = SKINS.get('samurai')
      if (found) {
        applySkin(found)
        await $.store.set('skin', found.id).catch(() => undefined)
        await update($, skin, () => found.id)
        await retitle($).catch(() => undefined)
        await foundSecret($, found).catch(() => undefined)
      }
    }
    // The way back: "walter white" typed while wearing Heisenberg puts Breaking Bad back on (its own switch plays). Heisenberg's
    // secret flag stays found. The prompt goes on unchanged.
    let wentBack = false
    if (asked && SKIN.id === 'heisenberg' && WALTER_WHITE_RE.test(asked)) {
      const found = SKINS.get('breaking-bad')
      if (found) {
        const from = SKIN
        applySkin(found)
        await $.store.set('skin', found.id).catch(() => undefined)
        await update($, skin, () => found.id)
        await retitle($).catch(() => undefined)
        $.ui.toast(THEMES.breakingbad.greeting)
        await noteSwitch($, from).catch(() => undefined)
        wentBack = true
      }
    }
    // The same for "say my name" or "what's my name" typed while wearing Breaking Bad: Heisenberg. Every time it is typed there
    // (found before or not), SAY MY NAME plays on the band and the pane (breakingbad-motion.ts, pinned to now), and the toast.
    if (asked && !wentBack && SKIN.id === 'breaking-bad' && SAY_MY_NAME_RE.test(asked)) {
      const found = SKINS.get('heisenberg')
      if (found) {
        applySkin(found)
        setBbPlay({ kind: 'name', at: await $.clock.now().catch(() => Date.now()) })
        await $.store.set('skin', found.id).catch(() => undefined)
        await update($, skin, () => found.id)
        await retitle($).catch(() => undefined)
        await foundSecret($, found).catch(() => undefined)
        $.ui.toast(BB_RIGHT)
      }
    }
    // Better Call Saul: "takavic" wakes GENE; "saul goodman" (or "better call saul") in GENE puts the suit back on. Trigger words
    // (chicanery, 1216, namaste, ding, saul3d) start a short drawing on the band. The prompt goes on unchanged.
    if (asked && isBcs()) {
      const at = await $.clock.now().catch(() => Date.now())
      const to = SKIN.id === 'better-call-saul' && TAKAVIC_RE.test(asked) ? 'gene' : SKIN.id === 'gene' && SAUL_GOODMAN_RE.test(asked) ? 'better-call-saul' : ''
      const found = to ? SKINS.get(to) : undefined
      if (found) {
        applySkin(found)
        // The colour drains out (to GENE) or floods back (to Saul) over both panels, pinned to now (bettercallsaul-gene.ts).
        BCS_SWAP = at
        await $.store.set('skin', found.id).catch(() => undefined)
        await update($, skin, () => found.id)
        await retitle($).catch(() => undefined)
        if (found.hidden) await foundSecret($, found).catch(() => undefined)
        else $.ui.toast(THEMES.bettercallsaul.greeting)
      }
      const k = fxOf(asked)
      if (k) BCS_FX = { kind: k, at }
      bcsToast($, 'first', at)
    }
    // Invincible (the prompt goes on unchanged; these words only act while wearing it): "new suit" / "season 3" put on the S3 suit,
    // "classic suit" / "old suit" / "season 1" the classic one, "think, mark" has Omni-Man drop in, "guardians" starts the showdown,
    // "multiverse" / "invincible war" / a bare "what have i done" open the rifts (after the swap, when the same prompt swaps).
    if (asked && isInv()) {
      const at = await $.clock.now().catch(() => Date.now())
      const toNew = NEW_SUIT_RE.test(asked)
      const toOld = CLASSIC_RE.test(asked)
      const swapped = toNew !== toOld && (await setInvEra($, toNew ? 2 : 1).catch(() => false))
      if (THINK_RE.test(asked)) INV_FX = { kind: 'think', at }
      else if (GUARDIANS_RE.test(asked)) INV_FX = { kind: 'showdown', at }
      else if (isVariantsAsk(asked)) INV_FX = { kind: 'variants', at: swapped ? at + SWAP_MS + 300 : at }
    }
    // The Boys (the prompt goes on unchanged; these act only while wearing it): `shock and awe, my son` hijacks the feed (OFF BOOK),
    // `never meet your heroes` puts it back ON BRAND, `solidgold` / `soldier boy` unlocks SOLID GOLD and `back on ice` leaves it.
    // The rest of the trigger table (theboys-eggs TRIGGERS) is phase 2's.
    if (asked && isBoys()) {
      const at = await $.clock.now().catch(() => Date.now())
      // E9: the first prompt of the (local) day gets the wake-up (one a day, remembered across sessions).
      const day = tbDay(at)
      if (Number(await $.store.get('boysDay').catch(() => 0)) !== day) {
        await $.store.set('boysDay', day).catch(() => undefined)
        for (const line of boysEvent('resume', { at, mode: boysWorn() })) tbToast($, line)
      }
      const t = SKIN.id === 'noir' && TB_CURTAIN_RE.test(asked) ? undefined : tbTyped(asked, boysWorn(), { spoilers: BOYS_SPOILERS })
      if (SKIN.id === 'noir' && TB_CURTAIN_RE.test(asked)) await wearBoys($, 'the-boys').catch(() => undefined)
      else if (SKIN.id === 'noir' && TB_CURTAIN_UP_RE.test(asked)) {
        // F3 CURTAIN UP: the silent picture, now (theboys-fights.ts).
        setBoysFx('curtainup', at)
        await update($, bandTick, () => at)
        await update($, paneTick, () => at)
      }
      else if (t?.kind === 'noirmode' && SKIN.id === 'the-boys') {
        // THIS MEANS NOIR: the teaser act (Noir, `…`, the 1979 tape) is the transition, then the silent skin is on.
        tbFire(t, at, boysWorn())
        await wearBoys($, 'noir').catch(() => undefined)
      }
      else if (t?.kind === 'hijack') await setBoysMode($, 'book').catch(() => false)
      else if (t?.kind === 'onbrand') await setBoysMode($, 'brand').catch(() => false)
      else if (t?.kind === 'solidgold') await wearBoys($, 'solidgold').catch(() => undefined)
      else if (t?.kind === 'backonice') await wearBoys($, 'the-boys').catch(() => undefined)
      else if (t) {
        // The other 56: one act at a time, each with its own cooldown (theboys-eggs fireTyped); 7SPN also re-shows the last run.
        const sc = boysState().score
        const fired = tbFire(t, at, boysWorn())
        if (fired && t.kind === 'scoreboard' && sc) scoreEnd(sc.pass, sc.fail, at)
        if (fired?.toast) tbToast($, fired.toast)
        if (fired) {
          await update($, bandTick, () => at)
          await update($, paneTick, () => at)
        }
      }
    }
    // NVIDIA (the prompt goes on unchanged): `rtx on` / `rtx off` as the WHOLE prompt switch the mode; anything else goes to the
    // egg table (nvidia-eggs.ts: whole phrases only, never a bare word).
    // phase 2B (hidden skins): on NVIDIA an unlock phrase puts on a hidden look; on a hidden look its way-back phrase returns to
    // NVIDIA (nvidia-turns.ts `nvHiddenAsk`: whole phrases only). The egg table below then sits this prompt out.
    const nvHid = asked && isNvFam() ? nvHiddenAsk(SKIN.id, asked) : undefined
    if (nvHid) await wearNvHidden($, nvHid.from, nvHid.to).catch(() => undefined)
    if (asked && isNv() && !nvHid) {
      const at = await $.clock.now().catch(() => Date.now())
      // Phase 2A, E1: the first prompt of the (local) day gets the keynote opener (one a day, remembered across sessions); a later
      // session's first prompt gets the jacket drop (E2) instead.
      const nvDay = new Date(at).getFullYear() * 400 + new Date(at).getMonth() * 31 + new Date(at).getDate()
      if (Number(await $.store.get('nvDay').catch(() => 0)) !== nvDay) {
        await $.store.set('nvDay', nvDay).catch(() => undefined)
        await nvSay($, 'resume').catch(() => undefined)
      } else if (!NV_SESSION_SEEN) await nvSay($, 'session').catch(() => undefined)
      NV_SESSION_SEEN = true
      const word = rtxWord(asked)
      if (word) await setNvMode($, word).catch(() => false)
      else {
        const t = matchNvTyped(asked)
        const fired = t ? fireNvTyped(t, at) : undefined
        if (fired?.toast) $.ui.toast(fired.toast)
        if (fired) {
          await update($, bandTick, () => at)
          await update($, paneTick, () => at)
        }
      }
    }
    // Edgerunners 2's two modes (the prompt goes on unchanged): "bye capri" sends her back to D (checked first); the whole word
    // "capri" in any case, or the third episode's title "0+2=1" (which toggles), lets her in.
    if (asked && SKIN.id === 'edgerunners-2') {
      const to: Er2ModeName | undefined = BYE_CAPRI_RE.test(asked)
        ? 'd'
        : CAPRICORN_RE.test(asked)
          ? ER2.mode === 'capri' ? 'd' : 'capri'
          : CAPRI_WORD_RE.test(asked) ? 'capri' : undefined
      if (to) await setEr2Mode($, to, false).catch(() => false)
    }
    if (asked) await startJob($, asked)
    // A turn Claude starts on its own (a report to answer, a schedule, a peer) is work
    // in hand; a report read inside the running turn is answered there.
    else if (!e.turnId && (isNote || (!isPersons && !e.isMeta))) await mainAtWork($).catch(() => undefined)
    else if (isNote && (await read($, manager)).reportDue) await update($, manager, prev => ({ ...prev, reportDue: undefined }))
    // Reopening is a courtesy: it must never cost the request itself. A pane opened
    // unasked in a narrow window waits undrawn; opened here, the prompt behind it
    // counts as asking, and the app places it at any width.
    const isOpen = await $.ui
      .panes()
      .then(list => list.some(p => p.id === PANE && (p as { isPlaced?: boolean }).isPlaced !== false))
      .catch(() => true)
    if (!isOpen && (await read($, settings)).openOnStart) void $.ui.open({ id: PANE, title: SKIN.tabs.mission }).catch(() => undefined)
    return next(e)
  })

  // A window that connects after the session started gets the pane too.
  on('session.attach', async ($, e, next) => {
    const attached = await next(e)
    if ((await read($, settings)).openOnStart) void $.ui.open({ id: PANE, title: SKIN.tabs.mission }).catch(() => undefined)
    return attached
  })

  // The rules ride at the end of every system prompt, the main session's and each subagent's.
  on('prompt.compose', async ($, e, next) => {
    const composed = await next(e)
    // A subagent's request offers fewer tools than the session's: keep the union.
    const found = connectorsOf(e.tools)
    if (found.some(c => !c.endsWith('claude.ai'))) {
      await update($, env, prev => ({ ...prev, connectors: [...new Set([...prev.connectors.filter(c => !c.endsWith('claude.ai')), ...found])].sort((a, b) => Number(a.endsWith('claude.ai')) - Number(b.endsWith('claude.ai')) || a.localeCompare(b)) }))
    }
    const rules = cleanRules(await $.store.get(MEMORY_KEY))
    const sections = [...composed.sections]
    if (rules.length) sections.push({ id: 'crab-progress:memory', text: memoryText(rules), scope: 'session' as const })
    sections.push(...(await timekeeperSections($)))
    sections.push({ id: 'crab-progress:machineguard', text: guardRule(await $.clock.now().catch(() => 0)), scope: 'session' as const })
    // Only the session that can spawn agents is told to: a worker never gets it.
    // Only the main loop is told: it can spawn agents and offers the most tools; a
    // worker, even one with the Agent tool, offers fewer.
    mostTools = Math.max(mostTools, e.tools.length)
    if (e.tools.includes('Agent') && e.tools.length >= mostTools * 0.9) {
      const auto = await readAutoCrew($)
      let reason = auto.on ? (await read($, session)).crewMode ?? '' : ''
      // Every-job mode turned off mid-job: its reason no longer holds, in the band either.
      if (reason === EVERY_JOB && !auto.always) {
        reason = ''
        await dropEveryJob($)
      }
      if (auto.on && !reason) {
        // A plan that grew long, or a context that filled, calls the crew mid-task.
        const boss = await read($, manager)
        const info = await read($, env)
        if (info.contextPct < auto.ctxPct - 10) crewCalled = false
        if (boss.isWorking && !crewCalled) reason = bigJobReason('', info.contextPct, (boss.plan ?? []).length, auto.ctxPct)
        // Every-job mode turned on mid-job applies from the next request, not the next prompt.
        if (!reason && auto.always && boss.isWorking) {
          await update($, session, prev => ({ ...prev, crewMode: EVERY_JOB }))
          reason = EVERY_JOB
        }
        if (reason && reason !== EVERY_JOB) {
          crewCalled = true
          await update($, session, prev => ({ ...prev, crewMode: reason }))
          appToast($, `🦀 Big job (${reason}): summoning the crew`)
        }
      }
      if (reason) sections.push({ id: 'crab-progress:crew', text: crewText(reason), scope: 'session' as const })
    }
    // One-shot, added last: what to do once a roadmap is approved. Main session only.
    if (e.tools.includes('Agent') && e.tools.length >= mostTools * 0.9) {
      sections.push(oneShotSection(cleanOneShot((await read($, settings)).oneShot ?? oneShotMode)))
      if (ultraBy === 'manager') sections.push(ultraBySection())
      // The Staffing brain: the Manager decides each worker's model and effort, with a why.
      if (brainOn) sections.push({ id: 'crab-progress:brain', text: BRAIN_SECTION, scope: 'session' as const })
    }
    return sections.length === composed.sections.length ? composed : { ...composed, sections }
  })

  on('command.run', { command: 'skins' }, async $ => {
    await showPane($, SKINS_PANE, SKIN.tabs.skins)
    return { text: 'Skin picker opened.' }
  })

  // The skin picker. It reads the skin, er2Mode (through useSkin) and skinKit atoms only, all of
  // which change when the person acts: no redraw while Claude works.
  on('ui.render', { component: 'Pane', requestId: SKINS_PANE }, async ($, e) => {
    try {
    const active = await useSkin($)
    const kitText = await read($, skinKit)
    const ui = $.ui.resolve(e)
    const { Box, Text, Button } = ui
    const wear = async (k: Skin) => {
      const from = SKIN
      applySkin(k)
      await $.store.set('skin', k.id).catch(() => undefined)
      await update($, skin, () => k.id)
      await retitle($)
      await er2ContextRule($, er2Ctx).catch(() => undefined)
      await noteSwitch($, from).catch(() => undefined)
    }
    const c = SKIN.colors
    const isDark = SKIN.dark
    const tones = settingsTones(c, SKIN.roles, SKIN.boss)
    const isCapri = SKIN.cast === 'capricorn'
    // What the picker offers, as /skin does: the skins that can be worn, a hidden one only while it is worn.
    const shown = [...SKINS.values()].filter(k => canWear(k) && (!k.hidden || k.id === active.id))
    const builtIn = new Set(BUILT_IN_SKINS.map(k => k.id))
    type Entry = { k: Skin }
    const groups: Record<SkinGroup, Entry[]> = { classics: [], tv: [], parody: [], city: [], yours: [] }
    for (const k of shown) groups[groupOf(k.cast, builtIn.has(k.id))].push({ k })
    const groupTone: Record<SkinGroup, string> = { classics: tones.look, tv: tones.crew, parody: tones.money, city: tones.money, yours: tones.guard }
    const Svg = e.surface !== 'terminal' && 'Svg' in ui ? ui.Svg : null
    const Field = 'Input' in ui ? ui.Input : null
    const W = Math.max(240, Math.min(1100, Math.round((e.props.bodyColumns || 40) * 10) - 8))
    // A card keeps a readable measure; the Wear button sits beside it, and wraps under it in a narrow pane.
    const cardW = Math.max(230, Math.min(520, W - 96))
    const rowW = Math.max(230, Math.min(320, Math.round(W * 0.52)))
    const muted = (key: string, text: string) =>
      isDark ? <Text key={key} color={c.muted} size="footnote" wrap="wrap">{text}</Text> : <Text key={key} dimColor size="footnote" wrap="wrap">{text}</Text>
    const strong = (key: string, text: string) => <Text key={key} bold {...(isDark ? { color: c.text } : {})}>{text}</Text>
    const chip = (key: string, text: string, fill: string) => <Text key={key} backgroundColor={fill} color={inkOn(fill)} bold>{` ${text} `}</Text>
    // The banner: how many skins, and the skin worn, in the groups' colours.
    const chips = [...skinsSummary(shown.length).map(text => ({ text, tone: tones.crew })), { text: `Wearing ${SKIN.name}`, tone: tones.look }]
    const banner = Svg ? (
      <Svg key="skins-banner" source={settingsBannerSvg(W, chips, 'Skins')} alt={`Skins: ${chips.map(ch => ch.text).join(', ')}`} />
    ) : (
      <Box key="skins-banner" flexDirection="row" flexWrap="wrap" columnGap={1}>
        <Text bold color={c.accent}>🎨 Skins</Text>
        {chips.map((ch, i) => chip(`skins-chip-${i}`, ch.text, ch.tone))}
      </Box>
    )
    // One skin: its picture (or, on the terminal, its name, badges and tagline) and the Wear button beside it.
    const cardRow = (en: Entry) => {
      const k = en.k
      const isOn = k.id === active.id
      // The worn card shows the live palette (Edgerunners 2 in CAPRI mode wears hers).
      const live = isOn ? SKIN : k
      const tagline = isOn && isCapri ? skinTagline('capricorn', '') : skinTagline(k.id, k.description)
      const alt = `${k.name}: ${tagline}${isOn ? ' · wearing' : ''}`
      return (
        <Box key={`skin-${k.id}`} flexDirection="row" flexWrap="wrap" columnGap={1} alignItems="center">
          {Svg ? (
            <Svg key={`skin-${k.id}-art`} source={skinCardSvg(cardW, live, tagline, { isOn, mode: isOn && isCapri ? 'CAPRI' : '' })} alt={alt} width={cardW} height={SKIN_CARD_H} />
          ) : (
            <Box key={`skin-${k.id}-text`} flexDirection="row" flexWrap="wrap" columnGap={1}>
              <Text color={k.colors.accent} bold>{`${isOn ? '▸' : ' '} ${k.name}`}</Text>
              {isOn ? chip(`skin-${k.id}-on`, isCapri ? 'WEARING · CAPRI' : 'WEARING', c.accent) : null}
              <Text dimColor wrap="truncate-end">{tagline}</Text>
            </Box>
          )}
          {isOn ? muted(`skin-${k.id}-now`, '✓ On now') : <Button key={`wear-${k.id}`} label={Svg ? 'Wear ▸' : 'use'} plain onPress={() => wear(k)} />}
        </Box>
      )
    }
    // A group: a band in its colour (the title bold, the tagline after it), a frame in the same colour, its cards.
    const groupCard = (g: SkinGroup, entries: Entry[]) => {
      // Night City without the add-on says where the add-on is, as /skin does; an empty group of your own is left out.
      if (!entries.length && (g !== 'city' || HAS_CYBER)) return null
      const tone = groupTone[g]
      const ink = inkOn(tone)
      return (
        <Box key={`skins-${g}`} flexDirection="column" borderStyle="round" borderColor={tone} {...(isDark ? { backgroundColor: c.tile } : {})}>
          <Box key={`skins-${g}-band`} flexDirection="row" flexWrap="wrap" columnGap={2} alignItems="center" paddingX={1} backgroundColor={tone}>
            <Text bold size="heading" color={ink}>{GROUP_TITLE[g]}</Text>
            <Text color={ink} size="footnote">{GROUP_TAGLINE[g]}</Text>
          </Box>
          <Box flexDirection="column" gap={1} paddingX={1} paddingY={1}>
            {entries.map(cardRow)}
            {g === 'city' && !HAS_CYBER ? muted('skins-pitch', ADDON_PITCH) : null}
          </Box>
        </Box>
      )
    }
    // The Skin kit: draft, check, reload and the folder, each a row picture with its native control beside it.
    const tk = tones.billing
    const runKit = async (kind: 'new' | 'check' | 'reload', arg: string) => {
      const text = kind === 'reload' ? await skinReload($) : await skinKitRun($, kind, arg)
      await update($, skinKit, () => text)
      $.ui.toast(clip(text.split('\n')[0] ?? '', 120))
    }
    const folder = await $.store.get('skinsFolder').catch(() => undefined)
    const folderPath = typeof folder === 'string' ? folder : ''
    const folderName = folderPath.split(/[\\/]/).filter(Boolean).pop() ?? ''
    const kitRow = (key: string, art: Omit<SettingsRowArt, 'tone'>, ...controls: unknown[]) => {
      const shown = controls.filter(Boolean)
      if (Svg)
        return (
          <Box key={key} flexDirection="row" flexWrap="wrap" columnGap={1} alignItems="center">
            <Svg key={`${key}-art`} source={settingsRowSvg(rowW, { ...art, tone: tk })} alt={`${art.label}${art.pill ? `: ${art.pill}` : ''}. ${art.hint}`} width={rowW} height={SETTINGS_ROW_H} />
            {shown as never}
          </Box>
        )
      return (
        <Box key={key} flexDirection="column">
          <Box key={`${key}-head`} flexDirection="row" flexWrap="wrap" columnGap={1} alignItems="center">
            {strong(`${key}-l`, art.label)}
            {art.pill ? chip(`${key}-v`, art.pill, tk) : null}
            {shown as never}
          </Box>
          {muted(`${key}-h`, art.hint)}
        </Box>
      )
    }
    const kitCard = (
      <Box key="skins-kit" flexDirection="column" borderStyle="round" borderColor={tk} {...(isDark ? { backgroundColor: c.tile } : {})}>
        <Box key="skins-kit-band" flexDirection="row" flexWrap="wrap" columnGap={2} alignItems="center" paddingX={1} backgroundColor={tk}>
          <Text bold size="heading" color={inkOn(tk)}>🧰 Skin kit</Text>
          <Text color={inkOn(tk)} size="footnote">draft one, check a file, reload the folder</Text>
        </Box>
        <Box flexDirection="column" gap={1} paddingX={1} paddingY={1}>
          {kitRow(
            'kit-new',
            { icon: '✨', label: 'Draft a skin', hint: Field ? 'Haiku writes one from a short idea' : 'Type /skin new <idea>' },
            Field ? <Field key="kit-new-idea" placeholder="an idea: ocean sunset" value="" submitLabel="Draft" onSubmit={(v: string) => void runKit('new', v)} /> : null,
          )}
          {kitRow(
            'kit-check',
            { icon: '🔍', label: 'Check a file', hint: Field ? 'Says what the loader would reject' : 'Type /skin check <file>' },
            Field ? <Field key="kit-check-file" placeholder="my-skin.json" value="" submitLabel="Check" onSubmit={(v: string) => void runKit('check', v)} /> : null,
          )}
          {kitRow('kit-reload', { icon: '↻', label: 'Reload', hint: 'Re-reads the folder after an edit' }, <Button key="kit-reload-btn" label="↺ Reload" plain onPress={() => void runKit('reload', '')} />)}
          {kitRow('kit-folder', { icon: '📁', label: 'Folder', hint: folderPath || `None yet: a draft makes "${SKINS_FOLDER}" in the project`, pill: folderName || 'none yet' })}
          {kitText ? <Text key="kit-out" wrap="wrap" {...(isDark ? { color: c.text } : {})}>{kitText}</Text> : null}
        </Box>
      </Box>
    )
    return (
      <Box flexDirection="column" gap={1} {...(isDark && SKIN.backdrop.fill ? { backgroundColor: SKIN.backdrop.fill } : {})}>
        {banner}
        {SKIN_GROUPS.map(g => groupCard(g, groups[g]))}
        {kitCard}
      </Box>
    )
    } catch (err) {
      const { Text } = $.ui.resolve(e)
      return <Text wrap="wrap">{`Skins could not draw: ${String((err as Error)?.stack ?? err).slice(0, 800)}`}</Text>
    }
  })

  // Settings and billing, in a pane of their own. The main pane redraws in bursts while a
  // turn runs, which would close an open dropdown; this one reads only atoms that change
  // when the person acts: skin, settings, guardSettings, billing and spendPick. (The spend
  // atom itself is also written at each sub-agent's end, when the day's cost grew, so this
  // pane reads spendPick, the period and typed days only, and takes the month list from the
  // store, which does not subscribe.) It reads no watch, agents, manager, env, today,
  // allTime, flow, background, paneTick, now or session. Money values come from settings.
  on('ui.render', { component: 'Pane', requestId: SETTINGS_PANE }, async ($, e) => {
    try {
    await useSkin($)
    const s = tr()
    const ui = $.ui.resolve(e)
    const { Box, Text, Button } = ui
    const clockNow = await $.clock.now().catch(() => 0)
    const prefs = await read($, settings)
    const gd = await read($, guardSettings)
    const tkNow = { on: prefs.tkOn, jobMin: prefs.tkJobMin, agentMin: prefs.tkAgentMin }
    const sp = await read($, spendPick)
    const spendLedger = combineDays(cleanDays(await $.store.get('spendDays').catch(() => undefined)), cleanDays(await $.store.get('spendLog').catch(() => undefined)))
    // Billing: a status chip, the key box, Save / Clear / Remove, the four steps. Never the key:
    // the box's text lives in billing.ts's `draft` (memory only) until a Save sends it to the Keychain.
    const bill = await read($, billing)
    const Field = 'Input' in ui ? ui.Input : null
    // Settings with a few fixed choices are dropdowns where the surface draws a Select, else ▸ buttons that cycle.
    const Pick = 'Select' in ui ? ui.Select : null
    const typed = draft.get(clockNow)
    // The look: a banner with the skin's crew and what is set now, then one card per subject
    // under a band in its own colour of the skin's palette (settingslook.ts) with a tagline in
    // the skin's voice. Each setting is a row: a still picture (an icon on a tile in the card's
    // colour, the bold label, a drawn switch or a read-only value, one short hint) with its
    // native control beside it, which alone shows a dropdown's value. The terminal, which draws
    // no pictures, gets the label, a pill and the hint as text. Dark skins paint the pane and the
    // cards in their own colours, as the main pane does; every pill picks the ink that reads on it.
    const c = SKIN.colors
    const isDark = SKIN.dark
    const tones = settingsTones(c, SKIN.roles, SKIN.boss)
    const OFF = c.muted
    const muted = (key: string, text: string) =>
      isDark ? <Text key={key} color={c.muted} size="footnote" wrap="wrap">{text}</Text> : <Text key={key} dimColor size="footnote" wrap="wrap">{text}</Text>
    const strong = (key: string, text: string) => <Text key={key} bold {...(isDark ? { color: c.text } : {})}>{text}</Text>
    const chip = (key: string, text: string, fill: string) => <Text key={key} backgroundColor={fill} color={inkOn(fill)} bold>{` ${text} `}</Text>
    const box = (isOn: boolean) => (isOn ? '☑︎' : '☐')
    // Where the surface draws pictures, each row is a picture (settingsRowSvg) with its native
    // control beside it; the pictures share one width, so the controls line up down the card.
    const Svg = e.surface !== 'terminal' && 'Svg' in ui ? ui.Svg : null
    const rowW = Math.max(230, Math.min(320, Math.round((e.props.bodyColumns || 40) * 10 * 0.52)))
    type Art = Omit<SettingsRowArt, 'tone'>
    // One setting: its picture (or, on the terminal, its bold label, value pill and hint), then its controls.
    const row = (key: string, tone: string, art: Art, ...controls: unknown[]) => {
      const shown = controls.filter(Boolean)
      const state = art.isOn === undefined ? (art.pill ? `: ${art.pill}` : '') : `: ${art.isOn ? (art.onText ?? 'on') : 'off'}`
      if (Svg)
        return (
          <Box key={key} flexDirection="row" flexWrap="wrap" columnGap={1} alignItems="center">
            <Svg key={`${key}-art`} source={settingsRowSvg(rowW, { ...art, tone })} alt={`${art.label}${state}. ${art.hint}`} width={rowW} height={SETTINGS_ROW_H} />
            {shown as never}
          </Box>
        )
      return (
        <Box key={key} flexDirection="column">
          <Box key={`${key}-head`} flexDirection="row" flexWrap="wrap" columnGap={1} alignItems="center">
            {art.isOn === undefined ? strong(`${key}-l`, art.label) : null}
            {art.pill ? chip(`${key}-v`, art.pill, tone) : null}
            {shown as never}
          </Box>
          <Box paddingLeft={2}>{muted(`${key}-hint`, art.hint)}</Box>
        </Box>
      )
    }
    // A switch's control: beside its drawn switch, a short "Turn on" / "Turn off"; on the terminal,
    // where nothing is drawn, the box and its name with an ON / OFF pill after it.
    const toggle = (key: string, text: string, isOn: boolean, press: () => unknown, onText = 'ON') =>
      Svg ? (
        <Button key={key} label={isOn ? 'Turn off' : 'Turn on'} plain onPress={() => void press()} />
      ) : (
        <Box key={`${key}-box`} flexDirection="row" columnGap={1}>
          <Button key={key} label={`${box(isOn)} ${text}`} plain onPress={() => void press()} />
          {chip(`${key}-v`, isOn ? onText : 'OFF', isOn ? c.done : OFF)}
        </Box>
      )
    // A switch row: its picture's switch is drawn from the same state the button flips.
    const switchRow = (key: string, tone: string, icon: string, text: string, hint: string, isOn: boolean, press: () => unknown, onText?: string) =>
      row(key, tone, { icon, label: text, hint, isOn, onText }, toggle(`set-${key.slice(4)}`, text, isOn, press, onText))
    const tb = tones.billing
    const billingBlock = (
      <Box key="billing" flexDirection="column" gap={1}>
        {row(
          'opt-bill-mode',
          tb,
          { icon: '💳', label: 'Paid by', hint: 'Your plan, or API credits' },
          chip('bill-mode', modeChip(bill.mode), isApiCredits(bill.mode) ? tb : OFF),
          strong('bill-status', bill.isMac ? keyStatus(bill) : MAC_ONLY),
        )}
        {bill.note ? muted('bill-note', bill.note) : null}
        {bill.isMac && Field ? (
          <Box key="bill-form" flexDirection="column">
            {row(
              'opt-bill-key',
              tb,
              { icon: '🔑', label: 'API key', hint: 'Kept in the macOS Keychain' },
              <Field
                key={`bill-key-${bill.nonce}`}
                placeholder="sk-ant-…"
                value={maskKey(typed)}
                submitLabel="save"
                onInput={(v: string) => void billingType($, v)}
                onSubmit={(v: string) => billingSave($, v)}
              />,
            )}
            <Box flexDirection="row" flexWrap="wrap" columnGap={2}>
              <Button key="bill-save" label="🔑 Save to Keychain" plain onPress={async () => billingSave($, draft.get(await $.clock.now()))} />
              <Button key="bill-clear" label="✕ Clear box" plain onPress={async () => { draft.clear(); await update($, billing, prev => ({ ...prev, nonce: prev.nonce + 1, typedLen: 0 })) }} />
              {bill.saved || bill.inKeychain ? <Button key="bill-remove" label="🗑 Remove key" plain onPress={() => billingRemove($)} /> : null}
            </Box>
            {muted('bill-how', `Shows a dot for each character, never the key (a paste may show for a moment). Fully hidden, in your own terminal: ${terminalAlternative()}`)}
          </Box>
        ) : null}
        {row(
          'opt-bill-guide',
          tb,
          { icon: '🧭', label: 'Use it in Claude Code', hint: 'Four steps, with your paths' },
          <Button
            key="bill-guide"
            label={`${bill.isGuideOpen ? '▾' : '▸'} Use it for Claude Code: 4 steps`}
            plain
            onPress={async () => {
              await refreshBilling($).catch(() => undefined)
              await update($, billing, prev => ({ ...prev, isGuideOpen: !prev.isGuideOpen }))
            }}
          />,
        )}
        {bill.isGuideOpen ? <Text wrap="wrap" {...(isDark ? { color: c.text } : {})}>{guideText($.plugin.root, bill.mode)}</Text> : null}
      </Box>
    )
    // The spend card's period: a list (and, for a custom range, two date fields) where the
    // surface draws them, else buttons. Without the fields a custom range is `/tokens spend <from> <to>`.
    const spendControls = (() => {
      const sw = s.spend
      const row = isRtl() ? 'row-reverse' : 'row'
      const thisMonth = monthOf(clockNow)
      const month = sp.period.kind === 'month' ? sp.period.month || thisMonth : ''
      if ('Select' in ui && 'Input' in ui) {
        const { Select, Input } = ui
        return (
          <Box key="spend-controls" flexDirection="column">
            <Box flexDirection={row} gap={2}>
              <Select
                key="spend-period"
                value={sp.period.kind}
                options={SPEND_KINDS.map(k => ({ value: k, label: sw[k] }))}
                onSelect={v => void pickSpendKind($, spendIo, (SPEND_KINDS as readonly string[]).includes(v) ? (v as SpendKind) : 'today')}
              />
              {month ? (
                <Select
                  key="spend-month"
                  label={sw.month}
                  value={month}
                  options={[...new Set([month, ...monthsWithData(spendLedger, clockNow).slice(0, 14)])].sort().reverse().map(m => ({ value: m, label: monthLabel(m, sw) }))}
                  onSelect={v => void pickSpendMonth($, spendIo, v)}
                />
              ) : null}
            </Box>
            {sp.period.kind === 'custom' ? (
              <Box flexDirection={row} gap={2}>
                <Input key="spend-from" label={sw.from} placeholder="YYYY-MM-DD" value={sp.draft.from || sp.period.from} onSubmit={v => void typeSpendDay($, spendIo, 'from', v)} />
                <Input key="spend-to" label={sw.to} placeholder="YYYY-MM-DD" value={sp.draft.to || sp.period.to} onSubmit={v => void typeSpendDay($, spendIo, 'to', v)} />
              </Box>
            ) : null}
            {sp.error ? <Text color="#E5675E">{sp.error}</Text> : null}
          </Box>
        )
      }
      return (
        <Box key="spend-controls" flexDirection={row} gap={2}>
          {SPEND_KINDS.filter(k => k !== 'custom').map(k => (
            <Button key={`spend-${k}`} label={`${k === sp.period.kind ? '● ' : ''}${sw[k]}`} plain onPress={() => pickSpendKind($, spendIo, k)} />
          ))}
          {month ? <Button key="spend-prev" label={'◀︎'} plain onPress={() => pickSpendMonth($, spendIo, shiftMonth(month, -1))} /> : null}
          {month && month < thisMonth ? <Button key="spend-next" label={'▶︎'} plain onPress={() => pickSpendMonth($, spendIo, shiftMonth(month, 1))} /> : null}
        </Box>
      )
    })()
    // A card: a band in its colour (the title bold, the tagline after it), a frame in the same colour.
    const card = (key: string, section: SettingsSection, title: string, ...rows: unknown[]) => {
      const tone = tones[section]
      const ink = inkOn(tone)
      return (
        <Box key={key} flexDirection="column" borderStyle="round" borderColor={tone} {...(isDark ? { backgroundColor: c.tile } : {})}>
          <Box key={`${key}-band`} flexDirection="row" flexWrap="wrap" columnGap={2} alignItems="center" paddingX={1} backgroundColor={tone}>
            <Text bold size="heading" color={ink}>{title}</Text>
            <Text color={ink} size="footnote">{settingsTagline(SKIN.cast, section)}</Text>
          </Box>
          <Box flexDirection="column" gap={1} paddingX={1} paddingY={1}>
            {rows.filter(Boolean) as never}
          </Box>
        </Box>
      )
    }
    // A dropdown's value is always one of its options: a stray one shows the first.
    const among = (value: string, options: readonly { value: string }[]): string => (options.some(o => o.value === value) ? value : options[0]?.value ?? value)
    const labelOf = (value: string, options: readonly { value: string; label?: string }[]): string => options.find(o => o.value === value)?.label ?? value
    // "or type": a field beside the dropdown, its placeholder saying what to type and "set" to send it.
    const typeField = (key: string, placeholder: string, submit: (v: string) => void) =>
      Field ? <Field key={key} placeholder={`or type: ${placeholder}`} value="" submitLabel="set" onSubmit={(v: string) => submit(v)} /> : null
    const crewOptions = CREW_OPTIONS
    const shotValue = cleanOneShot(prefs.oneShot)
    const dailyOptions = stepOptions(DAILY_STEPS, prefs.dailyUsd, v => `${fmtCost(v)} a day`)
    const budgetOptions = stepOptions(BUDGET_STEPS, prefs.budgetUsd, v => fmtCost(v))
    const ramOptions = ramLimitOptions(prefs.ramLimit)
    const agentOptions = maxAgentsOptions(gd.autoLabel, prefs.maxAgents)
    const killChoices = killOptions()
    const crewChoice: CrewChoice = !prefs.crewMode ? 'off' : prefs.crewAlways ? 'every' : 'big'
    const ramLabel = labelOf(cleanRamLimit(prefs.ramLimit), ramOptions)
    const maxNow = cleanMaxAgents(prefs.maxAgents)
    const isKillOn = cleanKillSwitch(prefs.killSwitch) === 'on'
    const ultraBy = cleanUltraBy(prefs.ultraBy)
    const sym = CURRENCY.symbol || '$'
    const tm = tones.money
    const money = card(
      'set-money',
      'money',
      '💰 Money',
      switchRow('opt-autopilot', tm, '🤖', 'Autopilot', 'Haiku for read-only explorers', prefs.autopilot, async () => setAutopilot($, !(await read($, settings)).autopilot)),
      switchRow('opt-warm', tm, '🔥', 'Keep-Warm', "Warms the cache when it's cheaper", prefs.keepWarm, async () => setKeepWarm($, !(await read($, settings)).keepWarm)),
      row(
        'opt-daily',
        tm,
        { icon: '🧢', label: 'Daily cap', hint: 'Warns at 80% and at the cap' },
        Pick ? (
          <Pick key="set-daily-pick" value={among(String(prefs.dailyUsd), dailyOptions)} options={dailyOptions} onSelect={v => void setDailyCap($, Number(v) || 0)} />
        ) : (
          <Button key="set-daily" label={`Daily cap: ${prefs.dailyUsd ? `${fmtCost(prefs.dailyUsd)} a day` : 'off'} ▸`} plain onPress={async () => setDailyCap($, nextStep(DAILY_STEPS, (await read($, settings)).dailyUsd))} />
        ),
        typeField('set-daily-type', `${sym}, 0 = off`, v => void typeMoney($, 'daily', v)),
      ),
      row(
        'opt-budget',
        tm,
        { icon: '🎯', label: 'Budget per task', hint: 'Warns when a task nears it' },
        Pick ? (
          <Pick key="set-budget-pick" value={among(String(prefs.budgetUsd), budgetOptions)} options={budgetOptions} onSelect={v => void setBudget($, Number(v) || 0)} />
        ) : (
          <Button key="set-budget" label={`Budget per task: ${prefs.budgetUsd ? fmtCost(prefs.budgetUsd) : 'off'} ▸`} plain onPress={async () => setBudget($, nextStep(BUDGET_STEPS, (await read($, settings)).budgetUsd))} />
        ),
        typeField('set-budget-type', `${sym}, 0 = off`, v => void typeMoney($, 'budget', v)),
      ),
      row('opt-spend', tm, { icon: '📅', label: s.spend.period, hint: 'Days the spend card counts' }, spendControls),
    )
    const tg = tones.guard
    const machine = card(
      'set-guard',
      'guard',
      '🛡︎ Machine Guard',
      row('opt-machine', tg, { icon: '💻', label: 'This computer', hint: 'What Mission Control found' }, <Text key="set-guard-machine" bold color={isDark ? c.text : undefined}>{`🖥︎ ${gd.line}`}</Text>),
      row(
        'opt-ram',
        tg,
        { icon: '🧠', label: 'RAM limit', hint: 'Memory Claude and its agents may use' },
        Pick ? (
          <Pick key="set-ram-pick" value={among(cleanRamLimit(prefs.ramLimit), ramOptions)} options={ramOptions} onSelect={v => void setRamLimit($, v)} />
        ) : (
          <Button key="set-ram" label={`RAM Claude may use: ${ramLabel} ▸`} plain onPress={async () => {
            const now = (await read($, settings)).ramLimit
            const opts = ramLimitOptions(now)
            const i = opts.findIndex(o => o.value === cleanRamLimit(now))
            await setRamLimit($, (opts[(i + 1) % opts.length] ?? opts[0])?.value ?? 'auto')
          }} />
        ),
        typeField('set-ram-type', 'GB, like 12', v => void typeRamLimit($, v)),
      ),
      row(
        'opt-agents',
        tg,
        { icon: '👥', label: 'Max agents', hint: 'Auto works it out from RAM' },
        Pick ? (
          <Pick key="set-agents-pick" value={among(String(maxNow), agentOptions)} options={agentOptions} onSelect={v => void setMaxAgents($, Number(v) || 0)} />
        ) : (
          <Button key="set-agents" label={`Max agents at once: ${maxNow || gd.autoLabel} ▸`} plain onPress={async () => {
            const now = cleanMaxAgents((await read($, settings)).maxAgents)
            await setMaxAgents($, [0, ...MAX_AGENTS_STEPS].find(v => v > now) ?? 0)
          }} />
        ),
        typeField('set-agents-type', 'agents, like 24', v => void typeMaxAgents($, v)),
      ),
      row(
        'opt-kill',
        tg,
        { icon: '🔪', label: 'Kill switch', hint: 'Over the limit? Stops big builds' },
        Pick ? (
          <Pick key="set-kill-pick" value={among(cleanKillSwitch(prefs.killSwitch), killChoices)} options={killChoices} onSelect={v => void setKillSwitch($, cleanKillSwitch(v))} />
        ) : (
          <Button key="set-kill" label={`Kill switch: ${isKillOn ? 'On' : 'Off'} ▸`} plain onPress={async () => setKillSwitch($, cleanKillSwitch((await read($, settings)).killSwitch) === 'on' ? 'off' : 'on')} />
        ),
      ),
      row(
        'opt-agent-ram',
        tg,
        { icon: '🧮', label: 'RAM per agent', hint: 'Learned from agents that ran' },
        chip('set-agent-ram', `🧮︎ ${gd.perAgent}`, tg),
        <Button key="set-agent-ram-reset" label="↺ Reset" plain onPress={() => resetAgentRam($)} />,
      ),
    )
    const tkName = tkStr().setting(tkNow.jobMin, tkNow.agentMin).split(':')[0] ?? 'Timekeeper'
    const tc = tones.crew
    const crewCard = card(
      'set-crew-card',
      'crew',
      '🦀︎ Crew',
      row(
        'opt-crew',
        tc,
        { icon: '🦀', label: 'Crew mode', hint: 'Splits work across helper agents' },
        Pick ? (
          <Pick
            key="set-crew-pick"
            value={among(crewChoice, crewOptions)}
            options={crewOptions}
            onSelect={v => void setCrewChoice($, v === 'off' || v === 'every' ? v : 'big')}
          />
        ) : (
          <Button
            key="set-crew"
            label={`${box(prefs.crewMode)} Crew mode: ${prefs.crewAlways ? 'every job' : 'big jobs'}`}
            plain
            onPress={async () => {
              const auto = await readAutoCrew($)
              const isOn = !auto.on
              // The stored choice of every job survives off and on again.
              const raw = (await $.store.get('autoCrew').catch(() => null)) as Partial<AutoCrew> | null
              const always = raw?.always === true
              await $.store.set('autoCrew', { ...auto, on: isOn, always }).catch(() => undefined)
              if (!isOn) await update($, session, prev => ({ ...prev, crewMode: '' }))
              await update($, settings, prev => ({ ...prev, crewMode: isOn, crewAlways: isOn && always }))
            }}
          />
        ),
      ),
      row(
        'opt-oneshot',
        tc,
        { icon: '⏩', label: 'One-shot plans', hint: 'Once you approve a plan' },
        Pick ? (
          <Pick key="set-oneshot-pick" value={among(shotValue, SHOT_OPTIONS)} options={SHOT_OPTIONS} onSelect={v => void setOneShot($, cleanOneShot(v))} />
        ) : (
          <Button key="set-oneshot" label={`One-shot plans: ${prefs.oneShot === 'on' ? 'on' : prefs.oneShot === 'off' ? 'off' : 'ask each time'} ▸`} plain onPress={async () => setOneShot($, nextOneShot(cleanOneShot((await read($, settings)).oneShot)))} />
        ),
      ),
      row(
        'opt-ultra-by',
        tc,
        { icon: '⚡', label: 'Ultra decided by', hint: 'Who grants max effort' },
        Pick ? (
          <Pick key="set-ultraby-pick" value={among(ultraBy, ULTRA_BY_OPTIONS)} options={ULTRA_BY_OPTIONS} onSelect={v => void setUltraBy($, cleanUltraBy(v))} />
        ) : (
          <Button key="set-ultraby" label={`Ultra decided by: ${ultraBy === 'manager' ? 'Manager' : 'Me'} ▸`} plain onPress={async () => setUltraBy($, cleanUltraBy((await read($, settings)).ultraBy) === 'manager' ? 'me' : 'manager')} />
        ),
      ),
      switchRow('opt-staffing', tc, '🧩', 'Smart staffing', 'Picks a model by job; with the brain on, only where none was given', prefs.staffing, async () => setFlag($, 'staffing', !(await read($, settings)).staffing)),
      switchRow('opt-brain', tc, '🧠', 'Staffing brain', 'Manager picks model + effort per task', prefs.brain, async () => setFlag($, 'brain', !(await read($, settings)).brain)),
      row(
        'opt-timekeeper',
        tc,
        { icon: '⏱', label: tkName, hint: 'Nudges when a job runs long', isOn: tkNow.on, onText: `ON · ${tkNow.jobMin}/${tkNow.agentMin} min` },
        Svg ? (
          <Button key="set-timekeeper" label={tkNow.on ? 'Turn off' : 'Turn on'} plain onPress={async () => setTimekeeper($, { on: !(await read($, timekeeper)).on })} />
        ) : (
          <Box key="set-timekeeper-box" flexDirection="row" columnGap={1}>
            <Button key="set-timekeeper" label={`${box(tkNow.on)} ${tkStr().setting(tkNow.jobMin, tkNow.agentMin)}`} plain onPress={async () => setTimekeeper($, { on: !(await read($, timekeeper)).on })} />
            {chip('set-timekeeper-v', tkNow.on ? 'ON' : 'OFF', tkNow.on ? c.done : OFF)}
          </Box>
        ),
      ),
    )
    const tl = tones.look
    const look = card(
      'set-look',
      'look',
      '🎨 Look and feel',
      row('opt-skin', tl, { icon: '👕', label: 'Skin', hint: 'Restyles the panes and the band', pill: SKIN.name }, <Button key="set-skin" label="Change skin ▸" plain onPress={() => void showPane($, SKINS_PANE, SKIN.tabs.skins)} />),
      row(
        'opt-currency',
        tl,
        { icon: '💵', label: 'Currency', hint: 'What costs are shown in' },
        Pick ? (
          <Pick key="set-currency-pick" value={among(CURRENCY.code, currencyOptions())} options={currencyOptions()} onSelect={v => void setCurrency($, CURRENCIES.find(cur => cur.code === v) ?? CURRENCY)} />
        ) : (
          <Button
            key="set-currency"
            label={`Currency: ${currencyLabel(currencyOf(prefs.currency, CURRENCY.code === prefs.currency ? CURRENCY.rate : undefined))} ▸`}
            plain
            onPress={async () => {
              const i = CURRENCIES.findIndex(cur => cur.code === CURRENCY.code)
              await setCurrency($, CURRENCIES[(i + 1) % CURRENCIES.length] as Currency)
            }}
          />
        ),
      ),
      SKIN.cast ? null : switchRow('opt-simple', tl, '📏', 'Simple band', 'The band in three rows', prefs.simple, async () => setFlag($, 'simple', !(await read($, settings)).simple)),
      switchRow('opt-calm', tl, '🧘', 'Calm mode', 'One status line, no band', prefs.calm, async () => setFlag($, 'calm', !(await read($, settings)).calm)),
      isBoys() ? switchRow('opt-boys-spoilers', tl, '🎬', 'The Boys: spoilers', 'Finale and death eggs (S5)', prefs.boysSpoilers === true, async () => setFlag($, 'boysSpoilers', !(await read($, settings)).boysSpoilers)) : null,
      switchRow('opt-sounds', tl, '🔔', 'Sounds', cyberOf() ? 'Chimes, blips, the MaxTac siren' : "A chime when a job's done", prefs.sounds, async () => {
        const isOn = !(await read($, settings)).sounds
        await $.store.set('sounds', isOn).catch(() => undefined)
        await update($, settings, prev => ({ ...prev, sounds: isOn }))
      }),
      switchRow('opt-voice', tl, '🗣', 'Spoken status', 'Says the result out loud', prefs.voice, async () => setFlag($, 'voice', !(await read($, settings)).voice)),
      switchRow('opt-open', tl, '🚪', 'Open on start', 'Opens when Claude starts', prefs.openOnStart, async () => {
        const isOn = !(await read($, settings)).openOnStart
        await $.store.set('openOnStart', isOn).catch(() => undefined)
        await update($, settings, prev => ({ ...prev, openOnStart: isOn }))
      }),
    )
    // The banner: what is set now, at a glance, in the colours of the cards it comes from.
    const status = [
      { text: SKIN.name, tone: tones.look },
      { text: `Crew: ${crewChoice === 'off' ? 'off' : crewChoice === 'every' ? 'every job' : 'big jobs'}`, tone: tones.crew },
      { text: ramStatus(gd.autoLabel, maxNow, ramLabel), tone: tones.guard },
    ]
    const banner =
      e.surface !== 'terminal' && 'Svg' in ui ? (
        (() => {
          const { Svg } = ui
          const W = Math.max(240, Math.min(1100, Math.round((e.props.bodyColumns || 40) * 10) - 8))
          return <Svg key="set-banner" source={settingsBannerSvg(W, status)} alt={`Settings: ${status.map(st => st.text).join(', ')}`} />
        })()
      ) : (
        <Box key="set-banner" flexDirection="row" flexWrap="wrap" columnGap={1}>
          <Text bold color={c.accent}>⚙ Settings</Text>
          {status.map((st, i) => chip(`set-status-${i}`, st.text, st.tone))}
        </Box>
      )
    return (
      <Box flexDirection="column" gap={1} {...(isDark && SKIN.backdrop.fill ? { backgroundColor: SKIN.backdrop.fill } : {})}>
        {banner}
        {money}
        {machine}
        {crewCard}
        {look}
        {card('set-billing', 'billing', '💳 Billing', billingBlock)}
      </Box>
    )
    } catch (err) {
      const { Text } = $.ui.resolve(e)
      return <Text wrap="wrap">{`Settings could not draw: ${String((err as Error)?.stack ?? err).slice(0, 800)}`}</Text>
    }
  })

  // Caliper in auto follows the app's theme: a change in /config redraws it in the new face (in dark or light it does not).
  on('config.set', { key: 'theme' }, async ($, e, next) => {
    const r = await next(e)
    if (r.deny === undefined) {
      APP_LIGHT = String(r.value ?? e.value ?? '').startsWith('light')
      if (CAL_MODE.mode === 'auto' && SKIN.id === 'caliper') applySkin(SKINS.get('caliper') ?? CALIPER_SKIN)
      // Always: useSkin copies the atom back, so a stale `appIsLight` there would undo a later switch to auto.
      await update($, calMode, () => calPack(CAL_MODE, APP_LIGHT))
    }
    return r
  })

  on('command.run', { command: 'skin' }, async ($, e) => {
    const arg = (e.args ?? '').trim().toLowerCase()
    // Caliper's setting rides on the skin word: `/skin caliper light|dark|auto`.
    const calArg = /^caliper\s+(dark|light|auto)$/.exec(arg)
    const calNote = (): string => (CAL_MODE.mode === 'auto' ? `auto → ${calFace()}` : CAL_MODE.mode)
    const listing = skinListing
    if (arg === 'reload') return { text: await skinReload($) }
    const word = /^(new|check)(?:\s+([\s\S]*))?$/i.exec((e.args ?? '').trim())
    if (word) return { text: await skinKitRun($, word[1]!.toLowerCase() === 'new' ? 'new' : 'check', word[2] ?? '') }
    if (arg === 'folder') {
      const folder = await $.store.get('skinsFolder').catch(() => undefined)
      return { text: typeof folder === 'string' ? `Skins folder: ${folder}` : `No "${SKINS_FOLDER}" folder found yet.` }
    }
    if (!arg || arg === 'list') return { text: `Skins (▸ is on):\n${listing()}\nSwitch with /skin <id or name>.${HAS_CYBER ? '' : `\n\n${ADDON_PITCH}`}` }
    const k = arg === 'off' || arg === 'none' ? SKINS.get(DEFAULT_SKIN.id) : skinByWord(calArg ? 'caliper' : arg)
    if (!k) return { text: `No skin "${arg}".\n${listing()}` }
    if (!canWear(k)) return { text: `${k.hidden ? `No skin "${arg}".` : `${k.name} comes with the Cyberpunk Skins add-on.`}\n${ADDON_PITCH}` }
    // CAPRICORN is Edgerunners 2 in CAPRI mode: wear the one skin and let her in (the possession transition plays).
    const isCapricorn = k.id === 'capricorn'
    const worn = isCapricorn ? (SKINS.get('edgerunners-2') as Skin) : k
    if (worn.id === 'caliper') {
      // The setting first (the skin is not worn yet, so nothing draws twice), and the app's theme as it is now.
      if (calArg) await setCalMode($, calArg[1] as CalMode)
      APP_LIGHT = await readAppLight($)
      await update($, calMode, () => calPack(CAL_MODE, APP_LIGHT))
    }
    const from = SKIN
    applySkin(worn)
    await $.store.set('skin', worn.id)
    await update($, skin, () => worn.id)
    await retitle($)
    await er2ContextRule($, er2Ctx).catch(() => undefined)
    // CAPRI's takeover has its own transition; every other `/skin` gets the generic switch.
    if (!isCapricorn) await noteSwitch($, from).catch(() => undefined)
    if (isCapricorn) {
      if (!(await setEr2Mode($, 'capri', false))) await foundSecret($, CAPRICORN_SKIN).catch(() => undefined)
      return { text: `Skin: ${worn.name} (CAPRI mode).` }
    }
    if (k.hidden) await foundSecret($, k)
    return { text: `Skin: ${k.name}${k.id === 'caliper' ? ` (${calNote()})` : ''}.` }
  })

  on('command.run', { command: 'autocrew' }, async ($, e) => {
    const arg = e.args.trim().toLowerCase()
    // A context line outside 10–95%, or any other word, is answered, not quietly
    // clamped or read as a request for the state.
    const pct = /^\d+%?$/.test(arg) ? parseInt(arg, 10) : NaN
    if (arg && arg !== 'on' && arg !== 'off' && arg !== 'always' && !(pct >= 10 && pct <= 95)) {
      return { text: 'Usage: /autocrew for its state, /autocrew on|off, /autocrew always (every job, small ones too; on goes back to big jobs only), or /autocrew <10–95> to call the crew past that context %' }
    }
    const auto = await readAutoCrew($)
    const next: AutoCrew =
      arg === 'on' ? { ...auto, on: true, always: false }
      : arg === 'always' ? { ...auto, on: true, always: true }
      : arg === 'off' ? { ...auto, on: false, always: false }
      : arg ? { ...auto, on: true, ctxPct: pct }
      : auto
    if (next !== auto) await $.store.set('autoCrew', next).catch(() => undefined)
    await update($, settings, prev => ({ ...prev, crewMode: next.on, crewAlways: next.always === true }))
    if (!next.on) await update($, session, prev => ({ ...prev, crewMode: '' }))
    else if (!next.always) await dropEveryJob($)
    return {
      text: next.always
        ? 'Crew mode on for every job: small ones go to a sub-agent too. /autocrew on goes back to big jobs only.'
        : next.on
        ? `Crew mode on: a big job (a long brief, 4+ asks, 6+ files, a codebase sweep, a 6-step plan, or context past ${next.ctxPct}%) is split across sub-agents.`
        : 'Crew mode off: big jobs stay in this session.',
    }
  })

  on('command.run', { command: 'tokens' }, async ($, e) => {
    const [verb = '', arg = '', target = ''] = (e.args ?? '').trim().split(/\s+/)
    // `/tokens model <id> <model|off>`: price an id with no model name in it (a Bedrock
    // application inference profile ARN) as the model it stands for.
    if (verb === 'model') {
      if (!arg) {
        const rows = Object.entries(modelAliases)
        return { text: rows.length ? `Model map:\n${rows.map(([id, to]) => `${id} → ${modelName(to)}`).join('\n')}` : 'No mapped models. Usage: /tokens model <id or ARN> <opus|sonnet|haiku|fable or a full model id>' }
      }
      const kept = ((await $.store.get(MODEL_KEY).catch(() => undefined)) ?? {}) as Record<string, string>
      const id = arg.toLowerCase()
      if (target === 'off') {
        const { [id]: _gone, ...rest } = kept
        await $.store.set(MODEL_KEY, rest)
        await loadModelAliases($)
        return { text: `Unmapped ${arg}.` }
      }
      const to = FAMILY_LATEST[target.toLowerCase()] ?? (hasFamily(target) ? target : '')
      if (!to) return { text: 'Usage: /tokens model <id or ARN> <opus|sonnet|haiku|fable or a full model id like claude-sonnet-5-5>, or /tokens model <id> off' }
      await $.store.set(MODEL_KEY, { ...kept, [id]: to })
      await loadModelAliases($)
      return { text: `${arg} now prices as ${modelName(to)}.` }
    }
    // `/tokens spend <period>`: the card follows the pick, and the answer says the sums.
    // `/tokens export [period]`: the same period as a FOCUS-style CSV in Downloads.
    if (verb === 'spend' || verb === 'export') {
      const got = parseSpendArgs((e.args ?? '').trim().split(/\s+/).slice(1))
      if (got.error) return { text: got.error }
      const at = await $.clock.now()
      if (verb === 'export') {
        const r = await exportSpend($, spendIo, await spendDirs($), got.period ?? (await read($, spend)).period, at)
        if (r.error) return { text: r.error }
        return { text: `Saved ${r.lines} line${r.lines === 1 ? '' : 's'} · ${r.from} to ${r.to} · ${fmtTokens(r.tokens)} tokens · ≈$${r.cost.toFixed(2)} USD${r.note ? ` (${r.note})` : ''}\n${r.path}` }
      }
      if (got.period) await setSpendPeriod($, spendIo, got.period)
      const sp = await read($, spend)
      const day = todayOn(await read($, today), at)
      const v = spendCard(sp, { date: day.date, cost: day.costUsd, tokens: day.tokens }, at, tr().spend)
      const note = sp.status === 'reading' ? tr().spend.reading : sp.status === 'off' ? 'no transcripts to read: the log only' : ''
      return { text: `${v.label}: ≈${fmtCost(v.cost)} · ${fmtTokens(v.tokens)} ${tr().tokensWord}${note ? ` (${note})` : ''}` }
    }
    // Anything but a report, a budget or autopilot on|off gets the usage line.
    if ((verb && verb !== 'autopilot' && verb !== 'budget' && verb !== 'warm' && verb !== 'staffing' && verb !== 'brain' && verb !== 'guardrails' && verb !== 'ultra' && verb !== 'daily' && verb !== 'receipt' && verb !== 'rescue' && verb !== 'whatif' && verb !== 'pr') || ((verb === 'autopilot' || verb === 'warm') && arg && arg !== 'on' && arg !== 'off')) {
      return { text: 'Usage: /tokens for a report, /tokens budget <dollars|off>, /tokens autopilot <on|off>, /tokens warm <on|off>, /tokens staffing <on|off>, /tokens brain <on|off>, /tokens ultra <manager|me|add|remove|list|off> [role], /tokens daily <dollars|off>, /tokens receipt, /tokens pr, /tokens whatif, /tokens rescue, /tokens spend today|week|month [YYYY-MM]|<from YYYY-MM-DD> <to YYYY-MM-DD>, /tokens export [period], /tokens model <id> <model|off>' }
    }
    if (verb === 'warm') {
      const isOn = arg !== 'off'
      await setKeepWarm($, isOn)
      return {
        text: isOn
          ? 'Keep-warm on: a small side request refreshes the prompt cache before it lapses, only when it should save more than it costs. It never enters the chat. On a Pro or Max plan it uses a little quota instead of money.'
          : 'Keep-warm off.',
      }
    }
    if (verb === 'receipt') {
      const text = receiptText(await read($, manager), await read($, agents), await read($, env), await $.clock.now())
      const copied = await $.ui.copy({ text }).catch(() => ({ isCopied: false }))
      return { text: `${text}\n\n${copied.isCopied ? '(Copied: paste it into a PR or a chat.)' : '(Select and copy it from here.)'}` }
    }
    if (verb === 'rescue') {
      const at = await $.clock.now()
      const quiet = quietOf(await read($, agents))
      // `/tokens rescue retry 2`: the action is the second word, the pick the third.
      const act = arg
      const pick = target
      if (act !== 'retry' && act !== 'nudge') return { text: rescueText(quiet, at, fmtTime) }
      const chosen = pickQuiet(quiet, pick)
      if (!chosen.length) return { text: quiet.length ? `Which one? /tokens rescue ${act} <1-${quiet.length}|all>` : rescueText(quiet, at, fmtTime) }
      const lines: string[] = []
      for (const a of chosen) lines.push(act === 'retry' ? (await retryOnHaiku($, a)).text : await nudge($, a))
      return { text: lines.join('\n') }
    }
    if (verb === 'whatif') {
      const st = await read($, session)
      const w = await read($, watch)
      const info = await read($, env)
      const out = coachWhatIf(info, await read($, agents), w, st.promptTokens && st.model ? { promptTokens: st.promptTokens, model: st.model } : undefined)
      // One tap to turn it on: the best scenario's command waits in the prompt box, Tab to take.
      const shown = out.best ? await $.prompt.suggest({ text: out.best.cmd }).catch(() => ({ isShown: false })) : { isShown: false }
      return { text: `${whatIfText(out, fmtCost)}${shown.isShown ? '\n(Tab puts it in the prompt box.)' : ''}` }
    }
    if (verb === 'pr') {
      const crew = crewOf(await read($, agents), await read($, manager))
      const boss = await read($, manager)
      const info = await read($, env)
      const where = await repoAndBranch($)
      // The tokens are the task's, the main loop's with the crew's, like its cost.
      const tokens = Math.max(crew.reduce((n, a) => n + a.tokens, 0), sumTokens(info) - (boss.tokensAtStart ?? sumTokens(info)))
      const badge = prBadge({ costUsd: Math.max(0, info.costUsd - (boss.costAtStart ?? info.costUsd)), agents: crew.length, tokens, ...where }, fmtCost, fmtTokens)
      const copied = await $.ui.copy({ text: badge.text }).catch(() => ({ isCopied: false }))
      return { text: `${badge.text}\n\n${copied.isCopied ? '(Copied: paste it into the PR description.)' : '(Select and copy it from here.)'}` }
    }
    if (verb === 'daily') {
      const dollars = arg === 'off' ? 0 : Number(arg.replace(/^\$/, ''))
      if (!arg || !Number.isFinite(dollars) || dollars < 0) return { text: `Usage: /tokens daily 2  (dollars a day), or /tokens daily off${dailyCapUsd ? `. Now: ${fmtCost(dailyCapUsd)} a day, ≈${fmtCost(todayCostUsd)} spent today` : ''}` }
      await setDailyCap($, dollars)
      return { text: dollars ? `Daily cap set: ${fmtCost(dollars)} a day (≈${fmtCost(todayCostUsd)} so far today). The Token Manager warns at 80% and 100%.` : 'Daily cap off.' }
    }
    if (verb === 'ultra') {
      // `/tokens ultra manager|me`: who decides Ultra.
      const by = parseUltraBy((e.args ?? '').trim().slice('ultra'.length))
      if (by) {
        await setUltraBy($, by)
        return { text: ultraBySaid(by) }
      }
      const running = (await read($, agents)).filter(a => a.status === 'running' && a.isUltra).length
      const done = ultraCommand(ultraRules, (e.args ?? '').trim().slice('ultra'.length), running)
      ultraRules = done.rules
      await $.store.set(ULTRA_KEY, ultraRules).catch(() => undefined)
      return { text: done.text }
    }
    if (verb === 'staffing') {
      if (arg && arg !== 'on' && arg !== 'off') return { text: 'Usage: /tokens staffing <on|off>' }
      await setFlag($, 'staffing', arg !== 'off')
      return { text: smartStaffing ? `Smart staffing on: agents launched without a model get one by job. Reading: Haiku, low effort. Routine edits: Sonnet, medium. Design, review, security and debugging: the session model, high.${brainOn ? ' The Staffing brain is on, so it decides first and uses this read only to fill in.' : ''}` : 'Smart staffing off.' }
    }
    // `guardrails` is the old name: it sets the Staffing brain and says so.
    if (verb === 'brain' || verb === 'guardrails') {
      if (arg && arg !== 'on' && arg !== 'off') return { text: `Usage: /tokens ${verb} <on|off>` }
      if (arg) await setFlag($, 'brain', arg === 'on')
      const said = brainSaid(brainOn)
      return { text: verb === 'guardrails' ? `Model guardrails are now the Staffing brain (/tokens brain ${brainOn ? 'off' : 'on'}). ${said}` : said }
    }
    if (verb === 'autopilot') {
      const isOn = arg !== 'off'
      await setAutopilot($, isOn)
      return { text: isOn ? 'Autopilot on: read-only explorers run on Haiku unless you pick a model.' : 'Autopilot off.' }
    }
    if (verb === 'budget') {
      const dollars = arg === 'off' ? 0 : Number(arg.replace(/^\$/, ''))
      // No amount is a question, not "off": it says the budget and leaves it be.
      if (!arg || !Number.isFinite(dollars) || dollars < 0) {
        const now = Number(await $.store.get('budgetUsd').catch(() => 0)) || 0
        return { text: `Usage: /tokens budget 2  (dollars per task), or /tokens budget off${now ? `. Now: ${fmtCost(now)} per task` : ''}` }
      }
      await setBudget($, dollars)
      return { text: dollars ? `Budget set: ${fmtCost(dollars)} per task. The Token Manager warns at 80% and 100%.` : 'Budget off.' }
    }
    const at = await $.clock.now()
    const watched = await read($, watch)
    const r = tokenReport(liveEnv(await read($, env), at), await read($, agents), await read($, manager), watched, at)
    const current = (await read($, env)).model ?? ''
    const unpriced = current && !hasFamily(resolveModel(current)) ? [`! ${current} has no model name in it, so costs assume Opus 5.5 prices. Fix: /tokens model ${current} sonnet (or opus, haiku)`] : []
    return {
      text: [
        `Token Manager: ${MOOD_WORD[r.mood]}`,
        ...unpriced,
        `Smart staffing ${smartStaffing ? `on${staffSavedText()}` : `off (/tokens staffing on)${staffSavedText()}`} · autopilot ${watched.autopilot ? 'on' : 'off'}`,
        `🧠 Staffing brain ${brainOn ? `on${brainCount ? ` · ${brainCount} agent${brainCount === 1 ? '' : 's'} staffed this session (savings in the line above)` : ''}` : 'off (/tokens brain on)'}`,
        `${ultraLine((await read($, agents)).filter(a => a.status === 'running' && a.isUltra).length, ultraRules.length)} · decided by ${ultraBy === 'manager' ? 'the Manager (/tokens ultra me)' : 'you (/tokens ultra manager)'}`,
        ...(isApiCredits(BILLING) ? [`${modeChip(BILLING)} · ${spendLine(API_SPEND, dayOf(at), fmtCost)}`] : []),
        `Burn ${fmtTokens(r.burnPerMin)}/min · this task ${fmtTokens(r.taskTokens)} (≈${fmtCost(r.taskCost)})${r.cachedPct === null ? '' : ` · ${r.cachedPct}% cached`}`,
        ...(() => {
          const kw = (watched.warm ?? BLANK_WARM)
          return kw.on ? [`Keep-warm on · ${kw.count} refresh${kw.count === 1 ? '' : 'es'} · spent ≈${fmtCost(kw.spentUsd)} · saved ≈${fmtCost(Math.max(0, kw.savedUsd))}${kw.halted ? ` · paused: ${kw.halted}` : ''}`] : []
        })(),
        ...r.tips.map(tp => `${['✓', '!', '‼'][tp.level]} ${tp.text}`),
      ].join('\n'),
    }
  })

  on('command.run', { command: 'prefs' }, async ($, e) => {
    const args = (e.args ?? '').trim()
    const [verb = '', ...rest] = args.split(/\s+/)
    const text = args.slice(verb.length).trim()
    const rules = cleanRules(await $.store.get(MEMORY_KEY))
    const note = '\n(New rules apply from the next session.)'

    if (verb === 'add' && text) {
      const saved = await saveRules($, [...rules, text])
      return { text: `Saved rule ${saved.length}.${note}` }
    }
    if (verb === 'remove') {
      const n = Number(rest[0])
      if (!Number.isInteger(n) || n < 1 || n > rules.length) return { text: `No rule ${rest[0] ?? ''}. ${listRules(rules)}` }
      await saveRules($, rules.filter((_, i) => i !== n - 1))
      return { text: `Removed rule ${n}.${note}` }
    }
    if (verb === 'clear') {
      await saveRules($, [])
      return { text: `All rules cleared.${note}` }
    }
    await update($, memory, () => rules)
    await showPane($, MEMORY_PANE, 'Memory')
    return { text: listRules(rules) }
  })

  on('ui.render', { component: 'Pane', requestId: MEMORY_PANE }, async ($, e) => {
    await useSkin($)
    const { Box, Text, Button } = $.ui.resolve(e)
    const rules = await read($, memory)
    return (
      <Box flexDirection="column" gap={1}>
        <Text bold>How Claude answers you</Text>
        {rules.length === 0 && <Text dimColor>No rules yet. Add one: /prefs add keep answers short</Text>}
        {rules.map((r, i) => (
          <Box key={`rule-${i}`} flexDirection="row" gap={1}>
            <Text wrap="wrap">{`${i + 1}. ${r}`}</Text>
            <Button key={`forget-${i}`} label={`Forget rule ${i + 1}`} plain onPress={() => saveRules($, rules.filter((_, j) => j !== i))}>
              ✕
            </Button>
          </Box>
        ))}
        <Text dimColor>Sent to Claude at the start of every session. Changes apply next session.</Text>
      </Box>
    )
  })

  // Tool rows in the skin: a status rail, icon, verb, target and outcome.
  on('ui.render', { component: 'ToolUse' }, async ($, e, next) => {
    const k = await useSkin($)
    // A light skin's chat colours are dark ones: it leaves the rows to the app.
    if (!k.chat || !k.dark) return next(e)
    const ui = $.ui.resolve(e)
    const { Box, Text } = ui
    const c = k.colors
    const { tool, input, isRunning, isErrored, isInterrupted } = e.props
    const { verb, real } = toolLabel(tool)
    const target = callTarget(tool, input)
    const tone = isErrored ? c.alert : isInterrupted ? c.warn : isRunning ? c.accent : c.done
    const status = isErrored ? '✗ failed' : isInterrupted ? '■ stopped' : isRunning ? '▸ running' : '✓'
    const diff = editDiff(tool, input)
    const row = (
      <Box flexDirection="row" alignItems="center" gap={1} paddingX={1} backgroundColor={c.tile} borderStyle="single" borderColor={c.line}>
        <Text color={tone} bold>
          ▍
        </Text>
        <Text color={c.accent}>{TOOL_ICONS[tool] ?? (tool.startsWith('mcp__') ? '◈' : '◆')}</Text>
        <Text color={c.text} bold>
          {verb}
        </Text>
        {verb !== real && <Text color={c.muted}>{real}</Text>}
        <Text color={c.subtext} wrap="truncate-end">
          {target}
        </Text>
        <Box flexGrow={1} />
        {diff && (
          <Text color={c.done} bold>
            +{diff.added}
          </Text>
        )}
        {diff && diff.removed > 0 && (
          <Text color={c.alert} bold>
            −{diff.removed}
          </Text>
        )}
        <Text color={tone} bold={isRunning || isErrored}>
          {status}
        </Text>
      </Box>
    )
    if (!diff || isErrored) return row
    // An edit shows what it changed: the engine's own diff colours, in the skin's frame.
    const { Code } = ui as unknown as { Code: (props: Record<string, unknown>) => unknown }
    return (
      <Box flexDirection="column">
        {row}
        <Box flexDirection="column" paddingX={1} backgroundColor={c.tile} borderStyle="single" borderColor={c.line}>
          <Code source={diff.source} format={diff.isNew ? 'source' : 'diff'} path={diff.path} startLine={diff.isNew ? 1 : undefined} />
          {diff.more > 0 && <Text color={c.muted}>… {diff.more} more lines</Text>}
        </Box>
      </Box>
    )
  })

  // Replies in the skin: code fences as cards with their language and numbered
  // lines, tables framed, Mermaid flowcharts and pies drawn, LaTeX as symbols.
  // A reply with none of these stays the app's own drawing.
  on('ui.render', { component: 'AssistantMessage' }, async ($, e, next) => {
    const k = await useSkin($)
    if (!k.chat || !k.dark || e.props.isSummary) return next(e)
    const blocks = splitBlocks(e.props.text)
    if (blocks.every(b => b.kind === 'md' && !hasInlineMath(b.text))) return next(e)
    const ui = $.ui.resolve(e)
    const { Box, Text } = ui
    const { Code, Markdown } = ui as unknown as { Code: (props: Record<string, unknown>) => unknown; Markdown: (props: Record<string, unknown>) => unknown }
    const c = k.colors
    const W = Math.max(280, Math.min(760, ((e.viewport?.columns ?? 100) - 6) * 8))
    const frame = (key: string, label: string, meta: string, body: unknown) => (
      <Box key={key} flexDirection="column" backgroundColor={c.tile} borderStyle="single" borderColor={c.line} paddingX={1}>
        <Box flexDirection="row" gap={1}>
          <Text color={c.accent} bold>
            ▍{label}
          </Text>
          <Text color={c.muted}>{meta}</Text>
        </Box>
        {body as never}
      </Box>
    )
    return (
      <Box flexDirection="column" gap={1}>
        {blocks.map((b, i) => {
          if (b.kind === 'md') return <Markdown key={`md-${i}`} text={inlineMath(b.text)} />
          if (b.kind === 'code') {
            const n = b.text.split('\n').length
            return frame(`code-${i}`, b.lang || 'code', `${n} ${n === 1 ? 'line' : 'lines'}`, <Code source={b.text.slice(0, 60_000)} language={b.lang || undefined} startLine={1} />)
          }
          if (b.kind === 'table') {
            const rows = b.text.split('\n').length - 2
            return frame(`table-${i}`, 'table', `${rows} ${rows === 1 ? 'row' : 'rows'}`, <Markdown text={inlineMath(b.text)} />)
          }
          if (b.kind === 'math')
            return frame(
              `math-${i}`,
              'math',
              '',
              <Text color={c.text} bold>
                {texToUnicode(b.text)}
              </Text>,
            )
          const chart =
            e.surface === 'desktop' && 'Svg' in ui
              ? mermaidChart(b.text, W, {
                  font: k.font,
                  tile: c.tile,
                  text: c.text,
                  subtext: c.subtext,
                  line: c.line,
                  accent: c.accent,
                  colors: k.roles,
                  chamfer: k.corners === 'chamfer',
                })
              : null
          if (chart) {
            const { Svg } = ui as unknown as { Svg: (props: Record<string, unknown>) => unknown }
            return frame(`chart-${i}`, 'chart', 'mermaid', <Svg source={chart.svg} alt={mermaidAlt(b.text)} width={W} height={chart.height} />)
          }
          return frame(`chart-${i}`, 'mermaid', 'shown as code', <Code source={b.text} language="mermaid" />)
        })}
      </Box>
    )
  })

  // The spinner speaks the skin's words while the turn thinks or waits; a real
  // step ("Creating notes.md") keeps its own text.
  on('ui.render', { component: 'Spinner' }, async ($, e, next) => {
    const k = await useSkin($)
    if (!k.chat || !k.words.length || e.props.message) return next(e)
    const isPlain = e.surface !== 'desktop' || e.props.word === 'Working' || e.props.mode === 'thinking' || e.props.mode === 'requesting'
    if (!isPlain) return next(e)
    if (isBoys() && SKIN.id !== 'noir' && boysState().inFlight >= 4) {
      const at = await $.clock.now().catch(() => Date.now())
      const words = SKIN.words
      return next({ ...e, props: { ...e.props, word: `${words[Math.floor(at / 500) % words.length] ?? skinWord(e.props.word)} · 2×`, suffix: turboSuffix(at) } })
    }
    return next({ ...e, props: { ...e.props, word: skinWord(e.props.word) } })
  })

  // Always drawn (a survey aside): the flow when one is reported, else an idle row
  // whose crab walks while Claude or any subagent works.
  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey) return next(e)
    await useSkin($)
    const reported = await read($, flow)
    const f = reported ?? idleFlow()
    // Draw this row with the other mods' bands beneath it. Claude Code's own placeholder ({ type: 'engine' }) is
    // never nested: the desktop drops a band that nests it.
    const drawn = await Promise.resolve(next(e)).catch(() => null)
    const below = drawn && typeof drawn === 'object' && (drawn as { type?: string }).type !== 'engine' ? drawn : null

    const ui = $.ui.resolve(e)
    const { Box, Text, Button } = ui
    // The tick: it moves only when something drawn from the time changes, so a
    // second passing alone draws nothing.
    await read($, bandTick)
    const bandAt = await $.clock.now().catch(() => 0)
    const isDesktop = e.surface !== 'terminal' && 'Svg' in ui
    const band = bandView(await bandInput($, isDesktop), bandAt, e.props.isWorking)
    const { list, info, crew, isWorking, bgCount, waitingOn, idleText, tkBand } = band
    const gd = await read($, guard)
    // Calm mode: the band steps aside for one line under the prompt.
    if ((await read($, settings)).calm) {
      const working = list.filter(a => a.status === 'running').length
      const quiet = list.filter(isQuiet).length
      const hud = band.hud
      const pct = hud?.progress === null || hud?.progress === undefined ? '' : ` · ${Math.round(hud.progress * 100)}%`
      $.ui.status(`🦀 ${hud?.status ?? (isWorking ? 'Working' : 'Idle')}${pct}${working ? ` · ${working} working` : ''}${quiet ? ` · ⚠ ${quiet} quiet` : ''} · ≈${fmtCost(info.costUsd)} · ctx ${info.contextPct}%`)
      // Other mods' rows still show; this one's band steps aside.
      return <Box flexDirection="column">{below}</Box>
    }
    const text = idleText ?? label(f)
    // The desktop draws a Button's label, not its children, in a slot about 96px wide
    // beside the band: a long label spilled out of it. Keep both labels short.
    const crewButton = (
      <Button key="crab-agents" label={crew ? `◈ ${crew}` : '◈'} plain onPress={() => void togglePane($)}>
        {crew ? `◈ ${crew}` : '◈'}
      </Button>
    )
    const percent = idleText ? '' : `${Math.round(ratio(f) * 100)}%`
    // ✕ clears the reported flow; the row goes back to idle rather than away.
    const dismiss = reported ? (
      <Button key="crab-dismiss" label="✕" plain onPress={() => update($, flow, () => null)}>
        ✕
      </Button>
    ) : null

    // The terminal's element table is completed with an `Svg` that draws nothing: test the surface too.
    if (isDesktop && 'Svg' in ui && band.hud) {
      const { Svg } = ui
      const hud = { ...band.hud, simple: !SKIN.cast && (await read($, settings)).simple }
      const outH = themeOf()?.slimBand ? slimHeight() : hud.simple ? SIMPLE_OUT_H : HUD_OUT_H
      // About 8 CSS px per reported column; the rest is the count, the dismiss
      // and their gaps. No floor above the slot: a row wider than it would wrap.
      // The desktop reports cells, not pixels, and its cells are not a fixed width: draw a
      // little wider than the columns suggest and let the image shrink to the slot it gets,
      // so it neither leaves the row half empty nor runs past the edge.
      const width = Math.max(180, Math.min(1600, Math.round((e.props.bodyColumns || 100) * 9.5) - 48))
      // Drawn larger to read at a glance, but never taller than the slot the app
      // gives the band (about 18 px a row): past that it would scroll.
      const room = e.props.maxRows > 0 ? e.props.maxRows * 18 - 6 : Infinity
      const bandScale = Math.max(0.8, Math.min(HUD_SCALE, room / outH))
      const bandH = Math.round(outH * bandScale)
      return (
        <Box flexDirection="column">
          <Box flexDirection={isRtl() ? 'row-reverse' : 'row'} alignItems="center" gap={1}>
            <Svg source={steady(`band:${e.surface}`, (() => {
              const full = hudBandSvg(Math.round(width / bandScale), hud)
              return switchBand(full.length < 120_000 ? full : hudBandSvg(Math.round(width / bandScale), { ...hud, lite: true }), bandAt)
            })().replace(/^<svg([^>]*?) width="[^"]*" height="[^"]*"/, `<svg$1 width="${width}" height="${bandH}"`), bandAt)} alt={`${hud.title}: ${hud.status}${hud.activity ? `, ${hud.activity}` : ''}${hud.progress === null ? '' : `, ${Math.round(hud.progress * 100)}%`}, context ${info.contextPct}%${bgCount ? `, ${bgCount} ${tr().bgBand}` : ''}`} />
            <Box flexDirection="column" gap={1} alignItems="center">
              {/* The app draws a Button's children as-is: keep them to a glyph and the count. */}
              {crewButton}
              {dismiss}
            </Box>
          </Box>
          {below}
        </Box>
      )
    }

    const cols = e.props.bodyColumns
    const titleW = Math.max(8, Math.min(30, f.title.length + 2, Math.floor(cols / 3)))
    // The background count takes its own columns out of the bar's, so the buttons stay put.
    const bgLabel = bgCount ? `⧗ ${bgCount}` : ''
    const width = Math.max(6, Math.min(40, cols - titleW - 32 - (bgLabel ? bgLabel.length + 2 : 0)))
    return (
      <Box flexDirection="column">
        <Box flexDirection="row" gap={2}>
          <Box width={titleW} flexShrink={0}>
            <Text color={f.isFinished ? DONE : ACCENT}>● </Text>
            <Text wrap="truncate-end">{f.title}</Text>
          </Box>
          <Text color={f.isFinished ? DONE : ACCENT}>{barText(f, width)}</Text>
          <Text bold>{text}</Text>
          {percent ? <Text dimColor>{percent}</Text> : null}
          <Text color={CLAY}>{isWorking ? '▣' : '□'}</Text>
          <Text color={gaugeColor(info.contextPct)}>◔ {info.contextPct}%</Text>
          {tkBand ? <Text color={budgetTone(tkBand.usedMs, tkBand.min) || undefined}>⏱ {budgetLabel(tkBand.usedMs, tkBand.min)}</Text> : null}
          {isWorking && gd.usedGb >= 0 ? <Text color={gd.isTight ? SKIN.colors.alert : undefined} dimColor={!gd.isTight}>{paneLine(gd.limitGb, gd.usedGb, list.filter(a => a.status === 'running').length + gd.others, gd.max, true, gd.sessions)}</Text> : null}
          {bgLabel ? <Text color={ACCENT}>{bgLabel}</Text> : null}
          {crewButton}
          {dismiss}
        </Box>
        {below}
      </Box>
    )
  })
}
