# RIXXS — Beneath the Surface

An open-world underwater interactive portfolio, built on the **real Abyssal Garden WebGPU engine** — not a re-implementation.

## Attribution

The engine, renderer, procedural world, shaders, controls, quality system and audio are **Abyssal Garden** by **Maksymilian Dendura** ([Noniv/abyssal-garden](https://github.com/Noniv/abyssal-garden)), used under the **MIT License** (see `LICENSE`). The upstream README is preserved as `README.md`.

### What was changed for RIXXS

- **Branding** (`source/template.html`): title and menu now read “RIXXS — Beneath the Surface”, with the welcome line *“Welcome beneath the surface. An ocean of projects, ideas, and discoveries.”* The Dive in flow is unchanged.
- **Camera bridge** (`source/src/main.js`): the engine publishes its camera state each frame into a preallocated `window.__rixxsCam` object (`x, y, z, yaw, pitch, aspect`). Nothing else about engine behaviour changed.
- **Portfolio discovery overlay** (second inline `<script>` in `source/template.html`, survives `build.mjs` into the built `index.html`): its own `requestAnimationFrame` loop reads `__rixxsCam`, projects floating HTML markers for each discovery using the engine's own camera basis and `TANH = 0.6` half-fov tangent, shows a proximity prompt (“Press E to inspect”, or a tap button on touch), and opens glass portfolio panels. The HUD shows the **RIXXS** brand, a `✦ Discovered x / 15` counter, and a “nearest discovery” distance + direction hint. Pressing **E** near a discovery is captured by the overlay before the engine sees it, so it inspects instead of swimming up; opening a panel exits pointer lock (the engine menu appears behind the panel), and **Close** resumes through the menu's own Dive/Resume button, exactly like the template's existing flow.
- **Ocean content** (`source/src/world.js`):
  - A **Signal Tower**: a tall narrow rock spire mesa beside the surface pillar near viewpoint 2 (terrain primitive added to `MESAS`; primitive counts are passed to the shaders dynamically, and camera collision uses the same density field, so the tower is solid like all terrain).
  - **Ancient Ruins dressing**: three broken stone columns (rock-chunk instances) placed around the whale fluke so the sculpture area reads as ruins.
  - Everything else in the ocean — kelp forests, shipwreck, grotto, sponge gardens, fish, mantas, light rays — is the original Abyssal Garden world, unchanged.
- **GlassMorphism UI restyle** (`source/template.html`, CSS only — no IDs, hooks, or overlay logic changed): the loading/menu screen, discovery panel, HUD pill, markers, prompt and buttons now share one frosted-glass recipe — translucent aqua/white surfaces (`rgba(140,225,255,0.10)` / `rgba(255,255,255,0.10–0.16)`), `backdrop-filter: blur(18–20px) saturate(160%)` (with `-webkit-` prefix), 1px `rgba(255,255,255,0.28)` borders with an inset top highlight, 20–24px card radii / 999px pill radii, and soft `0 8px 32px rgba(2,24,43,0.35)` shadows. The loading bar is a glass trough with a glowing cyan fill; Dive/Resume and the panel's Close button are frosted cyan glass pills; the discovery panel layers a subtle `rgba(4,40,64,0.35)` darkening gradient under the glass so text stays readable over bright scene areas. An `@supports` fallback swaps in opaque `rgba(8,50,80,0.82)` fills where `backdrop-filter` is unsupported.
- **Upstream buttons removed**: the menu footer's GitHub and Ko-fi “Support” anchors linking to the original author's pages are gone, replaced by a single small glass credit line — “Engine · Abyssal Garden (MIT)”. Full MIT attribution remains in `LICENSE` and this file.
- **Portfolio data**: placeholder content lives **in the overlay script's `PORTFOLIO` object** at the top of the second `<script>` in `source/template.html` (clearly commented “EDIT YOUR PORTFOLIO CONTENT HERE”). It mirrors `assets/js/data/portfolio-data.js` from the Three.js build, placeholders only — replace the bracketed text and empty links with real content, then rebuild.

## Discovery map (15 discoveries)

Coordinates are world metres `[x, y, z]` from the overlay's `POIS` array in `source/template.html`.

| # | Landmark in the world | Coordinates | Portfolio section |
|---|---|---|---|
| 1 | Ancient Ruins (whale fluke + broken columns) | (-9, -33, -10) | About Me |
| 2 | Sunken Ship — artifact I | (52, -25, 0) | Project 1 |
| 3 | Sunken Ship — artifact II | (59, -20, 9) | Project 2 |
| 4 | Sunken Ship — artifact III | (66, -24, 16) | Project 3 |
| 5 | **The Observatory** (column ring + big arch, NE flats) | (48, -36, 70) | **Skills & Technologies** (moved here from the Sponge Garden) |
| 6 | Purple Grotto | (6, -31, 84) | Interests & Personality |
| 7 | **Signal Tower** (freestanding tiered beacon tower on a ruined plaza, E of the old spire) | (35, -41, -94) | Contact |
| 8 | Hidden Arch (west grotto arch) | (-40, -41, 44) | Secret / easter egg |
| 9 | Sponge Garden (sponge canyon) | (-60, -31, 8) | Field Notes (lore) — kept as its own discovery after Skills moved out |
| 10 | **Whale Ribcage** (6 half-buried ribs + spine ridge, SE flats) | (67, -37, -58) | Field Notes (lore) |
| 11 | **Sunken Treasure** (end of the ship debris field, east of the bow) | (88, -31, -28) | Secret — chest placeholder, future CV download |
| 12 | **Heart of the Grotto** (crystal cluster by the tunnel mouth) | (6, -34, 104) | Secret / easter egg |
| 13 | **Jellyfish Drift** (11 single-dome bells with cyan glint tentacles, far NE) | (95, -25, 105) | Field Notes (lore) |
| 14 | **Rainbow Reef** (dense multi-colour coral slope, west flats) | (-88, -30, 28) | Field Notes (lore) |
| 15 | **Sunken Temple** (staircase + colonnade + Fallen Guardian + Poseidon Gate, ~28 m south of the ruins) | (-10.5, -40, -50.5) | Field Notes (lore) |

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

## Changelog — halo ring removed, Sunken Temple complex, ocean expansion (2026-12-03)

Ariiq confirmed the pause fix ("semua dah normal"), but a fresh-start screenshot showed a tall rock stack (~15 m) standing in the spawn→fluke sightline, partially hiding the fluke. He also sent 4 classical sunken-ruins reference images (grand staircase, winged statue, colonnade, Poseidon gate) to add to the ocean, and then asked for the ocean to be expanded further and made as beautiful as possible.

### The big rock — identified geometrically, ring removed

The spawn camera (POSES[0]: (10, ~-42.2, 7) → target (-9, -31, -10), TANH 0.6, 16:9) was reconstructed from `main.js` and every primitive near the view was projected into NDC space (checked at camera y -40.7 / -42.2 / -43.7 — conclusion identical):

| Object | Screen footprint (NDC) | Distance |
|---|---|---|
| Whale fluke (original) | x [-0.52, 0.11], y up to 0.22 | 18.7–27.6 m |
| **Halo ring (added last build)** | **x [-0.70, 0.10], y [-1.97, 1.44]** | **11.0–48.0 m** |
| Processional pillars (kept) | tops ≤ y 0.07, each ≤ ~2.4 m tall | 5–17 m, flanking |
| About tablet (kept) | 0.16 × 0.23 NDC | 25–29 m |

The halo ring covered essentially the fluke's entire screen footprint and its near arc stood ~11 m from the camera — **in front of** the fluke. That near arc (a noise-displaced torus limb rising from the seabed to y ≈ -10, dressed with scatter sponges because it is density-field terrain) is the stack in the screenshot. **The ring ARCHES entry is deleted.** Post-removal, the spawn→fluke sightline contains no RIXXS-added primitive taller than ~2.4 m (processional pillars; the tablet is ~2 m; the gold glint arc is weightless points at the fluke's base). The pre-existing canyon-wall mesas at the frame edges are original terrain, unchanged. The fluke itself was not touched.

### Sunken Temple complex (from the reference images) — Ancient Ruins zone, no new POI

On the canyon floor ~28 m south of the About POI, inside the canyon CLEARS corridor (verified flat; nearest primitive 19 m from the spawn→fluke sightline axis; FLY clearance ≥ 13.6 m). The engine has no column/staircase/statue/trident geometry — approximations are labelled as such in the code:

- **Temple Staircase** (refs 1+3): 7 wide flattened-chunk slabs (sc 3.6, ts 0.22) ascending 0.55 m each from (-10.5, -40.5) southward to a raised platform slab (sc 5.6) at (-10.5, -50.5); balustrade rows of small blocks along both edges (two knocked missing); a fallen column (chunk rolled ~70°) lying diagonally across the lower steps; gold glints along the steps; coral/sponge dressing at the sides.
- **Colonnade** (ref 3): 5 point-mesa columns at x -16.5, z -19/-24/-29/-34/-39, tops -32.5/-33/**-39.5 (snapped)**/-32/-33.5 (~9–12 m tall), lining the approach path, coral at each base. Two more standing broken columns (tops -34.5 / -37.5) flank the platform.
- **Fallen Guardian** (ref 2): a 3-slab pedestal at (-3.2, -48) standing **empty**, its statue — a pale (mat 2) slab — toppled and broken in front of it, with gold glints. (Deliberate choice: the engine's blobby chunks cannot read as a winged figure; a fallen statue before its own pedestal reads honestly as a ruin.)
- **Poseidon Gate** (ref 4): on the grotto approach path at (0, 50) — 2 point-mesa pillars (x ±5.8, r 1.6, top -34.5), capital slabs, and a flat lintel slab (sc 6.5, ts 0.3) across the tops, with a crest of 12 gold glints (centre pair raised) in place of the trident. The reference's ajar doors were omitted so the swim-through stays clear. **Opening ≈ 8.4 m wide × ~8.8 m tall**; the FLY spline threads it with ≥ 1.5 m lateral clearance to the pillars (bounding), ≥ 3.9 m under the lintel (box model), and the two low approach steps clear it by ≥ 1.24 m (box model at floor -42.2; ≥ 3.0 m at floor -44).

### Ocean expansion — filling the empty regions (discoveries 12 → 14)

Emptiest sectors from the world data: far NE past the Observatory, west flats past the Sponge Garden, deep south past the Signal Tower, far east past the Treasure.

- **Jellyfish Drift — POI #13** (95, -25, 105), field-notes panel. The engine has **no jellyfish system**: approximated with 16 tube sponges (mesh 9) flipped bell-down with a gentle bob (the floating-boulder bob), strung in a river arc (78,-23,92)→(112,-28,118), wrapped in 90 cyan glint plankton + a glint halo at the anchor bell.
- **Rainbow Reef — POI #14** (-88, -30, 28), field-notes panel: a dense multi-material coral slope on the west flats — 3 overlapping sponge/coral gardens (320+170+170 targeted instances), a ZS weight zone, a leaf-cluster hotspot, a hand-laid ring of 14 coral solids + centrepiece in every coral mesh/material, mixed gold/cyan/magenta glints, and a 300-fish school circling it.
- **Vent Field** (deep south, dressing): 4 dark chimney point-mesas at (20,-125) top -31, (35,-117) top -34, (28,-136) top -29.5, (12,-116) top -36, each with a bubble vent plume (VENTS), a rising column of warm gold glints, and dark rubble at the base.
- **Magenta Meadows**: 3 new MAGENTA ground-cover patches on the main routes — (32,16,r10) spawn→ship, (70,-36,r9) ship→ribcage, (-4,-27,r8) ruins→temple.
- **Kelp Grove**: a new KELPZ zone (115,-15,r16, dens 0.9) on the far-east flats + a manta circling it (radius 18, y -22).
- **Glint Trails**: sparse low breadcrumb glints — two lines offset ±4.5 m flanking the spawn→fluke approach (never across the sightline), ruins→colonnade→staircase, and ship bow→Sunken Treasure extending the debris story.
- **Arch Garden**: 3 natural arches in the far south-west canyon — (-75,-41,-55) major 7, (-88,-42,-68) major 6, (-63,-40,-74) major 8 — a scenic swim-through with glints; FLY clearance ≥ 11.5 m.
- **Density pass**: +5 sponge/coral gardens in the emptiest sectors ((30,-115), (100,40), (-100,-40), (110,100), (-20,130) — 120–140 targeted instances each).

**Instance deltas (auditable):** hand-placed solids/props +~100 (temple 42, gate 7, jelly bells 16, rainbow ring 15, vent rubble 20); glints +~277; MESAS +13 entries (5 colonnade + 2 platform + 2 gate + 4 chimneys); ARCHES -1 ring / +3 garden (11 → 13); MAGENTA patches 15 → 18; gardens 18 → 26 (+~1,840 targeted scatter instances); fish schools 13 → 14 (+300 fish); mantas 7 → 8; bubble vents +4 (~+500 bubbles); KELPZ zones 14 → 15. All within the same order of magnitude as before — no new shaders, no new systems, everything rides the existing instancing.

**Verification:** FLY spline re-sampled (4,000 points, Catmull-Rom replica of `main.js flyRaw()`): temple ≥ 13.6 m, arch garden ≥ 11.5 m, vents ≥ 39.6 m, jelly bells ≥ 59.7 m, rainbow cluster ≥ 19.5 m, gate = designed fly-through (see above). Discovery total in the built HUD: **"Discovered 0 / 14"** (the count follows `POIS.length` automatically; both new POIs use the existing `lore` panel mechanism with placeholder field-notes text — no invented personal facts).

Build after this change: **126.4 kB minified** (48.5 kB gzipped).

## Changelog — playtest fixes: jellyfish redesign + findability (2026-12-03)

Ariiq playtested the live Pages build and reported two failures: (1) the Jellyfish Drift read as **pairs of floating trousers/legs**, and (2) he **couldn't find** the temple, Rainbow Reef, Vent Field or Arch Garden — only the drift.

### Jellyfish redesign — the twin-tube cause, confirmed in the mesh source

Mesh 9 is `meshTubes()` (world.js): **a cluster of NINE leaning tubes in a single instance**. The first attempt flipped that cluster upside-down as a "bell" — inverted, nine parallel tubes read unmistakably as legs/trousers (his screenshot shows exactly the Λ silhouettes). Fix:

- **All mesh-9 instances removed from the drift** (verified: zero `solid(9, …)` in the drift block; the two remaining upright mesh-9 seabed sponges elsewhere — grotto dressing, Observatory altar — are untouched, they stand on the ground as sponges should).
- Each of **11 bells** is now a **single boulder mesh (0–3)** — one continuous icosphere dome — squashed flat (`ts 0.55`), 1.7–3 m wide, violet material 5, with the floating-boulder bob (0.15–0.35). No paired vertical elements exist anywhere in the drift.
- **Tentacles**: 4–5 vertical strings of small cyan glints hang 2.2–3.8 m under every bell (~290 glints) — the light-strings carry the jellyfish read; plankton raised 90 → 110 cyan glints; anchor halo kept. FLY clearance re-computed: spline stays ≥ ~60 m from every bell.

### Findability — a POI for the temple + light-line trails

- **Sunken Temple is now POI #15** (-10.5, -40, -50.5, r 15, anchored at the staircase dais) with a field-notes placeholder panel (same `lore` mechanism as Sponge Garden). Discovery total 14 → **15**; the built HUD reads **"Discovered 0 / 15"** (the initial HUD string in the template was also corrected — it previously lagged one version behind the runtime count).
- **Wayfinding trails v2**: the old low sparse breadcrumbs were too subtle. New trails run at **swim height (~2.2 m above the seabed)**, spacing ~4.5 m, larger glints (0.035–0.06), as continuous dotted light-lines: Ancient Ruins → Sunken Temple (gold); Sunken Ship → Rainbow Reef (magenta, 2 legs via (-20, 14)); Whale Ribcage → Vent Field (warm gold, 2 legs via (45, -95)); Sponge Garden → Arch Garden (cyan, 2 legs via (-70, -25)); Observatory → Jellyfish Drift (cyan, 2 legs via (72, 88)). The spawn→fluke side trails are unchanged and still offset from the sightline.
- **Destination constellations**: a 14-glint ring at the Vent Field centre (24, -126, gold) and at the Arch Garden centre (-75, -64, cyan), so both dressing-only destinations feel like arrivals.

Build after this change: **128.0 kB minified** (49.0 kB gzipped), 131,144 bytes on disk. NOTE: repo `RXSofc/OCEANNN`'s `index.html` must be updated with this build for the live Pages site to change (blob SHA of the new file is in the delivery report).

## Changelog — real architecture: BOX / COLUMN / BEAM meshes (2026-12-03)

Ariiq playtested the live build again: *"bangunan yang lainnya masih gak ada — yang benar-benar ada cuman wreckship doang"* (the other buildings still aren't there — only the shipwreck really exists). He was right, and the audit found why — it was **not** a rendering/capacity failure:

### Audit findings

- **No instance was ever dropped.** The `solid()` system (and the per-cell chunk/prop stores) keep instances in plain JS arrays that are packed into exactly-sized `Float32Array`s and GPU buffers sized from the data (`solidData` in `main.js` is `(nSolid + 1) * 12` floats). There is no per-mesh or total instance cap anywhere in `world.js`/`main.js`; the only fixed-size stores are marine snow (9,000 particles) and the collision grid, neither of which holds architecture. A node harness that runs the real `makeWorld` against a synthetic flat seabed (scatter counts there are upper bounds — flat terrain passes more slope checks than the real seabed — but all hand-placed set-piece counts are exact) counted **3,451 solid instances** in the previous build, including every temple/gate piece. They all rendered.
- **They read as rock because they WERE rock.** The temple "columns", colonnade, gate pillars, Observatory ring and Signal Tower are/were **point mesas** — density-field terrain primitives, shaded by the terrain material, indistinguishable from natural rock formations. The temple "stairs / platform / lintel" were **chunk instances** (noise-displaced icospheres, material 1 rock). Worst of all, the claimed "flattening" (`ts` ≈ 0.22) **does not exist in the shader**: in `W_SOLID`, the instance `ts` field is only a texture scale (materials ≥ 2) and a distance-shrink range (materials < 1.5). The "7 flat slabs" were 7 full-size boulders ~7 m across in a row. Only the ship reads as a structure because it is a shaped mesh (planks, ribs, masts) in wood material 3.

### The fix — real architectural geometry

Two new procedural mesh generators in `world.js` (plus a beam variant), following the existing generators' format:

- **BOX (solid id 12)** — `meshBox()`: a unit block with hard edges (each face owns its vertices → flat normals), top face inset ~6% as a chamfer. Square footprint: platforms, plinths, capitals, pedestals.
- **BEAM (solid id 14)** — `meshBox(0.125)`: depth fixed at length/4: steps and lintels.
- **COLUMN (solid id 13)** — `meshColumn()`: `meshLathe` profile — tapered (radiusTop/radiusBottom ≈ 0.87), 12 flutes, base + capital flares, unit height with its base at the instance origin.

All architecture uses a **new material 6 ("cut stone")** in `shaders.js`: the fluke's pale palette (the intent of "mat 2 everywhere"), but smoother, with faint ashlar course lines. Material 6 exists because the vertex shader now treats the instance `ts` field as a **true local-Y scale for mat 6 only** (`lp.y *= i.c.z`) — boxes/beams/columns can finally be stretched non-uniformly (world size: BOX = `sc × (sc·ts) × sc`; BEAM depth = `sc/4`; COLUMN height = `sc·ts`, diameter ≈ `0.92·sc`). For every other material `ts` keeps its original meaning, and the fragment shader no longer reads it as a texture scale for mat 6. In `main.js` the three meshes are appended at `meshes[26–28]` and a `SOLMESH` table maps solid id → mesh index in the two solids draw loops (extended 12 → 15 ids), so manta/fish/chunk indices never shift. The `__rixxsPanelOpen` pause fix is untouched (verified in the built file).

### Rebuilt structures (mesa/chunk versions removed — nothing doubles up)

- **Sunken Temple** — 7 BEAM steps (6 m wide, 1.5 m deep, 0.55 m rise) up to an 11×11 m BOX platform (top = floor + 4.95 m); on it, two 10.5 m COLUMNs with plinths + capitals and a partial BEAM lintel (its broken-off end lies on the dais); a fallen COLUMN lies diagonally across the lower steps; BOX balustrade blocks line both stair edges (2 missing as before); the Fallen Guardian is now a 3-slab BOX pedestal with a toppled BEAM statue. Column capitals top out ~16.5 m above the canyon floor (~5.5 m above the About POI's anchor height, down the CLEARS corridor) — visible from the Ancient Ruins.
- **Colonnade** — the 5 mesas are now 5 COLUMNs (9–12 m, middle one snapped at ~5 m, no capital) on BOX plinths at the same spots with the same top heights.
- **Poseidon Gate** — 2 COLUMNs (11 m, Ø 1.3 m) on plinths + capitals + one 14.5 m BEAM lintel; opening ≈ **10.1 m wide × 12.3 m tall**; gold glint crest re-laid on the new lintel top; two BEAM approach steps. The FLY spline still threads it (samples at the gate plane: x ∈ [-3, 3.4], y ≈ -40, well inside the opening).
- **The Observatory** — a ring of 6 COLUMNs (7–9 m) on plinths around the altar (mesa ring kept as the hill; one capital missing). The crystal stays at the centre.
- **Signal Tower** — a BOX beacon housing (3.4 × 2.6 × 3.4 m) sunk into the spire top + a short COLUMN (4.2 m) on top, with cyan glints; the base beacon stone/glints are unchanged.
- **Ancient Ruins** — two broken COLUMNs on plinths (4.6 m and 2.6 m) + a fallen BEAM lintel fragment by the tablet. Both columns stand 8.7 m / 13.1 m off the spawn→fluke sightline segment (harness-checked: **zero** architecture instances within 7 m of the segment), so the corridor rule is untouched and the fluke is unmodified.

### Verification (code/count/geometry level — no WebGPU screenshot is possible in the VM)

- Harness counts after the rebuild: **BOX 48, COLUMN 19, BEAM 14 = 81 architecture instances** (matches the placement code exactly: e.g. COLUMNs = 2 ruins + 6 observatory + 1 tower + 2 temple + 1 fallen + 5 colonnade + 2 gate); the 31 replaced chunk instances are gone from meshes 0–3; total solids 3,501.
- FLY clearance for all 81 (bounding-sphere for boxes/beams, axis-segment distance for columns): worst is the gate lintel at **+1.48 m** (conservative sphere; the spline actually passes ~8 m under its underside through the opening) and the gate approach step at +1.49 m; gate columns +3.18/+4.02 m; temple platform +7.89 m; everything else ≥ +3 m.
- `node --check` passes `world.js`, `main.js`, `shaders.js` and both script blocks extracted from the final built `index.html` (readable and minified). Built HUD still reads **"Discovered 0 / 15"**; `__rixxsPanelOpen` present 4×.
- Build: **129.6 kB minified** (49.7 kB gzipped), **132,848 bytes** on disk, git blob SHA **`7f308f8ed1a38957f13e5ff1098f5bb4f1e5a2de`**. NOTE: repo `RXSofc/OCEANNN`'s `index.html` must be updated with this build for the live Pages site to change.

## Changelog — Signal Tower rebuilt from scratch + temporary coordinate readout (2026-12-03)

"Bedah satu persatu" #1. Ariiq stood at the Signal Tower marker and saw only kelp and vent bubbles — *"tower-nya mana??"* The old design (mesa spire at (10,-98) + a 3.4 m housing on top) was removed entirely and replaced with a freestanding Atlantean beacon tower on its own plaza, per his reference image (tiered stone tower, glowing cyan crystal, vertical light beam, ruined plaza).

### Site survey (JS port of the `W_DENS` density field + source audit)

- The old Contact anchor (10,-38,-98) sat **inside** the rock spire (floor at that point is the spire top, y -4.95). The mesa-top cap from the architecture build spanned y -5.6..+1.2 — ~33 m above a swimmer at the basin floor, 3.4 m wide, inside the giant kelp zone `KELPZ [0,-86,46]` — invisible in practice.
- The basin floor is **-41.6..-44.9**, not -38. The spire's top plateau is only ~15×10 m (a real tower there would breach the surface), and the shelf between the spire and the (6,-88) mound is a bumpy apron (relief ≥ 4.75 m over 9×9 m) — unusable as a plinth. **Decision: freestanding on the flat deep floor at (35,-94)** — `gy = -44.80`, relief 1.2 m over the footprint, 25 m east of the spire (which stays as a backdrop hill; the sightline from viewpoint 4 passes 21.5 m clear of it).
- Constraints mapped: basin manta ellipse (centre (0,-80), y -14 ± 2.5, half-span 5.2 m) sweeps directly over the site; fish school (8,-30,-70) passes 19+ m away; vents (6,-90), (8,-84), (9,-37,-92) are 26+ m away, so no bubbles cross the plaza (none moved).

### The build (all heights relative to TF = gy(35,-94) = -44.80)

- **Stage clearing**: NOKELP circles `[35,-94,17]` (plaza) + `[24,-79,7]`, `[17,-71,6.5]` (NE approach lane from viewpoint 4, continuous with the existing [9,-66,9] / [8,-76,8] circles), plus one-line guards keeping scattered rocks and floor chunks off the plaza (r 13 / 12.5). Framing kelp at the plaza edge is untouched.
- **Plinth**: 3 BOX tiers 15×15 → 11.5×11.5 → 8.6×8.6 m, 1.3 m each (tops TF+1.3/+2.6/+3.9), with 4 corner mini-columns (⌀ 0.8, heights 2.8/2.8/1.5/2.1 — two snapped) on the first tier.
- **Shaft**: 3 COLUMN tiers (⌀ 3.1 × 5.6 m, ⌀ 2.55 × 5.4 m, ⌀ 2.0 × 5.25 m) separated by BOX collar rings (5.6 / 4.9 / 4.2 m wide).
- **Beacon chamber** (TF+23.0..+25.9): floor slab 5.2 m, 4 corner columns ⌀ 0.62, crown slab 4.6 m — **tower top TF+26.5 = y -18.30, total height 26.5 m**. Inside: a coral crystal cluster (mat 5, main sc 2.2 + satellites 1.1/1.0, centre y ≈ **-20.50**) with 36 cyan halo/core glints.
- **Light beam**: two staggered spirals + core dots of cyan glints from the crystal (y -19.6) up to **y -1.4**, just under the surface — visible from across the basin.
- **Ruined plaza**: 4 broken columns (3.4–6.4 m) S/E/W of the tower, 1 fallen column, 2 BEAM stair fragments from the south, 6 cut-stone rubble slabs — all clear of the NW approach lane. A swim-height cyan `trailH` runs from the viewpoint-4 area (14,-68) to the plaza edge (27,-85).
- **Manta safety**: a full `vsManta` simulation (incl. wing bank) gives clearance ≥ 4.4 m (shaft), 1.07 m (chamber), 0.47 m (crown slab) — but 0 m for anything above the crown, so there is deliberately **no finial**: the tower tops out at the crown slab. FLY spline clearance: **21.6 m**.
- **POI**: Contact anchor moved to the tower base, `[35, -41, -94]`, r 15. Old mesa-top housing, mini column, base beacon stone and its glints are **removed** (0 architecture instances remain at the old site; world total 119 = 81 + 40 new − 2 removed).

### Verification (geometric only — no WebGPU screenshot is possible in the VM)

A harness ran the **real** `buildTerrain` + `makeWorld` on a JS-ported density grid: `gy(35,-94) = -44.80` confirmed; census found exactly the **40 designed instances** (22 BOX / 16 COLUMN / 2 BEAM) at their designed positions/scales; 70 glints above the chamber with the beam topping at y -1.40; crystal props present in the packed prop stores. Projection (overlay math, TANH 0.6): from a seabed+3 m camera the tower top sits at **+30° elevation at 40 m** and **+39° at 26 m**, with the approach corridor kelp-free by construction. `node --check` passes, both built script blocks parse, HUD still reads `/ 15`, the pause-fix flag is intact (×4), HTTP 200. **Built `index.html`: 135,259 bytes, git blob SHA `2f6d46117da633233d1fdf5ee770484838213e4b`** (not pushed — awaiting Ariiq's approval).

### TEMP-COORDS — temporary coordinate readout (same build)

A small glass pill at the **bottom-right** shows the live camera position (`X 12.3 · Y -34.5 · Z -98.0`, 1 decimal) so Ariiq can point at exact locations in screenshots. It reads `window.__rixxsCam` in the overlay's existing loop (updated before the panel early-return, so it stays live with a panel open), is `pointer-events: none`, and touches neither the pause fix nor discovery logic. **It is temporary**: to remove it, search `source/template.html` for `TEMP-COORDS` and delete the CSS block, the `#rxcoords` element, and the marked JS lines, then rebuild.

**Shared coordinates from now on**: plaza centre **(35, -94)**, floor **y -44.8**, tower top **y -18.3**, crystal centre **(35, -20.5, -94)**, Contact POI anchor **(35, -41, -94)**.

## Changelog — coords readout moved into the HUD pill + SW approach lane to the Signal Tower (2026-12-03)

Playtest of the live build (byte-identical to local, SHA-verified): Ariiq's screenshot at the tower approach showed the HUD pill and markers but **no coordinate pill anywhere** — and he was approaching the Signal Tower from the Sunken Temple side, through dense kelp. Two fixes:

### Fix 1 — TEMP-COORDS relocated into `#rxhud`

The standalone bottom-right `#rxcoords` pill existed in the served file but never appeared in play (at most a sliver at the extreme screen edge). Rather than debug corner positioning remotely, the readout now lives **inside the existing HUD pill**, which is visible in every screenshot Ariiq has ever sent: a `<span id=rxcoords>` sits inside `#rxhud` right after the Nearest-hint span, separated by a `·` (`::before`), styled monospace at 92% size / 85% opacity. The TEMP-COORDS JS is unchanged (`$rx('rxcoords')` + the loop update line, still before the panel early-return, still `X 12.3 · Y -34.5 · Z -98.0`); the standalone pill element and its CSS block (including the `.g #rxcoords` gate and the `@supports` fallback entry) are **removed**. Visibility now follows `#rxhud`'s own `.g` gating exactly, and static inspection confirms no CSS rule can hide a span inside `#rxhud` (the only span rule in the sheet is menu-scoped `#q span`). All TEMP-COORDS code remains marked `TEMP-COORDS` and removable as before — this supersedes the "bottom-right pill" description in the previous section.

### Fix 2 — SW approach lane: Sunken Temple → Signal Tower plaza

The cleared lane from the previous build served only the NE / viewpoint-4 approach. Added four NOKELP circles opening a continuous ~14 m-wide corridor from the temple to the plaza: **[-5,-56,7], [0,-62,7.5], [10,-72,7.5], [20,-82,7]** — chaining temple POI (-10.5,-50.5) → plaza circle [35,-94,17] / lane circle [24,-79,7] with overlap at every hop. Plus a swim-height cyan `trailH` light-line along the same route: (-10.5,-50.5) → (-5,-56) → (0,-62) → (10,-72) → (20,-82) → (27,-85), where it joins the existing viewpoint-4 trail at the plaza edge. No kelp cleared anywhere else; framing kelp stays.

### Verification (geometric only — no WebGPU screenshot is possible in the VM)

A before/after census harness ran `makeWorld` from both trees against an **identical synthetic flat-seabed** density field (real `buildTerrain`, real POSES/FLY points), so every diff is attributable to these two edits alone:

- **Kelp stems inside the lane circles: 1,124 → 214**; inside the circles shrunk by 3 m (the corridor core): **417 → 0** — the swim corridor is completely clear; the 214 remaining are all in the outer 3 m fringe (fronds leaning in from columns based outside the circles, i.e. the framing kelp that stays by design).
- **No geometry moved**: the packed solids arrays are hash-identical for **all 15 meshes** before/after (architecture BOX 69 / COLUMN 34 / BEAM 16 included), and the prop-store counts are identical.
- `node --check` passes for `world.js` and both script blocks extracted from the built file; built-file greps: `rxcoords` present inside `#rxhud`, `.g #rxcoords` and the standalone pill element **absent**, HUD string `Discovered 0 / 15` intact, pause-fix flag ×4, TEMP-COORDS marks ×4. HTTP 200. **Built `index.html`: 135,134 bytes, git blob SHA `c1e82d4da21aa981f6604bb0ad8b092dc8afee68`** (not pushed — awaiting Ariiq's approval).

## Changelog — blinking beacon pulse at the Signal Tower (2026-12-03)

Ariiq confirmed from a screenshot (camera at (20.0,-12.5,-81.5)) that the rebuilt Signal Tower renders and TEMP-COORDS works, then asked: *"tambahin cahaya berkedip, di bagian yang ada terumbu karang itu"* — a blinking light at the coral-mat crystal in the beacon chamber. A signal beacon should blink like a lighthouse.

### Mechanism — flag channel in the existing glint buffer (no new draw)

Each glint instance is 8 floats (two vec4s: `a = xyz + hue`, `b = size, twinkle phase, twinkle speed, w`). `b.w` was written as 0 for every glint and never read by the shader — a free flag channel. `glintAt()` in `world.js` gained an optional `flag` parameter (default 0); the beacon glints now carry:

- **flag 1 — halo group**: the 30 halo glints + 6 core glints around the crystal at (35,-20.5,-94), plus a **new soft outer shell of 14 larger glints** (radius 3.4 m, sizes 0.10–0.17) so the blink reads at 30–50 m, not just close up. 50 glints total.
- **flag 2 — beam group**: the beam's two spiral glints + core dots from y -19.6 to y -1.4 (~35 glints).
- **flag 0 — everything else**: unchanged random twinkle.

In `shaders.js` (`vsGl`), flagged glints swap the random twinkle for `rixxsBeaconPulse(t, y, grp)`: a smooth lighthouse pulse with **period 2.8 s** (fade up over the first 25 % of the cycle, hold to 45 %, fade down to 70 %, dark rest — no harsh on/off). Group 1 pulses in perfect synchrony (phase independent of height). Group 2 subtracts `(y + 19.6) / 9` from the phase — a **9 m wavelength**, so pulses of light visibly **rise up the beam** at ~3.2 m/s. Flagged glints also breathe in size with the pulse (`sz × (0.7 + 0.6·pulse)`), and brightness swings from 0.06 to 1.3. Colours stay cyan. Time comes from the existing `g.cam.w` uniform — no new uniform, buffer, or draw call; ~85 flagged instances ride the existing glint system.

### Verification

A Node harness ported `rixxsBeaconPulse` exactly and confirmed over a full period: halo synchrony (pulse identical at all heights for group 1), beam phase lag of 1.4 s per 4.5 m of height, 9 m wavelength, and the fade/hold/fade/rest shape. Instance census: 50 group-1 + 35 group-2 = 85 beacon glints.

## Changelog — Bedah #2: Sunken Ship redesign (2026-12-03)

Ariiq's screenshot from above the wreck (camera (40,-1.2,31.4)) showed the ship zone reading **empty** around the hull, and he asked for a redesign plus a **real themed object per Project artifact** ("misal artefak satu objeknya tumpukan koin emas"). The generic crystal clusters on pedestals (from the POI-artifacts pass) are **replaced**; POI anchors and radii unchanged.

### Ship survey (harness, quaternion-replicated)

The hull (`solid 11` at (59.5,-23,6), sc 1) runs bow → +z (stem (58.4,-21.4,23.2), bowsprit tip z 31.4), stern → −z (58.1,-17.2,-10.5); the east rail sits high (y −17.5…−21), the west rail dipped. In ship-local terms the three artifacts sit at: A1 (−5.8,−0.1,+7.9) = seabed west of the dipped rail; A2 (2.7,3.3,−0.6) = **on the midship deck**; A3 (10,−2,−6.2) = seabed east of the bow. Each object's base uses the same literal anchor Y as the old playtested pedestal, so heights are proven.

### The three artifact objects

- **A1 — Gold Coin Pile (52,-25,0).** A flattened boulder mound (top ≈ −24.4) heaped with **46 coin discs**: the COLUMN mesh in cut-stone material 6 — the only material whose shader path treats the scale parameter as a true local-Y scale, so coins squash to ~0.3 m Ø × 0.07 m thick — laid in five rings following the dome, tilted at varied angles, plus 10 spill coins descending the west slope. **52 gold glints** over the heap and along the spill sell the gold.
- **A2 — Treasure Chest (59,-20,9), on the deck.** Stone plinth slab; wood BOX body (mat 3); lid = the same cube rotated ~35° open on its back (+x) hinge line (hinge-corner contact verified mathematically — the lid's lower corner lands within 0.03 m of the body's back-top edge); two cut-stone BEAM strap bands + a front clasp slab; **30 gold glints** pouring from the mouth, cascading down the front and pooling on the deck; 12 coins piled in front.
- **A3 — The Great Anchor (66,-24,16), by the bow.** Built from BEAMs in cut-stone material 6 (the only stretchable kit — read it as a stone anchor, which ancient anchors genuinely were): 4.4 m vertical shank half-buried by its base, crossbar stock near the top, two angled fluke arms, rubble slabs at the base, a 10-glint ring at the shank top, and a 10-glint sagging chain running from the ring up to the bow stem.

### Zone dressing (de-emptying the surroundings, all within ~30 m of the hull)

7 barrels (barrel-profile lathe, wood — 4 upright / 3 tipped, clustered at the west breach + a trail east), 5 wood crates (one broken open with a leaning lid, 6 coins and 12 gold glints spilling), a fallen mast (long tapered lathe tube lying diagonally on the seabed east of the bow — the ship mesh already carries two standing masts, and a thin spar can't be instanced in this kit, so the fallen spar is a lathe tube, not a BEAM), a snapped mast stub on the seabed, a cannon (dark lathe barrel on a wood carriage with two disc wheels) on the east side, 5 corals + 2 sponges colonising surveyed rail points, 5 half-buried wreck planks, 2 tube-sponge stands at the stern, a stern kelp clump (new KELPZ zone), and a gold+cyan glint dusting along the cargo trail.

### Census + clearance (before/after harness, identical synthetic seabed)

- Solids store: **3,182 → 3,271 (+89 net)** — COLUMN +66 (64 coins + 2 cannon wheels), BOX +19, BEAM +6, boulders −2 (3 pedestals removed, 1 mound added).
- Props store: lathe-4 +9 (barrels/sponges), lathe-5 +3 (mast, stub, cannon), coral-7 +3, tubes-9 +1 (net of removed crystals).
- Glints: **+118 net** (artifact gold, chain, dusting, stern-kelp glints).
- FLY-path clearance re-checked for every instance in the ship box (x 44–78, z −16…26): worst clearance 4.3 m, and that instance is a pre-existing scatter coral — all new dressing clears the tour path by ≥ 5 m.

Built `index.html`: **138,397 bytes, git blob SHA `a920d30b9fcc5f2b1f0ab889c13144d2cedeb949`** (not pushed — awaiting Ariiq's approval). `node --check` passes for `world.js`, `shaders.js`, and both script blocks extracted from the built file; built-file greps: `rixxsBeaconPulse` ×2, HUD string `Discovered 0 / 15` intact, pause-fix flag ×4. HTTP 200. As always: no WebGPU screenshot is possible in the VM — visual confirmation is Ariiq's playtest.

## Controls

Unchanged from Abyssal Garden: **WASD** swim, **mouse** look, **Q / E** down / up, **Shift** faster, **1–6** viewpoints, **Esc** menu, **M** mute, **H** stats. Touch: hold to swim, slide to steer, second finger faster — plus a tap **Inspect** button on the discovery prompt. **E** (or tap) at a discovery prompt opens its panel.

## Build

```bash
cd source
npm install
npm run build            # minified single-file ../index.html
npm run build:readable   # unminified ../index.html, for debugging
```

Verified build sizes: unmodified upstream — 97.2 kB minified / 154.7 kB readable. RIXXS — **111.0 kB minified** (43.8 kB gzipped) / **169.7 kB readable**; after the GlassMorphism restyle — **113.3 kB minified** (43.7 kB gzipped); after the ocean expansion (12 discoveries) — **117.0 kB minified** (45.0 kB gzipped) / **179.6 kB readable**; after the pause-bug fix + POI artifacts — **121.7 kB minified** (46.9 kB gzipped) / **189.0 kB readable**; after the temple complex + ocean expansion (14 discoveries) — **126.4 kB minified** (48.5 kB gzipped) / **201.7 kB readable**; after the jellyfish redesign + findability fix (15 discoveries) — **128.0 kB minified** (49.0 kB gzipped).

## Deploy (GitHub Pages)

The whole site is the single built `index.html`. Commit it (with `LICENSE` and this file) and enable Pages on the branch — no build step needed on the server. Rebuild locally after editing content in `source/` and commit the new `index.html`.

## Changelog — Bedah #2.1: ship artifacts readability pass (2026-12-04)

Playtest verdict on the double-bedah build (blob `a920d30b`, live via Ariiq's own upload, commit `1c2442c`): *"sunken ship nya blum ada perubahan"*. Investigation, in order:

1. **The build was never the problem.** Repo + Pages both serve `a920d30b` (verified by download + blob SHA), and a fresh rebuild from source on 2026-12-04 reproduced `a920d30b` byte-for-byte — the Bedah #2 code is unconditionally in the live file.
2. **A browser-driven swim to the chest** (Chrome extension, HUD-guided to (59.2,-21.8,7.7), ~2 m from the chest point) failed to identify it — pointer lock never engaged, so its views are weak evidence — but from above at 11 m it did record *"a dark box on a platform with pale round discs beside it"*: the chest + plinth + coins, present but not reading as a chest.
3. **Conclusion: readability, not existence.** A 1.5 m dark-wood box on a dark deck in blue water is camouflage; 0.3 m coins are invisible past a few metres; the grey stone anchor sits on a grey seabed.

Fixes (all inside the existing Bedah #2 blocks in `world.js`, no POIs moved):

- **Treasure chest**: body 1.5 → 2.3 m, two-tier plinth (5.6 m step + 4.4 m top), lid/straps/clasp rescaled to match; mouth glow 8 → 18 glints at ~2× size, new sparkle halo over the chest, spill cascade 12 → 22, spill pool 10 → 18, coin pile in front 12 → 22 coins at 0.36–0.5 m.
- **Coin pile**: coins 0.26–0.36 → 0.4–0.55 m, ring counts up (36 → 44), glints 42 → 60 at up to 0.085 size; west-slope spill coins likewise.
- **Great Anchor**: shank 4.4 → 5.4 m and thicker (0.6 → 0.8), stock 2.3 → 3.0 m, flukes 2.6 → 3.2 m, crown-ring and chain glints ~1.6× bigger, plus a gold glint ring on the seabed around the base.
- Broken-crate spill coins scaled to match (0.24–0.32 → 0.34–0.46 m).

**Built `index.html`: 138,554 bytes, git blob SHA `e050d47405df733dd5c926961724b014c9a96248`** (pushed to OCEANNN at Ariiq's go-ahead, 2026-12-04).

## Requirements & fallback

This build needs a **WebGPU** browser: desktop Chrome/Edge, or Android Chrome with WebGPU enabled. On other browsers the engine shows its “This scene needs WebGPU” message. The previous Three.js/WebGL version in `~/workspace/rixxs-beneath-the-surface/` remains the fallback build for non-WebGPU browsers.
