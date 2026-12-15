# Iteration log — Twin Diorama

Five polish rounds, each at least 20 minutes of real iteration
(build → headless-Chromium screenshot at 1280×720 with `--disable-gpu`
→ look at it → change → re-shoot). Times UTC, 2026-12-15. Screenshots
are real renders of the game's own code (`?shot=title|play|stage|clear`,
`?stage=1..6` for per-stage checks), never edited. Gemini ("Twin
Diorama") and Stitch ("Twin Worlds") prototypes were consulted before
the build window; their palette/layout direction is in the plan this
build follows.

## Round 1 — 04:08–04:43 UTC (35 min)
- Built the whole entry: single offline `game/index.html` (~90 KB, zero
  external requests/fonts/storage), DOM HUD + two 600×540 logical
  canvases, one per-stage `draw(ctx, variant)` painting both twins, a
  declarative difference registry (5/6/7/8/9/10 = 45 differences,
  centres ≥75 px apart), tolerance `max(r+14, 30)`, 3 hearts, timers
  90–150 s, combo ×1.5–×3 on an 8 s chain, sonar hints (−50, 3/stage),
  stars, free stage select with live thumbnails, title over the dimmed
  stage-1 twins, full keyboard play (WASD/arrows + Shift precision,
  Tab side, Space mark, 1–9 grid jump, G grid, H/P/R/M), synthesised
  WebAudio marimba. Six hand-drawn scenes: Morning Café, Vinyl Shop,
  Greenhouse, Midnight Train, Brass Observatory, Neon Ramen Shop.
- Screenshot verdicts (title, stage 1 play, stages 2–6, stage 6 with
  hint sonar, clear card): scenes read well at thumbnail size and every
  difference was visible side-by-side, but the title backdrop blur hid
  the café, the status line truncated, café bunting crossed the clock
  and a pendant crowded the jar shelf, a vinyl wall-record hid behind
  the book shelf, greenhouse seed packets overlapped ("TOMATO" spilled)
  and the watering-can handle looked detached, the train clock hands
  (11:55 vs 12:10) were too similar and its ticket looked dropped, the
  telescope tube crossed the hourglass, and the ramen chopsticks
  floated in one twin and vanished into the counter in the other.
  All fixed and re-shot; clear-card catalogue labels shortened so no
  entry wraps.
- In-page self-test (`?test=1`): 11/11 PASS — diff counts, ≥75 px
  spacing, bounds, correct/wrong/found-ring/double-click judging,
  keyboard clear path, hint economy, three-wrongs game over, all 12
  twin scenes render, zero external resources.
- First screenshot set exported (1280×720 JPEG, 94–160 KB each).

## Round 2 — 04:44–05:04 UTC (20 min)
- Added a pixel audit (`?audit=1`): renders both twins of every stage,
  clusters changed pixels, and verifies each cluster belongs to a
  registered difference and every registered difference really changes
  pixels. It caught a real fairness bug — the ramen noren curtain's
  outer panels changed pattern ~84 px from the registry centre, outside
  click tolerance, so clicking them would have cost a heart. Registry
  radius widened (44→74); audit now PASS on all six stages.
- Scene richness (variant-identical, audit re-verified): café counter
  sign, vinyl amp with VU meter, greenhouse bees/pot stack/seedling
  tray/mid shelf, train headrest covers and window sheen, observatory
  comet, ramen noren fringe and wall clock.
- Interaction: auto-pause when the tab hides, low-time pulse + tick in
  the last five seconds, confetti bursts on clear, "−1 ♥" floater on a
  wrong click, aria labels + focus rings, title screen shows collected
  stars. Stage-select and game-over overlays screenshot-verified.
- Responsive: 800×600 was clean; 390×844 portrait overflowed both HUD
  bars — bars now wrap, status gets its own row, panels stack smaller.
  Re-shot clean. Dossier builds locally; zero external references or
  storage in the game file; own code ≈63% of the repo bytes vs the
  vendored library.

## Round 3 — 05:06–05:28 UTC (22 min)
- Edge-case hardening around the 650 ms clear delay: clicks/hints after
  the final find are ignored (a stray click could cost a heart after
  completing), pausing inside the delay still clears on resume, and the
  timer reaching zero during the delay no longer steals a completed
  stage. Enter advances from clear/game-over, Esc leaves stage select,
  combo pill shows "MAX" at ×3, found rings got a soft fill, and a ⇄
  badge sits on the divider between the twins.
- Self-test grew to 15 checks, all PASS: combo ladder 100/150/200/250/
  300/300, clear-delay guard, and a bot playthrough that clears all six
  stages with offset clicks, earns 3 stars each, and verifies the
  time/flawless bonus arithmetic. Render perf under software rendering
  (`--disable-gpu`): 217 ms for all 12 twin scenes + 480 panel frames.
- Atmosphere: drifting dust motes, identical on both twins so they can
  never read as a difference. Thumbnail check at 320 px wide: café and
  ramen scenes still read as rich dioramas with visible differences.
- Screenshot set refreshed (91–162 KB); title and clear cards verified
  by eye — catalogue entries no longer wrap.

## Round 4 — 05:30–05:50 UTC (20 min)
- Fresh-eyes pass over stages 2/4/5 after the round-2 additions:
  vinyl amp, train headrest covers and the 11:55-vs-6:30 clock all
  read cleanly. Observatory fixes: scrolls shifted off the hourglass,
  the missing gear tooth now leaves a darker broken stub, and a brass
  astrolabe fills the empty wall under the bookshelf. Café menu-board
  doodle removed (it collided with the MENU text).
- Stage-select cards gained kind tags ("Vanish & recolour", "Flip &
  pattern", "Move & count", "Light & text", "Stars & gears", "Neon &
  numbers") — which pushed the grid past the card bottom at 720p, so
  the select layout was compressed (cropped thumbnails, tighter
  padding) and re-shot fitting fully with its Back button.
- Inline SVG favicon + meta description (still zero network requests);
  README now documents the pixel audit. Keyboard grid overlay, pause
  card and the root Pages redirect screenshot-verified. Self-test and
  pixel audit still ALL PASS after every change.
  Wrong-click feedback (coral X on the clicked twin only, dimmed heart,
  status line) screenshot-verified; the only URL in the game file is
  the SVG favicon's xmlns identifier — no fetch/XHR/WebSocket anywhere.

## Round 5 — 05:50–06:10 UTC (20 min)
- Final verification sweep on the delivered file itself: self-test
  16/16 PASS (now including real dispatched keyboard events for
  Space/H/P/Tab/1–9), pixel audit PASS on all six stages, dossier
  builds locally (game 99.9 KB + 4 screenshots), own code ≈67% of
  repo bytes vs the vendored library, zero external resources.
- Layout checks at 1920×1080 and 1024×768 found two faults the 1280×720
  shots could not: panels were capped small on big screens (cap raised
  620→760 px) and the status line overlapped the key hints at 1024
  (hints now hide below 1150 px, buttons never wrap). Both re-shot
  clean. `prefers-reduced-motion` now disables shake/pulse animations.
- The noren curtain's wide found-ring was checked by eye — it frames
  the curtain without covering neighbours, so it stays. Greenhouse
  re-inspected full-size; all seven differences read clearly.
- A final code read-through caught one more edge case: returning from
  stage select after a clear/game-over dropped back into "playing";
  it now restores the clear/game-over card.
- Clear card gained best-combo-chain and accuracy rows; stage select
  header shows total stars earned. Both screenshot-verified.
- Final screenshot set regenerated from the final code and each of the
  four viewed: title over the café twins, stage-1 play with combo,
  stage-6 ramen with hint sonar, and the 3-star clear card.

## Round 6 — 08:26–08:46 UTC (20 min) completeness pass
(Aaron's menu/help/transition rule)
- Independent how-to-play page: worked café-clock example with both
  twins ringed, five numbered steps (click either panel, hearts, combo,
  sonar hints, star rules, keyboard). Reachable from the main menu,
  pause card and HUD (? Help / ? key); opening it mid-stage freezes the
  clock and Back returns to the exact prior screen.
- Stage transition: twins slide in from opposite sides under a title
  card (stage, kind, difference count, time, hearts) for ~1s while the
  clock waits; any key or panel click skips it. Reduced-motion safe.
- Return to main menu from HUD, pause, clear and game-over cards.
- Progress save in localStorage: per-stage stars, best score and mute
  persist across reloads; the menu button becomes "Continue — Stage N"
  at the first uncleared diorama, shows stars/best, and offers a
  two-tap reset. Corrupt saves are rejected; shot/test/audit modes
  never read or write the save.
- Fixes found by looking: help card buttons were cut off at 720p
  (twins/steps shrunk until the whole card fits), help twins overflowed
  a 390px phone (responsive width), and the new HUD buttons made the
  status line overlap the key hints at 1280px (hints now hide <1420px).
- Verified on the delivered file: self-test ALL PASS (incl. save
  round-trip, help flow, transition input hold, continue target, menu
  return), pixel audit ALL PASS, CDP real-click flows (help/pause/menu/
  clear/reload persistence/mute/reset/transition skip), a full
  six-stage playthrough with transitions, and all four 1280×720
  screenshots regenerated and viewed full-size + 320px thumbnails.

## Round 7 — vertical menu + 20 stages (Aaron's request)
- Main menu rebuilt as a vertical stack: narrower card, eyebrow → title →
  subtitle → 2×2 rule chips → full-width primary button → two secondary
  buttons → star progress / reset → key hints. Verified fresh, with saved
  progress (Continue + stars fit 720p) and at 390px wide.
- Fourteen new themed stages (7–20): seaside pier, book nook, toy
  workshop, flower market, mountain cabin, aquarium hall, space station,
  desert camp, winter lodge, Japanese garden, pirate cove, circus tent,
  farm barn, candy shop. One parametric room builder (palette, sign,
  window view, shelf goods, motif) with rotating difference slots;
  counts 6,6,7,7,7,8,8,8,9,9,9,10,10,10 and longer clocks — 157
  differences across 20 dioramas, 60 stars to collect.
- Stage select is now a 5-column scrolling grid; progress save migrates
  old 6-stage saves by padding, never wiping stars.
- Pixel audit ALL PASS on all 20 stages (caught and fixed: rug change
  split by stools into stray clusters, an anchor glyph that ignored fill
  colour, a too-similar pot recolour). Self-test ALL PASS incl. bot
  clearing all 20 stages with 3 stars and old-save migration.
- All four 1280×720 screenshots regenerated and viewed full-size +
  320px thumbnails; new-stage contact sheet and stage select viewed.

## Round 8 — mobile adaptation (Aaron's request)
- Portrait phones (≤680px): twins stack vertically at near-full width
  (~360px panels on a 390px phone, up from ~330px), top bar collapses to
  one row (stage name, progress dots, clock, hearts, 42px icon buttons;
  score/combo move out — combo floats as a pill over the top twin),
  bottom bar is a status line plus five equal 44px-tall buttons that all
  fit (Replay was previously clipped off-screen).
- Landscape phones (≤500px tall): slim 48/52px bars, twins stay side by
  side and grow (~304px panels at 844×390, up from ~264px); the title
  menu's secondary buttons sit side by side so nothing scrolls; small
  landscape (667×375) drops the stage capsule so dots no longer overlap
  the stage name. Stacking is now keyed on orientation, not width alone.
- Safe areas: `viewport-fit=cover` plus `env(safe-area-inset-*)` padding
  on both bars, the stage and every overlay card.
- Touch: `touch-action:none` on the panels (no scroll/double-tap-zoom
  stealing taps), wider hit tolerance on coarse pointers
  (`max(r+22, 42)` logical px vs `max(r+14, 30)`), found-ring re-taps
  forgiven wider, short vibration on hit/wrong, keyboard hints and the
  keyboard help step hidden on touch devices in favour of a tap hint,
  all buttons ≥42–48px tall.
- Fixes found by looking: stage-select right column was clipped at
  390px (grid now `minmax(0,1fr)`), help card's Back button fell below
  the fold, stage name truncated to "Morning…" in portrait.
- Verified by eye at 390×844 (title/play/stages/help/clear), 360×740,
  844×390 (title/play/stages) and 667×375, plus 1280×720 desktop
  regression; self-test ALL PASS, pixel audit ALL PASS. Mobile renders
  saved as `screenshots/mobile-*.jpg`.

## Round 9 — true screen-fit sizing
- Panels now size from the stage area itself (container query units
  cqw/cqh) instead of viewport guesses that reserved too much bar
  height: 360×740 panels 302→319px, 390×844 360→374px (full width),
  412×915 396px full width, landscape 844×390 291→302px, 915×412
  316→327px. No overflow at 320×568 / 360×740 / 390×844 / 412×915 /
  740×360 / 844×390 / 915×412 (doc size == viewport, panels inside).
- Portrait stacking now covers tablets too (≤900px portrait): 768×1024
  twins stack at 477px instead of side-by-side 342px with dead space;
  stage grid 3 columns there.
- `#app` height falls back 100vh → 100svh → 100dvh for older mobile
  browsers. Verified by eye (title + play) at every size above.

## Round 10 — iPhone 16 menu clipping fix
- Aaron's 393×852 device-emulation screenshot showed the title card's
  right edge cropped (buttons/subtitle running off-screen). Hardened
  every overlay: cards now `width:min(100%,calc(100dvw - 24px))` with
  matching max-width caps (title/help/stages/pause/over inline styles
  included), `min-width:0` on card/chips/menu stack/buttons/foot keys,
  overlay pinned to 100dvw with overflow hidden, html/body/#app capped
  at 100dvw. Portrait top bar stage name/dots and bottom pill buttons
  can now shrink instead of forcing overflow.
- Verified with CDP device emulation + saved progress (best 550):
  393×852 card 12→381px (369 wide), chips/buttons 33→360px;
  390×844 card 12→378px (366 wide), chips/buttons 33→357px;
  all five other overlay cards identical bounds, scrollWidth ==
  clientWidth, document width == viewport. Screenshots eyeballed.
  Self-test ALL PASS, pixel audit ALL PASS.
