# RIXXS — Beneath the Surface

An open-world underwater interactive portfolio, built on the **real Abyssal Garden WebGPU engine** — not a re-implementation.

## Attribution

The engine, renderer, procedural world, shaders, controls, quality system and audio are **Abyssal Garden** by **Maksymilian Dendura** ([Noniv/abyssal-garden](https://github.com/Noniv/abyssal-garden)), used under the **MIT License** (see `LICENSE`). The upstream README is preserved as `README.md`.

### What was changed for RIXXS

- **Branding** (`source/template.html`): title and menu now read “RIXXS — Beneath the Surface”, with the welcome line *“Welcome beneath the surface. An ocean of projects, ideas, and discoveries.”* The Dive in flow is unchanged.
- **Camera bridge** (`source/src/main.js`): the engine publishes its camera state each frame into a preallocated `window.__rixxsCam` object (`x, y, z, yaw, pitch, aspect`). Nothing else about engine behaviour changed.
- **Portfolio discovery overlay** (second inline `<script>` in `source/template.html`, survives `build.mjs` into the built `index.html`): its own `requestAnimationFrame` loop reads `__rixxsCam`, projects floating HTML markers for each discovery using the engine's own camera basis and `TANH = 0.6` half-fov tangent, shows a proximity prompt (“Press E to inspect”, or a tap button on touch), and opens glass portfolio panels. The HUD shows the **RIXXS** brand, a `✦ Discovered x / 12` counter, and a “nearest discovery” distance + direction hint. Pressing **E** near a discovery is captured by the overlay before the engine sees it, so it inspects instead of swimming up; opening a panel exits pointer lock (the engine menu appears behind the panel), and **Close** resumes through the menu's own Dive/Resume button, exactly like the template's existing flow.
- **Ocean content** (`source/src/world.js`):
  - A **Signal Tower**: a tall narrow rock spire mesa beside the surface pillar near viewpoint 2 (terrain primitive added to `MESAS`; primitive counts are passed to the shaders dynamically, and camera collision uses the same density field, so the tower is solid like all terrain).
  - **Ancient Ruins dressing**: three broken stone columns (rock-chunk instances) placed around the whale fluke so the sculpture area reads as ruins.
  - Everything else in the ocean — kelp forests, shipwreck, grotto, sponge gardens, fish, mantas, light rays — is the original Abyssal Garden world, unchanged.
- **GlassMorphism UI restyle** (`source/template.html`, CSS only — no IDs, hooks, or overlay logic changed): the loading/menu screen, discovery panel, HUD pill, markers, prompt and buttons now share one frosted-glass recipe — translucent aqua/white surfaces (`rgba(140,225,255,0.10)` / `rgba(255,255,255,0.10–0.16)`), `backdrop-filter: blur(18–20px) saturate(160%)` (with `-webkit-` prefix), 1px `rgba(255,255,255,0.28)` borders with an inset top highlight, 20–24px card radii / 999px pill radii, and soft `0 8px 32px rgba(2,24,43,0.35)` shadows. The loading bar is a glass trough with a glowing cyan fill; Dive/Resume and the panel's Close button are frosted cyan glass pills; the discovery panel layers a subtle `rgba(4,40,64,0.35)` darkening gradient under the glass so text stays readable over bright scene areas. An `@supports` fallback swaps in opaque `rgba(8,50,80,0.82)` fills where `backdrop-filter` is unsupported.
- **Upstream buttons removed**: the menu footer's GitHub and Ko-fi “Support” anchors linking to the original author's pages are gone, replaced by a single small glass credit line — “Engine · Abyssal Garden (MIT)”. Full MIT attribution remains in `LICENSE` and this file.
- **Portfolio data**: placeholder content lives **in the overlay script's `PORTFOLIO` object** at the top of the second `<script>` in `source/template.html` (clearly commented “EDIT YOUR PORTFOLIO CONTENT HERE”). It mirrors `assets/js/data/portfolio-data.js` from the Three.js build, placeholders only — replace the bracketed text and empty links with real content, then rebuild.

## Discovery map (12 discoveries)

Coordinates are world metres `[x, y, z]` from the overlay's `POIS` array in `source/template.html`.

| # | Landmark in the world | Coordinates | Portfolio section |
|---|---|---|---|
| 1 | Ancient Ruins (whale fluke + broken columns) | (-9, -33, -10) | About Me |
| 2 | Sunken Ship — artifact I | (52, -25, 0) | Project 1 |
| 3 | Sunken Ship — artifact II | (59, -20, 9) | Project 2 |
| 4 | Sunken Ship — artifact III | (66, -24, 16) | Project 3 |
| 5 | **The Observatory** (column ring + big arch, NE flats) | (48, -36, 70) | **Skills & Technologies** (moved here from the Sponge Garden) |
| 6 | Purple Grotto | (6, -31, 84) | Interests & Personality |
| 7 | Signal Tower (new spire by the surface pillar) | (10, -38, -98) | Contact |
| 8 | Hidden Arch (west grotto arch) | (-40, -41, 44) | Secret / easter egg |
| 9 | Sponge Garden (sponge canyon) | (-60, -31, 8) | Field Notes (lore) — kept as its own discovery after Skills moved out |
| 10 | **Whale Ribcage** (6 half-buried ribs + spine ridge, SE flats) | (67, -37, -58) | Field Notes (lore) |
| 11 | **Sunken Treasure** (end of the ship debris field, east of the bow) | (88, -31, -28) | Secret — chest placeholder, future CV download |
| 12 | **Heart of the Grotto** (crystal cluster by the tunnel mouth) | (6, -34, 104) | Secret / easter egg |

## Ocean expansion changelog

Everything below was added with the engine's own systems only (`MESAS` / `ARCHES` / `CLEARS` terrain primitives, `solid()` instances, and the data-driven vegetation/fish/manta lists in `source/src/world.js`); no engine file other than `world.js` and `template.html` changed.

- **Whale Ribcage** — a spine ridge mesa (`54,-58 → 81,-58`, top -43.5) with 6 ring arches standing on it (x 56.5–79 at z -58, major radii tapering 5.2 → 7.2 → 5.2, centres y -44.5 so they sit half-buried). A fish school (260 fish) now circles above it, and a sponge/coral garden dresses its north edge.
- **The Observatory** — 7 point-mesa columns in a ring (radius 9 around (48, 70), tops -34.5…-39.5, one deliberately broken short) plus a low centre altar and one encircling ring arch (major radius 10.5). Kelp columns frame it on four sides and a manta circles high above (y -23, radius 20). Skills moved here; the Sponge Garden became a Field Notes discovery instead of being left empty.
- **Ship debris field + Sunken Treasure** — 8 scattered instances (rock chunks, barrel sponges — some tipped on their side as “planks/barrels”, coral) trailing east from the bow (71,-5) to (87,-27), ending in a wood-material chest chunk with gold glints at (88, -28), dressed by a new sponge/coral garden at (80, -16).
- **Heart of the Grotto** — a cluster of large branching-coral instances (material 5; the most crystal-like mesh the engine has) with magenta glints at (6, 104), deep in the grotto by the tunnel mouth.
- **Plateau clears** were added over all four new sites so the procedural plateau can't swallow the landmarks.
- All added terrain was checked against the `FLY` camera spline in `main.js`: the closest approach is the westernmost rib arch, still ~5 m clear of the path horizontally (and ~19 m in 3D, since the path flies at y ≈ -30 there). POI surroundings stay swimmable: ribs are open rings, observatory columns stand ~8 m apart.

## Changelog — pause-bug fix + visible artifacts at every POI

**Bug: opening any artifact panel also opened the pause menu.** Root cause, traced through the handlers: the overlay's `openPanel()` calls `document.exitPointerLock()` to free the cursor, and `src/main.js` had `document.addEventListener('pointerlockchange', () => ui(!document.pointerLockElement))` — *any* pointer-lock loss is treated as Esc, so `ui(true)` switched the page to menu state (`body.className = 'm'`) underneath every panel (visible as a menu plate peeking out below the panel in Ariiq's screenshot). Fix, three parts:

1. `src/main.js` (the only engine patch): the `pointerlockchange` handler now returns early when `window.__rixxsPanelOpen` is set. Real lock losses (Esc, Alt-Tab) never set the flag, so pause behaviour is unchanged.
2. `template.html` overlay: `openPanel()` sets `window.__rixxsPanelOpen = true` *before* exiting the lock; `closePanel()` clears it *before* re-locking — via the menu's Resume button if a real pause somehow intervened, otherwise by re-requesting pointer lock directly (mirroring the engine's `capture()`, with the engine's canvas-click re-lock as fallback). While a panel is open, the overlay's capture-phase key handler also swallows movement keys (WASD/Q/Shift/digits — everything except E/Esc/H/M), because the engine stays in swim state and would otherwise swim blindly behind the panel. Clicks on the panel, Close and Inspect buttons now `stopPropagation()`.
3. Event flow after the fix: **E / Inspect tap → panel opens, engine stays in `g` state, no menu** → **Close / E / Esc → panel closes, pointer re-locks, swimming resumes** → **Esc while swimming (no panel) → pause menu, exactly as before** → **Dive/Resume from a real pause → unchanged**.

**Every POI now has a physical artifact** (previously the anchors were invisible points; only HTML markers showed). All built from `world.js`'s existing `solid()` meshes/materials and the glint system (hues per `pal()` in `shaders.js`), all small and seabed/structure-sited, all re-checked against the sampled FLY spline (tightest: the moved Sponge cluster, 1.9 m clear beyond its radius; everything else ≥ 2.7 m):

| POI | Artifact | At |
|---|---|---|
| About — Ancient Ruins | Carved stone tablet (mesh 1, pale stone mat 2) + 10 gold glints | (-9, gy, -12) |
| About — Ancient Ruins | **Halo gate**: a giant ring arch (major 15, minor 2.2, squash 1.2, yaw 0.94) *behind* the whale fluke at (-11.5, -31, -8.7), framing it from the spawn view; a processional pathway of 6 short broken pillars in two rows on the spawn-side approach; a 16-glint gold arc over the fluke base. **The fluke's own solid/SDF was not modified in any way.** Ring clearance: 22.1 m beyond the tube from the FLY spline, 3.75 m beyond the tube from the fluke's volume | ring (-11.5, -31, -8.7); pillars (0.3,-4.4) (3.6,-2.1) (6.8,0.3) / (-3.9,1.2) (-0.6,3.5) (2.6,5.9) |
| Projects ×3 — Sunken Ship | Crystal cluster (branching coral mat 5) on a rock pedestal at each anchor + 8 cyan glints each | (52,-25,0), (59,-20,9), (66,-24,16) |
| Skills — The Observatory | Crystal cluster (3 corals, centre sc 2.6) on the altar (top -40.5) + 12 cyan glints | (48, -40.4, 70) |
| Interests — Purple Grotto | Bright coral cluster + sponge + 10 magenta glints | (6, gy, 84) |
| Contact — Signal Tower | Pale beacon stone (mat 2) + support rock + 12 cyan glints rising in a column | (10, gy, -98) |
| Secret — Hidden Arch | Small crystal (sc 1.5) tucked by the arch + 8 magenta glints | (-38.5, gy, 42.5) |
| Sponge Garden — Field Notes | Oversized sponge cluster (sc 1.35–1.9 vs ambient 0.35–0.9) + coral accent + 8 green glints; shifted ~5 m WNW of the anchor because the FLY camera passes through the anchor point itself | (-64.5, gy, 11) |
| Whale Ribcage | Big pale skull rock (mesh 0, sc 3.0, mat 2) + jaw rock at the east/head end of the ribs + 8 gold glints | (83, gy, -58) |
| Sunken Treasure | Existing chest + a fountain of 16 extra gold glints rising 0.4–3.2 m off it | (88, gy, -28) |
| Heart of the Grotto | Existing crystal cluster + 10 extra, larger magenta glints | (6, gy, 104) |

**Marker edge behaviour:** markers whose anchor projects outside ±0.92 / ±0.88 of the screen are now hidden (was ±1.05, which let them render half-clipped along the edges), and a cluster-suppression pass hides any marker that would land within ~9% × 7% of an already-shown one — the three Sunken Ship markers no longer stack at the top edge from far away; they separate as you swim closer. On-screen markers are unchanged.

Build after this fix: **121.7 kB minified** (46.9 kB gzipped) / 189.0 kB readable.

## Controls

Unchanged from Abyssal Garden: **WASD** swim, **mouse** look, **Q / E** down / up, **Shift** faster, **1–6** viewpoints, **Esc** menu, **M** mute, **H** stats. Touch: hold to swim, slide to steer, second finger faster — plus a tap **Inspect** button on the discovery prompt. **E** (or tap) at a discovery prompt opens its panel.

## Build

```bash
cd source
npm install
npm run build            # minified single-file ../index.html
npm run build:readable   # unminified ../index.html, for debugging
```

Verified build sizes: unmodified upstream — 97.2 kB minified / 154.7 kB readable. RIXXS — **111.0 kB minified** (43.8 kB gzipped) / **169.7 kB readable**; after the GlassMorphism restyle — **113.3 kB minified** (43.7 kB gzipped); after the ocean expansion (12 discoveries) — **117.0 kB minified** (45.0 kB gzipped) / **179.6 kB readable**; after the pause-bug fix + POI artifacts — **121.7 kB minified** (46.9 kB gzipped) / **189.0 kB readable**.

## Deploy (GitHub Pages)

The whole site is the single built `index.html`. Commit it (with `LICENSE` and this file) and enable Pages on the branch — no build step needed on the server. Rebuild locally after editing content in `source/` and commit the new `index.html`.

## Requirements & fallback

This build needs a **WebGPU** browser: desktop Chrome/Edge, or Android Chrome with WebGPU enabled. On other browsers the engine shows its “This scene needs WebGPU” message. The previous Three.js/WebGL version in `~/workspace/rixxs-beneath-the-surface/` remains the fallback build for non-WebGPU browsers.
