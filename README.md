<p align="center">
  <img src="docs/banner-skins.png" alt="Mission Control for Claude Code: twelve real HUD bands fanned out in perspective, one per skin, from the plain default look through Crab Classic, Caliper, The Mentalist, Breaking Bad, Better Call Saul, Invincible and The Boys to the four Night City skins. Beside them the title: Mission Control. A live HUD for Claude Code. Try on the skins we offer." width="100%">
</p>

<h3 align="center">See everything Claude is doing. Live. In the look you like.</h3>

<p align="center">
  Mission Control is a live HUD and dashboard for <a href="https://claude.com/claude-code">Claude Code</a> (desktop app and CLI).
  It shows who's working, on what, how far along and what it costs, in a band above your prompt and a pane beside the chat.
  It also comes in <b>skins</b>: each one restyles the band, the pane, the tool rows and the spinner, and most of them move,
  stage a fight now and then and hide a few easter eggs. Pick the one that suits you, and switch whenever you like.
</p>

<p align="center">🎤 <b>Presented at Claude Code Meetup #13</b></p>

<p align="center">
  <a href="#-try-out-the-skins-we-offer">Skins</a> ·
  <a href="#-get-it">Download</a> ·
  <a href="#-fights-and-stand-offs">Fights</a> ·
  <a href="#-what-mission-control-does">Features</a> ·
  <a href="#-install">Install</a> ·
  <a href="#-commands">Commands</a> ·
  <a href="#-privacy-nothing-leaves-your-machine">Privacy</a>
</p>

<p align="center">
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-2B2320?style=flat-square">
  <img alt="Platforms" src="https://img.shields.io/badge/Windows%20%C2%B7%20macOS%20%C2%B7%20Linux-E76F51?style=flat-square&labelColor=2B2320&label=runs%20on">
  <img alt="Skins" src="https://img.shields.io/badge/skins-13%20%2B%2010%20hidden-FCEE0A?style=flat-square&labelColor=0A0A0F">
</p>

---

## 🎨 Try out the skins we offer

Click a band to jump to its skin. Switch with `/skin <id>`, or open the live picker with `/skins`.

<table>
  <tr><td colspan="2"><b>Classics</b> · the crab, and no skin at all · in Core</td></tr>
  <tr>
    <td width="50%" align="center"><a href="#skin-default"><img src="docs/skins/band-default.png" alt="The default band: plain greys, the task title, a progress bar, the crew and the cost" width="100%"></a><br><b>⚪ Default</b> · <code>/skin default</code></td>
    <td width="50%" align="center"><a href="#skin-crab-classic"><img src="docs/skins/band-crab-classic.png" alt="The Crab Classic band: violet bar and a row of pixel crabs in costume" width="100%"></a><br><b>🦀 Crab Classic</b> · <code>/skin crab-classic</code></td>
  </tr>
  <tr>
    <td align="center"><a href="#skin-caliper"><img src="docs/skins/band-caliper.png" alt="The Caliper band: graphite with one blue, a dial icon and a ruler-style bar" width="100%"></a><br><b>📐 Caliper</b> · <code>/skin caliper</code></td>
    <td></td>
  </tr>
  <tr><td colspan="2"><b>TV shows</b> · fan homages · in Core</td></tr>
  <tr>
    <td align="center"><a href="#skin-mentalist"><img src="docs/skins/band-mentalist.png" alt="The Mentalist band: navy and white serif type, Jane's pixel figure and an episode title" width="100%"></a><br><b>🕵️ The Mentalist</b> · <code>/skin mentalist</code></td>
    <td align="center"><a href="#skin-breaking-bad"><img src="docs/skins/band-breaking-bad.png" alt="The Breaking Bad band: Br and Ba tiles, a PURITY readout, crystal blue on desert green-black" width="100%"></a><br><b>⚗️ Breaking Bad</b> · <code>/skin breaking-bad</code></td>
  </tr>
  <tr>
    <td align="center"><a href="#skin-better-call-saul"><img src="docs/skins/band-better-call-saul.png" alt="The Better Call Saul band: a cream nameplate, gold serif letterhead and powder blue on dark walnut" width="100%"></a><br><b>⚖️ Better Call Saul</b> · <code>/skin better-call-saul</code></td>
    <td align="center"><a href="#skin-invincible"><img src="docs/skins/band-invincible.png" alt="The Invincible band: comic-book blue and yellow with a Global Defense Agency feed header" width="100%"></a><br><b>💥 Invincible</b> · <code>/skin invincible</code></td>
  </tr>
  <tr>
    <td align="center"><a href="#skin-the-boys"><img src="docs/skins/band-the-boys.png" alt="The Boys band: Vought navy and gold, an approval meter and a VNN news crawl along the foot" width="100%"></a><br><b>⭐ The Boys</b> · <code>/skin the-boys</code></td>
    <td></td>
  </tr>
  <tr><td colspan="2"><b>Parodies</b> · unofficial, not affiliated · in Core</td></tr>
  <tr>
    <td align="center"><a href="#skin-nvidia"><img src="docs/skins/band-nvidia.png" alt="The NVIDIA band in its KEYNOTE look: black with one green, copper traces along the band's rules, a progress bar built as a GPU die and a pixel presenter in a leather jacket" width="100%"></a><br><b>🟩 NVIDIA</b> · <code>/skin nvidia</code></td>
    <td align="center"><a href="#skin-nvidia"><img src="docs/skins/band-nvidia-rtx-on.png" alt="The same band in RTX ON: every trace lit lime, glossy and reflected" width="100%"></a><br><b>🟩 NVIDIA · RTX ON</b> · type <code>rtx on</code></td>
  </tr>
  <tr><td colspan="2"><b>Night City</b> · the Cyberpunk Skins add-on (<a href="#-get-it">how to get it</a>)</td></tr>
  <tr>
    <td align="center"><a href="#skin-cyberpunk-2077"><img src="docs/skins/band-cyberpunk-2077.png" alt="The Cyberpunk Edgerunner band: neon yellow and cyan HUD with cut corners and a breach code row" width="100%"></a><br><b>🟡 Cyberpunk Edgerunner</b> · <code>/skin cyberpunk-2077</code></td>
    <td align="center"><a href="#skin-arasaka"><img src="docs/skins/band-arasaka.png" alt="The Arasaka band: blood red on black with hard edges" width="100%"></a><br><b>🔴 Arasaka</b> · <code>/skin arasaka</code></td>
  </tr>
  <tr>
    <td align="center"><a href="#skin-lucy-edgerunners"><img src="docs/skins/band-lucy-edgerunners.png" alt="The Lucy band: rose-pink and cyan on deep violet, with a small moon at the foot" width="100%"></a><br><b>🌙 Lucy · Edgerunners</b> · <code>/skin lucy-edgerunners</code></td>
    <td align="center"><a href="#skin-edgerunners-2"><img src="docs/skins/band-edgerunners-2.png" alt="The Edgerunners 2 band: a cobalt glass HUD with condensed type and an episode title" width="100%"></a><br><b>✂️ Edgerunners 2</b> · <code>/skin edgerunners-2</code></td>
  </tr>
</table>

Every picture on this page is a real render of the plugin's band or pane, with a made-up task ("GDA HQ incident report") and made-up costs.

> **Unofficial, non-commercial fan project.** Not affiliated with, endorsed by or sponsored by CD PROJEKT S.A., CD PROJEKT RED, Studio Trigger or Netflix. Cyberpunk 2077, Cyberpunk: Edgerunners, Edgerunners 2 and all related names, characters and terms belong to their respective owners and are used as fan homage only. The Mentalist and its characters belong to CBS and Warner Bros. Television, used as fan homage only. Breaking Bad and Better Call Saul and their characters belong to Sony Pictures Television and AMC, used as fan homage only. Invincible and its characters belong to Robert Kirkman, Cory Walker, Ryan Ottley, Image Comics, Skybound and Amazon MGM Studios, used as fan homage only. The Boys and its characters belong to Eric Kripke, Garth Ennis, Darick Robertson, Sony Pictures Television and Amazon MGM Studios, used as fan homage only; the pixel art is original (text prompts only, no stills, no actor likenesses). **NVIDIA** (the skin) is an unofficial fan parody: not affiliated with, endorsed by or sponsored by NVIDIA Corporation. It uses no real logo, wordmark or brand art; every mark, chip and drawing is our own, and its "market cap" line is a joke about your session, never real financial data. The MIT license covers this project's code, not those properties. Removal requests: open an issue.

---

## 🎯 Get it

The skins come in two parts. **Core** is free and has the first nine skins (Classics, TV shows and the NVIDIA parody). The four **Night City** skins come in the **Cyberpunk Skins add-on**, which you get in any of these ways:

- download **Core + Cyberpunk** below (the full mod, add-on included), or
- already on Core? download the **add-on only** and unzip it into your Mission Control folder ([how](#-install)), or
- install from the marketplace or clone the repo: both include the add-on.

<table align="center">
  <tr>
    <td align="center" width="50%" valign="top">
      <b>Mission Control Core</b><br>
      The live dashboard and nine skins (the default look included), free.<br>
      HUD band, pane, crew, Token Manager, crew mode, done chime, rich replies.
    </td>
    <td align="center" width="50%" valign="top">
      <b>Cyberpunk Skins</b> (Core + add-on)<br>
      Jack in, choom: your crew moves to Night City.<br>
      Four more skins, a pixel-art cast, Street Cred and Braindance.
    </td>
  </tr>
  <tr>
    <td align="center" valign="top">
      <a href="https://github.com/Chinchuan24/MissionControl/releases/latest/download/mission-control-core.zip">
        <img src="docs/btn-core.png" alt="Download Core" width="300">
      </a>
    </td>
    <td align="center" valign="top">
      <a href="https://github.com/Chinchuan24/MissionControl/releases/latest/download/mission-control-cyberpunk.zip">
        <img src="docs/btn-cyberpunk.png" alt="Download Core + Cyberpunk" width="300">
      </a><br>
      <sub>Have Core already? <a href="https://github.com/Chinchuan24/MissionControl/releases/latest/download/cyberpunk-skins-addon.zip">Get the add-on only</a>.</sub>
    </td>
  </tr>
</table>

<p align="center"><sub>Both zips are the full mod (Cyberpunk = Core + add-on). Unzip, <a href="#-install">point Claude Code at the folder</a>, restart. Or skip the zip: <code>/plugin install crab-progress --marketplace Chinchuan24/MissionControl</code>.</sub></p>

### Switching skins

- `/skins` opens the picker: every skin as a live preview.
- The **Skins** tab in the pane is a gallery: one preview card per skin, under Classics, TV shows, Parodies, Night City and Your skins.
- `/skin <id>` switches at once (the ids are under each skin below). `/skin` lists them; `/skin off` goes back to Default.
- A short wipe in the new skin's colours plays over the band as it changes.

---

## Classics

The calm ones. They are what you leave on while you work: no filter animates at rest, and Default and Caliper have no fight at all.

<a id="skin-default"></a>

### ⚪ Default

`/skin default` (or `/skin off`) · Core

![The default band in its simple three-row form: a crab icon, the task title "GDA HQ incident report", a grey progress bar at 40%, the crew and the cost](docs/skins/band-default.png)

The app's own greys and system font, no costume and no effects: just the data. Out of the box it is the **simple band**, three rows a newcomer reads at a glance (task, crew, cost). Turn **Simple band** off in Settings › Look and feel for the full HUD below.

![The default band with Simple band off: rows for crew, steps, tokens and session, plus context, 5-hour limit and burn readouts](docs/skins/band-default-full.png)

- **Fights:** none, on purpose.
- **Small touches:** a step's check draws itself when it finishes, the pane cards rise in when the pane opens (`/missioncontrol play cards`), and a failed pill gives a small nudge (`/missioncontrol play shake`).
- **Shared on every skin:** the context chips at 85% and 95%, and the job-done cheer.

<a id="skin-crab-classic"></a>

### 🦀 Crab Classic

`/skin crab-classic` · Core

![The Crab Classic simple band: a crowned pixel crab, a violet progress bar and four crabs in costume on the crew row](docs/skins/band-crab-classic.png)

The original: soft violet, a gold boss and rounded cards, with a working crab in costume for every role. The crabs breathe and blink, and scuttle onto the pane's cards too. Like Default, it starts on the simple band.

<p align="center"><img src="docs/skins/pane-crab-classic.png" alt="The Crab Classic crew tree in the pane: the crowned Manager crab at the top, dotted lines down to Token Manager, Testers, Engineers, Researchers and Leads, each with its own crab" width="620"></p>

- **Fight:** the claw-off, two crabs and one coin (`claw-off`). Small, and every 7-10 min while a job runs at the default level.
- **Eggs:** the boss's claw clack and bubbles (`clack`), crabs that climb onto the pane's cards, and the crew tree with a crab per role.

![The claw-off on the Crab Classic band: two crabs face each other over a coin with a small "clik!"](docs/skins/fight-claw-off.png)

<a id="skin-caliper"></a>

### 📐 Caliper

`/skin caliper` · Core · an original Mission Control design (no homage)

![The Caliper band: graphite, a dial icon by the title, a thin blue ruler-style progress bar and quiet readouts](docs/skins/band-caliper.png)

Graphite and ice: a dial, a ruler, one blue. It has a dark face, a light face and **auto**, which follows the app's theme: `/skin caliper light`, `dark` or `auto`, or the CALIBRATION card's `⇄` button. The needle overshoots and settles, the bezel is knurled and the bar reads like a vernier.

<p align="center"><img src="docs/skins/pane-caliper.png" alt="Caliper's pane cards: CALIBRATION with a level, XP and a row of marks, then READOUT with the task's four steps" width="620"></p>

- **Fights:** none, on purpose. Quiet state motion only.
- **Eggs:** the vernier reads zero (`zero`), the needle swings and settles (`settle`), a ZEROING line when the pane opens, the CALIBRATION marks to earn, and a hairline crosshair in the corner at 95% context or over budget: the instrument is being re-zeroed.

---

## TV shows

Fan homages with their own pixel casts. Each has a fight or a stand-off, daily set pieces and typed easter eggs.

<a id="skin-mentalist"></a>

### 🕵️ The Mentalist

`/skin mentalist` · Core · fan homage

![The Mentalist band: navy and crisp white serif type, Jane's pixel figure, a cold-read quote and an episode title in the header](docs/skins/band-mentalist.png)

Jane and the CBI team in black, navy and crisp white, set in a serif. The header carries a cold-read line and an episode title, and Jane's tea steams. The pane opens a **Personnel File** with a CBI badge to rank up, a **Cold Read** card and a case board.

<p align="center"><img src="docs/skins/pane-mentalist.png" alt="The Mentalist's pane cards: the PERSONNEL FILE with Jane's CBI badge and clearance, then the COLD READ card with three short lines" width="620"></p>

- **Stand-off:** THE READ, a card-trick mind duel across a lamp-lit room (`the-read`).
- **Daily set piece:** the Parlour Reveal: he rises from the couch, turns to the room and points (`parlour-reveal`).
- **Eggs:** the job-done card trick (`case-closed`), the steaming tea, and a red smiley painted in the corner at 95% context or over budget.

![THE READ on the band: Jane holds up a card, the seven of hearts, to a dark figure across a lamp-lit room](docs/skins/fight-the-read.png)

![The Parlour Reveal: Jane points across a warm, lamp-lit room, with a close-up of his face beside it](docs/motion-parlour-reveal.png)

<details>
<summary>🤫 Spoiler: a hidden skin lives here</summary>
<br>

**Red John** (`/skin red-john`). Type `tyger tyger` while The Mentalist is on: a title card paints itself, then the skin turns red on near-black. `patrick jane` goes back.

![The Red John band: red type on near-black, the same layout as The Mentalist](docs/skins/band-red-john.png)

- The man in the dark coat walks by, rim-lit red, no words (`walk-by`).
- The Tyger Tyger title card (`tyger-tyger`) and his own job-done smiley (`still-watching`).

![The walk-by: a figure in a dark coat with a red rim walks across the band](docs/skins/fight-walk-by.png)

</details>

<a id="skin-breaking-bad"></a>

### ⚗️ Breaking Bad

`/skin breaking-bad` · Core · fan homage

![The Breaking Bad band: Br and Ba element tiles, a PURITY 96.2% readout, Mr. White's pixel bust and crystal blue on desert green-black](docs/skins/band-breaking-bad.png)

Mr. White, Jesse and the lab: crystal blue on desert green-black, with Br and Ba tiles, a PURITY readout and the desert along the foot. The crystal is a pre-rendered 3D prop that turns. The pane's **Periodic Table** lights an element for each level you reach.

<p align="center"><img src="docs/skins/pane-breaking-bad.png" alt="Breaking Bad's PERIODIC TABLE card: the rank Chemistry Teacher on a green Hydrogen tile, a car-wash receipt, and the table of elements still to find" width="620"></p>

- **Stand-off:** the Desert Stand-off, two figures in the heat by the RV (`desert-standoff`).
- **Daily set piece:** the pizza on the roof, once a day between 17:00 and 22:00 (`pizza-on-the-roof`).
- **Eggs:** the job-done cheer (`yeah-science`), Jesse dropping in now and then, the CLASSROOM and ON AIR cards in the pane.

![The Desert Stand-off on the band: two pixel figures face each other in an orange desert, the RV parked behind them](docs/skins/fight-desert-standoff.png)

<details>
<summary>🤫 Spoiler: a hidden skin lives here</summary>
<br>

**Heisenberg** (`/skin heisenberg`). Type `say my name` (or `what's my name`) while Breaking Bad is on: a full animation plays (the stare, the hat drops, a turn) and ends on "You're goddamn right.", then the skin turns black and white with a little blue. `walter white` goes back.

![The Heisenberg band: the same lab layout in black and white with a little blue, and a hat-and-glasses bust](docs/skins/band-heisenberg.png)

- SAY MY NAME (`say-my-name`), the Desert Stand-off (`desert-standoff`) and his job-done cheer (`one-who-knocks`). His hat logo turns once an hour.
- On Breaking Bad itself, `/missioncontrol play say-my-name` just tells you to type it.

![The SAY MY NAME title card across the Heisenberg band](docs/motion-say-my-name-title.png)

![A short animated preview of SAY MY NAME: the hat drops onto the head, the head turns, then the title card](docs/motion-say-my-name.gif)

*The GIF is rendered frames at their real timing, not a screen recording, so it is choppy.*

</details>

<a id="skin-better-call-saul"></a>

### ⚖️ Better Call Saul

`/skin better-call-saul` · Core · fan homage

![The Better Call Saul band: a cream MISSION CONTROL nameplate, the letterhead SAUL GOODMAN & ASSOCIATES · ATTORNEY AT LAW, Saul's pixel bust and powder blue and gold on dark walnut](docs/skins/band-better-call-saul.png)

Saul's strip-mall law office: powder blue and gold on dark walnut, a letterhead across the top and a BILLING counter. The pane opens with his **Attorney at Law** card, then THE DOCKET and a yellow LEGAL PAD. Mike roams.

<p align="center"><img src="docs/skins/pane-better-call-saul.png" alt="Better Call Saul's pane cards: ATTORNEY AT LAW with a business card and the rank Slippin' Jimmy, then THE DOCKET with the open case" width="620"></p>

- **Fight:** CHICANERY, the bar hearing: Jimmy against Chuck (`chicanery`). It plays at work and at rest.
- **Scheduled acts:** Gus (`gus`), Jimmy's car (`car`), Lalo (`lalo`).
- **Eggs:** Chuck "unplugs" when 4+ tool calls run within 10 s (or 4+ agents run): the band dims to lantern light for 4 s. Hector rolls onto THE DOCKET past 95% context. Mike walks through now and then.

![CHICANERY on the band: Jimmy and Chuck across the hearing room, "I AM NOT CRAZY!" in yellow](docs/motion-chicanery.png)

<details>
<summary>⌨️ Typed eggs (spoiler)</summary>
<br>

Type the word anywhere in a prompt (any case) while the skin is on:

| Type | What happens | Replay |
|---|---|---|
| `chicanery` | The bar hearing plays | `chicanery` |
| `1216` (the whole prompt, or "it was 1216") | The number flip, a big manila exhibit tag | `1216` |
| `namaste` | A bowling ball rolls along the roof into Howard's car | `namaste` |
| `ding` (the whole prompt, or "ding ding") | Hector rolls in and rings his bell three times | `ding` |
| `saul3d` | Saul's head turns all the way round (pre-rendered frames) | `saul3d` |

![Saul's head, seen from behind in the middle of a turn, on the band's stage](docs/motion-saul-head-turn.png)

</details>

<details>
<summary>🤫 Spoiler: a hidden skin lives here</summary>
<br>

**GENE** (`/skin gene`). Type `takavic` while Better Call Saul is on: the colour drains out of the band and the skin goes grey, with film grain. `saul goodman` (or `better call saul`) brings the colour back.

![The GENE band: the Better Call Saul layout in grey, with the letterhead GENE TAKAVIC · MALL BAKERY · OMAHA](docs/skins/band-gene.png)

- Everything Better Call Saul has, in grey: CHICANERY at work and at rest, his grey head turn, a NIPPY! cheer. The same replay names, and the Saul words work here too.

</details>

<a id="skin-invincible"></a>

### 💥 Invincible

`/skin invincible` · Core · fan homage

![The Invincible band: comic-book blue and yellow, a Global Defense Agency · Pentagon Feed header, ON PATROL and an episode title](docs/skins/band-invincible.png)

The comic page that became the show: the classic suit's sky blue with yellow accents across the whole interface, and a Global Defense Agency feed. The pane opens with a **Cover Story** (your rank as an issue #1 cover) and the GDA WALL. A second era hides behind a typed word: the S3 suit's black and blue.

<p align="center"><img src="docs/skins/pane-invincible.png" alt="Invincible's pane cards: COVER STORY with a pixel Mark on an issue #1 cover and the rank Burger Mart Cashier, then the GDA WALL feed" width="620"></p>

- **Fight:** THE FIGHT, Mark against Omni-Man, in three cuts (`the-catch`, `jet-flick`, `every-angle`).
- **New-suit fight:** MARK VS CONQUEST (`conquest`, only in the new suit).
- **Daily:** the Guardians take on Omni-Man once a day, and a rift spills a flock of evil Marks across the screen once a day too.
- **Eggs:** Atom Eve, Oliver and Cecil drop in now and then, and the NEW SUIT patch the first time you wear it. Older replays: `fight`, `showdown`, `think`, `eve`, `oliver`, `cecil`, `newsuit`, `classic`.

![THE FIGHT on the band: Omni-Man in red and white mid-strike, "WHAM!" and "KRAK!" in comic letters, the numbers still readable](docs/skins/fight-the-catch.png)

![Mark and Conquest meet on the band: a WHAM! on impact, the task title and every number still readable](docs/motion-mark-vs-conquest.png)

<details>
<summary>⌨️ Typed eggs (spoiler)</summary>
<br>

| Type | What happens |
|---|---|
| `think, mark` | Omni-Man drops in: "THINK, MARK." |
| `guardians` | The Guardians take on Omni-Man |
| `multiverse`, `invincible war`, or just `what have i done` | Rifts open and a flock of evil Marks flies across |
| `new suit` (or `season 3` / `season 4`) | The S3 suit's black and blue (then `/missioncontrol play conquest`) |
| `classic suit` (or `old suit`, `season 1` / `season 2`) | Back to the sky blue |

</details>

<a id="skin-the-boys"></a>

### ⭐ The Boys

`/skin the-boys` · Core · fan homage

![The Boys band: Vought navy and gold, a HOMETEAMERS approval meter, a roster, an episode title and a VNN news crawl along the foot](docs/skins/band-the-boys.png)

Vought's broadcast console, ON BRAND in navy and gold. The APPROVAL RATING follows your test pass rate and the bust's face follows it. A VNN crawl runs along the band's foot, and BREAKING news takes it over when tests fail. The 7SPN scoreboard shows test runs, and failed tools are spun into press-speak. Then the Boys hijack the feed (a typed word, below). Every Boys fight is "censored live TV": a LIVE bug, a discretion slate, a mosaic over each hit.

<p align="center"><img src="docs/skins/pane-the-boys.png" alt="The Boys' pane cards: Q-SCORE, a talent agreement with a pixel portrait and a STAR POWER gauge, then THE TABLE, a 3D conference table seen from above" width="620"></p>

- **Fights:** Butcher vs Homelander (`offthebooks`), A-Train races your progress bar (`race`), and THE AMBUSH in three choreographies (`ambush`, `ambush-a`, `ambush-b`, `ambush-c`).
- **Daily set pieces:** eight, from the RED SCARE newsreel in the morning to THE PREMIERE in the evening.
- **Eggs:** 60 typed phrases, 24 event eggs that answer what Claude Code does, 13 rare roamers, and a Q-SCORE card with a collection of 10 to fill. About 95 replay names in all: `/missioncontrol play` lists them.
- **Spoiler setting:** `/missioncontrol spoilers on|off` lets the finale and death eggs play (off by default).

![Butcher and Homelander square off on The Boys band, a red laser between them](docs/motion-boys-offthebooks.png)

![A-Train races along the band's progress bar toward a finish line, green speed lines behind him](docs/skins/fight-race.png)

<details>
<summary>⌨️ Typed eggs, events and set pieces (spoiler: every one)</summary>
<br>

**Typed** (the whole phrase, any case, while The Boys is on; the prompt goes on unchanged). One act at a time, each on the band and a pane card.

| # | Type | Act |
|---|---|---|
| T1 | `oh, diabolical` | diabolical |
| T2 | `ashley, look at me` | lookatme |
| T3 | `shock and awe, my son` | hijack (SIGNAL HIJACKED: OFF BOOK, Butcher's black and red) |
| T4 | `never meet your heroes` | onbrand (back ON BRAND) |
| T5 | `i can do whatever i want` (alone, or ending in `!`) | whatever |
| T6 | `pinocchio is stayin' put` | whale |
| T7 | `timothy the octopus` | timothy |
| T8 | `vought on ice` | ice |
| T9 | `laser baby` | laserbaby |
| T10 | `mon cœur` | dance |
| T11 | `buster beaver` | beaver |
| T12 | `seen the memes` | memes |
| T13 | `billy joel` | joel |
| T14 | `solidgold / soldier boy` | solidgold |
| T15 | `back on ice` | backonice |
| T16 | `tall glass of milk` | milk |
| T17 | `compound v` | compoundv |
| T18 | `hughie, blink` | blink |
| T19 | `turbo rush` | turbo |
| T20 | `training a-train` | training |
| T21 | `brave maeve` | bravemaeve |
| T22 | `seven on 7` | sevenon7 |
| T23 | `dawn of the seven` | premiere |
| T24 | `fun cut` | funcut |
| T25 | `invisible force` | invisible |
| T26 | `this means noir` | noirmode |
| T27 | `vivant! / cirque de vought` | vivant |
| T28 | `not without my dolphin` | dolphin |
| T29 | `ambrosius` | ambrosius |
| T30 | `american hero` | americanhero |
| T31 | `rock my kiss / super-sweet (alone)` | rockmykiss |
| T32 | `smartest person on the planet` | knight |
| T33 | `wakey wakey` | wakey |
| T34 | `class dismissed (alone)` | dismissed |
| T35 | `you guys are the real heroes` | realheroes |
| T36 | `you're bad product` | badproduct |
| T37 | `really a pharmaceutical company` | pharma |
| T38 | `storage boy` | storage |
| T39 | `red scare / vought rising` | redscare |
| T40 | `godolkin` | godolkin |
| T41 | `little cricket (alone)` | cricket |
| T42 | `monster club` | puppets |
| T43 | `v52 expo` | expo |
| T44 | `good boy, terror` | terror |
| T45 | `full roster (alone)` | fullroster |
| T46 | `hometeamers` | hometeamers |
| T47 | `starlighters` | starlighters |
| T48 | `saving america` | savingamerica |
| T49 | `vought for tots` | tots |
| T50 | `planet vought` | planetvought |
| T51 | `it's what clara would have wanted (spoilers on)` | clara |
| T52 | `cracked mirror` | mirror |
| T53 | `it's a deepfake` | deepfake |
| T54 | `the boys are back in town` | walk |
| T55 | `tell you about nicaragua` | nicaragua |
| T56 | `payback (alone)` | payback |
| T57 | `red thunder` | redthunder |
| T58 | `vought classic` | vclassic |
| T59 | `truthbomb` | truthbomb |
| T60 | `7spn` | scoreboard (the test scoreboard comes back for a look) |

**Events** (they play by themselves from what Claude Code does):

| # | When | Act |
|---|---|---|
| E1 | a test run fails | scorch |
| E2 | tests fail twice in a row | disgusted |
| E3 | the failing test passes | regen |
| E4 | a job is cancelled (Esc) | sweep |
| E5 | the context is compacted or cleared | blackout |
| E6 | a tool is refused permission | legalno |
| E7 | `git push --force` | rewind |
| E8 | a plan is approved (ExitPlanMode) | knight |
| E9 | the first prompt of the day | wakey |
| E10 | context passes 85% | toast / BREAKING |
| E11 | context passes 95% (once a session) | lookatme |
| E12 | a job of 3+ minutes ends (and a tool call over 60 s shows the PREMIERE FACE) | toast / BREAKING |
| E13 | 4+ tools at once | turbo |
| E14 | after midnight (midnight to 5 AM local) | toast / BREAKING |
| E15 | 10 min idle (20 min: a line once a session) | terror |
| E16 | the session passes $1, $5, $20 | toast / BREAKING |
| E17 | a subagent spawns (the first to finish gets a line) | recruit |
| E18 | 3 tool errors in a row | mirror |
| E19 | a Write creates a new file | blink |
| E20 | a test run with 0 failures | toast / BREAKING |
| E21 | lint/typecheck passes after failing | toast / BREAKING |
| E22 | WebFetch / WebSearch fails | fish |
| E23 | the daily cap is hit | toast / BREAKING |
| E24 | a test command starts (the 7SPN scoreboard) | toast / BREAKING |

**Daily set pieces** (seeded by your local day, once each in its window): RED SCARE newsreel 08:00–12:00 · VOUGHT ON ICE 09:00–22:00 · THE WHALE 10:00–21:00 · V52 EXPO 14:00–18:00 · THE PREMIERE 19:00–22:30 · the SOLID GOLD teaser 18:00–23:00 (never within 2 min of the premiere) · THE WALK 11:00–20:00 (twice in OFF BOOK) · BRAVE MAEVE pop-up (June only).

**Rare roamers** (one 6-minute slot, about two in three slots, never inside another act): Hughie (`…sorry, wrong room.`), Starlight, Kimiko (`[signs: hi]`: she signs, in closed captions), Frenchie, Black Noir (one time in five he carries a `1979` tape: the clue), A-Train, Terror, the fish school, Timothy, Ambrosius, Buster Beaver, the VNN blimp, and Butcher's `Oi.` (at most once per 48 min).

**THE AMBUSH** (12 s, band and CRISIS DESK, about every 30–45 min while a job works; three choreographies that take turns): A · THE LANDING, B · THE DROP (Noir first), C · THE SNATCH (A-Train steals your real progress bar, then brings it back: `my bad`).

**THE FIGHTS** (four, all "censored live TV"; they follow `/missioncontrol fights`, the Boys take them in turns by look): `offthebooks` (Butcher vs Homelander) and `race` (A-Train vs the progress bar) on ON BRAND, `offthebooks` on OFF BOOK, plus one on each hidden look below. THE AMBUSH's fight turn plays only at `rare`.

**Replays:** `/missioncontrol play` lists all 95 names, e.g. `ambush`, `ambush-c`, `offthebooks`, `scorch`, `sweep`, `blackout`, `shredder`, `teaser`, `kimiko`, `atrain`, `oi`, `whale`, `premiere`.

</details>

<details>
<summary>🤫 Spoiler: two hidden skins live here</summary>
<br>

**SOLID GOLD** (`/skin solidgold`). Type `solidgold` or `soldier boy` while The Boys is on; `back on ice` goes back. Olive, brass and cream, live from 1983, with its own badge and its own secret flag. Its fight is Homelander vs Soldier Boy, the laser into the shield (`reunion`, also its first unlock), plus every Boys act in gold.

![The SOLID GOLD band: olive, brass and cream, a PAYBACK FANS meter and a SOLID GOLD crawl](docs/skins/band-solidgold.png)

![SOLID GOLD's fight: Homelander's laser crosses the band into Soldier Boy's shield, with a LIVE bug](docs/motion-boys-reunion.png)

**THIS MEANS NOIR** (`/skin noir`). Type `this means noir` while The Boys is on; `curtain call` goes back. Near-black and one amber light: the silent one, a real quiet mode (toasts are `…`), with its own badge and its own secret flag. Its fight is a silent-movie Kimiko vs Black Noir with intertitles and an iris (`curtainup`, or type `curtain up`); it also adds the `curtain` replay.

![The THIS MEANS NOIR band: near-black with one amber light and the dots of a silent toast](docs/skins/band-noir.png)

![The silent-movie fight on the NOIR band: two black figures face off on a grey film frame](docs/skins/fight-curtainup.png)

</details>

---

## Parodies

Unofficial parodies of real companies. They carry no real logo or brand art, only our own marks, and say so on their card.

<a id="skin-nvidia"></a>

### 🟩 NVIDIA (unofficial parody)

`/skin nvidia` · Core · **Unofficial fan parody, not affiliated with NVIDIA**

![The NVIDIA band in its KEYNOTE look: black with one green, copper traces along the band's rules, a progress bar built as a GPU die, the keynote presenter in his leather jacket and a Tasks chip](docs/skins/band-nvidia.png)

A graphics card's circuit board, in black and one green. The band's rules are copper traces, the progress bar is a **GPU die** whose cores light up as the job runs, the foot is a gold edge connector, and a pixel keynote presenter in a black leather jacket hosts from the left. Everything is our own drawing: the emblem is an eye in a chip, not a real logo, and the presenter is an affectionate caricature (the jacket and the stage). The "market cap" in its KEYNOTE card is a joke about your session, never a real stock and never financial advice.

**Two modes, one skin.** It opens in **KEYNOTE**: black, one green, calm and still. Type `rtx on` (the whole prompt, nothing else) and a comparison slider sweeps across, RTX OFF on the left and RTX ON on the right. In **RTX ON** the board is glossy and lit: every trace glows lime with lit vias, the die and the presenter reflect, and a sheen sweeps across. `rtx off` runs the slider back. A prompt that only mentions RTX never switches it, and the mode is saved.

![The same band in RTX ON: every trace lit lime with an underglow, a glossy RTX ON chip in the header](docs/skins/band-nvidia-rtx-on.png)

**ROUTING** is its signature. While tools run, data packets ride the copper rails and leave a short trail. A sub-agent spawning, or a step finishing, routes a bus of three traces across the board: it draws on, glows, then cools back into copper. Routes only run along the rails and the board's free space, never over a number, label or chip. At 85% context the die lights amber tensor tiles; at 95% a fuse blows (a trace breaks into a red dashed gap) and the die throttles. Now and then a short **GPU glitch** of its own plays in the board's empty spans: a frame resolving from coarse tiles, ray-traced noise clearing, a shader hitch, a generated frame tagged GEN. RTX ON routes and glitches more often.

The pane has five cards, in the same board style:

- **POST**: a boot strip as it starts.
- **YOUR SILICON**: your level as a graphics card, from FERMI-class up to FEYNMAN-class, with a wafer of dies for the badges.
- **KEYNOTE**: the task as a slide on a stage, closed jobs as PAST KEYNOTES, and a clearly fake market-cap crawl.
- **PROFILER**: the tool log as kernel blocks on one lane per agent.
- **AI FACTORY**: the crew as racks on a datacenter floor.

<p align="center"><img src="docs/skins/pane-nvidia.png" alt="The NVIDIA pane: YOUR SILICON at level 1 FERMI-class with a graphics card, a die wafer and the note unofficial fan parody, not affiliated, then the workflow and the KEYNOTE slide with the live crawl" width="620"></p>

- **Fights:** five, one at a time. CUSTOMS CHASE (a faceless trench coat and a crate: the coat drops and it is three graphics cards, `customs`), RTX DUEL (the presenter against his flat 2018 self, `rtx-duel`), THE HIGHLIGHT REEL (an unofficial fan reel of dated public moments, `highlight-reel`), ALLOCATION AUCTION (one GPU, three bidders, `auction`) and THE SLOP SHIELD (`slop-shield`). They follow `/missioncontrol fights`; at 600 px and under the pane plays its echo instead of a band fight.
- **Daily set pieces:** eight, in their own hours: `opener`, `oven`, `inspection`, `night-market`, `chimaek`, `gtc`, `ces` and `computex`, plus rare roamers between them.
- **Eggs:** over 50 typed phrases and over 30 event eggs that answer what Claude Code does: a receipt each time the session crosses a cost step, RTX OFF when a test fails, a licence desk when a tool is refused. The export-control jokes are all paperwork and props (a faceless coat, a crate, a stamp); nobody real is accused of anything, and every real quote is a verified, attributed one under 15 words.

![CUSTOMS CHASE on the NVIDIA band: a faceless dark coat has just dropped, the presenter facepalms, a customs inspector stands by a FRAGILE crate, and the caption reads PAPERWORK 1 · TRENCH COAT 0](docs/skins/fight-customs.png)

<details>
<summary>⌨️ A few typed eggs (spoiler)</summary>
<br>

Type the whole phrase, any case, while NVIDIA is on. The prompt goes on unchanged.

| Type | What happens |
|---|---|
| `three gpus in a trench coat` | The coat walks a crate through customs, then drops: three graphics cards. PAPERWORK 1 · TRENCH COAT 0 |
| `check the oven` | The oven door opens, DING., and the presenter holds up a chip |
| `fake frames` | Four presenters, three of them dashed and tagged GEN: 3 OF 4 FRAMES GENERATED* |
| `jersey swap` | The jacket turns for ten seconds |
| `what the hell is nvidia` | The emblem turns like a coin, with a verified, attributed quote in the toast |

`/missioncontrol play` lists every egg's replay name.

</details>

<details>
<summary>🤫 Spoiler: three hidden skins live here</summary>
<br>

Type the phrase while NVIDIA is on. The phrase after it brings you back. Each has its own badge, shown on the YOUR SILICON wafer, and its own secret flag.

- **THE BOOTH, 1993** (`/skin nv-booth`). Type `founders booth`; `check please` goes back. A warm diner booth: vinyl red and mustard, a checkered table edge, a coffee cup with steam and a plaque, WHERE IT STARTED · 1993. The tablecloth wipes the band down as you arrive. Replay: `booth`.
- **KITCHEN KEYNOTE** (`/skin nv-kitchen`). Type `kitchen keynote`; `back to the stage` goes back. The keynote from the kitchen: a jar of spatulas and an oven whose window glows while a job works. The oven door drops on arrival: DING. One job of 10 minutes or more also finds it, and a toast tells you how to put it on. Replay: `kitchen`.
- **COMPLIANT EDITION** (`/skin nv-compliant`). Type `compliant edition` or `h20 mode`; `license granted` goes back. The quiet one: the colour drains, one core in four stays lit (the rest read DISABLED FOR COMPLIANCE), no routes, a PERFORMANCE CAPPED FOR COMPLIANCE tag and a COMPLIANT stamp. Replay: `compliant`.

They are looks only: the fights and eggs stay on NVIDIA itself.

</details>

---

## Night City

The four skins of the **Cyberpunk Skins add-on** ([get it](#-get-it)). They swap the crabs for a pixel-art cast, move the HUD to Night City and add a progression system:

- **Street Cred:** XP per job, ranks from NOBODY to LEGEND OF THE AFTERLIFE, and 9 badges.
- **Braindance:** replay the session, with every tool call a mark.
- The **Breach Protocol** card, NCPD heat stars, CYBERPSYCHOSIS and MAXTAC warnings, per-skin sound packs, eddies (€$), radio and street slang.

<p align="center"><img src="docs/street-cred.png" alt="Street Cred and Braindance cards" width="420"></p>

| Feature | Core | Cyberpunk |
|---|:---:|:---:|
| HUD band, pane, crew, Token Manager, crew mode, done chime, rich replies | ✓ | ✓ |
| 9 core skins: Default, Crab Classic, Caliper, The Mentalist, Breaking Bad, Better Call Saul, Invincible, The Boys, NVIDIA (parody); custom JSON skins | ✓ | ✓ |
| **Cyberpunk Edgerunner**, **Arasaka**, **Lucy · Edgerunners**, **Edgerunners 2** skins | — | ✓ |
| Pixel-art cast: David, Lucy, Rebecca, Maine, Kiwi, Johnny… Saburo and Adam Smasher on Arasaka | — | ✓ |
| Street Cred, Braindance, Breach Protocol, heat stars, sound packs | — | ✓ |

<a id="skin-cyberpunk-2077"></a>

### 🟡 Cyberpunk Edgerunner

`/skin cyberpunk-2077` · Cyberpunk add-on · fan homage

![The Cyberpunk Edgerunner band: neon yellow and cyan with cut corners, a breach code row, a radio station, heat stars and rows for crew, steps, tokens and session](docs/skins/band-cyberpunk-2077.png)

The Night City HUD: neon yellow, hot red and electric cyan, cut corners and scanlines, with a layered skyline and rain along the foot. **David** leads; **Lucy, Rebecca, Maine, Dorio, Kiwi, Pilar, Falco and Johnny** take the roles, and chooms and NPCs do the work.

<p align="center"><img src="docs/skins/pane-cyberpunk-2077.png" alt="The Cyberpunk Edgerunner pane: STREET CRED at rank NOBODY with badge slots, BREACH PROTOCOL's code matrix, and BRAINDANCE playback" width="620"></p>

- **Fight:** the MaxTac raid (`maxtac`).
- **Acts:** David's Sandevistan with its afterimages (`sandevistan`), and the neon PREEM cheer (`preem`).
- **Eggs:** the Relic glitch, Night City radio (a new station every hour), a CYBERPSYCHOSIS chip from 85% context and MAXTAC at 95%, the Afterlife naming a drink after every job of 3+ minutes, and a GRAVEYARD SHIFT badge for a gig finished between midnight and 5 am.

![The MaxTac raid on the band: armoured MaxTac figures on either side of a running David, with blue and green Sandevistan afterimages](docs/motion-maxtac.png)

<details>
<summary>🤫 Spoiler: a hidden skin lives here</summary>
<br>

**SAMURAI** (`/skin samurai`). Type `wake up, samurai` while Cyberpunk Edgerunner, Arasaka or Lucy is on. Red on black under stage lights; the Street Cred card becomes ROCKERBOY CRED and Braindance becomes the SETLIST.

![The SAMURAI band: red and gold on black, stage light falling across the band](docs/skins/band-samurai.png)

- The "2023" gig at the Tower, once a day at 20:23 while a job works, ending on the rocker (`gig-2023`), and the amp shockwave cheer (`never-fade-away`).

![SAMURAI's 2023 gig on the band: the rocker in a pool of stage light with a spinning ring](docs/motion-samurai-gig.png)

</details>

<a id="skin-arasaka"></a>

### 🔴 Arasaka

`/skin arasaka` · Cyberpunk add-on · fan homage

![The Arasaka band: blood red on black with hard edges, a red breach code row and the tower in the skyline](docs/skins/band-arasaka.png)

Corporate steel: blood red on black, hard edges, no noise. **Saburo** sits at the top; **Adam Smasher**, handlers, agents, netrunners, guards, a cyborg and a captive **Johnny** under him; troopers, salarymen and drones on the floor. The tower stands in the skyline and turns (pre-rendered 3D). Finished legends are filed in **Mikoshi** as engrams.

<p align="center"><img src="docs/skins/pane-arasaka.png" alt="The Arasaka pane: STREET CRED in red, BREACH PROTOCOL, and MIKOSHI · ENGRAMS ON FILE" width="620"></p>

- **Stand-off:** the boardroom (`boardroom`), ending in a TERMINATED stamp.
- **Eggs:** the hanko seal on a job done (`hanko`), an ID scan, and the tower.

![The boardroom stand-off on the band: Saburo at a long table, a red-armoured figure, and a TERMINATED stamp across the scene](docs/skins/fight-boardroom.png)

<a id="skin-lucy-edgerunners"></a>

### 🌙 Lucy · Edgerunners

`/skin lucy-edgerunners` · Cyberpunk add-on · fan homage

![The Lucy band: rose-pink and cyan on deep violet, a perspective net grid and the moon at the foot](docs/skins/band-lucy-edgerunners.png)

The moonlit netrunner: rose-pink and cyan on deep violet, soft glow, a net grid and the moon in the skyline (it turns, pre-rendered). **Lucy** leads, and **David** rides with the crew.

<p align="center"><img src="docs/skins/pane-lucy-edgerunners.png" alt="The Lucy pane: STREET CRED in pink, BREACH PROTOCOL and BRAINDANCE" width="620"></p>

- **Fight:** Lucy's ICE duel (`ice-duel`), ending on ICE BYPASSED.
- **Acts:** the dive into the Net (`dive`) and the moon rising (`to-the-moon`).

![Lucy's ICE duel on the band: a cyan Lucy whips a monowire arc at a red hexagon ICE wall over a pink net grid](docs/skins/fight-ice-duel.png)

<a id="skin-edgerunners-2"></a>

### ✂️ Edgerunners 2

`/skin edgerunners-2` · Cyberpunk add-on · fan homage to the second season (original drawing and pixel art only, episode titles and short phrases, no logos)

![The Edgerunners 2 band: a cobalt glass HUD, SNAKE NATION · NETRUNNER and HOST D · STABLE chips, a LINK code row and an episode title](docs/skins/band-edgerunners-2.png)

D's optics: a cobalt glass HUD with condensed type, episode titles in the header, and Roman's Tape and the BIOCHIP in the pane. Capri roams now and then, with red hack lines, duets and glitches, and she comes more often as the context fills. Every job starts on a clapper slate and ends on CUT!

- **Fight:** D vs a cyberpsycho, cut like a film (`cyberpsycho`).
- **Acts:** the clapper slate at a job's start (`slate`), CUT! on the tape at a job's end (`cut`), and Capri vs D for control of the HUD (`capri-vs-d`).

![D vs a cyberpsycho on the band: D in a blue jacket lands a high kick, the cyberpsycho tumbling away](docs/skins/fight-cyberpsycho.png)

<details>
<summary>🤫 Spoiler: a hidden skin lives here</summary>
<br>

**CAPRICORN**, Edgerunners 2's CAPRI mode (`/skin capricorn`). On Edgerunners 2, type `0+2=1` (it toggles), `hi capri` or `let capri in`, or press the NEURAL SYNC card's `⇄` button; near 95% context she may take over by herself. `bye capri` sends her back. (The bare word `capri` no longer does it.)

![The CAPRICORN band: red and magenta takeover, PROJECT CAPRICORN · HOST D and CAPRI IN CONTROL chips](docs/skins/band-capricorn.png)

- Capri vs D for control of the HUD: a split screen, then "my HUD, choom." (`capri-vs-d`), plus `cyberpsycho`, `slate` and `cut`.

![Capri and D split the band in two for control of the HUD: D's face in blue on the left, Capri's in red on the right](docs/motion-capri-vs-d.png)

</details>


---

## 🥊 Fights and stand-offs

Most skins have one. They start by themselves, while a job runs and a little less often at rest, and draw in the band's clear stretch, away from the percent, cost, context and timers. One act plays at a time.

**How often:** `/missioncontrol fights often | normal | rare | off`. With no word it shows the setting. The setting is saved.

| Level | While a job runs | At rest |
|---|---|---|
| `often` (default) | one every 7-10 min | one every 15-20 min |
| `normal` | one every 15-20 min | none |
| `rare` | one every 30-45 min | none |
| `off` | none by themselves | none |

**Replay one now:** `/missioncontrol play <name>` while its skin is on. With no name it lists what the worn skin can play. Replays work at every level, `off` included.

At `often` and `normal`, no fight starts in a job's first 90 seconds (the job-start acts play then). A skin with several fights takes them in turns.

| Skin | What plays | Replay names (fights in bold) |
|---|---|---|
| ⚪ Default | No fight, on purpose | `cards`, `shake` |
| 🦀 Crab Classic | The claw-off: two crabs, one coin | **`claw-off`**, `clack`, `cards`, `shake` |
| 📐 Caliper | No fight, on purpose | `zero`, `settle` |
| 🕵️ The Mentalist | THE READ; the daily Parlour Reveal | **`the-read`**, **`parlour-reveal`**, `case-closed` |
| ⚗️ Breaking Bad | The Desert Stand-off; the daily pizza on the roof | **`desert-standoff`**, `pizza-on-the-roof`, `yeah-science` |
| ⚖️ Better Call Saul | CHICANERY, the bar hearing | **`chicanery`**, `gus`, `car`, `lalo`, `saul3d`, `namaste`, `ding`, `1216` |
| 💥 Invincible | THE FIGHT in three cuts; MARK VS CONQUEST (new suit) | **`the-catch`**, **`jet-flick`**, **`every-angle`**, **`conquest`**, `fight`, `showdown`, `think`, `eve`, `oliver`, `cecil`, `newsuit`, `classic` |
| ⭐ The Boys | Butcher vs Homelander; A-Train vs the progress bar; THE AMBUSH | **`offthebooks`**, **`race`**, **`ambush`**, `ambush-a`, `ambush-b`, `ambush-c`, and about 90 more (`/missioncontrol play`) |
| 🟡 Cyberpunk Edgerunner | The MaxTac raid | **`maxtac`**, `sandevistan`, `preem` |
| 🔴 Arasaka | The boardroom stand-off | **`boardroom`**, `hanko` |
| 🌙 Lucy · Edgerunners | The ICE duel | **`ice-duel`**, `dive`, `to-the-moon` |
| ✂️ Edgerunners 2 | D vs a cyberpsycho | **`cyberpsycho`**, **`capri-vs-d`**, `slate`, `cut` |
| 🟩 NVIDIA (unofficial parody) | CUSTOMS CHASE (the trench coat is three GPUs); RTX DUEL; THE HIGHLIGHT REEL (an unofficial fan reel); ALLOCATION AUCTION; THE SLOP SHIELD | **`customs`**, **`rtx-duel`**, **`highlight-reel`**, **`auction`**, **`slop-shield`**, `rtx-on`, `rtx-off`, `shipped`, `route`, `hot`, `throttle`, `turn`, `post`, the eight set pieces and dozens of eggs (`/missioncontrol play`) |

<details>
<summary>🤫 Spoiler: the hidden skins' replay names</summary>
<br>

| Hidden skin | What plays | Replay names |
|---|---|---|
| Red John | The man in the dark coat walks by; the Tyger Tyger title card; the job-done smiley | **`walk-by`**, `tyger-tyger`, `still-watching` |
| Heisenberg | SAY MY NAME; the Desert Stand-off; the job-done cheer | **`say-my-name`**, **`desert-standoff`**, `one-who-knocks` |
| GENE | Everything Better Call Saul has, in grey | **`chicanery`**, `gus`, `car`, `lalo`, `saul3d`, `namaste`, `ding`, `1216` |
| SOLID GOLD | Homelander vs Soldier Boy, plus every Boys act in gold | **`reunion`** and the Boys' list |
| THIS MEANS NOIR | The silent-movie Kimiko vs Black Noir | **`curtainup`**, `curtain` and the Boys' list |
| SAMURAI | The "2023" gig; the amp shockwave cheer | **`gig-2023`**, `never-fade-away` |
| CAPRICORN | Capri vs D for the HUD | **`capri-vs-d`**, `cyberpsycho`, `slate`, `cut` |
| THE BOOTH, 1993 · KITCHEN KEYNOTE · COMPLIANT EDITION | Each plays its own arrival again while worn; looks only, no fights | `booth` · `kitchen` · `compliant` |

On Breaking Bad, `say-my-name` is listed too, but it only tells you to type it.

</details>

### 3D, plainly

The mod draws pictures. It cannot run live 3D, and nothing here is rendered live. The 3D you see is **pre-rendered turnarounds**: a model drawn from several angles, with the frames played in order. Where it is used:

- **Heads that turn:** Saul's head (`saul3d`), and the Boys' bust when the feed switches mode.
- **Props that turn:** the crystal on Breaking Bad, the Boys' shield and bust, Arasaka's tower and Lucy's moon.
- **Depth without 3D:** parallax skylines with rain, light passes and card flips.

All of it runs on **one shared stage engine** ([`hooks/stage/`](hooks/stage/README.md)): timelines, particles, a camera with shake and hit-stop, light passes, parallax backdrops, wipes and one scheduler that keeps rare things rare.

### Calm by design, and honest limits

- The **plain skins stay calm on purpose**: Default, Caliper and Crab Classic are what you leave on while you work. Default and Caliper have no fights, Crab Classic only its small claw-off, and nothing on them animates a filter at rest. If your OS asks for reduced motion, acts and idle loops are drawn as still frames.
- **Narrow bands lose some fights.** On the Night City skins no band fight plays at 450 px wide, and Edgerunners 2 skips it at 600 px too (the pane version still plays). NVIDIA has no band fight at 600 px and under (the pane echo plays), and at 750 px it is small. The Boys' fighters shrink on a narrow band (about 69 px at 1250, 45 below 900).
- A few acts dim or cross the prose lines (the activity text, the tip) for a few seconds. Numbers, labels and chips stay clear.
- The wipe on a skin switch yields to an act already drawn, so at `often` some switches show no wipe.

---

## 🛠 Make your own skin

Skins are small `.json` files; see [`skins/README.md`](skins/README.md) for every field. They load from, in order:

1. the folder you used last
2. a `Custom Claude Skins/` folder in your working folder
3. this repo's `skins/` examples

Copy an example, give it a new `id`, edit it, then run `/skin reload` and `/skin <id>`. Your own skins show under **Your skins** in the gallery.

Or skip the editing: `/skin new ocean sunset` drafts one for you, and `/skin check <file>` checks one. See [`docs/SKINS.md`](docs/SKINS.md) for the guide, the schema and how to share a skin (Skin jam). A JSON skin gets colours, words and tabs, and the switch wipe; the fights and acts belong to the built-in skins.

---

## 🧭 What Mission Control does

Claude works in steps, calls tools and spins up sub-agents. Mission Control shows it all at a glance, whatever skin you wear.

![Mission Control: the HUD band and the pane](docs/mission-control.png)

- 📊 **HUD band** above the prompt, always on: the boss, the task, what it's doing now, a progress gauge, and the session **Total** cost on every skin
- 🧪 **Readouts**: context, 5-hour limit, burn rate, tok/s, turn and total cost, prompt-cache countdown
- 👥 **Crew** and 🪜 **Steps**: every sub-agent by role, the plan as pips
- 💸 **Token Manager**: cost per task, cache hits, budget warnings; optional **Haiku autopilot** for read-only explorers
- 🧊 **Smart Keep-Warm**: refreshes the prompt cache just before it expires, only when that saves more than it costs (`/tokens warm on`)
- 🗓️ **Spend card**: what Today, this week (Mon–Sun), one calendar month or your own date range cost, read from Claude Code's own history (`/tokens spend week`, `/tokens spend month 2026-06`, `/tokens spend 2026-10-01 2026-10-15`); `/tokens export` saves the period as a FinOps-style CSV in Downloads ([Athena sample](docs/athena.sql))
- 🚀 **Crew mode**: big jobs get split across sub-agents automatically (`/autocrew`)
- 🧠 **Staffing brain** (on by default): the Manager picks each worker's model and effort, with a one-line why on its card. A model or effort you name wins (`/tokens brain on|off`)
- ⏱️ **Timekeeper** (on by default): every job (60 min) and sub-agent (20 min) gets a time budget; it warns at 80% and flags overruns once (`/timekeeper`)
- ⚡ **Ultra decided by** (Settings > 🦀 Crew, or `/tokens ultra manager|me`): with **Manager**, the main session flags `ultra: true` on only the plan tasks that really need max effort and a deep check (hard design, tricky debugging, security, risky migrations). An agent whose description matches a flagged task starts on Ultra and the card reads "max + Ultra (Manager's call)". Your ⚡ button always wins, and role rules still apply. **Me** (default) ignores the flags.
- 🚨 **Stuck alarm** (2 min quiet) and 🔔 **done chime** (toast, notification, sound)
- 🧾 **Rich replies**: diffs, code, tables, math and mermaid as cards
- 🌍 **7 currencies**, **3 languages** (English, Russian, Hebrew)
- 🧱 **Steady while it works**: progress bars no longer jump to 100% and back when a sub-agent ends a turn, the band's top row never overlaps itself or runs off the edge, and an agent card you collapsed stays collapsed
- 🎨 **Skins**: 8 in Core, 4 more in the Cyberpunk add-on, or [make your own](#-make-your-own-skin)
- ⚙️ **Settings cards**: Money, Machine Guard, Crew, Look and feel, and Billing, each a card in the skin's colours with one row per setting and drawn on/off toggles

<details>
<summary><b>The <code>/missioncontrol</code> pane, section by section</b></summary>
<br>

| Section | What's in it |
|---|---|
| **Usage** | Your limits, plus tokens per model for this session and all time |
| **Today** | Tasks, agents, tokens and cost |
| **Workflow** | The plan's steps, live |
| **Manager** | The boss card: model, effort, sub-agents, cost and time |
| **Token Manager** | Burn rate, cost per task, cache hits, budget warnings, optional Haiku autopilot and Smart Keep-Warm |
| **Crew** | Every agent at work by role in one long list, however big the crew, the newest finished ones beside them and one "+N more finished" row for the rest of a long session, plus a hierarchy from the manager down. When a skin's cards add up to more than the app can draw, the pane gives up its decoration a part at a time (replay log first), never the whole pane. **Collapse** folds the whole list into a short view; **▾ Finished** folds finished agents and steps into one line each. Both are remembered. |
| **Memory** | Answer rules Claude follows in every session (`/prefs`) |
| **Settings** | Cards: 💰 Money (budget per task, daily cap) · 🛡 Machine Guard (RAM limit, max agents, RAM per agent, kill switch) · 🦀 Crew (crew mode, one-shot plans, Ultra decided by, Smart staffing, Staffing brain, Timekeeper) · 🎨 Look and feel (skin, currency, simple band, calm mode, sounds, spoken status, open on start) · 💳 Billing (who pays, API key) |

</details>

<details>
<summary><b>🧊 Smart Keep-Warm, how it works</b></summary>
<br>

Claude's prompt cache keeps your conversation for an hour after each answer. Reading it costs about a tenth of the normal price; once it expires, your next prompt pays to write the whole conversation again (about 2× the normal price). Keep-Warm sends one tiny side request a few minutes before the hour runs out, so the cache stays warm.

- 🙈 **Never in your chat**: the refresh is a side request over your own conversation; nothing is added to it.
- 🧮 **Only when it pays**: it goes out only when the expected saving beats its cost by at least $0.05. Small conversations are left alone.
- 🏃 **Knows when you'll be back**: while agents or background tasks still run, you're sure to return, so it keeps going (up to 12 refreshes). Idle, it stops after 3 (close to three more warm hours).
- 🗜️ **Skips a dying context**: at 85%+ context a `/compact` is coming, which rewrites the cache anyway.
- 📊 **Shows its work**: each refresh's cost and saving in a toast and in the Token Manager; `/tokens` totals them.
- ⏸️ **Pauses itself** if a refresh finds the cache already gone, until your next prompt.

Off by default: turn it on with `/tokens warm on`. On a Pro or Max plan there's no per-token bill, so each refresh uses a little quota instead; the gain is mostly speed.

</details>

---

## 🛡️ Machine Guard

Stops a big crew from freezing your computer.

- **You set the RAM Claude may use** (Auto 50%, 25/50/75%, or a typed GB). Max agents = that RAM ÷ RAM per agent (≈0.5 GB, learned on your machine). 15 GB means up to 30 agents; no cap of 8.
- **Claude is told** the limit and the max in chat, and you get a toast when you change it.
- **Watches RAM live.** Over the limit, it refuses *new* agents and new heavy commands.
- **One budget across all your sessions.** Run 2 or 3 sessions and they share the same limit: the agent count adds up across them, and only one heavy command runs at a time on the whole computer.
- **One heavy command at a time** (tsc, tests, builds): a second one waits, up to 5 minutes.
- **🔪 Kill switch (On by default).** If Claude goes over its RAM limit, the guard stops the single biggest heavy process under Claude (a runaway `tsc`, a test run), then tells you and Claude. It never touches Claude itself, your apps, MCP servers or shells. Switch it off in Settings.
- **Tune it** in ⚙ Settings: "RAM Claude may use", "Max agents at once" (Auto, a list, or a typed number) and "Kill switch".
- **Claude's RAM counts every Claude process** on the computer: other sessions and the desktop app too.
- **See it** in the desktop pane: "🛡 RAM 9.1/15 GB · 3/30 agents" while working, plus "· 2 sessions" when more than one is live.

Details: [docs/MACHINE-GUARD.md](docs/MACHINE-GUARD.md)

---

## 🔒 Privacy: nothing leaves your machine

- **No network calls of its own.** Costs, the spend history and the crew view are all worked out locally, from Claude Code's own logs.
- **Model features are opt-in.** Keep-Warm, `/skin new` and the stuck-agent buttons use Claude Code's own connection, only when you turn them on or click them.
- **Your API key stays in the macOS Keychain.** The mod never stores it in its own files.
- **Check it yourself:** `scripts/check-privacy.sh` fails if network code ever appears.

Details: [docs/PRIVACY.md](docs/PRIVACY.md)

---

## ⚡ Install

### Fastest: one line

At the prompt of a terminal session:

```
/plugin install crab-progress --marketplace Chinchuan24/MissionControl
```

Or from a shell:

```
claude plugin install crab-progress --marketplace Chinchuan24/MissionControl
```

Answer `y` to add the marketplace, then pick a scope (user is first). In the desktop app, where `/plugin` does not run: click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `Chinchuan24/MissionControl`, then **Add plugin**. This installs the full mod, Cyberpunk add-on included. Then run `/missioncontrol` and `/skins`.

### By hand, from a zip or a clone

**1. Get it** (one of):

- Download a zip from [Get it](#-get-it) and unzip it anywhere. It holds one folder, `mission-control/` (the one with `.claude-plugin/` inside): that is the folder to point Claude Code at. Windows' "Extract All" may wrap it in a second folder; use the inner one. Or
- clone the repo (this gets everything, add-on included):
  ```
  git clone https://github.com/Chinchuan24/MissionControl.git
  ```
  A clone has no `mission-control/` folder: point Claude Code at the cloned `MissionControl/` folder itself (it holds `.claude-plugin/`).

**2. Point Claude Code at the folder** in `~/.claude/settings.json` (Windows: `C:\Users\<you>\.claude\settings.json`):

```json
{
  "env": {
    "CLAUDE_CODE_PLUGIN_DIRS": "/path/to/mission-control",
    "CLAUDE_CODE_PLUGIN_DIR_WATCH": "1"
  }
}
```

- **Windows:** write the path with forward slashes or doubled backslashes, e.g. `"C:/Users/<you>/mission-control"` or `"C:\\Users\\<you>\\mission-control"`. A single `\` breaks the JSON.
- Several mod folders: separate them with `;` on **Windows**, `:` on **macOS / Linux**.
- **WSL:** the CLI there is Linux: use the WSL `~/.claude/settings.json`, `:` separators and `/mnt/c/...` paths.
- Keep the mod on a local drive: network and `\\wsl.localhost` paths can hide the skins and the add-on.
- `CLAUDE_CODE_PLUGIN_DIR_WATCH=1` reloads the mod when its files change.

**3. Restart Claude Code**, then run `/missioncontrol` and `/skins`. On a Mac, quit the desktop app with ⌘Q and open it again.

<details>
<summary><b>Adding the Cyberpunk add-on to an existing Core install</b></summary>
<br>

Unzip [`cyberpunk-skins-addon.zip`](https://github.com/Chinchuan24/MissionControl/releases/latest/download/cyberpunk-skins-addon.zip) **into** your Mission Control folder. It creates `addons/cyberpunk/`. Restart Claude Code (or run `/skin reload`), then pick a skin with `/skins`.

On a Mac, double-clicking the zip unzips it into a folder of its own, and dragging `addons/` onto your install in Finder replaces the folder instead of merging it. Unzip it from Terminal instead:

```
unzip -o ~/Downloads/cyberpunk-skins-addon.zip -d /path/to/mission-control
```

On Windows, "Extract All" also makes a folder of its own. In PowerShell instead:

```
Expand-Archive -Force "$env:USERPROFILE\Downloads\cyberpunk-skins-addon.zip" -DestinationPath "C:\path\to\mission-control"
```

To go back to Core, delete the `addons/cyberpunk/` folder.

</details>

- Works on Windows, macOS and Linux.
- 🔈 Sounds play on macOS and in the Claude Desktop app; Linux/Windows terminals stay silent.
- Optional: the free **Rajdhani** font gives the true HUD look (otherwise your OS's own sans is used).

---

## 💻 Commands

| Command | What it does |
|---|---|
| `/missioncontrol` | Open Mission Control (Settings at the bottom) |
| `/skins` | The skin picker, every skin as a live preview |
| `/skin` | `/skin` to list, `/skin <id>` to switch, `/skin off`, `/skin reload`, `/skin new <idea>`, `/skin check <file>` |
| `/missioncontrol fights <often\|normal\|rare\|off>` | How often fights and stand-offs play by themselves (default `often`: every 7-10 min while a job runs, every 15-20 at rest). With no word it shows the setting. Saved |
| `/missioncontrol play [name]` | Replay one of the worn skin's fights or set pieces now; with no name it lists them ([names per skin](#-fights-and-stand-offs)) |
| `/missioncontrol spoilers <on\|off>` | Let The Boys' finale and death eggs play (off by default) |
| `/missioncontrol billing` | Pay with your own Claude API credits instead of the plan: 4 steps, key kept in the macOS Keychain ([security notes](docs/SECURITY-billing.md)) |
| `/missioncontrol currency <code> [rate]` | Costs in `USD` (the default), `AUTO` (eddies on the cyberpunk skins), `EDDIES`, `EUR`, `GBP`, `JPY`, `MYR` or `SGD`; optional rate per US dollar |
| `/missioncontrol oneshot <on\|off\|ask>` | Once you approve a plan: do it all and report once (`on`), one part at a time (`off`), or ask each time (`ask`) |
| `/autocrew` | Crew mode: state, `on` (big jobs only), `always` (every job, small ones too), `off`, or `<context %>` to call the crew |
| `/tokens` | Token Manager report, `budget <dollars\|off>`, `autopilot <on\|off>`, `warm <on\|off>` (Smart Keep-Warm), `staffing <on\|off>` (cheapest model and effort per crew job), `brain <on\|off>` (🧠 Staffing brain, on by default: the Manager picks each worker's model and effort with a one-line why, shown on its card; a model or effort you name in your prompt wins, e.g. "opus, max effort"; Fable only when you ask for it; never lowered by role; with nothing picked the plan's tier fills it in, as the pane shows it (heavy: Opus · xhigh, careful: Opus · high, medium: Opus · medium, light: Opus · low, fable: Fable · high, Opus unless you name Fable), else Smart staffing's read when Smart staffing is on; a model you name counts only next to an ask ("use opus", "run it on sonnet", "opus, max effort"), not in a question or complaint; off passes the Agent call through untouched; `guardrails` is the old name and still works), `ultra <manager\|me\|add\|remove\|list\|off> [role]` (max effort and a deep check for a role; the card shows "max + Ultra"; `manager` lets the Manager flag the tasks that need it, `me` is the default), `spend today\|week\|month [YYYY-MM]\|<from> <to>`, `export [period]` (CSV in Downloads), `daily <dollars\|off>` (a soft daily cap), `receipt` (the job's markdown receipt, copied), `pr` (a PR cost badge, copied), `whatif` (this session re-priced under cheaper setups; Tab takes the best one's command), `rescue [retry\|nudge <n\|all>]` (quiet agents), `model <id or ARN> <opus\|sonnet\|haiku\|fable\|off>` (price a Bedrock application inference profile ARN, or any id with no model name, as that model; no args lists the map) |
| `/timekeeper` | Time budgets: state, `on\|off`, `job <minutes>`, `agent <minutes>` |
| `/prefs` | How Claude should answer you, in every session: `add <rule>`, `remove <n>`, `clear` |

---

<details>
<summary><b>🔧 Development</b></summary>
<br>

- `hooks/register.tsx`: hooks, UI and commands
- `hooks/cast.ts`: the pixel casts
- `hooks/stage/`: the shared motion engine every skin's acts, fights and idle loops are built on ([its README](hooks/stage/README.md))
- `hooks/eggs.ts` and the per-skin files (`invincible-eggs.ts`, `bettercallsaul-fx.ts`, …): the easter eggs
- `hooks/settingslook.ts`, `hooks/skinslook.ts`: the Settings cards' and Skins gallery's look
- `hooks/staffing-brain.ts`: the Staffing brain
- `hooks/richtext.ts`: diffs, tables, math and mermaid in replies
- `hooks/warm.ts`: Smart Keep-Warm's arithmetic (when a refresh pays)
- `hooks/billing.ts` and `scripts/anthropic-key-helper.sh`: the API key in the macOS Keychain and the `apiKeyHelper` link ([docs/SECURITY-billing.md](docs/SECURITY-billing.md))
- `hooks/spend.ts`: the spend card's periods, the transcript reader and per-day ledger, the CSV export
- `docs/skins/`: the showcase pictures on this page, rendered from the plugin itself
- Tests: `claude plugin test /path/to/MissionControl` (and `claude plugin validate …`)
- `.claude-plugin/types/` is generated on each machine by the CLI and is git-ignored.

</details>

## 🙏 Credits and license

- Started from **savvy-progress** by [johnnyvizz](https://github.com/johnnyvizz) ([claude-kit](https://github.com/johnnyvizz/claude-kit), MIT), since heavily reworked. Its copyright notice is kept in [LICENSE](LICENSE).
- Smart Keep-Warm was inspired by **cache-warmer** by [paulbkim-dev](https://github.com/paulbkim-dev) ([claude-code-cache-warmer](https://github.com/paulbkim-dev/claude-code-cache-warmer), MIT), itself after [Pi](https://github.com/earendil-works/pi)'s cache warmer: the side-request refresh, the expected-value rule and the idle limit. Mission Control's version is its own code, built into the Token Manager.
- Character designs and pixel art: most were created by [Chinchuan24](https://github.com/Chinchuan24) with [Higgsfield](https://higgsfield.ai), then converted to sprite grids. The Crab Classic crab is based on Pixel Clawd from DockCrab (Clawdy). The done chime (`assets/done.wav`) was synthesised for this project.
- Every show and game named on this page belongs to its owners and is used as fan homage only; see the [note under the gallery](#-try-out-the-skins-we-offer).
- **Open source under the [MIT License](LICENSE)**: use it, fork it, remix it. Game and show names, characters and terms are not covered.

<p align="center"><sub>Stop guessing what Claude is up to. Open Mission Control, pick a skin and watch.</sub></p>
