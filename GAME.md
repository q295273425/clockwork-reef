# Clockwork Reef — design notes

Genre: spot-the-difference, desktop browser, mouse-first (keyboard
shortcuts for sonar/hint/lens/restart/mute/dive chart).

## The dives

| # | Dive | Differences | Time | What the twin lies about |
|---|------|-------------|------|--------------------------|
| 1 | The Coral Gate | 8 | 2:30 | fish stripes, turtle spots, sign number, lantern, seahorse, chest, starfish, clam pearl |
| 2 | The Sunken Library | 7 | 2:30 | compass, porthole visitor, candles, missing book, octopus book, map X, globe |
| 3 | The Kelp Cathedral | 7 | 2:45 | manta spots, jelly colour, diver lantern, stained glass, rebel fish, anchor, crab claw |
| 4 | The Jellyfish Ballroom | 8 | 2:45 | chandelier ruby, crown, window fish, curtain, violin, bubble tower, floor tile, piano lid |
| 5 | The Vent Garden | 7 | 3:00 | angler lure, sub lamp, smoker plume, snail shell, tube worms, crystal, crab claw |
| 6 | The Whale Song Finale | 8 | 3:00 | constellation, music note, baby whale, moon, whale belly, flag, tower windows, gate gem |

Each painter receives the set of active differences; the port view is
painted with none and the starboard twin with all, so the views can never
drift apart by accident — every difference is one deliberate branch.

## Rules

- Click either view at a difference: gold ring + star on both, sparkle
  burst, chime climbing the scale, +100 and +25 per streak step.
  Multi-place differences accept a click on any changed place.
- Wrong click: red cross, shake, −5 seconds of air, streak broken.
- **Sonar pulse (new mechanic):** 2 charges per dive, −25. A ring sweeps
  from the centre of both views over 1.8 s and pings each unfound
  difference as it passes; nothing stays marked.
- Hint (3 per dive, −40): teal rings pulse on both views.
- Magnifying lens: 2.1× circular zoom following the mouse.
- Finish: +5 per second of air left; 1–3 stars from mistakes and hints.
- Time out: the hidden differences are named, retry offered.
- Dive chart: unlocks, stars, best score, all persisted in localStorage.

## Screenshots

`shots.json` stages real moments of play via
`?shot=cover|library|ballroom|whale`: real rendering, real found markers,
several differences still unfound, the remaining counter in the header,
and a sonar ring mid-sweep pinging the unfound lies.
