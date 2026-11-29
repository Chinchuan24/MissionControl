# Make your own skin / Skin jam

A skin is one small `.json` file. You can write it by hand or let Claude draft it.

## 👉 Fastest way

```
/skin new ocean sunset
```

Claude (Haiku, low effort) drafts a skin from your one-line idea, checks it, saves it, and tells you the id:

```
New skin "Ocean Sunset" saved as .../Custom Claude Skins/ocean-sunset.json
Wear it: /skin ocean-sunset
```

Then wear it with `/skin ocean-sunset`.

- It saves to the same folder `/skin reload` reads (the folder you used last, else `Custom Claude Skins/` in your working folder).
- It never overwrites a file. If the id is taken, it adds `-2`, `-3`, and so on.
- If the draft breaks a rule, nothing is saved and you are told what was wrong. Run it again.

## Commands

| Command | What it does |
|---|---|
| `/skin new <idea>` | Draft, check and save a new skin |
| `/skin check <file>` | Check a skin file and list what is wrong (a bare name looks in your skins folder) |
| `/skin reload` | Re-read the folder after you edit a file |
| `/skin <id>` | Wear a skin |

## The schema

[`skins/skin.schema.json`](../skins/skin.schema.json) is a JSON Schema (draft 2020-12) of every field. Add this to the top of your file and your editor will check it as you type:

```json
"$schema": "./skin.schema.json"
```

(The loader ignores that key. From a folder other than `skins/`, use the full URL inside the schema's `$id`.)

Short version:

| Field | Rule |
|---|---|
| `id` | 1-40 lowercase letters, digits, dashes |
| `name` | up to 40 characters |
| `description` | up to 120 characters |
| `font` | CSS font list; no `"` `<` `>` `&` `;` `{` `}` |
| `corners` | `round` or `chamfer` |
| `colors` | 13 colors: `accent accent2 done warn alert meter text subtext muted tile track line grid` |
| `boss` | 5 colors |
| `roles` | up to 12 colors |
| `words` | up to 20 spinner words, 32 characters each |
| `toolWords` | `{ "Read": "Scan" }`, verbs up to 20 characters |

Colors are hex (`#FCEE0A`) or `rgb()` / `rgba()`. Anything else is replaced by a default, which `/skin check` reports.

## Caliper: dark, light, auto

Caliper is an original design that ships with the mod (a dial, a ruler, one blue; listed under Classics). It has two faces and a setting that picks between them:

| Command | What it does |
|---|---|
| `/skin caliper` | Wear it, with the setting you saved |
| `/skin caliper dark` · `light` · `auto` | Pick the face and wear it. `auto` (the default) follows the app's theme from `/config`, and changes with it |

The CALIBRATION card has a `⇄` button that cycles dark → light → auto. Only the setting is saved; the face it resolves to never is. The layout is the same in both faces: only colours change.

## The Boys: ON BRAND, OFF BOOK

The Boys (a fan homage that ships with the mod, listed under TV shows) is one skin with two modes that switch in place:

| Type | What it does |
|---|---|
| `shock and awe, my son` | SIGNAL HIJACKED: the feed goes OFF BOOK (coat-black, marker red, tape and a LEAKED stamp on every card) |
| `never meet your heroes` | WE APOLOGISE FOR THE INTERRUPTION: back ON BRAND (Vought navy and gold) |

The mode is saved; the layout never changes, only the palette and the overlays. It also has fights: Butcher vs Homelander (`offthebooks`) and A-Train vs the progress bar (`race`), played as censored live TV, plus THE AMBUSH. Other live pieces: the APPROVAL RATING (moved by your test pass rate, decaying back to 50/50), the VNN crawl with BREAKING news, the 7SPN test scoreboard, VOUGHT PR spin on failed tools, the milk glass that drains as the context fills. All text reads at 4.5:1 or better in every mode.

## NVIDIA: KEYNOTE, RTX ON

NVIDIA (an unofficial fan parody that ships with the mod, listed under **Parodies**: not affiliated with NVIDIA, our own marks only, no real logos) is one skin with two modes that switch in place:

| Type (the whole prompt, nothing else) | What it does |
|---|---|
| `rtx on` | The comparison slider (RTX OFF on the left, RTX ON on the right) sweeps across: RTX ON, glossy and lit, the rails glow, the die and the presenter reflect |
| `rtx off` | The slider runs back: the KEYNOTE (calm: black, one green, still) |

A prompt that only mentions RTX never switches it. The mode is saved. Its signature is ROUTING: the band is a circuit board, its dividers copper traces; while tools run, data packets ride the rails, a sub-agent's spawn or a finished step routes a bus of three traces across the board (it draws on, glows, then cools back into the copper), and the GPU die's cores light as the job runs (amber tensor tiles at 85% context, a red throttle at 95%). Routes only travel along the rails and the board's free space, never over a number, label or chip. All text reads at 4.5:1 or better in both modes. `/missioncontrol play rtx-on|rtx-off|shipped|route|hot|throttle|turn|post` replays its moments. Now and then a short GPU glitch of its own (a frame resolving from coarse tiles, ray-traced noise clearing, a shader hitch, a generated frame) plays in the board's empty spans, never over text; RTX ON lights every trace.

It has five fights, which follow `/missioncontrol fights` and replay by name: `customs` (customs chase a faceless trench coat and a crate; the coat drops and it is three graphics cards), `rtx-duel` (the presenter against his own flat 2018 self), `highlight-reel` (an unofficial fan reel of dated, public 2024-2025 moments; the only words anyone says are verified quotes), `auction` (one GPU, three bidders, everyone gets one; one of them works) and `slop-shield`. Daily set pieces (`opener`, `oven`, `inspection`, `night-market`, `chimaek`, `gtc`, `ces`, `computex`) and rare roamers play between them, and about fifty typed eggs and thirty event eggs (a receipt at each cost step, RTX OFF on a failed test, a licence desk when a tool is refused) replay under their own ids. Three hidden skins are left for you to find; the roamers drop clues.

The whole skin is a parody about a real company and real public figures, written to stay kind: the people are affectionate costume caricatures, real quotes are only verified ones (under 15 words, attributed), the export-control jokes are paperwork and props (no country, no real person accused of anything), and the market-cap line is a joke about your own session, never real financial data.

## Motion: what a JSON skin gets

The built-in skins have motion written for them: fights, stand-offs, heads and props that turn, and acts that play by themselves. It is built on a shared engine ([`hooks/stage/README.md`](../hooks/stage/README.md)) and is part of the mod's code, so a skin made from a `.json` file does not get it. What your skin does get:

- **The skin-switch wipe:** a 0.7 s see-through wipe over the band and the top pane cards, in your skin's colours, when you switch to it with `/skin <id>` or the picker. The numbers stay readable through it.
- **Reduced motion:** if your OS asks for it, every animated piece is drawn as a still frame.

The built-in skins' fights are listed in the [main README](../README.md#-motion-fights-and-3d) and in [`skins/README.md`](../skins/README.md#motion-fights-and-3d). `/missioncontrol fights often | normal | rare | off` sets how often they play (default `often`), and `/missioncontrol play <name>` replays one.

## Names and logos

Make it your own. A skin must not use another brand's name or logo: no company, product, game or film names. `/skin new` tells the model so, and both `/skin new` and `/skin check` refuse ids and names containing `anthropic`, `claude`, `aws`, `amazon`, `cyberpunk`, `arasaka` or `cd projekt`. The `cast` field (characters in place of the crabs) picks the mod's own pixel characters (The Mentalist's, or the Cyberpunk Skins add-on's), so leave it out.

## Skin jam: share yours

1. Make a skin and run `/skin check my-skin.json` until it says "Looks good".
2. Fork this repo and add your file as `skins/community/<id>.json` (create the folder if it is not there).
3. Open a pull request. Say what the skin looks like in one line, and attach a screenshot if you can.
4. Keep to one skin per pull request. Original names only (see above).

Good jam skins have all 13 colors, text that is easy to read on the card color (contrast 4.5 or more), and spinner words that fit the mood.
