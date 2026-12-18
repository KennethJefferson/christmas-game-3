# Task Instructions: 2D Top-Down Christmas GTA-Style Open-City Chaos (`christmas-game-3`)

## Goal & Game Concept

Build an unforgettable, fast, hilarious **2D top-down GTA-style open-city Christmas game** (classic GTA 1 / GTA 2 top-down perspective, strictly 2D) using multi-file **HTML, CSS, and JavaScript** that runs completely offline without any server, Node runtime, or build step. Anyone should be able to double-click `__solutions/index.html` (`file://`) in a modern desktop browser and play immediately.

This repository is **public** on GitHub and will be shown off live at a Zoom Christmas meetup!

### Core Gameplay Design (Christmas GTA Chaos)
- **Scrolling 2D Top-Down Winter City:** Handcrafted tile/block city map with snow-dusted streets, intersections, crosswalks, festive town square, parks, building blocks with glowing holiday roof lights & chimneys, parked & roaming traffic cars, and scurrying holiday pedestrians/elves.
- **On-Foot + Vehicle Hijacking (`E` or `F`):**
  - Walk/sprint on foot (`WASD` / Arrow keys) and aim/throw snowballs or festive gadgets (`Left Click` or `J` / `Enter` on foot) to smash crates, stun pursuers, or tag targets.
  - Press `E` or `F` next to any parked or moving vehicle to hop in/commandeer it! At least **4 distinct festive vehicles** with unique handling/speed/ramming mass:
    1. **Turbo Sports Sleigh-Car** (fast, crisp drift)
    2. **Heavy Snowplow Truck** (plows right through traffic & roadblocks!)
    3. **Hot-Cocoa Delivery Van** (medium armored van)
    4. **Elf Police Cruiser** (siren lightbar, fast pursuit)
  - Arcade 2D car physics: forward acceleration, reverse, steering scaled by speed, **handbrake drift (`Space`)** leaving dual tire/skid marks in the snow, satisfying fender-bender collisions, sparks, and smashable props (snowmen, streetlamps, gift crates).
- **1–5 Star Naughty / Wanted Meter:**
  - Causing holiday chaos (ramming traffic, hijacking cruisers, smashing holiday props, hitting Elf Police) raises your **Naughty Stars (1 to 5)**.
  - Higher stars spawn faster **Elf Police Cruisers**, pursuit chases, and street roadblocks.
  - **Chimney Paint-n-Spray Garage:** Drive into a glowing garage bay on the map (shown on the minimap) to repaint your ride, reset Wanted Stars, and repair damage!
- **Missions / Jobs + Live Minimap:**
  - Live corner **minimap** showing streets, player dot, Elf Police blips, Paint-n-Spray garage, and a pulsing **mission waypoint** + on-screen directional arrow.
  - Chain fun holiday street jobs (e.g., *Hijack the Rival Gift Van*, *Smash 6 Rogue Nutcracker Crates*, *Hot-Cocoa Express Delivery*, *Survive a 3-Star Elf Pursuit*) for big cash/points and combo multipliers, or cause open-sandbox chaos!

## Non-Negotiable Portability & `file://` Rules

All playable game files MUST live under `__solutions/` (`__solutions/index.html`, `__solutions/css/*.css`, `__solutions/js/*.js`).

1. **NO `<script type="module">`!** Use classic `<script defer src="js/..."></script>` tags sharing one clean namespace object on `window` (e.g., `window.HolidayGTA = window.HolidayGTA || {};`).
2. **NO `fetch()` or `XMLHttpRequest`** to load local files.
3. **NO external CDNs, Google Fonts, external images, or external audio.** Everything must work 100% offline.
4. **Safe `localStorage`:** Wrap all `localStorage` calls in `try { ... } catch (_) {}`.
5. **Web Audio API:** Initialize `AudioContext` on the first user gesture, with Sound (`M`) and Music (`N`) toggles (engine hum/skids/sirens/impacts/cash chimes + toggleable festive beat/melody).

## Quality & Polish Bar

- Crisp HiDPI (`window.devicePixelRatio`) responsive HTML5 2D Canvas, smooth `requestAnimationFrame` loop with `dt` clamping (`Math.min(dt, 0.05)`).
- Juicy feedback: tire tracks in snow, headlight cones/siren flashes, impact particles, floating `$` / `+PTS` popups, camera velocity lead & screen shake.
- Title screen with instant launch (`Enter` / Click) and clear controls, Pause (`P`/`Esc`), Restart (`R`), Mute (`M`), Music (`N`), and Busted/Wrecked/Score Summary screen with best-score persistence.

## Repository Layout & Hygiene (Public Repo)

Follow `.fm/PLAYBOOKS.md`.
- **Do NOT edit** `Agents.md`, `CLAUDE.md`, `treehouse.toml`, or `.no-mistakes.yaml`.
- **Keep `.fm/` out of git**; add `__files.codex/__temp/` to `.gitignore` if saving browser verification scripts/screenshots there.
- Update `__workflows/PLAN.md` and append dated decisions under `## Decisions` in `__workflows/route.md`.
- Write clean root docs: `README.md` (title, concept, features, controls, **"How to Play: open `__solutions/index.html` directly — no server required"**), `Useage.md` (player & presenter guide), and `Changelog.md` (`v1.0.0`).
- Zero secrets, zero local paths (`C:\...`), zero AI co-author trailers.

## Self-Verification & Delivery

1. Run `node --check <file>` on every `.js` file under `__solutions/`.
2. Verify zero `type="module"`, `fetch(`, `XMLHttpRequest`, or external `http://`/`https://` URLs under `__solutions/`, and confirm all `index.html` links resolve.
3. Open `__solutions/index.html` via `file://` in headless Chrome (if available) to verify zero console/page errors, test on-foot movement, entering/driving a vehicle, drifting, Wanted stars, missions, and save screenshots under `__files.codex/__temp/`.
4. Commit cleanly on branch `fm/christmas-game-3-build` and push to `origin`.
5. Attempt `gh pr create --base master --head fm/christmas-game-3-build --title "..." --body "..."` **at most once** (if GitHub's PR API returns a server error, do NOT retry repeatedly — branch push is enough).
6. Write one final line to `.fm/STATUS.txt`:
   `done <PR-URL-or-NO_PR> <short-commit-hash> <Game Title — one-sentence summary>`
   (or `blocked <reason>`).
