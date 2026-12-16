# Clockwork Reef

A spot-the-difference dive in six porthole views, built for the make.fun
best-spot-the-difference-game bounty. Your brass submersible shows the same
reef through two riveted portholes — **PORT · ORIGINAL** and
**STARBOARD · TWIN** — and the starboard view is lying about a few small
things: a gate sign that changed its number, a librarian octopus with a new
book, a baby whale that turned pink. Click every place where the views
disagree before the air runs out.

- **Six hand-painted dives:** the Coral Gate, the Sunken Library, the Kelp
  Cathedral, the Jellyfish Ballroom, the Vent Garden and the Whale Song
  Finale. Every scene is layered canvas painting — light rays, bubbles,
  ink contours, paper grain — with 7–8 deliberate differences each: colour
  changes, missing objects, counts that shifted, a compass that swung.
- **Sonar pulse (new):** two charges per dive. A teal ring sweeps out from
  the centre of both portholes and pings every unfound difference it
  passes — at *every* changed place, so a difference that moved two
  birds or darkened a row of windows sings at each spot. Briefly:
  remember where it sang; no marker stays behind. Costs 25 points, key `S`.
- **Evening polish:** slow brass gears tick behind the portholes, the
  glass carries a diagonal sheen, foreground silhouettes and caustic
  light give each dive depth, and the subtlest lies (gold manta spots, a
  blushing whale belly, the librarian's teal tome, the propped piano
  lid) now read clearly once spotted.
- **A counter that never leaves you guessing:** gold rings and stars mark
  each difference found on *both* views, and the header counts down exactly
  how many differences are left, dot by dot.
- **Streaks, hints and penalties:** consecutive finds build a streak worth
  +25 more each time; a wrong click costs 5 seconds of air and breaks the
  streak; three glimmering hints per dive cost 40 points; finishing early
  pays an air bonus, and each dive earns up to three stars.
- **A magnifying lens** for the small print, a dive chart with unlocks and
  stars, and a music-box synth (glass chimes that climb the scale with your
  streak) — all WebAudio, no audio files.
- **Controls:** mouse click on either view; `S` sonar, `H` hint, `L` lens,
  `R` restart, `M` mute, `Esc` dive chart. Progress, stars and best score
  persist locally.

All art is canvas paths and all sound is synthesized — static files, zero
network requests, no external assets, no emoji.

Play locally: `node serve.ts` then open http://localhost:8080
Hand in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`
Self-test: `node tools/selftest.mjs`

Source layout: `game/src/scenes.js` (the six dives and their differences),
`game/src/paint.js` (painter's toolbox: washes, blobs, grain),
`game/src/main.js` (dive state, scoring, markers, sonar, magnifier,
screenshot staging), `game/src/audio.js` (WebAudio synth).

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/q295273425/clockwork-reef/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/q295273425/clockwork-reef/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Built for the [make.fun spot-the-difference game bounty](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400).
