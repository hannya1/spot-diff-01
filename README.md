# Pairlight — spot the twin differences

[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hannya1/spot-diff-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/hannya1/spot-diff-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

Two pictures, almost twins. Pairlight is a spot-the-difference hunt across
four hand-painted-in-code scenes — a cozy Reading Nook (8 differences), a
Lantern Market Lane (9), a Harbor at Dawn (10) and The Rainy Station (11).
A 2.1x Twin Lens magnifier (Z or the LENS button) follows your pointer so
subtle differences stay fair on small screens, and every cleared scene
earns a 1–3 star rating from your mistakes and hints. Click either picture to
mark a difference on both sides with a popping ring and a sparkle burst.
Streaks pay extra, wrong clicks cost five seconds, and the hint button
pulses a golden ring around one hiding place — for 150 points, with a
cooldown so it cannot carry you. A shrinking timer bar, a big "LEFT"
counter and progress dots keep the pressure visible, and every scene must
be cleared before the bar runs out.

Built for [make.fun](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400).
Plain static files, no network, no libraries — every scene, marker and
sound is drawn and synthesized in code (canvas + WebAudio).

## Run

Open `game/index.html` in a desktop browser, or serve it:

```
node serve.ts        # http://localhost:8080
```

Hand in / verify the dossier locally:

```
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Controls

- Mouse: click either picture to mark a difference
- `Z` twin lens · `H` hint · `P` pause · `R` restart · `M` mute
- Arrow keys aim a crosshair, `Tab` switches picture, `Enter` marks

## Layout

- `game/src/scene-*.js` — one painter per scene, differences declared beside it
- `game/src/state.js` — scenes, timer, score, streak, hints, win/lose
- `game/src/render.js` — HUD, twin panels, markers, hint pulse, overlays
- `game/src/input.js` — pointer and keyboard
- `game/src/audio.js` — synthesized sounds
- `main.ts` — copies `game/` + `screenshots/` out and writes `dossier.json`
