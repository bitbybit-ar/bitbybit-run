# Avenida race redesign

Steps 1–6 are implemented. The live track uses the shared starting-line colors
in `styles/_race.scss`. See the browser review below.

## Visual decisions

Use Avenida for the track and signs, and Sierra for the in-race instruments.
Keep the four lanes, the north-facing runner sheets, all food icons and the
existing Spanish and English jokes. The scenery should echo the skyline,
palette and framed signs in the How to Play starting line.

| Element           | Desktop                                                                               | Portrait                                                                  |
| ----------------- | ------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Course            | Day or night city, orange or coral track, distant left bend and contrasting shoulders | Same world, fewer skyline details, all four lanes visible                 |
| Signs             | Pink or mint panels on two posts, with a slight tilt                                  | One overhead panel when the shoulders are too narrow, above upcoming food |
| Progress          | Vertical rail at upper left, finish at the top                                        | Horizontal rail at upper left, finish at the right                        |
| Score and time    | Compact panel at upper right                                                          | One line beside progress, enough room for a negative score                |
| Energy and poison | Two stacked meters at lower right                                                     | Two separate meters below the top row, clear of the thumb controls        |
| Multiplayer       | Show peers on the progress rail, ring the local marker                                | Keep the same information and separate coincident markers                 |
| Messages          | Use space outside the lane action where possible                                      | Keep a reserved message area clear of the overhead sign and controls      |

The rail replaces the separate minimap. Preserve its lane information with
small offsets across the rail. Never imply a finishing position from a
remote runner's predicted progress. Keep the race result authoritative.

## Implementation sequence

Each step should be independently reviewable. Keep the current visuals
through step 3 so regressions can be attributed to one change.

1. **Capture the baseline.** Record a fixed course seed, input sequence and
   frame deltas. Compare movement, energy, poison, points, timers, elapsed
   time, resolved pickups and finish events on identical runs. Include a
   setback that reactivates food, a boost while braking, and a reconnect.
   Record frame times and object counts on the same devices for comparison.
2. **Separate simulation from side effects.** Move race state and the
   ordered update of movement, pickups, poison, timers and finish to a
   Phaser-independent module under `lib/game`. Feed it lane changes,
   sprint, brake and elapsed time. Return domain events for one-time
   actions. Keep keyboard and pointer sampling, sound, randomized phrases,
   session storage, analytics, React callbacks and `RaceNet` in the scene
   or its adapters. Preserve the existing order of the crossing frame and
   exactly one final publication and result per match.
3. **Extract projection, layout and drawing.** Share one projection for
   lane edges, food, signs, start markings, finish line and runners. Keep
   signed distances for receding start markings. Preserve the 750-unit
   pickup view and the bend beginning at 900 units. Derive the world bounds,
   HUD rectangles, sign clearance and touch hit areas from the actual canvas
   size and pointer mode. Extract the existing views behind this boundary.
4. **Draw Avenida.** Reuse palette values, runner assets and localized
   phrases from the existing design. Draw the skyline and base track once
   on creation, resize or theme change. Move edge markings based on traveled
   distance. Make parallax optional after profiling. Update the theme on
   the live renderer without recreating Phaser, resetting the clock or
   reconnecting Nostr. Keep a solid-color Canvas fallback.
5. **Replace the signs.** Reuse the pool of six signs. Measure translated
   text when its message or available width changes. Select roadside or
   overhead layout using actual clearance. Fade signs out before they cross
   the playable area. Test the longest strings and existing line breaks.
6. **Apply Sierra instruments and touch layout.** Replace the current
   status panel and separate minimap. Use icons and contrasting fills
   for both meters. Give the active boost a remaining-time cue. Keep
   steering under the left thumb and sustained acceleration under the
   right. Reserve room for the local runner above the controls in every
   lane. Support simultaneous steering and acceleration.
7. **Verify before pushing.** Run formatting, lint, type checking, build,
   unit and local multiplayer tests. Use the browser matrix below for the
   complete pass. Compare the final timing and allocation profile with
   step 1. Reduce decorative detail first if rendering becomes slower.

## Responsibilities

| Owner                            | Responsibility                                                           |
| -------------------------------- | ------------------------------------------------------------------------ |
| `lib/game/scenes/race-scene.ts`  | Coordinate lifecycle, input, event dispatch, resume and network sync     |
| `lib/game/simulation.ts`         | Advance race rules without Phaser objects, DOM, storage or network calls |
| `lib/game/track.ts`              | Keep the existing seeded course, item positions and sign schedule        |
| `lib/game/render/projection.ts`  | Convert distance and fractional lane to screen position and scale        |
| `lib/game/render/layout.ts`      | Compute space for the world, signs, HUD, messages and touch controls     |
| `lib/game/render/track.ts`       | Manage the backdrop texture, moving shoulders and start/finish lines     |
| `lib/game/render/avenida.ts`     | Paint sky, skyline, turf and lanes from the shared palette               |
| `lib/game/render/sign-layout.ts` | Reserve space around instruments, messages, controls and pickups         |
| `lib/game/render/signs.ts`       | Manage billboards, gantry, text fitting and visibility                   |
| `lib/game/render/actors.ts`      | Draw pickups, local and remote sprites and names                         |
| `lib/game/render/progress.ts`    | Place runners on the rail and separate overlapping markers               |
| `lib/game/render/hud.ts`         | Draw progress, meters, score, time, status messages and touch feedback   |

Views receive read-only race state and layout. They own and dispose
their Phaser objects. Avoid cloning the course, allocating text or
rebuilding textures every frame. The simulation never reads pixel
coordinates. Keep the existing relay payloads, match IDs, ranking rules,
result storage, demo ads and zap flow unchanged.

## Live backdrop

The scene reuses one CanvasTexture across frames in Canvas and WebGL.
Creation, a resize or a change to the root `data-theme` attribute repaints
it. The terrain and windows use separate fixed seeds, independent of the
match. The curve tapers beyond the playable straight. Shoulder markings
follow the runner’s distance, including holds, restarts and setbacks.
There is no parallax in this pass.

## Sierra instruments

The rail shows distance to the finish as a percentage of the course completed.
The local marker has a white ring. When runners coincide, markers move to
the closest free lane across the rail while preserving their progress.
Crowded names yield to other labels. The gold timer shows remaining boost.

On narrow touch screens the projected road ends above the buttons.
Short landscape screens put buttons on the shoulders so players can still
see approaching food. The same circles drive hit testing and press feedback.
Players can hold acceleration while steering with another finger.

## Crowd signs

Six reusable text objects cycle through the original localized messages.
The guide's pink and mint colors, double frame, Pixelify Sans and paired
posts carry into the race. Roadside signs tilt five degrees. If either
shoulder lacks clearance, one level panel appears above the furthest
visible rocket. Short landscapes use the space between the instruments.
Posts stop before the outermost possible pickup or a visible message. The sign yields when the face cannot fit safely.

The geometry tests in `tests/unit/lib/game/signs.test.ts` sample both
approaches against the full rocket diameter in every lane, in solo and
multiplayer layouts. Revisit the reserved areas when changing the HUD.

## Pre-redesign baseline

Run `npm run test:unit -- tests/unit/lib/game` for the regression tests.
The replay in `simulation.test.ts` uses lane 0 on `classic-v1` with repeating
16, 17, 25 and 12 ms deltas. It records six checkpoints from the original
scene. The one-off comparison against the original matched all 7,058
updates, including the ordered resolved IDs. The finish was at 112.019 s
with 649 points. Separate cases cover resuming, a setback, a boost while
braking and the historical active R restart that advances one frame
before the hold. The scene tests exercise touch input across a resize and
a single finish publication on reconnect.

A local Phaser Canvas replay used the same input schedule, the
`avenida-run` seed, a simulated peer and a saved distance of 123.
All 8,800 states and outgoing frames matched at each size. Eight samples
of object positions, text and graphics commands also matched. A separate
resume at 13,500 produced 181 outgoing frames and one finish and result
per version and size.

| Canvas                    | Scene objects before / after | Update median / p95 before (ms) | Update median / p95 after (ms) |
| ------------------------- | ---------------------------- | ------------------------------- | ------------------------------ |
| 960 × 540                 | 43 / 43                      | 0.097 / 0.166                   | 0.103 / 0.166                  |
| 358 × 477 (touch enabled) | 45 / 45                      | 0.106 / 0.172                   | 0.081 / 0.150                  |

These local timings average batches of 32 scene updates, excluding the
first 240 updates, GPU rendering and transport. Use them as a reference
only. Measure full frame times on target devices during step 7.

## Browser review

The final Canvas replay matched all 8,800 simulation updates and outgoing
frames at each size. Scene counts were stable across the eight samples.
The reference and Avenida ran in the same browser session.

| Canvas               | Objects before / after | Update median / p95 before (ms) | Update median / p95 Avenida (ms) |
| -------------------- | ---------------------- | ------------------------------- | -------------------------------- |
| 960 × 540            | 43 / 46                | 0.106 / 0.175                   | 0.078 / 0.175                    |
| 358 × 477 with touch | 45 / 46                | 0.106 / 0.175                   | 0.094 / 0.153                    |

Two browser clients using WebGL and Canvas exchanged signed movement
events through a loopback relay. Frame intervals were about 17 ms at the
median and 17–18 ms at p95. The guest rejoined and both clients reported
one result each after a simulated approach to the finish. Three solo
finishes and restarts kept 43 objects. These numbers describe the local
browser, with touch mode simulated. Physical devices still need testing.

After the application server stopped, the cached demo loaded and accepted
keyboard lane changes and a restart. The review covered Spanish and English, both themes, 320, 375 and 430 px
phone widths, landscape, tablet and desktop. During a race the mobile ad,
install prompt and navigation stay in the document flow. The track centers
on resize if part of it would fall outside the viewport. A confirmed finish
pins a rival to the line even when the last position event was throttled.

## Acceptance checks

- At 320, 375 and 430 px portrait, phone landscape, tablet and a 960 × 540
  desktop canvas, verify the four extreme lane and button positions.
  Exercise touch and keyboard independently of viewport width.
- Test both themes and languages, long signs and player names, negative
  points, low energy, full poison, boost, finish and solo restart.
  During play, no HUD, sign or thumb button should hide a reachable pickup.
- Resize, rotate and switch themes mid-race. Check distance, elapsed time,
  score, active effects, subscriptions and resume state for continuity.
- Compare two local Nostr identities on the same seeded course, including
  a reconnect. Check the progress rail and one persisted result in an
  isolated test database. Never run table-clearing tests on shared data.
- Verify WebGL and Canvas fallback, offline practice, reduced motion and
  stable object counts across repeated races.

## Separate behavior decision

The active keyboard handler currently accepts R during multiplayer, while
the finish handler restricts restart to solo. Characterize this first.
Handle a change to the restart policy in its own fix and regression test.
