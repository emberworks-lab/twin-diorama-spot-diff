# twin-diorama-spot-diff

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/emberworks-lab/twin-diorama-spot-diff/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/emberworks-lab/twin-diorama-spot-diff/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Twin Diorama — a spot-the-difference game in a single offline HTML file.
Twenty hand-drawn miniature rooms come in twin pairs: a morning café with
a cat on the window seat, a vinyl shop, a greenhouse, a midnight train, a
brass observatory, a neon ramen shop, then fourteen more themed dioramas —
seaside pier, book nook, toy workshop, flower market, mountain cabin,
aquarium hall, space station, desert camp, winter lodge, Japanese garden,
pirate cove, circus tent, farm barn and candy shop. Each pair hides 5–10
differences (157 in total), growing harder stage by stage — vanished
croissants, flipped guitars, a moved watering can, a missing constellation
star, a lucky cat whose paw changed sides.

Both twins are painted by a single per-stage `draw(ctx, variant)`
function from one source of truth — only the registered differences
branch on the variant — and every difference lives in a declarative
registry, so the pair can never drift apart by accident. Clicks get a
generous tolerance (`max(r+14, 30)` logical pixels, nearest difference
wins); clicking an already-found ring, double-clicking, or clicking the
HUD never costs a life. Three hearts, a per-stage countdown, chain finds
within eight seconds to build a ×1.5–×3 combo, three sonar hints per
stage (−50 points each, they ping the neighbourhood rather than the exact
spot), flawless and time bonuses, and a 1–3 star rating per diorama.
Stages are freely selectable, so later rooms are one click away. The vertical main menu continues at your first uncleared diorama, a full how-to-play
page (with a worked example) is one click or `?` key away from the menu,
pause and HUD, stage intros slide the twins in under a title card, and
every screen can return to the main menu. Stars, best score and the mute
setting persist in `localStorage` on this device. On phones the twins
stack vertically in portrait and stay side by side in landscape, with
safe-area padding, 44px touch targets and a wider tap tolerance.

Fully keyboard playable: WASD/arrows move a crosshair that mirrors as a
ghost on the twin panel (Shift for precision), Tab switches sides, 1–9
jumps between nine-grid cells, G shows the grid, Space marks, H hints,
P pauses, R replays, M mutes. Sound is synthesised in WebAudio — a
marimba pentatonic that climbs with your combo. No network, no fonts, no
libraries: open `game/index.html` and play. `?stage=1..20`
deep-links a stage, `?test=1` runs the in-page self-test (registry audit,
simulated clicks, combo ladder, bot playthrough, zero external
resources) and `?audit=1` pixel-audits both twins of every stage to
prove no unregistered difference can hide between them.

## Layout

- `game/index.html` — the whole game (inline CSS/JS, canvas-drawn scenes)
- `screenshots/` — four real 1280×720 renders (`?shot=title|play|stage|clear`)
- `main.ts` — hand-in program; stages the game + screenshots and builds
  `dossier.json` via `vendor/makefun-game.ts`
- `ITERATIONS.md` — the five polish rounds, with real minutes and
  screenshot verdicts

## Run it

Open `game/index.html` in any browser, or serve the repo root — the root
`index.html` redirects into `game/`. Local dossier check:
`mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts` (Node 22).
