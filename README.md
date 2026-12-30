# XD Studio (XDS)

> A design studio for the new internet — parent entity holding **pritamxdesign.in** and **dantveda.in**.

![XD Studio Preview](og-image.png)

## Overview

**XD Studio (XDS)** is an interactive, desktop-landscape-only topographic experience built as a zero-dependency single-file web application (`index.html`).

- **Procedural Topographic Terrain:** Infinite-chunked marching-squares contour map (`#w`) with a pointer-following radial spotlight, film-grain overlay, and vignette.
- **Kinetic Typography & Broken-Signal Glitch:** `Brand` → `Web` → `Graphic` script typewriter (`Shalimar`) overlapping `XD STUDIO` (`Antonio`), paired with a full-screen broken-signal glitch effect and WebAudio electric arc zap.
- **Waypoints & Controls:**
  - **Drag / Scroll / `WASD` / Arrow keys** to pan the contour terrain.
  - **`1`–`5` keys or bottom-center dots** to auto-pilot fly to each waypoint (`PRITAMXDESIGN ↗`, `DANTVEDA CLINIC ↗`, `THE ROAMING BEAN`, `CLOVE`, `KULHI HASHA`).
  - **Click `XD STUDIO` or press `G`** to trigger the broken-signal glitch + electric zap on demand.
  - **Press `C`** to copy `impr3tam@gmail.com` to the clipboard with a live `#hud` confirmation.
  - **Idle Auto-Tour:** Automatically glides between waypoints after 15 seconds of inactivity.

## Files

- `index.html` — Self-contained application (HTML, CSS, Canvas terrain, WebAudio synth, and interactions)
- `logo.png` — Transparent brand mark & favicon
- `og-image.png` — `1200×630` Open Graph social share card
- `BRAND_IDENTITY.md` — Brand positioning, color palette (`#070910`, `#7C5CFF`, `#E033F5`), and visual direction

## Local Preview

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173` in a desktop landscape browser.
