# Compass Thermopile

A complete, polished three-level HTML5 Canvas platformer built with vanilla JavaScript.

## Run

From this folder, start a local server:

```sh
python -m http.server 8000
```

Open `http://localhost:8000` in a browser.

## Controls

- **A / Left Arrow** — move left
- **D / Right Arrow** — move right
- **Space / W / Up Arrow** — jump
- **E** — interact with thermopiles and doors
- **F** — toggle nearby friction control
- **R** — instant restart
- **ESC** — pause / resume

Touch controls appear automatically on coarse-pointer mobile devices.

## Objective

Collect cooling embers, interact with azimuth thermopiles, store thermal energy, switch friction states, survive declination storms, open powered doors, and reach each exit.

## Levels

1. **Cartographer's Attic** — easy tutorial
2. **Friction Chambers** — medium dual-machinery puzzle
3. **The Declination Storm** — hard final escape

Completed level unlocks are stored in `localStorage`.

## Structure

- `index.html` — canvas shell
- `style.css` — responsive presentation
- `src/` — game loop, physics, entities, levels, interface, particles, audio
- `assets/` — reserved artwork and audio directories
