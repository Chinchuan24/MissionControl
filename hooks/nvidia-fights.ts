// NVIDIA (unofficial fan parody), phase 2B: the five fights (stub, being filled).
import type { NvAct } from './nvidia-eggs'

let WORKING = false
/** The band tells the fights whether a job works (the org drawer has no flag of its own). */
export const noteNvWorking = (w: boolean): void => { WORKING = w }
export const nvWorking = (): boolean => WORKING
/** The director's act (a fight, a set piece, a roamer) playing or drawn ahead at `at`. */
export const nvSlotAct = (_at: number, _working = WORKING): { kind: string; start: number; act: NvAct } | undefined => undefined
