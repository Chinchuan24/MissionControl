// NVIDIA (unofficial fan parody): the eggs' text pools (nvidia-EGGS.md §8-§10, §2 M3 and M7). Every line is the skin's own joke,
// except the verified quotes in VERIFIED (each under 15 words, with its attribution, from nvidia-research.md). No real prices, no
// tickers, no advice; nothing from the November 2026 scandal; no country named; entity names say (FICTIONAL).

/** The KEYNOTE lower third's headlines (§8.1): one per draw after the session line, seeded by the hour. */
export const HEADLINES = [
  'THE MORE YOU PROMPT, THE MORE YOU SAVE. CITATION PENDING.',
  'LOCAL DEV BUYS ONE GPU TO SAVE MONEY. SAVES SO MUCH HE BUYS TWO.',
  'RECEIPT NOW LONGER THAN THE CODEBASE.',
  'ACCOUNTANT ASKED TO EXPLAIN "SAVINGS". ACCOUNTANT REQUESTS A MINUTE.',
  'YOU SAVED 100% ON THE GPUS YOU DID NOT BUY. ROOKIE NUMBERS.',
  'CHIEF REVENUE DESTROYER DESTROYS AGAIN. REVENUE UNBOTHERED.',
  'TOKENS ARE THE NEW UNIT OF ACCOUNT. YOUR WALLET IS THE OLD ONE.',
  '"BUY MORE," SAYS RECEIPT. RECEIPT HAS A CONFLICT OF INTEREST.',
  'JACKET CONFIRMED FOR NEXT KEYNOTE. MAN ALSO EXPECTED.',
  'STUDY: JACKET ACCOUNTS FOR 12% OF FRAME RATE.',
  'JACKET SPOTTED AT 34°C. JACKET UNBOTHERED.',
  'NEW JACKET ANNOUNCED. SAME AS OLD JACKET. FANS CALL IT A GENERATIONAL LEAP.',
  'SHEARLING COAT STILL ASKING WHEN IT GETS SWAPPED BACK.',
  'VEGAS JACKET 8% SHINIER. NOBODY CAN PROVE IT.',
  'KEYNOTE RUNS LONG. SO DOES YOUR BUILD. COINCIDENCE.',
  'THIS IS NOT A CONCERT. PLEASE LOWER THE GLOW STICKS.',
  'ONE MORE CHIP. NO, A BIGGER ONE. NO, BIGGER.',
  'LITTLE ROBOT UPSTAGES EVERYONE. AGAIN.',
  'OVEN TIMER DINGS. IT IS A DATA CENTRE.',
  'SPATULA COLLECTION DECLINES TO COMMENT.',
  '"I AM AI," SAYS VIDEO. "I AM A YAML FILE," SAYS YOUR REPO.',
  'SLIDE 212 OF 340. AUDIENCE HYDRATES.',
  'SUPER BOWL OF AI ENTERS FOURTH QUARTER. NOBODY KNOWS THE SCORE.',
  'RTX ON: YOUR BUGS NOW HAVE ACCURATE REFLECTIONS.',
  'RTX OFF: YOUR BUGS ARE STILL THERE.',
  'DLSS ENABLED: TEST SUITE UPSCALED FROM 3 TESTS.',
  'THREE OF THESE FOUR FRAMES ARE A SUGGESTION.',
  '4090 PERFORMANCE AT $549.* (*PERFORMANCE SOLD SEPARATELY.)',
  '8GB WAS ENOUGH, SAYS BOX. BOX IS FROM 2016.',
  'GAMER REFRESHES STORE PAGE FOR THE 400TH TIME. PAGE REFRESHES HIM.',
  'GIGARAY STILL NOT AN SI UNIT. COMMITTEE "LOOKING INTO IT".',
  'POWER PLUG WARM TO THE TOUCH. "IT\'S FINE," SAYS PLUG.',
  'PAPER LAUNCH A SUCCESS. PAPER SOLD OUT IN 4 SECONDS.',
  'DRIVER UPDATE FIXES 1 BUG, ADDS 1 OVERLAY.',
  'ARTIST INTENT PRESERVED. ARTIST ASKS WHICH ONE.',
  'EVERYTHING IS AN AI FACTORY IF YOU POINT AT IT LONG ENOUGH.',
  'TOKEN FACTORY REPORTS RECORD OUTPUT. MOSTLY THE WORD "CERTAINLY".',
  'NEXT ARCHITECTURE NAMED AFTER A SCIENTIST. SCIENTISTS RUNNING LOW.',
  'ROADMAP NOW ANNUAL. YOUR ROADMAP STILL "Q3-ISH".',
  'CUDA MOAT GETS DEEPER. LOCAL CROCODILE HIRED.',
  'NVLINK JOINS 72 GPUS. YOU STILL CAN\'T JOIN THE WI-FI.',
  'MOORE\'S LAW ASKED FOR COMMENT. OUT OF OFFICE.',
  'SOFTWARE ATE THE WORLD. AI ORDERING DESSERT.',
  'FEYNMAN ARCHITECTURE DUE 2028. PHYSICISTS FLATTERED.',
  'ALLOCATION UPDATE: YOU ARE NUMBER 1,440,000 IN THE QUEUE.',
  'GPU SEEN IN THE WILD. EXPERTS URGE CALM.',
  'CLUSTER BUILT IN 19 DAYS. YOUR STANDUP STILL RUNNING.',
  'SMALLEST SUPERCOMPUTER DELIVERED BY HAND. SIGNATURE REQUIRED. HIS.',
  'SUBAGENT REQUESTS ONE (1) GPU. REQUEST "UNDER REVIEW".',
  'AUCTION ENDS. EVERYONE WINS ONE. ONE OF THEM WORKS.',
  'MARKET CAP UP A TRILLION BEFORE LUNCH. LUNCH UNCHANGED.',
  'INDEX FUND DISCOVERS IT IS ONE CHIP COMPANY IN A TRENCH COAT.',
  'STOCK SPLITS 10 FOR 1. YOUR PR STILL ONE BIG COMMIT.',
  'EARNINGS CALL WATCH PARTY ENTERS OVERTIME.',
  'A MONDAY HAPPENED. PLEASE DO NOT LOOK AT THE CHART.',
  'THIS TICKER IS NOT FINANCIAL ADVICE. IT IS BARELY A TICKER.',
  'LICENSE REQUIRED. LICENSE FOR THE LICENSE ALSO REQUIRED.',
  'CUSTOMS FINDS CRATE OF "SERVERS". SERVERS ARE CARDBOARD.',
  'HAIRDRYER ADDED TO LIST OF SUSPICIOUS APPLIANCES. TOASTER NERVOUS.',
  'FORM 7B MUST BE FILED IN TRIPLICATE. NOBODY KNOWS WHAT FORM 7B IS.',
  'FEE SCHEDULE UPDATED. TURNSTILE GETS A NEW STICKER.',
  'COMPLIANT EDITION CHIP: 40% SLOWER, 100% MORE PAPERWORK.',
  'NO BACKDOORS. NO KILL SWITCHES. NO SPYWARE. NO STOCK, EITHER.',
  'RENTAL LOOPHOLE CLOSED. LANDLORDS EVERYWHERE NERVOUS.',
  'INSPECTOR OPENS BOX. BOX CONTAINS ANOTHER FORM.',
  'TRENCH COAT SEEN LEAVING WITH EMPTY CRATE. CRATE DETAINED FOR QUESTIONING.',
  'CRATE LABELLED "DEFINITELY NOT GPUS" FOUND TO CONTAIN GPUS.',
  'THREE GPUS IN A TRENCH COAT DENIED ENTRY. COAT RELEASED.',
  'CUSTOMS DOG TRAINED TO SNIFF OUT TENSOR CORES. DOG NOW HAS OPINIONS ON CUDA.',
  '"WHAT THE HELL IS NVIDIA?" A FAIR QUESTION, ASKED AT AN AI SUMMIT, JULY 2025.',
  'ROCKET DELIVERS SUPERCOMPUTER. OR THE OTHER WAY ROUND.',
  'GIANT CLUSTER UP IN 19 DAYS. FLAT-PACK FURNITURE ASHAMED.',
  'SPEAKERPHONE BUTTON STILL AT LARGE.',
  'UP TO $500B OF AI FACTORIES ANNOUNCED. "UP TO" DOING THE HEAVY LIFTING.',
  'NIGHT MARKET STALL SELLS OUT AFTER ONE (1) COMPLIMENT.',
  'FRIED CHICKEN SUMMIT ENDS IN "MY TREAT". NOBODY ELSE REACHES FOR THE BILL.',
  'DINER BOOTH, 1993: STILL THE BEST BOARDROOM.',
]

/** Events take over the crawl for 6 s (§8.2), by event. */
export const CRAWL_TAKEOVER: Record<string, string> = {
  'test-fail': 'RTX OFF: BUGS STILL THERE',
  compact: 'CONTEXT UPSCALED FROM 1/4 RES',
  'force-push': 'CRATE SKIPS CUSTOMS; STAMP LATE',
  permission: 'LICENSE REQUIRED',
  cost20: 'RECEIPT EXCEEDS CODEBASE',
  model: 'NEW ARCHITECTURE ANNOUNCED',
}

/** Spinner verbs added to the look's 20 (§9, the main 26; the hidden skins' pools are theirs). No repeats with the look's. */
export const EGG_WORDS = ['Tracing rays', 'Bouncing rays', 'Upscaling', 'Generating frames', 'Denoising', 'Linking with NVLink', 'Allocating', 'Zipping the jacket', 'Lifting the giant chip', 'Signing the GPU', 'Checking the oven', 'Passing the spatula', 'Building the AI factory', 'Shipping tokens', 'Filling the VRAM', 'Dicing the wafer', 'Reading the roadmap', 'Naming it after a scientist', 'Hand-delivering', 'Pointing at a building', 'Doing Jensen math', 'Adding an asterisk', 'Hiding the receipt', 'Holding up the wafer', 'Waiting for allocation', 'Clicking to the next slide']

/** Net names a route carries on its bus (M3), seeded per route. */
export const NET_LABELS = ['NET_MORE_YOU_BUY', 'JACKET_GND', 'SPATULA_EN', 'LICENSE_REQ_N', 'OVEN_CLK', 'TOKENS_OUT', 'NO_BACKDOOR', 'NO_KILL_SW', 'GIGARAY_0', 'FAKE_FRAME_3', 'VRAM_8GB', 'PLUG_16P', 'AI_FACTORY_IN', 'DINER_1993', 'ROADMAP_ANNUAL', 'CHIEF_REV_DESTROY', 'TRENCH_COAT_NC', 'CUSTOMS_SENSE', 'RTX_ON_REQ', 'ARTIST_INTENT', 'ROBOT_WAVE', 'KEYNOTE_LIVE', 'SHIPPED_OK', 'ONE_MORE_CHIP']

/** Jensen-math footnotes (M7): every big claim in an act gets one. Never on the band's real numbers. */
export const FOOTNOTES = ['*with 3 of 4 frames generated', '*compared to buying none', '*at the speed of light, in a vacuum', '*announced, not shipped', '*per gigaray', '*in a keynote', '*up to', '*after DLSS', '*if you squint', '*benchmarks by the jacket', '*results not typical', '*the more you buy']

/** The verified quotes the eggs may show (nvidia-research.md: J4, J18, D4, P3, J3, E3). Each under 15 words, attributed. */
export const VERIFIED = {
  buySave: '"The more you buy, the more you save." — J. Huang',
  buyMake: '"The more you buy, the more you make." — J. Huang, GTC 2025',
  pain: '"Ample doses of pain and suffering." — J. Huang, Stanford 2024',
  whatHell: 'What the hell is Nvidia?',
  whatJob: "What a job you've done.",
  whatJobToast: '"What a job you\'ve done." — D. Trump, AI summit, Jul 2025',
  slop: '"I don\'t love AI slop myself." — J. Huang, 2026',
  swift: '"He\'s like Taylor Swift, but for tech." — M. Zuckerberg, 2024',
  superhuman: '"Superhuman." — J. Huang on the 19-day build, 2024',
} as const

/** The eggs' toasts (§10), by moment: the skin's own lines, plus the verified quotes above. */
export const TOASTS = {
  cost1: VERIFIED.buySave,
  cost5: VERIFIED.buyMake,
  cost20: 'Chief revenue destroyer.',
  cost50: 'Chief revenue destroyer. (Receipt continues overleaf.)',
  clean: 'All tests green. Ray traced.',
  fail: 'RTX OFF: the bugs are still there.',
  fixed: 'Ray traced. Finally.',
  fails3: VERIFIED.pain,
  toolError: 'Driver crashed. Rolling back driver.',
  lintFixed: 'Driver updated. 1 bug fixed, 1 overlay added.',
  permission: 'License required.',
  granted: 'License granted.',
  push: 'Cleared customs.',
  forcePush: 'Nobody stamped that.',
  compact: 'Upscaled from 1/4 res. Mostly.',
  shortage: 'Shortage. Please queue behind the gamer.',
  handDelivered: 'Hand-delivered.',
  plan: 'Roadmap approved. Annual cadence.',
  cap: 'Allocation exhausted. Next shipment: tomorrow.',
  net: 'NVLink down. The cable is in a drawer somewhere.',
  weekend: 'Day 7 of 7.',
  model: 'New architecture. Named after a scientist.',
  cancel: 'Slide cut for time.',
  idle20: 'Still 30 days from going out of business.',
} as const

/** A stable pick from a pool by a seed string. */
export const pick = <T>(pool: readonly T[], seed: string): T => {
  let h = 2166136261
  for (const ch of seed) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619) >>> 0 }
  return pool[h % pool.length] as T
}
