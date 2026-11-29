# Custom Claude Skins

Skins for the **Mission Control** mod: the band above the prompt, the Mission Control pane, its cards and the hierarchy.

Skins load from, in order: the folder you used last, a `Custom Claude Skins/` folder in your working folder (on Linux, or a case-sensitive Mac drive, the name must match exactly), then the `skins/` examples shipped with the mod. The JSON files here are copies of the built-in skins: copy one to start your own. `mentalist.json` is The Mentalist, a fan-homage skin with Jane and the CBI team as its pixel cast. `breaking-bad.json` is the Breaking Bad fan-homage skin (Mr. White, Jesse and the lab). `better-call-saul.json` is the Better Call Saul fan-homage skin (Saul's strip-mall law office). `nvidia.json` is NVIDIA, an unofficial fan parody (see the note below). `caliper.json` is Caliper, an original Mission Control design. The cyberpunk ones (Cyberpunk Edgerunner, Lucy · Edgerunners, Arasaka, Edgerunners 2) live in `addons/cyberpunk/skins/` and need the Cyberpunk Skins add-on.

> Unofficial, non-commercial fan project. Cyberpunk 2077, Cyberpunk: Edgerunners and all related names and characters belong to their respective owners (CD PROJEKT S.A., Studio Trigger, Netflix) and are used as fan homage only. The Mentalist and its characters belong to CBS and Warner Bros. Television, likewise used as fan homage only. Breaking Bad and its characters belong to Sony Pictures Television and AMC, used as fan homage only. Invincible and its characters belong to Robert Kirkman, Cory Walker, Ryan Ottley, Image Comics, Skybound and Amazon MGM Studios, used as fan homage only. Better Call Saul and its characters belong to Sony Pictures Television and AMC, used as fan homage only. The Boys and its characters belong to Eric Kripke, Garth Ennis, Darick Robertson, Sony Pictures Television and Amazon MGM Studios, used as fan homage only; the pixel art is original (text prompts only, no stills, no actor likenesses).

> **NVIDIA (this skin) is an unofficial fan parody. Not affiliated with, endorsed by or sponsored by NVIDIA Corporation. Every mark, chip and drawing here is our own; no real logos.** Its keynote presenter is an affectionate pixel caricature (the black leather jacket and the stage); the "market cap" in its KEYNOTE card is a joke about your session's own numbers, not a real stock and not financial advice. It sits in the Skins tab under **Parodies** (unofficial, not affiliated).

Caliper is an original Mission Control design (no homage): a dark face, a light face and an auto setting that follows the app's theme.

## Use

- `/skins`: open the skin picker panel (the **Skins** tab is a gallery: a preview card per skin, under Classics, TV shows, Night City and Your skins)
- `/skin`: list skins (▸ marks the one that's on)
- `/skin crab-classic`: switch, live
- `/skin mentalist`: Jane and the CBI team (dark, its own pixel cast)
- `/skin breaking-bad`: Mr. White, Jesse and the lab (dark, crystal blue, its own pixel cast)
- `/skin better-call-saul`: Saul's strip-mall law office (dark walnut, powder blue and gold, Mike roams)
- `/skin invincible`: the comic page that became the show (the classic suit: sky blue with yellow accents, the whole interface). Mark and Omni-Man fight across the band and the pane now and then, the Guardians take on Omni-Man once a day (or type `guardians`), a rift spills a flock of evil Marks across the screen once a day too (or type `multiverse`), and a second era hides behind `new suit`: the S3 suit's black and blue (`classic suit` goes back to the sky blue).
- `/skin the-boys`: Vought's broadcast console (ON BRAND: navy and gold). The APPROVAL RATING follows your test pass rate and the bust's face follows it; a VNN crawl runs along the band's foot and BREAKING news takes it over when tests fail; the 7SPN scoreboard shows test runs; failed tools are spun into press-speak. Type `shock and awe, my son` and the Boys hijack the feed (OFF BOOK: coat-black, marker red, everything LEAKED); `never meet your heroes` puts it back.
- `/skin nvidia`: an unofficial parody: a graphics card's circuit board. Copper traces route along the band's own rules while you work (never over a number), data packets ride them, the progress bar is a GPU die whose cores light up, the foot is the gold edge connector, and the keynote presenter talks from the left. Type `rtx on` as the whole prompt for RTX ON (the comparison slider, then everything glossy and reflected); `rtx off` goes back to the KEYNOTE. Cards: POST, YOUR SILICON (ranks FERMI-class to FEYNMAN-class), KEYNOTE, PROFILER, AI FACTORY.
- `/skin caliper`: graphite and ice, a dial and a ruler. `/skin caliper light`, `dark` or `auto` picks the face; the CALIBRATION card's `⇄` button cycles it.
- `/skin off`: back to Default (no skin)
- `/skin reload`: re-read this folder after you edit or add a file
- `/skin new <idea>`: Claude drafts a skin from a one-line idea and saves it
- `/skin check <file>`: check a skin file; `skin.schema.json` lets your editor do it too

Guide: [`docs/SKINS.md`](../docs/SKINS.md).

## Motion, fights and 3D

The built-in skins move. Fights, stand-offs and turning heads and props are written per skin on a shared engine ([`hooks/stage/`](../hooks/stage/README.md)) and belong to the skins that ship with the mod. A skin you write as JSON has colours, words and tabs (the fields below). It does not get fights, but it does get the short wipe when you switch to it.

- **Fights and stand-offs** play by themselves: `/missioncontrol fights often | normal | rare | off` (default `often`: every 7-10 min while a job runs, every 15-20 at rest). They keep clear of the band's numbers.
- **Replay one now** with `/missioncontrol play <name>`; with no name it lists the worn skin's.
- **3D** is pre-rendered turnarounds (frames of a model seen from several angles), not live 3D. The mod draws pictures and cannot run live 3D.
- **Plain skins stay calm on purpose:** default and Caliper have no fights; Crab Classic only a small claw-off.

| Skin | Fight or stand-off | Replay name |
|---|---|---|
| Crab Classic | the claw-off | `claw-off` |
| The Mentalist | THE READ, a card-trick duel | `the-read` (and `parlour-reveal`) |
| Breaking Bad | the Desert Stand-off | `desert-standoff` |
| Better Call Saul | CHICANERY, the bar hearing | `chicanery` |
| Invincible | THE FIGHT (three cuts); MARK VS CONQUEST (new suit) | `the-catch`, `jet-flick`, `every-angle`; `conquest` |
| The Boys | Butcher vs Homelander; A-Train vs the progress bar | `offthebooks`, `race` |
| Cyberpunk Edgerunner | the MaxTac raid | `maxtac` |
| Lucy · Edgerunners | the ICE duel | `ice-duel` |
| Arasaka | the boardroom stand-off | `boardroom` |
| Edgerunners 2 | D vs a cyberpsycho | `cyberpsycho` |
| NVIDIA (parody) | CUSTOMS CHASE (a faceless trench coat that turns out to be three GPUs); RTX DUEL (the presenter vs his flat 2018 self); THE HIGHLIGHT REEL (an unofficial fan reel of dated public moments); ALLOCATION AUCTION; THE SLOP SHIELD. Its looks replay too | `customs`, `rtx-duel`, `highlight-reel`, `auction`, `slop-shield`; `rtx-on`, `rtx-off`, `shipped`, `route`, `hot`, `throttle`, `turn`, `post` |

Limits: on a narrow band some fights are smaller or do not play on the band. The Cyberpunk skins' band fights do not play at 450 px wide, and Edgerunners 2's and NVIDIA's do not at 600 px either; the pane version still plays.

## Easter eggs

Type the word anywhere in a prompt (any case) while the skin is on.

- **Invincible**: `think, mark`, `guardians`, `multiverse`, `new suit` / `classic suit`
- **Better Call Saul**: `chicanery` (the bar hearing), `namaste`, `ding`, `1216`, `saul3d` (Saul's head turns all the way round)
- **The Boys**: 60 typed phrases (`shock and awe, my son` / `never meet your heroes`, `oh, diabolical`, `hughie, blink`, `turbo rush`, `vought on ice`, `7spn`…), 24 event eggs, 8 daily set pieces, 13 rare roamers and THE AMBUSH (the full list is in the main README's spoilers)
- **Replays**: Invincible `/missioncontrol play the-catch|jet-flick|every-angle|conquest|fight|showdown|think|eve|oliver|cecil|newsuit|classic`; The Boys `/missioncontrol play` (lists about 95: `offthebooks`, `race`, `ambush`, `ambush-a|b|c`, `scorch`, `sweep`, `kimiko`, `whale`…)
- Many eggs also play by themselves: daily events, cameos, and extras at 85% and 95% context.

<details>
<summary>Spoilers: hidden skins</summary>
<br>

Not listed anywhere until worn.

- **Red John**: type `tyger tyger` on The Mentalist, or `/skin red-john`; `patrick jane` goes back. Replays `walk-by`, `tyger-tyger`, `still-watching`
- **Heisenberg**: type `say my name` on Breaking Bad (a full animation ending on "You're goddamn right."), or `/skin heisenberg`; `walter white` goes back. Replays `say-my-name`, `desert-standoff`, `one-who-knocks`
- **GENE**: type `takavic` on Better Call Saul (the colour drains out), or `/skin gene`; `saul goodman` (or `better call saul`) goes back. Replays as Better Call Saul
- **CAPRI** (add-on, Edgerunners 2's CAPRI mode): type `capri` or `0+2=1` on Edgerunners 2, `hi capri` within a minute of a takeover, or `/skin capricorn`; `bye capri` goes back. Replays `capri-vs-d`, `cyberpsycho`, `slate`, `cut`
- **SAMURAI** (add-on): `/skin samurai` only. Replays `gig-2023`, `never-fade-away`
- **SOLID GOLD**: type `solidgold` or `soldier boy` on The Boys, or `/skin solidgold`; `back on ice` goes back. Its fight is `reunion`. It has its own badge and its own secret flag
- **THIS MEANS NOIR**: type `this means noir` on The Boys, or `/skin noir`; `curtain call` goes back. The silent one (toasts are `…`); its fight is the silent-movie `curtainup` (typed: `curtain up`); its own badge and its own secret flag

</details>

## Make your own

Copy a `.json` file here, give it a new `id` (lowercase, dashes), change the colors, then `/skin reload` and `/skin <your-id>`.

| Field | What it does |
|---|---|
| `font` | Font list, first installed one wins (install Rajdhani for the true Cyberpunk look) |
| `corners` | `round` or `chamfer` (cut corners, HUD style) |
| `dark` | `true` paints its own dark colors whatever the system theme |
| `colors.accent` / `accent2` | Main and second neon |
| `colors.done` / `warn` / `alert` | Green, amber and red states |
| `colors.meter` | Usage bars |
| `colors.text` / `subtext` / `muted` | Text, from bright to quiet |
| `colors.tile` / `track` / `line` / `grid` | Card fill, bar tracks, hairlines, dotted backdrop |
| `boss` | Five colors for the Manager's spinning ring |
| `roles` | Colors given to named roles ("Designer: ...") |
| `effects` | `scanlines` and `glitch` on or off |
| `backdrop` | The whole panel's background: `fill` color, `pattern` (`dots`, `lines`, `stars`, `none`), `ink` for the pattern |
| `chat` | `true` restyles the chat's tool rows and spinner; `false` leaves the app's own |
| `words` | Spinner words while Claude thinks ("Jacking in") |
| `toolWords` | A verb per tool row, e.g. `{ "Read": "Scan", "Bash": "Exec" }` |
| `tabs` | Tab titles: `{ "mission": "◢ Mission Control", "skins": "◢ Skins" }` |

Colors are hex (`#FCEE0A`) or `rgb()/rgba()`. A file with a mistake is skipped; `/skin` shows what loaded.

## Credits: The Boys

- The Boys (Amazon Prime Video, 2019–2026) was developed by Eric Kripke from the comic by Garth Ennis and Darick Robertson, produced by Sony Pictures Television and Amazon MGM Studios. Vought, the Seven, VNN, Vought on Ice, 7SPN, Solid Gold and every character name are theirs, used here as fan homage only.
- The pixel cast in `hooks/theboys-sprites.ts` is original art generated from text prompts only (no show stills, no photos, no actor likenesses; faces were changed on purpose).
- Every VNN headline, toast and spinner line is our own writing, apart from a few short attributed lines under 15 words. No song lyrics are used, only titles.
