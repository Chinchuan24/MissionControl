// NVIDIA (unofficial fan parody), phase 2B: who has the band's room. An act drawn on the band (a typed act, a replay, or one of
// the director's fights, set pieces and roamers, playing or pinned ahead of its start) gets the room: the GPU glitch, the job
// surge, RTX ON's reflection and sweep, and the ambient routes and packets step aside while it is drawn (a fight's band cut is
// up to ~30 k; the band's cap is 70 k). Its own module so the trace, the glitch and the gloss can all ask without a cycle.
import { nvActAt } from './nvidia-eggs'
import { nvSlotAct } from './nvidia-fights'

/** Is an act drawn on the band at `at` (playing, or pinned ahead of its start)? */
export const nvActDrawn = (at: number, working: boolean): boolean => Boolean(nvActAt(at) ?? nvSlotAct(at, working))
