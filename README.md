# Twin Harbor II — 16 Painted Worlds, 192 Hidden Changes, 5 Modes

[![make.fun](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/saiyanmuse996/spot-diff-20261216/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/saiyanmuse996/spot-diff-20261216/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

A spot-the-difference game about two pictures that are almost — but not
quite — the same.

**Sixteen hand-painted-by-code worlds, 192 hidden changes, five modes.**
Each world is shown twice side by side and carries a pool of twelve
hand-placed differences: a harbor at dusk, an alpine village, a sakura
shrine, a desert oasis, a rainforest waterfall, an undersea reef, a
hilltop observatory, an aurora ice camp, a hot-air balloon valley, a
market lane, an autumn maple town, a lighthouse coast, a bamboo grove,
a volcano island, a winter fair, and a moon garden. Every scene is drawn
procedurally on canvas (no image files), seeded so both panels match
exactly except for the differences: a gull that flew off, a cable car
recoloured, a camel's saddle striped, a treasure chest shrunk, a comet
flipped, a campfire grown, a penguin vanished from the ice.

## Modes

- **Campaign** — tour all sixteen worlds in order, 5 changes in the
  harbor rising to all 12 in the Moon Garden (137 changes in one run).
- **Endless** — a fresh seeded picture every round, changes growing
  from 7 to 12; the same picture never deals twice in a row.
- **Blitz** — 60-second rounds, one hint, a wrong click costs 8
  seconds. Each cleared round hides more changes.
- **Daily** — one date-seeded picture with 10 changes, the same for
  everyone today, a different world tomorrow.
- **Zen** — no clock, no penalties, unlimited hints. Just the hunt.

## How to play

- Click a difference in **either** picture. Found differences get a
  glowing ring and a green check on both panels, a burst of sparkles,
  a score floater, and the big gold counter shows how many remain.
- A wrong click costs time (5 seconds, 8 in Blitz, none in Zen) and
  breaks your combo. Quick consecutive finds build a streak bonus,
  shown live in the header.
- Hints (H key or the HINT button) pulse a dashed ring around one
  hidden change, at a cost of 150 points each.
- Hovering shows a magnifier lens, mirrored faintly on the other
  panel. Clearing a picture banks a time bonus and earns up to
  three stars.

### Controls

| Input | Action |
| --- | --- |
| Mouse click | Mark a difference in either picture, or pick a mode card |
| 1 / 2 / 3 / 4 / 5 | Campaign / Endless / Blitz / Daily / Zen from the menu |
| Arrow keys | Move the crosshair (mirrored on the other picture) |
| Enter / Space | Mark with the crosshair, or advance overlays |
| H | Hint |
| P | Pause |
| R | Restart the picture |
| M | Back to the menu |

## Running it

Serve `game/` with any static HTTP server and open `game/index.html`.
No build step, no network, no image or audio files: the scenes are
canvas paintings and the sound effects are synthesised with WebAudio.

`MAKEFUN_OUTPUT_DIR=out node main.ts` writes the hand-in bundle
(`game/`, `screenshots/`, `dossier.json`) the way the grader reads it.

## Layout

- `game/src/worlds.js` — the sixteen world recipes and their 192 props
- `game/src/props.js` — one canvas painter per kind of changeable thing
- `game/src/paint.js` — seeded scene painting, rings, hint, magnifier marks
- `game/src/audio.js` — synthesised WebAudio effects
- `game/src/main.js` — the five modes, scoring, input and overlays
- `main.ts` — the hand-in entrypoint
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged
