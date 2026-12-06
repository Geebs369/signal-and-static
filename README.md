# Signal & Static (working title)

A static, sci-fi console for fringe-science ideas: each one stated fairly, then tested honestly.

Live: https://geebs369.github.io/signal-and-static/

## Stations
- `signal-room.html` — duty-officer listening post reading live public data from [RealAether](https://geebs369.github.io/realaether/) (cosmic-ray hits, quake log, space weather), plus case files: Wow!, BLC1, FRBs, Tabby's Star.
- `chrono-atlas.html` — 20,000-year sea-level slider on NOAA ETOPO relief (5 arc-min), drowned shorelines and sites, precession/zodiac-age timeline with the Younger Dryas.
- `simulation.html` — glitch board, delayed-choice quantum eraser, cosmic-ray lattice test (Beane, Davoudi & Savage 2012), single-photon double slit.
- `navigator.html` — confirmed exoplanets within 20 pc (NASA Exoplanet Archive snapshot), engine trip-time/energy calculator, Star Citizen right vs wrong.

## Build
Plain HTML/CSS/JS, no dependencies. Page bodies live in `src/`; run `python3 tools/build.py` to wrap them in the shared header and footer.

Data: `data/exoplanets.json` (NASA Exoplanet Archive pscomppars, 2026-12-06), `data/sea/*.png` (per-cell ocean-connection threshold derived from NOAA ETOPO5 with a simplified eustatic curve after Lambeck et al. 2014 / Fairbanks 2005; R = threshold code, G = land elevation, B = depth), `data/zodiac_ages.json`.

Built by 3Th3R3al1 and Geebs
