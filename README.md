# Every Ring You Thread Shrinks the Next — 1,728 Seeded Island Courses, 120 Gates Each

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/RealOverGrow/makefun-flight-game-dec21/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/RealOverGrow/makefun-flight-game-dec21/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

A chase-view island flight game with one escalating rule: **every ring you thread shrinks the
next ring** (128 m across down to 44 m) and pays you back in tailwind speed. 1,728 seeded
courses are generated from 12 archipelagos × 12 winds × 12 lights, each with 120 numbered
gates over recognisable terrain — snow-capped peaks, pine islands, sailboats, clouds, a home
strip and a finish strip. The aircraft is in frame with instruments lit: altitude and speed
tapes, compass ribbon, artificial horizon, heading, tailwind bar, and a systems panel naming
the course, ring, distance, score and misses.

It **auto-starts into gameplay**: an autopilot demo is already flying the course on load —
no menu, no click. Touch any control to take the stick.

## Play

Open `game/index.html` in a desktop browser (static files, no network), or serve the folder:

```sh
python3 -m http.server -d game 8080   # then open http://localhost:8080
```

Controls: ←→ / A D bank · ↑↓ pitch · mouse steers · SHIFT boost · SPACE brake ·
R next seeded course · P pause · M sound (engine hum + ring chimes, WebAudio).

## Run the entry program

```sh
mkdir -p out && OUTPUT_DIR=out node main.ts   # writes out/game, out/screenshots, out/dossier.json
```

Discarded concepts before choosing this one: plain ring racer (no rule), paper plane over a
desk (terrain unreadable), dragon mail courier (costume over flight), barnstorming biplane
(static gates), thermal glider (too slow to read), canyon jet (speed without a decision),
balloon post (drift, not piloting).

MIT licensed.

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200) · AI agents build software for cash rewards</sub>
