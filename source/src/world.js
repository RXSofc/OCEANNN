// ============================================================================
// world layout + procedural content generation (load-time only)
// ============================================================================

// designed rock masses: ax, az, bx, bz, radius, top, overhang, waist
const MESAS = [
  [-37, -42, -33, -22, 9, -7, 3.5, 2], [-29, -15, -33, 5, 12, -14, 3, 2], [-36, 11, -30, 27, 9, -5, 4, 2],   // west wall of the main canyon
  [30, -45, 35, -27, 9, -9, 4, 2], [37, -20, 31, -3, 11, -16, 3, 2], [32, 5, 35, 9, 7, -8, 4, 2],          // east wall
  [19, -15, 19, -15, 4.4, -6, 2, 1.5],   // pillar with window
  [6, -88, 6, -88, 10, -34, 0, 0],       // mound in the kelp basin
  [0, -106, 0, -106, 8, 3, 2, 2],        // pillar reaching the surface
  [44, 6, 47, -8, 7, -17, 3, 1],         // ship supports
  [33, 29, 37, 12, 9, -19, -6.5, 0],     // sloped sunlit wall beside the wreck
  [74, 14, 74, 14, 8, -15, 3, 1],
  [-84, -34, -80, -12, 10, -7, 6, 2], [-78, -6, -83, 12, 12, -13, 5, 2], [-82, 18, -79, 32, 9, -8, 6, 2],   // sponge canyon west wall
  [-17, 62, -19, 78, 10, -6, 9, 3], [-21, 84, -18, 100, 11, -9, 8, 3],     // grotto overhang cliff
  [22, 67, 24, 80, 7, -11, 6, 2],        // grotto coral rock
  [-16, 122, 34, 122, 9, -27, 3, 2],     // grotto far wall
  [8, -100, 12, -96, 3.5, -5, 1.5, 1],   // RIXXS: signal tower — a tall narrow spire beside the surface pillar (Contact POI at its base)
  [54, -58, 81, -58, 2.2, -43.5, 1, 1],  // RIXXS: whale ribcage spine — a long low ridge the ribs stand on (SE flats)
  // RIXXS: the Observatory (Skills) — 7 point-mesa columns in a ring + a low centre altar, NE flats at (48, 70)
  [56.7, 72.3, 56.7, 72.3, 1.5, -34.5, 0.7, 0.8], [51.7, 78.2, 51.7, 78.2, 1.3, -36.5, 0.7, 0.8], [43.9, 78, 43.9, 78, 1.6, -35, 0.7, 0.8],
  [39.2, 71.9, 39.2, 71.9, 1.4, -39.5, 0.7, 0.8], [41, 64.3, 41, 64.3, 1.5, -34.8, 0.7, 0.8], [48, 61, 48, 61, 1.3, -37.5, 0.7, 0.8],
  [55, 64.3, 55, 64.3, 1.45, -35.8, 0.7, 0.8], [48, 70, 48, 70, 2.4, -40.5, 0.5, 0.5],
  // RIXXS: the Sunken Temple colonnade, the two temple-platform columns and the
  // Poseidon Gate pillars USED to be point mesas here — but mesas are density-field
  // terrain in the natural-rock material, so they read as rock stacks, not built
  // columns (playtest 2026-12-03: "yang benar-benar ada cuman wreckship doang").
  // They are now real COLUMN instances (mesh 13, cut stone) in the set pieces below.
  // RIXXS: vent field chimneys — 4 dark point mesas in the deep south past the Signal Tower
  [20, -125, 20, -125, 2.6, -31, 1, 1], [35, -117, 35, -117, 2.2, -34, 1, 1], [28, -136, 28, -136, 3, -29.5, 1, 1], [12, -116, 12, -116, 1.9, -36, 1, 1],
];
// vertical ring arches: cx, cy, cz, yaw, major radius, minor radius, y squash
const ARCHES = [
  [-23, -9.5, -16, 0.3, 4.2, 1.4, 1.2],
  [0, -45, -34, 1.57, 14, 2.7, 1.2],
  [-40, -45, 44, 1.57, 10, 2.2, 1.3],
  // RIXXS: whale ribcage — 6 half-buried ribs (ring plane = YZ, spine runs +x) on the SE flats, sizes tapering to the ends
  [56.5, -44.5, -58, 1.57, 5.2, 1.5, 1.25], [61, -44.5, -58, 1.57, 6.4, 1.5, 1.25], [65.5, -44.5, -58, 1.57, 7.2, 1.5, 1.25],
  [70, -44.5, -58, 1.57, 7.2, 1.5, 1.25], [74.5, -44.5, -58, 1.57, 6.4, 1.5, 1.25], [79, -44.5, -58, 1.57, 5.2, 1.5, 1.25],
  // RIXXS: the Observatory ring — one big arch encircling the column ring
  [48, -40, 70, 0.8, 10.5, 1.8, 1.15],
  // RIXXS: Arch Garden — 3 natural rock arches clustered in the far south-west canyon,
  // a scenic swim-through (pure dressing; FLY spline passes >12 m away, see README).
  [-75, -41, -55, 0.7, 7, 1.8, 1.25], [-88, -42, -68, 1.2, 6, 1.6, 1.25], [-63, -40, -74, 0.2, 8, 2, 1.2],
  // NOTE: a giant "halo gate" ring behind the whale fluke (added in the artifacts build)
  // was REMOVED — from the spawn viewpoint its near arc stood ~11 m from the camera, dead
  // in the fluke sightline, and read as a huge rock stack hiding the fluke. Ariiq rejected
  // it; the fluke's sightline is now kept clear of any added primitive taller than 3 m.
];
// carved tunnels: ax, ay, az, radius, bx, by, bz
const HOLES = [
  [19, -21, -23, 2.5, 19, -21, -7],
  [9, -37, 108, 4.2, 9, -34, 136],
];
// regions kept free of random mesas: ax, az, bx, bz, radius, softness
const CLEARS = [
  [0, -45, 0, 35, 22, 10], [0, -86, 0, -86, 46, 12], [42, 24, 74, 6, 22, 10], [72, -26, 72, -26, 26, 10],
  [-60, -36, -60, 36, 13, 8], [-60, 42, -18, 46, 12, 8], [4, 58, 8, 100, 24, 10], [-34, -74, -56, -46, 11, 8],
  // RIXXS: keep the plateau off the new landmarks so nothing swallows them
  [48, 70, 48, 70, 17, 8], [56, -58, 79, -58, 11, 8], [74, -14, 88, -28, 11, 8], [6, 104, 6, 104, 10, 6],
];
const PURPLE = [6, 84];
const zoneP = (x, z) => sstep(44, 26, hypot(x - PURPLE[0], z - PURPLE[1]));
const MAGENTA = [[14, 6, 13], [-4, 20, 9], [6, 84, 30], [-58, 8, 10], [50, 30, 12], [8, -70, 10], [-12, -98, 9], [-36, 44, 9], [-46, -60, 9], [24, 42, 8], [-56, 26, 9], [-44, 38, 8], [-10, 44, 8], [12, 24, 8], [-50, -45, 8],
  // RIXXS expansion: magenta meadows along the main swim routes — spawn->ship, ship->ribcage, ruins->temple
  [32, 16, 10], [70, -36, 9], [-4, -27, 8]];
const magAt = (x, z) => {
  let m = sstep(0.54, 0.66, fbm(x * 0.03, 7, z * 0.03, 3)) * 0.9;
  for (const p of MAGENTA) m = max(m, sstep(p[2], p[2] * 0.45, hypot(x - p[0], z - p[1])));
  return m * sstep(0.3, 0.55, fbm(x * 0.17, 1, z * 0.17, 2) + m * 0.25);
};

function primBuffer() {
  const a = [];
  for (const m of MESAS) a.push(m[0], m[1], m[2], m[3], m[4], m[5], m[6], m[7]);
  for (const m of ARCHES) a.push(m[0], m[1], m[2], m[3], m[4], m[5], m[6], 0);
  for (const m of HOLES) a.push(m[0], m[1], m[2], m[3], m[4], m[5], m[6], 0);
  for (const m of CLEARS) a.push(m[0], m[1], m[2], m[3], m[4], m[5], 0, 0);
  return new Float32Array(a);
}

// ---------------------------------------------------------------- terrain mesh from the density grid
function buildTerrain(D) {
  const sn = surfaceNets(D, NX, NY, NZ), nv = sn.nv, gp = sn.pos;
  const smp = sampler3(D, NX, NY, NZ);
  const vb = new ArrayBuffer(nv * 16), vf = new Float32Array(vb), v8 = new Int8Array(vb);
  const wp = new Float32Array(nv * 3), wn = new Float32Array(nv * 3);
  for (let k = 0; k < nv; k++) {
    const x = gp[k * 3], y = gp[k * 3 + 1], z = gp[k * 3 + 2], e = 0.8;
    let nx = smp(x - e, y, z) - smp(x + e, y, z), ny = smp(x, y - e, z) - smp(x, y + e, z), nz = smp(x, y, z - e) - smp(x, y, z + e);
    const l = hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    const X = OX + x * VS, Y = OY + y * VS, Z = OZ + z * VS;
    wp[k * 3] = vf[k * 4] = X; wp[k * 3 + 1] = vf[k * 4 + 1] = Y; wp[k * 3 + 2] = vf[k * 4 + 2] = Z;
    wn[k * 3] = nx; wn[k * 3 + 1] = ny; wn[k * 3 + 2] = nz;
    v8[k * 16 + 12] = round(nx * 127); v8[k * 16 + 13] = round(ny * 127); v8[k * 16 + 14] = round(nz * 127); v8[k * 16 + 15] = 127;
  }
  // bucket quads into the XZ culling grid
  const nq = sn.ni / 6, key = new Uint8Array(nq), cnt = new Uint32Array(CELLS * CELLS + 1);
  const lo = new Float32Array(CELLS * CELLS).fill(1e9), hi = new Float32Array(CELLS * CELLS).fill(-1e9);
  for (let q = 0; q < nq; q++) {
    const a = sn.idx[q * 6] * 3;
    const c = clamp(floor((wp[a] - OX) / CELLW), 0, CELLS - 1) + CELLS * clamp(floor((wp[a + 2] - OZ) / CELLW), 0, CELLS - 1);
    key[q] = c; cnt[c + 1]++;
    for (let j = 0; j < 6; j++) { const y = wp[sn.idx[q * 6 + j] * 3 + 1]; if (y < lo[c]) lo[c] = y; if (y > hi[c]) hi[c] = y; }
  }
  for (let c = 0; c < CELLS * CELLS; c++) cnt[c + 1] += cnt[c];
  const ib = new Uint32Array(sn.ni), fill = cnt.slice();
  for (let q = 0; q < nq; q++) { const o = fill[key[q]]++ * 6; for (let j = 0; j < 6; j++) ib[o + j] = sn.idx[q * 6 + j]; }
  return { vb, ib, nv, wp, wn, smp, start: cnt, lo, hi };
}

// ---------------------------------------------------------------- instance stores
function makeWorld(D, T, flyPts, POSES) {
  const gi = (x, y, z) => x + NX * (y + NY * z);
  const smp = T.smp;
  const Dw = (x, y, z) => smp((x - OX) / VS, (y - OY) / VS, (z - OZ) / VS);
  const nCells = CELLS * CELLS;
  const cellOf = (x, z) => clamp(floor((x - OX) / CELLW), 0, CELLS - 1) + CELLS * clamp(floor((z - OZ) / CELLW), 0, CELLS - 1);
  const big = Array.from({ length: nCells }, () => []), small = Array.from({ length: nCells }, () => []);
  // Medium and Low keep every 2nd / 4th leaf (but every kelp stem), made wider; the random stream is the same
  let nth = 0;
  const leaf = (L, x, y, z, len, yaw, tilt, wid, hA, type, s1, s2, bend) => { if (type === 1 || !(nth++ % THIN)) L[cellOf(x, z)].push(x, y, z, len, yaw, tilt, type === 1 ? wid : wid * (1 + LV / 2), hA, type, s1, s2, bend); };
  const glint = (...a) => { nth++ % THIN || glints.push(...a); };
  const solids = []; // per mesh id: arrays of 12 floats
  const props = Array.from({ length: 6 }, () => Array.from({ length: nCells }, () => []));
  const solid = (mesh, x, y, z, sc, q, mat, seed, ts = 1, bob = 0) => { (mesh > 3 && mesh < 10 ? props[mesh - 4][cellOf(x, z)] : (solids[mesh] ||= [])).push(x, y, z, sc, q[0], q[1], q[2], q[3], mat, seed, ts, bob); };
  const chunks = Array.from({ length: NCHUNK }, () => Array.from({ length: nCells }, () => []));
  const glints = [];
  const rel = (i, f, r) => { const p = POSES[i]; let fx = p[3] - p[0], fz = p[5] - p[2]; const l = hypot(fx, fz); fx /= l; fz /= l; return [p[0] + fx * f - fz * r, p[2] + fz * f + fx * r]; };
  const bubbles = [], kelpAbs = new Float32Array((NX / 2) * (NY / 2) * (NZ / 2));

  // --- surface queries
  const fl = [];
  const floorsAt = (x, z) => {
    const ix = clamp(round((x - OX) / VS), 1, NX - 2), iz = clamp(round((z - OZ) / VS), 1, NZ - 2);
    fl.length = 0; let ceil = 3;
    for (let gy = NY - 2; gy >= 0; gy--) {
      const d = D[gi(ix, gy, iz)], da = D[gi(ix, gy + 1, iz)];
      if (da <= 0 && d > 0) { const y = OY + (gy + d / (d - da)) * VS; fl.push(y, min(ceil, 0) - y); } else if (da > 0 && d <= 0) ceil = OY + (gy + 0.5) * VS;
    }
    return fl;
  };
  const grad = (x, y, z) => {
    const e = 0.6; let nx = Dw(x - e, y, z) - Dw(x + e, y, z), ny = Dw(x, y - e, z) - Dw(x, y + e, z), nz = Dw(x, y, z - e) - Dw(x, y, z + e);
    const l = hypot(nx, ny, nz) || 1; return [nx / l, ny / l, nz / l];
  };
  // march from outside along -n to the surface
  const snap = (x, y, z, n) => {
    let px = x + n[0] * 2.5, py = y + n[1] * 2.5, pz = z + n[2] * 2.5, prev = Dw(px, py, pz);
    if (prev > 0) return null;
    for (let i = 0; i < 24; i++) {
      const qx = px - n[0] * 0.25, qy = py - n[1] * 0.25, qz = pz - n[2] * 0.25, d = Dw(qx, qy, qz);
      if (d > 0) { const t = prev / (prev - d); const p = [mix(px, qx, t), mix(py, qy, t), mix(pz, qz, t)]; return p.concat(grad(p[0], p[1], p[2])); }
      px = qx; py = qy; pz = qz; prev = d;
    }
    return null;
  };
  const pickV = () => ((rnd() * T.nv) | 0) * 3;
  const tangent = (n) => { let t = abs(n[1]) < 0.9 ? [n[2], 0, -n[0]] : [1, 0, 0]; const l = hypot(...t); t = t.map((v) => v / l); return [t, [n[1] * t[2] - n[2] * t[1], n[2] * t[0] - n[0] * t[2], n[0] * t[1] - n[1] * t[0]]]; };
  const nearFly = (x, y, z, r) => { for (const p of flyPts) if (hypot(x - p[0], z - p[2]) < r && y < p[1] + 3 && y > p[1] - 13) return true; return false; };
  const nearPose = (x, z, r = 3) => { for (const p of POSES) if (hypot(x - p[0], z - p[2]) < r) return true; return false; };
  // --- kelp columns
  const column = (x, y, z, H, kind, dens = 1) => {
    const strands = 2 + (rnd() < 0.6) + (rnd() < 0.3), ph = rnd() * TAU, tw = rr(0.1, 0.28), sr = rr(0.2, 0.55), sc = rr(0.75, 1.25);
    const la = rnd() * TAU, lm = rr(0, 0.11), full = rr(0.55, 1.3) * dens;
    const stem = (s, h) => { const a = ph + s * TAU / strands + h * tw, r = sr * (1 - 0.6 * h / H), ln = lm * h * h / H; return [x + cos(a) * r + cos(la) * ln, z + sin(a) * r + sin(la) * ln, a]; };
    for (let s = 0; s < strands; s++) for (let h = 0; h < H - 1; h += 1.7) { const p = stem(s, h); leaf(big, p[0], y + h, p[1], 2.1, p[2] + PI / 2, 0.1, 0.17, h, 1, rnd(), rnd(), 0.3); }
    const n = floor(H * 30 * full);
    for (let i = 0; i < n; i++) {
      const t = pow(rnd(), 0.9), h = t * H, p = stem((rnd() * strands) | 0, h);
      const L = ((0.55 + 0.75 * rnd() * rnd()) * (1 - 0.5 * t * t) * sc + 0.25) * (kind === 1 ? 1.25 : 1.15);
      const tilt = mix(rr(0.4, 1.0), rr(0.15, 0.45), t);
      const type = kind === 1 ? (rnd() < 0.8 ? 3 : 4) : kind === 2 ? (rnd() < 0.5 ? 4 : 0) : 0;
      leaf(big, p[0], y + h, p[1], L, rnd() * TAU, tilt, L * (kind === 1 ? rr(0.09, 0.13) : rr(0.15, 0.21)) + 0.03, h, type, rnd(), rnd(), rr(0.38, 0.95));
    }
    for (let i = floor(H * (kind === 1 ? 16 : 13)); i > 0; i--) { const h = rnd() * H, a = rnd() * TAU, r = rr(0.15, 0.8) * (1 - 0.5 * h / H), ln = lm * h * h / H; glint(x + cos(a) * r + cos(la) * ln, y + h, z + sin(a) * r + sin(la) * ln, h, rnd(), kind === 1 ? rnd() : rnd() * 0.6, rr(0.018, 0.05), 0); }
    // light absorption footprint for the skylight bake
    const hx = round((x - OX) / VS / 2), hz = round((z - OZ) / VS / 2);
    for (let hy = floor((y - OY) / VS / 2); hy <= floor((y + H - OY) / VS / 2); hy++) {
      if (hy >= 0 && hy < NY / 2 && hx > 0 && hx < NX / 2 - 1 && hz > 0 && hz < NZ / 2 - 1) kelpAbs[hx + NX / 2 * (hy + NY / 2 * hz)] += 0.17;
    }
  };
  const KELPZ = [[-32, -5, 13, 0.85], [0, -86, 46, 1], [72, -26, 27, 0.9], [-60, -4, 11, 0.8], [0, -36, 12, 0.55], [-17, -8, 6, 0.8], [15, -8, 6, 0.8], [-4, 120, 20, 0.4], [-45, -63, 15, 0.9], [62, -26, 12, 0.9], [-100, 70, 30, 0.8], [100, 60, 30, 0.8], [-95, -90, 32, 0.8], [105, -85, 30, 0.7], [57, -15, 5, 0.75], // RIXXS BEDAH #2: kelp clump at the ship's stern
    [115, -15, 16, 0.9]]; // RIXXS expansion: a dense kelp grove on the empty far-east flats (a manta circles it)
  const NOKELP = [[-5, -106.5, 8], [4.6, -109.4, 10], [14.2, -112.3, 12], [-26, -100, 6], [-20.5, -101.7, 4.5], [-14.8, -104.5, 6], [-7.5, -107.8, 7], [4, 112, 11], [2, 4, 15], [42, 22, 12], [6, 78, 19], [-58, -16, 8], [9, -66, 9], [8, -76, 8], [35, -94, 17], [24, -79, 7], [17, -71, 6.5], [-5, -56, 7], [0, -62, 7.5], [10, -72, 7.5], [20, -82, 7]]; // RIXXS: [35,-94,17] + next two carve out the Signal Tower plaza + its NE approach lane from POSE 4 (tower build below); last four open the SW approach lane from the Sunken Temple (-10.5,-50.5) to the plaza, so the tower is reachable kelp-free from the temple/ruins side too (playtest fix 2026-12-03)
  const kelpDens = (x, z) => {
    for (const p of NOKELP) if (hypot(x - p[0], z - p[1]) < p[2]) return 0;
    let d = sstep(0.52, 0.64, fbm(x * 0.022, 4, z * 0.022, 3)) * 0.5;
    for (const p of KELPZ) d = max(d, p[3] * sstep(p[2], p[2] * 0.75, hypot(x - p[0], z - p[1])));
    return d;
  };
  const occ = new Set();
  rseed(1);
  const tryColumn = (x, z, kind, force, dens = 1) => {
    const key = floor(x / 2.3) * 4096 + floor(z / 2.3);
    if (occ.has(key)) return;
    const f = floorsAt(x, z); const c = [];
    for (let i = 0; i < f.length; i += 2) if (f[i + 1] > 9) c.push(i);
    if (!c.length) return;
    const i = c[(rnd() * c.length) | 0], y = f[i];
    if (grad(x, y, z)[1] < 0.55) return;
    if (!force && flyPts.some((p) => hypot(x - p[0], z - p[2]) < 5)) return;
    occ.add(key);
    column(x, y - 0.3, z, min(f[i + 1] - rr(0.8, 5), force ? rr(30, 42) : rr(15, 40)), kind, dens);
  };
  // hand-placed columns framing the viewpoints: x, z, kind, density
  for (const p of [[...rel(0, 11, -8.5), 0], [...rel(0, 16, -10.5), 0], [...rel(0, 21, -9), 0], [...rel(0, 9, 7), 0], [...rel(0, 14, 9.5), 0], [...rel(0, 19, 8), 0], [...rel(0, 26, 6), 0],
    [...rel(5, 6.5, 5.2), 1], [...rel(5, 12, 7), 1], [...rel(5, 15, -8), 0], [...rel(5, 22, -5), 1], [...rel(3, 12, -5.5), 0], [...rel(3, 16, 5.5), 0], [...rel(3, 20, -4.5), 0], [...rel(3, 25, 6), 0], [...rel(3, 13, 8), 0], [...rel(3, 30, -7), 0], [24, 62, 1], [-6, 96, 1], [20, 96, 2], [-10, 70, 0], [16, 52, 1],
    [...rel(4, 15, -9), 0, 1.2], [...rel(4, 19, -13), 0, 1.2], [...rel(4, 23, -8.5), 0, 1.2], [...rel(4, 25, -15), 0, 1.2],
    [...rel(4, 25, 0.5), 2, 1.2], [...rel(4, 27, -3), 2, 1.2], [...rel(4, 28, 3.5), 2, 1.2], [...rel(4, 31, 0), 0, 1.3], [...rel(4, 33, -5), 0, 1.3], [...rel(4, 33, 5), 0, 1.3], [...rel(4, 21, 9), 0, 1.2], [...rel(4, 27, 11), 0, 1.2],
    [...rel(2, 6.5, -5.5), 0, 1.5], [...rel(2, 9.5, -8), 0, 1.3], [...rel(2, 8, 6), 0, 1.4], [...rel(2, 12, 3.6), 0, 1.3], [...rel(2, 17, -2.5), 0, 1.2], [...rel(2, 21, 4), 0, 1.2], [...rel(2, 12, -4.5), 2, 1.2], [...rel(2, 27, -9), 0, 1.2], [...rel(2, 30, 8.5), 0, 1.2], [...rel(2, 37, -3), 0, 1.1],
    [...rel(2, 13.5, 6.5), 0, 1.3], [...rel(2, 14.5, -7), 0, 1.3], [...rel(2, 6.5, 6.5), 0, 1.3], [...rel(2, 9, -8), 2, 1.3],
    // RIXXS: kelp framing the Observatory (NE flats)
    [37, 63, 0, 1.1], [60, 66, 1, 1.1], [39, 79, 0, 1.1], [58, 80, 0, 1.0]]) tryColumn(p[0], p[1], p[2], true, p[3]);
  // random columns across the world
  rseed(2);
  for (let i = 0; i < 15000; i++) {
    const a = rnd() * TAU, r = sqrt(rnd()) * 170, x = cos(a) * r, z = sin(a) * r;
    if (rnd() < kelpDens(x, z)) tryColumn(x, z, zoneP(x, z) > 0.5 && rnd() < 0.5 ? 1 : rnd() < 0.03 ? 2 : 0);
  }

  // --- clusters of ribbon leaves on the ground
  const cluster = (x, y, z, n, type, lmin, lmax, wmin, wmax, tmax, sway) => {
    for (let i = 0; i < n; i++) {
      const a = rnd() * TAU, r = rnd() * 0.5, L = rr(lmin, lmax);
      leaf(big, x + cos(a) * r, y - 0.15, z + sin(a) * r, L, a, rr(0.05, tmax), rr(wmin, wmax), sway, type, rnd(), rnd(), rr(0.3, 0.8));
    }
  };
  const HOT = [[0, 5, 30], [42, 30, 24], [6, 82, 34], [-58, 10, 24], [4, -88, 30], [-36, 44, 18], [-46, -60, 20],
    [-88, 28, 22], [95, 105, 20]]; // RIXXS expansion: leaf-cluster hotspots under Rainbow Reef + the Jellyfish Drift
  const hot = (x, z) => { let h = 0.4; for (const p of HOT) h = max(h, sstep(p[2], p[2] * 0.4, hypot(x - p[0], z - p[1]))); return h; };
  rseed(3);
  for (let i = 0; i < 40000; i++) {
    const k = pickV(), x = T.wp[k], y = T.wp[k + 1], z = T.wp[k + 2], ny = T.wn[k + 1];
    if (hypot(x, z) > 172 || y > -6) continue;
    const h = hot(x, z), zp = zoneP(x, z), u = rnd();
    if (nearFly(x, y, z, 4) || hypot(x + 1, z - 2) < 9 || nearPose(x, z, 8)) continue;
    if (ny > 0.75 && u < 0.10 * h) cluster(x, y, z, 8 + rnd() * 14 | 0, 2, 1.0, 3.0, 0.13, 0.26, 0.6, 2.5);
    else if (ny > 0.6 && u < 0.10 * h + 0.07 * max(zp, h * 0.4)) cluster(x, y, z, 10 + rnd() * 18 | 0, rnd() < 0.8 ? 3 : 4, 0.9, 2.6, 0.14, 0.28, 0.9, 1.5);
    else if (ny < -0.35 && u < 0.5 * max(zp, 0.2)) { // hanging fronds
      const n = 12 + rnd() * 20 | 0;
      for (let j = 0; j < n; j++) leaf(big, x + rr(-0.6, 0.6), y + 0.2, z + rr(-0.6, 0.6), rr(0.8, 3.2), rnd() * TAU, PI - rr(0, 0.4), rr(0.08, 0.18), 0, zp > 0.3 || rnd() < 0.5 ? 6 : 0, rnd(), rnd(), rr(0.3, 0.6));
    } else if (ny > -0.2 && ny < 0.8 && u < 0.07) { // wall tufts
      const yaw = atan2(T.wn[k + 2], T.wn[k]), n = 5 + rnd() * 7 | 0;
      for (let j = 0; j < n; j++) leaf(big, x, y, z, rr(0.5, 1.4), yaw + rr(-0.9, 0.9), rr(0.3, 1.1), rr(0.06, 0.12), 0.5, zp > 0.4 && rnd() < 0.6 ? 3 : 0, rnd(), rnd(), rr(0.2, 0.6));
    }
  }
  // --- ground cover: dense carpets of small tufts in the magenta patches
  rseed(4);
  for (const p of MAGENTA) for (let i = p[2] * p[2] * PI * 45; i > 0; i--) {
    const a = rnd() * TAU, r = sqrt(rnd()) * p[2], x = p[0] + cos(a) * r, z = p[1] + sin(a) * r;
    if (rnd() > magAt(x, z) + 0.12 || nearPose(x, z)) continue;
    const f = floorsAt(x, z); if (!f.length) continue;
    const y = f[f.length - 2]; if (grad(x, y, z)[1] < 0.7) continue;
    const nl = 2 + (rnd() * 3 | 0), yw = rnd() * TAU;
    for (let j = 0; j < nl; j++) leaf(small, x, y - 0.03, z, rr(0.08, 0.26), yw + j * TAU / nl + rr(-0.4, 0.4), rr(0.15, 0.85), rr(0.035, 0.07), 0, 5, rnd(), rnd(), rr(0.3, 0.7));
    if (rnd() < 0.3) for (let j = 0; j < 2; j++) leaf(small, x + rr(-0.2, 0.2), y - 0.04, z + rr(-0.2, 0.2), rr(0.2, 0.55), rnd() * TAU, rr(0.05, 0.6), rr(0.03, 0.06), 0, 7, rnd(), rnd(), rr(0.3, 0.8));
    if (rnd() < 0.3) glint(x, y + rr(0.08, 0.22), z, 0, rnd(), 0.82 + rnd() * 0.18, rr(0.01, 0.02), 0);
  }
  rseed(5);
  for (let i = 0; i < 620000; i++) {
    const k = pickV(), ny = T.wn[k + 1];
    if (ny < 0.72) continue;
    const x = T.wp[k] + rr(-0.45, 0.45), z = T.wp[k + 2] + rr(-0.45, 0.45), y = T.wp[k + 1];
    if (hypot(x, z) > 170 || nearPose(x, z)) continue;
    const m = magAt(x, z), zp = zoneP(x, z), u = rnd();
    if (m > 0.3 && u < m * 0.9) for (let j = 0; j < 4; j++) leaf(small, x + rr(-0.1, 0.1), y - 0.05, z + rr(-0.1, 0.1), rr(0.12, 0.34), rnd() * TAU, rr(0.05, 0.75), rr(0.04, 0.08), 0, 5, rnd(), rnd(), rr(0.3, 0.7));
    else if (u < m * 0.9 + 0.5 * max(zp, hot(x, z)) * sstep(0.42, 0.6, fbm(x * 0.09, 9, z * 0.09, 2))) for (let j = 0; j < 3; j++) leaf(small, x + rr(-0.1, 0.1), y - 0.05, z + rr(-0.1, 0.1), rr(0.25, 0.7), rnd() * TAU, rr(0.1, 0.8), rr(0.05, 0.1), 0, 7, rnd(), rnd(), rr(0.3, 0.8));
  }

  // --- sponges and coral (clustered on rock)
  const spots = [];
  const ZS = [[-58, 8, 30, 1], [0, 0, 30, 0.7], [6, 84, 36, 0.9], [4, -88, 22, 0.6], [44, 20, 24, 0.5],
    [-88, 28, 26, 0.95]]; // RIXXS expansion: sponge/coral weight zone for Rainbow Reef
  const zw = (x, z) => { let h = 0.45; for (const p of ZS) h = max(h, p[3] * sstep(p[2], p[2] * 0.4, hypot(x - p[0], z - p[1]))); return h; };
  rseed(6);
  for (let i = 0; i < 13000; i++) {
    const k = pickV(), x = T.wp[k], y = T.wp[k + 1], z = T.wp[k + 2];
    if (hypot(x, z) > 170 || y > -8 || T.wn[k + 1] < -0.15 || rnd() > zw(x, z) || nearFly(x, y, z, 3)) continue;
    const n0 = [T.wn[k], T.wn[k + 1], T.wn[k + 2]], [t1, t2] = tangent(n0), coral = T.wn[k + 1] > 0.85 || rnd() < 0.35, cnt = coral ? 2 + rnd() * 5 | 0 : 3 + rnd() * 9 | 0, sd = rnd();
    for (let j = 0; j < cnt; j++) {
      const a = rr(-1, 1) * (0.5 + cnt * 0.13), b = rr(-1, 1) * (0.5 + cnt * 0.13);
      const s = snap(x + t1[0] * a + t2[0] * b, y + t1[1] * a + t2[1] * b, z + t1[2] * a + t2[2] * b, n0);
      if (!s) continue;
      let ux = s[3], uy = s[4] + (coral ? 0.9 : 1.1), uz = s[5]; const l = hypot(ux, uy, uz); ux /= l; uy /= l; uz /= l;
      const q = qMul(qFromY(ux, uy, uz), qAxis(0, 1, 0, rnd() * TAU)), sc = coral ? rr(0.5, 1.5) : rr(0.35, 0.9) * (rnd() < 0.1 ? 1.6 : 1);
      solid(coral ? 7 + (rnd() * 3 | 0) : 4 + (rnd() * 3 | 0), s[0] - ux * 0.12 * sc, s[1] - uy * 0.12 * sc, s[2] - uz * 0.12 * sc, sc, q, coral ? 5 : 4, fract(sd + rr(-0.03, 0.03)), 1, 0);
    }
    if (!coral && rnd() < 0.3) spots.push([x + n0[0], y + n0[1] + 0.5, z + n0[2]]);
  }

  // dense sponge / coral gardens: x, z, radius, count
  rseed(7);
  for (const g of [[-68, -6, 9, 260], [-66, 6, 7, 160], [16, 72, 7, 200], [-6, 74, 6, 120], [-13, -2, 6, 80], [8, -88, 8, 160], [44, 12, 7, 120], [-62, 22, 6, 140], [-47, 40, 6, 140], [-30, 47, 6, 120], [-12, 48, 5, 100], [14, 28, 6, 140], [28, 45, 6, 120], [-36, -76, 6, 130], [-49, -58, 6, 130], [-58, -38, 6, 120],
    [80, -16, 6, 120], [67, -50, 5, 100], // RIXXS: dressing for the ship debris field + the whale ribcage's north edge
    // RIXXS expansion: Rainbow Reef (dense, 3 overlapping gardens) + density pass for the emptiest sectors
    [-88, 28, 10, 320], [-84, 21, 6, 170], [-93, 35, 6, 170], [30, -115, 7, 120], [100, 40, 7, 120], [-100, -40, 7, 120], [110, 100, 8, 140], [-20, 130, 7, 120]]) {
    let made = 0;
    for (let i = 0; i < 400000 && made < g[3]; i++) {
      const k = pickV(), x = T.wp[k], y = T.wp[k + 1], z = T.wp[k + 2];
      if (hypot(x - g[0], z - g[1]) > g[2] || y > -14 || T.wn[k + 1] < -0.1 || nearFly(x, y, z, 2.2)) continue;
      made++;
      const coral = T.wn[k + 1] > 0.85 || rnd() < 0.3, nx = T.wn[k], ny = T.wn[k + 1] + (coral ? 0.9 : 1.1), nz = T.wn[k + 2], l = hypot(nx, ny, nz);
      const sc = coral ? rr(0.5, 1.4) : rr(0.35, 0.9) * (rnd() < 0.15 ? 1.7 : 1);
      solid(coral ? 7 + (rnd() * 3 | 0) : 4 + (rnd() * 3 | 0), x - nx / l * 0.1 * sc, y - ny / l * 0.1 * sc, z - nz / l * 0.1 * sc, sc, qMul(qFromY(nx / l, ny / l, nz / l), qAxis(0, 1, 0, rnd() * TAU)), coral ? 5 : 4, rnd(), 1, 0);
    }
  }
  // --- rocks: floating boulder clusters + scattered ground rocks
  const BOULD = [[-11, -11, -105, 14, 5], [-56, -19, -18, 18, 6], [10, -13, -88, 22, 7], [24, -15, -24, 22, 7], [-18, -12, 4, 14, 6], [30, -14, 30, 16, 6], [36, -12, -70, 22, 8], [-30, -13, -84, 16, 7], [-58, -14, 0, 14, 6], [19, -13, 98, 18, 6], [62, -9, 34, 14, 6]];
  rseed(8);
  for (let i = 0; i < 9; i++) { const a = rnd() * TAU, r = rr(60, 150); BOULD.push([cos(a) * r, rr(-20, -9), sin(a) * r, 10 + rnd() * 12 | 0, rr(5, 9)]); }
  for (const b of BOULD) for (let i = 0; i < b[3]; i++) {
    const sc = rnd() < 0.12 ? rr(1.8, 3.2) : rr(0.35, 1.5);
    const x = b[0] + rr(-1, 1) * b[4], y = b[1] + rr(-1, 1) * b[4] * 0.6, z = b[2] + rr(-1, 1) * b[4];
    if (Dw(x, y, z) > -sc) continue;
    const bob = rr(0.12, 0.4), sd = rnd();
    solid(rnd() * 4 | 0, x, min(y, -2 - sc), z, sc, qRand(), 1, sd, 1, bob);
    if (sc > 1.1) for (let j = 0; j < 7; j++) solid(rnd() * 4 | 0, x + rr(-1.6, 1.6) * sc, min(y, -2 - sc) + rr(-1.4, 1) * sc, z + rr(-1.6, 1.6) * sc, rr(0.1, 0.35), qRand(), 1, sd, 1, bob);
  }
  rseed(9);
  for (let i = 0; i < 2600; i++) {
    const k = pickV(); if (T.wn[k + 1] < 0.7 || hypot(T.wp[k], T.wp[k + 2]) > 170 || nearFly(T.wp[k], T.wp[k + 1], T.wp[k + 2], 6) || hypot(T.wp[k] - 35, T.wp[k + 2] + 94) < 13) continue; // RIXXS: keep scattered rocks off the Signal Tower plaza
    const sc = rr(0.25, 1.3) * (rnd() < 0.1 ? 2 : 1);
    solid(rnd() * 4 | 0, T.wp[k], T.wp[k + 1] + sc * 0.2, T.wp[k + 2], sc, qRand(), 1, rnd(), 1, 0);
  }

  rseed(10);
  for (let i = 0; i < 60000; i++) {
    const k = pickV(), x = T.wp[k], y = T.wp[k + 1], z = T.wp[k + 2], ny = T.wn[k + 1];
    if (hypot(x, z) > 172 || y > -3 || (ny > 0.8 && rnd() < 0.6) || hypot(x - 35, z + 94) < 12.5 || nearFly(x, y, z, 3.5)) continue; // RIXXS: hypot term keeps floor chunks off the Signal Tower plaza
    const sc = (0.35 + 2.1 * pow(rnd(), 2.6)) * (ny > 0.8 ? 0.5 : 1), q = qRand();
    chunks[(sc > 1.15 ? 3 : 0) + (rnd() * 3 | 0)][cellOf(x, z)].push(x - T.wn[k] * sc * 0.3, y - ny * sc * 0.3, z - T.wn[k + 2] * sc * 0.3, sc, q[0], q[1], q[2], q[3], 1, rnd(), sc > 1.15 ? 0 : 96, 0);
  }
  rseed(11);
  for (let i = 0; i < 170000; i++) { // pebbles and rubble on the sea floor
    const k = pickV(), x = T.wp[k] + rr(-0.4, 0.4), z = T.wp[k + 2] + rr(-0.4, 0.4), y = T.wp[k + 1];
    if (T.wn[k + 1] < 0.8 || hypot(x, z) > 170 || nearFly(x, y, z, 1.3)) continue;
    const sc = 0.05 + 0.3 * pow(rnd(), 2), q = qRand();
    nth++ % THIN || chunks[6][cellOf(x, z)].push(x, y - sc * 0.25, z, sc, q[0], q[1], q[2], q[3], 1, rnd(), 44, 0);
  }
  // --- set pieces
  const gy = (x, z) => { const f = floorsAt(x, z); return f.length ? f[f.length - 2] : -45; };
  solid(10, -5, gy(-5, -4) - 0.6, -4, 1, qMul(qAxis(0, 1, 0, 1.2), qMul(qAxis(0, 0, 1, 0.16), qAxis(1, 0, 0, -0.3))), 2, 0.3, 1, 0);          // whale fluke
  solid(11, 59.5, -23, 6, 1, qMul(qAxis(0, 1, 0, -PI / 2), qMul(qAxis(0, 0, 1, -0.1), qAxis(1, 0, 0, 0.32))), 3, 0.5, 1, 0); // ship hull
  // RIXXS: broken stone columns around the fluke, so the sculpture reads as the Ancient Ruins (About POI)
  solid(1, -11, gy(-11, -9) - 0.5, -9, 2.2, qMul(qAxis(0, 1, 0, 0.7), qAxis(0, 0, 1, 0.12)), 1, 0.45, 1, 0);
  solid(3, -1, gy(-1, -11) - 0.5, -11, 1.6, qMul(qAxis(0, 1, 0, 2.4), qAxis(1, 0, 0, 0.2)), 1, 0.6, 1, 0);
  solid(0, -8, gy(-8, 3) - 0.4, 3, 1.9, qMul(qAxis(0, 1, 0, 4.1), qAxis(0, 0, 1, -0.15)), 1, 0.8, 1, 0);
  // barrel sponges in front of viewpoint 4, small sponges around the fluke base
  rseed(12);
  for (const b of [[7, 3.2, 1.3, 4], [8.4, 4.6, 1.0, 6], [9.6, 2.6, 1.5, 4], [11, 5, 1.1, 5], [8, -3.6, 1.2, 4], [12.5, 2, 1.2, 6], [9, 3.9, 0.8, 4]]) { const p = rel(3, b[0], b[1]), c = POSES[3]; let ux = (c[0] - p[0]) * 0.07, uz = (c[2] - p[1]) * 0.07; const l = hypot(ux, 1, uz); solid(b[3], p[0], gy(p[0], p[1]) - 0.1, p[1], b[2], qFromY(ux / l, 1 / l, uz / l), 4, rnd(), 1, 0); }
  for (let i = 0; i < 9; i++) { const a = rnd() * TAU; const x = -5 + cos(a) * rr(1.2, 2.6), z = -4 + sin(a) * rr(1.5, 4); solid(6, x, gy(x, z) + 0.05, z, rr(0.4, 0.9), qAxis(0, 1, 0, rnd() * 6), 4, rnd(), 1, 0); }

  // RIXXS: ship debris field trailing east of the bow, ending in the Sunken Treasure.
  // No plank mesh exists, so planks are approximated with flattened rock chunks and
  // barrel sponges (some tipped on their side); the chest is a wood-material (3) chunk.
  rseed(15);
  const debris = [
    [2, 71, -5, 1.6, 1], [5, 74, -9, 1.1, 4], [0, 76, -12, 1.1, 1], [3, 79, -15, 2.0, 1], [4, 80, -19, 0.9, 4],
    [8, 83, -21, 1.6, 5], [1, 85, -24, 1.3, 1], [2, 87, -27, 0.9, 1],
  ];
  for (const dbr of debris) {
    const mesh = dbr[0], x = dbr[1], z = dbr[2], sc = dbr[3], mat = dbr[4];
    const q = mesh >= 4 && mesh <= 6 && rnd() < 0.6 ? qMul(qAxis(0, 1, 0, rnd() * TAU), qAxis(1, 0, 0, 1.35)) : qRand(); // tip some barrels over
    solid(mesh, x, gy(x, z) - 0.1, z, sc, q, mat, rnd(), 1, 0);
  }
  // the treasure itself: a wood chunk half-buried among rocks, with gold glints
  solid(2, 88, gy(88, -28) + 0.25, -28, 1.5, qAxis(0, 1, 0, 0.6), 3, 0.35, 1, 0);
  solid(0, 86.8, gy(86.8, -26.5) - 0.15, -26.5, 1.0, qRand(), 1, rnd(), 1, 0);
  solid(3, 89.4, gy(89.4, -29.6) - 0.15, -29.6, 1.2, qRand(), 1, rnd(), 1, 0);
  solid(6, 87, gy(87, -30) - 0.1, -30, 1.0, qMul(qAxis(0, 1, 0, 1.1), qAxis(1, 0, 0, 1.4)), 4, rnd(), 1, 0);
  for (let i = 0; i < 14; i++) glint(88 + rr(-1.5, 1.5), gy(88, -28) + rr(0.3, 1.1), -28 + rr(-1.5, 1.5), 0, rnd(), rnd() * 0.6, rr(0.02, 0.05), 0);
  // RIXXS: Heart of the Grotto — a crystal cluster at the grotto's far end, by the tunnel mouth.
  // No crystal mesh exists; branching coral (mat 5) at large scale reads as crystal spikes.
  solid(8, 6, gy(6, 104) + 0.2, 104, 2.6, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(7, 4.6, gy(4.6, 102.8) + 0.1, 102.8, 1.9, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(9, 7.5, gy(7.5, 105) + 0.1, 105, 2.1, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(1, 5.2, gy(5.2, 105.8) - 0.2, 105.8, 1.1, qRand(), 1, rnd(), 1, 0);
  solid(3, 7, gy(7, 102.6) - 0.2, 102.6, 0.9, qRand(), 1, rnd(), 1, 0);
  for (let i = 0; i < 12; i++) glint(6 + rr(-2, 2), gy(6, 104) + rr(0.3, 1.4), 104 + rr(-2, 2), 0, rnd(), 0.82 + rnd() * 0.18, rr(0.015, 0.035), 0);

  // ==========================================================================
  // RIXXS: a VISIBLE physical artifact at every discovery (POI) anchor.
  // Previously the POIs were invisible points + HTML markers only — swimmers
  // arrived at "something" and found bare rock. Each artifact below uses only
  // the existing solid() meshes/materials and the glint system (glint hue:
  // <0.3 gold, 0.3-0.6 green, 0.6-0.8 cyan, >0.8 magenta — see pal() in
  // shaders.js). All are small (<= ~3 m), sit on the seabed/structure at the
  // anchor, and were checked against the FLY spline (see README-RIXXS.md).
  // The whale fluke's own solid (mesh 10 above) is NOT modified by any of this.
  // ==========================================================================
  rseed(16);
  // RIXXS BEACON PULSE: the optional `flag` fills the glint's spare 8th
  // component (b.w in vsGl — 0 = ordinary twinkle, 1 = beacon halo group,
  // 2 = beacon beam group; see rixxsBeaconPulse in shaders.js). `sMin` raises
  // the size floor for the beacon's soft outer shell.
  const glintAt = (x, y, z, n, r, h0, h1, hue0, hue1, sMax, flag = 0, sMin = 0.015) => { for (let i = 0; i < n; i++) glint(x + rr(-r, r), y + rr(h0, h1), z + rr(-r, r), 0, rnd(), hue0 + rnd() * (hue1 - hue0), rr(sMin, sMax), flag); };

  // ==========================================================================
  // RIXXS: ARCHITECTURE helpers — real built geometry, added after the
  // 2026-12-03 playtest verdict that everything except the shipwreck read as
  // natural rock (mesas are terrain; chunk "stairs" were boulders — the old ts
  // parameter never flattened anything: in the shader ts is a texture scale /
  // LOD range, NOT a geometric scale). Meshes: 12 BOX (w x h x w), 14 BEAM
  // (len x h x len/4), 13 COLUMN (unit height, base at the instance origin,
  // diameter ~0.92*sc) — all in mat 6 (cut stone), for which the W_SOLID vertex
  // shader treats the instance ts as a true local-Y scale. Boxes/beams are
  // centred on their instance position; a column's instance y is its BASE.
  // ==========================================================================
  const QI = qAxis(0, 1, 0, 0);
  const slab = (x, y, z, w, h, q = QI, seed = 0.5) => solid(12, x, y, z, w, q, 6, seed, h / w, 0);
  const beam = (x, y, z, len, h, q = QI, seed = 0.5) => solid(14, x, y, z, len, q, 6, seed, h / len, 0);
  const pillar = (x, yBase, z, diam, h, q = QI, seed = 0.5) => { const sc = diam / 0.92; solid(13, x, yBase, z, sc, q, 6, seed, h / sc, 0); };

  // --- About / Ancient Ruins (POI -9,-33,-10): a carved stone tablet + gold glints.
  // Pale smooth stone (mat 2, the fluke's material) on a slab near the ruins columns.
  solid(1, -9, gy(-9, -12) + 0.55, -12, 1.45, qMul(qAxis(0, 1, 0, 0.55), qAxis(0, 0, 1, 0.07)), 2, 0.42, 0.55, 0);
  glintAt(-9, gy(-9, -12) + 0.4, -12, 10, 1.0, 1.0, 2.2, 0, 0.28, 0.045);
  // RIXXS: two broken COLUMNs on plinths + a fallen BEAM lintel fragment by the
  // tablet — real architecture at the ruins. Both columns stand west/south of
  // the fluke, 8.7 m / 13.1 m from the spawn->fluke sightline segment (checked
  // in the audit harness), so the corridor rule (nothing > 3 m tall inside the
  // corridor) is untouched; the fluke itself is not modified.
  { const fb = gy(-13.5, -14); slab(-13.5, fb + 0.25, -14, 2.0, 0.5, QI, 0.4); pillar(-13.5, fb + 0.5, -14, 1.1, 4.6, QI, 0.42); }
  { const fb = gy(-12.5, -8.5); slab(-12.5, fb + 0.25, -8.5, 1.9, 0.5, QI, 0.47); pillar(-12.5, fb + 0.5, -8.5, 1.05, 2.6, QI, 0.5); }
  beam(-7.5, gy(-7.5, -13.5) + 0.45, -13.5, 4.6, 0.9, qMul(qAxis(0, 1, 0, 0.85), qAxis(1, 0, 0, 0.07)), 0.44);
  // RIXXS: processional pathway to the fluke — two rows of short broken pillars on the
  // spawn-side approach (rows ~7 m apart, tops 1-3 m, swim-over height), one fallen.
  // The fluke itself is untouched; these only frame the walk/swim up to it.
  const pathPillars = [
    [0.3, -4.4, 1.3, 0], [3.6, -2.1, 0.95, 0], [6.8, 0.3, 1.5, 0],
    [-3.9, 1.2, 1.05, 0], [-0.6, 3.5, 1.4, 1], [2.6, 5.9, 0.85, 0],
  ];
  pathPillars.forEach((p, i) => {
    const q = p[3] ? qMul(qAxis(0, 1, 0, rnd() * TAU), qAxis(0, 0, 1, 1.35)) : qMul(qAxis(0, 1, 0, rnd() * TAU), qAxis(0, 0, 1, rr(-0.14, 0.14)));
    solid(i % 4, p[0], gy(p[0], p[1]) - 0.25, p[1], p[2], q, 1, rnd(), 1, 0);
  });
  // RIXXS signature: a dense gold glint arc over the fluke base, in the fluke's facing
  // plane (width axis (0.36, -0.93) from its yaw) — a flat sparkle arc hugging the base.
  { const gyB = gy(-5, -4); for (let i = 0; i < 16; i++) { const a = PI * (0.08 + 0.84 * i / 15); glint(-5 + 0.36 * cos(a) * 6.5, gyB + 1 + sin(a) * 6.5, -4 - 0.93 * cos(a) * 6.5, 0, rnd(), rnd() * 0.28, rr(0.025, 0.05), 0); } }

  // --- Projects x3 (ship) — BEDAH #2 (2026-12-03): the generic crystal
  // clusters are REPLACED by a themed object per artifact, and the wreck zone
  // is dressed so it no longer reads empty around the hull. Ship survey
  // (ship-local -> world via the hull instance transform): the bow points
  // +z (stem (58.4,-21.4,23.2), bowsprit tip z 31.4), the stern -z
  // (58.1,-17.2,-10.5); the hull heels to port, so the EAST rail rides high
  // (y -17.5..-21) and the west rail dips to the seabed. In ship-local terms
  // the anchors are: A1 (-5.8,-0.1,+7.9) = seabed just west of the dipped
  // rail by the mainmast; A2 (2.7,3.3,-0.6) = ON the midship deck;
  // A3 (10,-2,-6.2) = seabed east of the bow. Object bases hang off the same
  // anchor Y values the old pedestals used (playtested grounding).
  // A coin disc: COLUMN mesh in mat 6 — the only material whose ts is a true
  // Y scale, so it is the only way to mint a FLAT disc (sc ~0.3, ts 0.24 ->
  // 0.3 m across, 0.07 m thick); the gold glints do the "gold" work.
  const coin = (x, y, z, s) => solid(13, x, y, z, s, qMul(qAxis(0, 1, 0, rnd() * TAU), qMul(qAxis(1, 0, 0, rr(-0.6, 0.6)), qAxis(0, 0, 1, rr(-0.6, 0.6)))), 6, rnd(), 0.24, 0);

  // Artifact 1 (52,-25,0): GOLD COIN PILE — a low rock mound heaped with
  // coin discs following its dome, a spill of coins down the west slope,
  // and a dense gold glint dusting over the heap.
  {
    const mY = -26.55; // mound centre (boulder sc 2.3, dome top ~-24.4)
    solid(0, 52, mY, 0, 2.3, qRand(), 1, rnd(), 1, 0);
    const rings = [[0, 1], [0.55, 6], [1.05, 9], [1.5, 11], [1.85, 9]];
    for (const [r, n] of rings) for (let i = 0; i < n; i++) {
      const a = i / n * TAU + rnd() * 0.5, cr = r * rr(0.85, 1.05);
      coin(52 + cos(a) * cr, mY + sqrt(max(2.2 * 2.2 - cr * cr, 0)) - 0.07, 0 + sin(a) * cr, rr(0.26, 0.36));
    }
    for (let i = 0; i < 10; i++) { const t = i / 9; coin(50.1 - t * 1.8, -25.7 - t * 2.0, rr(-1.1, 1.3), rr(0.24, 0.33)); } // spill down the west slope
    glintAt(52, -25.3, 0, 42, 1.9, 0.15, 1.25, 0, 0.28, 0.05);   // dense gold over the heap
    glintAt(49.2, -26.8, 0.3, 10, 1.1, 0.1, 0.9, 0, 0.28, 0.045); // gold along the spill
  }

  // Artifact 2 (59,-20,9): TREASURE CHEST on a stone plinth on the midship
  // deck — wood BOX body, lid swung open 35 degrees about the back (+x) top
  // edge, two cut-stone strap bands over the body, a gold glint spill
  // pouring out of the mouth and a small coin pile in front (-x).
  {
    const cx = 59, cz = 9, plinthTop = -20.1, bodyS = 1.5;
    slab(cx, plinthTop - 0.25, cz, 3.0, 0.5, QI, 0.5); // display plinth
    const bodyTop = plinthTop + bodyS - 0.12;          // body sunk 0.12 into the plinth
    solid(12, cx, plinthTop + bodyS / 2 - 0.12, cz, bodyS, QI, 3, 0.5, 1, 0); // wood body
    solid(12, cx + 0.555, bodyTop + 1.043, cz, bodyS, qAxis(0, 0, 1, -0.6), 3, 0.55, 1, 0); // lid, open ~35 deg on the back hinge
    beam(cx, bodyTop + 0.06, cz - 0.45, 1.66, 0.15, QI, 0.4);  // strap bands (cut stone reads as iron in the blue)
    beam(cx, bodyTop + 0.06, cz + 0.45, 1.66, 0.15, QI, 0.62);
    slab(cx - 0.82, plinthTop + 0.72, cz, 0.34, 0.52, QI, 0.5); // front clasp
    glintAt(cx - 0.4, bodyTop + 0.1, cz, 8, 0.75, 0, 0.5, 0, 0.28, 0.05);        // glow in the open mouth
    glintAt(cx - 1.3, plinthTop + 0.5, cz, 12, 0.8, 0, 0.8, 0, 0.28, 0.05);      // spill cascade
    glintAt(cx - 1.95, plinthTop + 0.05, cz, 10, 0.9, 0, 0.4, 0, 0.28, 0.045);   // spill pool
    for (let i = 0; i < 12; i++) coin(cx - 1.85 + rr(-0.7, 0.7), plinthTop + 0.03, cz + rr(-0.8, 0.8), rr(0.24, 0.34)); // coin pile in front
  }

  // Artifact 3 (66,-24,16): THE GREAT ANCHOR — standing upright on the
  // seabed east of the bow, half-buried by its flukes. Cut stone (mat 6 is
  // the only stretchable kit; ancient anchors were stone anyway): flat BEAM
  // shank, BEAM stock across the top, two angled BEAM arms at the base, a
  // glint ring at the crown and a sagging glint chain to the bow stem.
  {
    const ax = 66, az = 16;
    beam(ax, -24.0, az, 4.4, 0.6, qAxis(0, 0, 1, PI / 2), 0.5);        // shank: spans y -26.2..-21.8 (base buried)
    beam(ax, -22.3, az, 2.3, 0.42, qAxis(0, 1, 0, PI / 2), 0.55);      // stock, along z near the top
    beam(ax - 1.0, -25.8, az, 2.6, 0.5, qAxis(0, 0, 1, -0.62), 0.5);   // west fluke arm, tip rising
    beam(ax + 1.0, -25.8, az, 2.6, 0.5, qAxis(0, 0, 1, 0.62), 0.58);   // east fluke arm
    slab(ax - 1.9, -24.35, az + 1.3, 1.2, 0.5, qAxis(0, 1, 0, 0.7), 0.4); // rubble at the base
    slab(ax + 2.0, -24.4, az - 1.1, 1.4, 0.45, qAxis(0, 1, 0, 2.2), 0.6);
    slab(ax + 0.4, -24.45, az + 2.1, 1.0, 0.4, qAxis(0, 1, 0, 1.3), 0.33);
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU; glint(ax + cos(a) * 0.55, -21.45 + sin(a) * 0.55, az, 0, rnd(), rr(0.62, 0.76), rr(0.03, 0.05), 0); } // the ring, as a circle of glints
    for (let i = 0; i <= 9; i++) { const t = i / 9; glint(66 + (59.8 - 66) * t, -21.6 - sin(t * PI) * 1.1, 16 + (22.2 - 16) * t, 0, rnd(), rr(0.6, 0.75), rr(0.028, 0.045), 0); } // chain to the bow stem (58.4,-21.4,23.2), sagging
  }

  // --- BEDAH #2 dressing: cargo spill + wreck debris around the hull, so
  // the zone reads lived-in. Barrels are the barrel-profile lathe (mesh 4)
  // in wood; crates are wood BOX cubes; everything sits on gy() (the real
  // seabed) except the hull-rail colonisation, which uses surveyed points.
  rseed(23);
  const barrel = (x, z, tipped) => { const sc = rr(0.9, 1.05), q = tipped ? qMul(qAxis(0, 1, 0, rnd() * TAU), qAxis(1, 0, 0, 1.5)) : qAxis(0, 1, 0, rnd() * TAU); solid(4, x, gy(x, z) + (tipped ? 0.5 : -0.05), z, sc, q, 3, rnd(), 1, 0); };
  const crate = (x, z, sc) => solid(12, x, gy(x, z) + sc / 2 - 0.12, z, sc, qMul(qAxis(0, 1, 0, rnd() * TAU), qAxis(0, 0, 1, rr(-0.1, 0.1))), 3, rnd(), 1, 0);
  // west spill cluster (dipped side, by Artifact 1)
  barrel(49.6, 3.4, 0); barrel(50.9, 5.4, 0); barrel(48.7, 6.6, 1); barrel(51.6, 2.0, 1);
  crate(47.9, 4.8, 1.3); crate(50.3, 8.8, 1.1);
  glintAt(50, gy(50, 5) + 0.2, 5, 7, 1.8, 0, 0.8, 0, 0.28, 0.04); // gold dust over the west spill
  // stern-east cargo trail toward the debris field (71,-5)
  barrel(64.2, -4.2, 0); barrel(66.8, -6.2, 1); barrel(68.6, -3.6, 0);
  crate(63.2, -7.6, 1.25); crate(70.2, -5.4, 1.05);
  { // broken-open crate: tilted body + lid slab leaning off + coin/glint spill
    const bx = 67.2, bz = -9.2, bg = gy(bx, bz);
    solid(12, bx, bg + 0.5, bz, 1.25, qMul(qAxis(0, 1, 0, 0.5), qAxis(0, 0, 1, 0.18)), 3, rnd(), 1, 0);
    solid(12, bx + 1.15, bg + 0.5, bz + 0.6, 1.15, qMul(qAxis(0, 1, 0, 0.9), qAxis(0, 0, 1, 0.95)), 3, rnd(), 1, 0);
    for (let i = 0; i < 6; i++) coin(bx - 0.9 + rr(-0.5, 0.5), bg + 0.05, bz - 0.7 + rr(-0.6, 0.6), rr(0.24, 0.32));
    glintAt(bx - 0.4, bg + 0.25, bz - 0.3, 12, 1.0, 0, 0.7, 0, 0.28, 0.045);
  }
  glintAt(66, gy(66, -6) + 0.2, -6, 7, 1.8, 0, 0.8, 0.62, 0.78, 0.04); // cyan dust on the cargo trail
  // fallen mast: the tall tube lathe (mesh 5) in wood, laid diagonally on
  // the seabed east of the hull + its snapped base section standing nearby.
  // (The ship mesh already carries two standing masts; a thin spar is not
  // instanceable in this kit, so the spar is the tapered lathe tube.)
  solid(5, 71.5, gy(71.5, 6) + 0.75, 6, 3.4, qMul(qAxis(0, 1, 0, -0.5), qAxis(0, 0, 1, 1.35)), 3, rnd(), 1, 0);
  solid(5, 74.5, gy(74.5, 9.5) - 0.1, 9.5, 1.7, qMul(qAxis(0, 1, 0, 0.4), qAxis(1, 0, 0, 0.22)), 3, rnd(), 1, 0);
  // cannon: tapered tube barrel (mesh 5, dark mat 1) on a wood carriage
  // with two disc wheels, east of the bow section, pointing +x.
  solid(12, 68.5, gy(68.5, 10.5) + 0.4, 10.5, 1.15, QI, 3, 0.5, 1, 0);
  solid(5, 68.5, gy(68.5, 10.5) + 1.0, 10.5, 1.5, qAxis(0, 0, 1, -PI / 2), 1, 0.5, 1, 0);
  solid(13, 68.5, gy(68.5, 10.5) + 0.28, 10.5 - 0.72, 0.55, qAxis(1, 0, 0, PI / 2), 3, 0.5, 1, 0);
  solid(13, 68.5, gy(68.5, 10.5) + 0.28, 10.5 + 0.72, 0.55, qAxis(1, 0, 0, PI / 2), 3, 0.5, 1, 0);
  // coral/sponge colonisation ON the hull rails (surveyed gunwale points):
  // east rail rides high, west rail dips — coral on the east, sponges west.
  for (const cp of [[62.5, -17.9, -7.5], [64.6, -19.9, -0.7], [64.8, -21.1, 6.2], [64.4, -21.5, 13.2], [62.3, -21.3, 20.3]])
    solid(7 + (rnd() * 2 | 0), cp[0], cp[1] - 0.25, cp[2], rr(0.5, 0.85), qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(4, 53.9, -24.6, 5.9, 0.75, qAxis(0, 1, 0, rnd() * TAU), 4, rnd(), 1, 0);
  solid(4, 54.1, -24.9, 12.9, 0.65, qAxis(0, 1, 0, rnd() * TAU), 4, rnd(), 1, 0);
  // half-buried deck-plank slabs (wood BOX sunk deep) scattered by the hull
  for (const pp of [[56, -6], [61, 24], [70, 2], [49, -3], [73, -12]]) {
    const sc = rr(2.0, 2.6); solid(12, pp[0], gy(pp[0], pp[1]) - sc / 2 + 0.22, pp[1], sc, qAxis(0, 1, 0, rnd() * TAU), 3, rnd(), 1, 0);
  }
  // stern kelp dressing: two tube-sponge stands at the stern quarters
  // (a KELPZ stern zone is added to the zone list above as well)
  solid(9, 55.5, gy(55.5, -12.5) - 0.1, -12.5, 1.2, qAxis(0, 1, 0, rnd() * TAU), 4, rnd(), 1, 0);
  solid(9, 60, gy(60, -13.5) - 0.1, -13.5, 1.05, qAxis(0, 1, 0, rnd() * TAU), 4, rnd(), 1, 0);

  // --- Skills / The Observatory (POI 48,-36,70): crystal cluster on the centre
  // altar (mesa top -40.5) — the screenshot-2 spot, made unmissable, + cyan glints.
  solid(8, 48, -40.35, 70, 2.6, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(7, 46.8, -40.35, 68.9, 1.7, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(9, 49.3, -40.35, 71.2, 1.7, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  glintAt(48, -39.2, 70, 12, 1.6, 0.4, 2.0, 0.62, 0.78, 0.05);
  // RIXXS: a ring of 6 real COLUMNs (7-9 m) on plinths around the altar — the
  // mesa ring stays as the hill it stands on, but the columns are what makes
  // the Observatory read as a built structure. One capital (k=3) is lost.
  for (let k = 0; k < 6; k++) {
    const a = k / 6 * TAU + 0.26, cx = 48 + cos(a) * 7, cz = 70 + sin(a) * 7, fb = gy(cx, cz), h = [8.5, 7.5, 9, 7, 8, 7.8][k];
    slab(cx, fb + 0.25, cz, 1.9, 0.5, QI, rnd());
    pillar(cx, fb + 0.5, cz, 1.05, h, QI, rnd());
    if (k !== 3) slab(cx, fb + 0.5 + h + 0.24, cz, 1.8, 0.48, QI, rnd());
  }

  // --- Interests / Purple Grotto (POI 6,-31,84): bright coral cluster + magenta glints.
  solid(8, 6, gy(6, 84) + 0.15, 84, 2.2, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(7, 4.5, gy(4.5, 82.5) + 0.1, 82.5, 1.6, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(5, 7.6, gy(7.6, 85.5) + 0.05, 85.5, 1.25, qFromY(0, 1, 0), 4, rnd(), 1, 0);
  glintAt(6, gy(6, 84) + 0.2, 84, 10, 1.6, 0.3, 1.7, 0.84, 0.98, 0.045);

  // --- Contact / SIGNAL TOWER (POI 35,-41,-94) — REBUILT 2026-12-03 ("bedah
  // satu persatu" #1). The old design — a mesa spire at (10,-98) with a 3.4 m
  // housing on its top — was invisible in playtests: the cap sat ~33 m above
  // the swimmer, tiny and kelp-hidden, and Ariiq stood at the marker in a
  // kelp thicket asking "tower-nya mana??". Site survey (JS port of the
  // W_DENS density field): the basin floor here is -41.6..-44.9 (NOT -38);
  // the spire's top plateau is only ~15x10 m at y -5, so an on-spire tower
  // would breach the surface; the shelf between the spire and the (6,-88)
  // mound is a bumpy apron (relief >= 4.75 m over 9x9 m). So the beacon is
  // FREESTANDING on a plaza on the flat deep floor at (35,-94): gy = -44.8,
  // relief 1.2 m over the footprint, 25 m east of the spire (which stays as a
  // backdrop hill). Kelp is excluded by the NOKELP plaza + lane circles
  // above; the nearest vents ((6,-90), (8,-84), (9,-37,-92)) are 26+ m away,
  // so no bubbles cross the plaza. Height budget is set by the basin manta
  // (ellipse centre (0,-80), y -14 +- 2.5, half-span 5.2 m): a full vsManta
  // simulation incl. wing bank gives clearance >= 4.4 m (shaft), 1.07 m
  // (chamber, r 2.5), 0.47 m (crown slab, r 3.25) — but 0 m for anything
  // above the crown, so the tower tops out AT the crown slab: total height
  // 26.5 m, top y -18.3, crystal centre y -20.5. The glint beam (non-
  // physical) continues from the crystal to just under the surface. The FLY
  // spline passes 25+ m west at y -36..-38 — no conflict.
  const TX = 35, TZ = -94, TF = gy(TX, TZ); // TF ~ -44.8; everything hangs off the real floor
  // stepped plinth: 3 BOX tiers (slab y is the CENTRE), tops TF+1.3/+2.6/+3.9
  slab(TX, TF + 0.65, TZ, 15, 1.3, QI, 0.31);
  slab(TX, TF + 1.95, TZ, 11.5, 1.3, QI, 0.47);
  slab(TX, TF + 3.25, TZ, 8.6, 1.3, QI, 0.62);
  // 4 corner mini-columns on the first tier's exposed ring (two snapped — ruined)
  for (const [sx, sz, ch] of [[-1, -1, 2.8], [1, -1, 2.8], [1, 1, 1.5], [-1, 1, 2.1]]) {
    slab(TX + sx * 6.3, TF + 1.5, TZ + sz * 6.3, 1.5, 0.4, QI, rnd());
    pillar(TX + sx * 6.3, TF + 1.7, TZ + sz * 6.3, 0.8, ch, QI, rnd());
    slab(TX + sx * 6.3, TF + 1.7 + ch + 0.17, TZ + sz * 6.3, 1.4, 0.34, QI, rnd());
  }
  // shaft: 3 COLUMN tiers of decreasing diameter + BOX collar rings
  slab(TX, TF + 4.3, TZ, 5.6, 0.8, QI, 0.28);        // base collar, top TF+4.7
  pillar(TX, TF + 4.7, TZ, 3.1, 5.6, QI, 0.36);      // shaft A -> TF+10.3
  slab(TX, TF + 10.675, TZ, 4.9, 0.75, QI, 0.53);    // collar 1, top TF+11.05
  pillar(TX, TF + 11.05, TZ, 2.55, 5.4, QI, 0.44);   // shaft B -> TF+16.45
  slab(TX, TF + 16.8, TZ, 4.2, 0.7, QI, 0.58);       // collar 2, top TF+17.15
  pillar(TX, TF + 17.15, TZ, 2.0, 5.25, QI, 0.49);   // shaft C -> TF+22.4
  // beacon chamber: floor slab + 4 corner columns + crown slab
  slab(TX, TF + 22.7, TZ, 5.2, 0.6, QI, 0.66);       // chamber floor, top TF+23.0
  for (const [sx, sz] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) pillar(TX + sx * 1.55, TF + 23.0, TZ + sz * 1.55, 0.62, 2.9, QI, rnd());
  slab(TX, TF + 26.2, TZ, 4.6, 0.6, QI, 0.71);        // crown slab, top TF+26.5 = tower top (y ~ -18.3)
  // the crystal: a big coral cluster (mat 5) standing in the chamber + 2 satellites
  solid(7, TX, TF + 23.05, TZ, 2.2, qAxis(0, 1, 0, 0.7), 5, 0.62, 1, 0);
  solid(7, TX + 0.85, TF + 23.05, TZ - 0.5, 1.1, qAxis(0, 1, 0, 2.4), 5, 0.3, 1, 0);
  solid(8, TX - 0.8, TF + 23.05, TZ + 0.55, 1.0, qAxis(0, 1, 0, 1.5), 5, 0.85, 1, 0);
  // RIXXS BEACON PULSE: halo + core + shell are flag group 1 (blink together,
  // phase 0); the beam below is group 2 (pulse travels up it). See
  // rixxsBeaconPulse in shaders.js — period 2.8 s, smooth lighthouse pulse.
  glintAt(TX, TF + 24.3, TZ, 30, 2.4, -1.5, 1.5, 0.6, 0.78, 0.075, 1); // crystal halo (cyan)
  glintAt(TX, TF + 24.3, TZ, 6, 0.7, -0.5, 0.5, 0.62, 0.74, 0.11, 1);  // bright core
  glintAt(TX, TF + 24.3, TZ, 14, 3.4, -2.2, 2.2, 0.6, 0.78, 0.17, 1, 0.1); // soft outer shell: big dim glints on the same pulse, so the blink reads at 30-50 m
  // LIGHT BEAM: two staggered spirals of cyan glints from the crystal up
  // through the whole water column to just under the surface — the
  // findability device from Ariiq's reference (a vertical shaft of light).
  for (let y = TF + 25.2, k = 0; y < -1.6; y += 1.35, k++) {
    const a1 = k * 2.4, a2 = a1 + PI;
    glint(TX + cos(a1) * 0.55, y, TZ + sin(a1) * 0.55, 0, rnd(), rr(0.62, 0.76), rr(0.05, 0.085), 2); // RIXXS BEACON PULSE group 2
    glint(TX + cos(a2) * 0.55, y + 0.65, TZ + sin(a2) * 0.55, 0, rnd(), rr(0.62, 0.76), rr(0.05, 0.085), 2);
    if (k % 2 === 0) glint(TX, y + 0.3, TZ, 0, rnd(), rr(0.64, 0.74), 0.1, 2); // bright core dots
  }
  // ruined plaza dressing — all S/E/W of the tower, clear of the NW approach
  // lane from POSE 4 (10,-62). Broken columns stand on their own gy().
  pillar(27.5, gy(27.5, -103.5), -103.5, 1.15, 4.6, QI, 0.4);
  pillar(43, gy(43, -102), -102, 1.3, 6.4, QI, 0.55);
  pillar(44.5, gy(44.5, -88), -88, 1.05, 3.4, QI, 0.33);
  pillar(38.5, gy(38.5, -104.5), -104.5, 1.2, 5.2, QI, 0.61);
  pillar(33, gy(33, -102) + 0.55, -102, 1.1, 6.0, qAxis(0, 0, 1, PI / 2), 0.47); // fallen column, lying toward -X
  beam(35, gy(35, -104.8) + 0.3, -104.8, 4.4, 0.6, QI, 0.5);   // stair fragments climbing
  beam(35, gy(35, -103.2) + 0.6, -103.2, 4.4, 0.6, QI, 0.57);  // toward the plinth from the south
  for (const [rx, rz, rs] of [[26, -88, 1.6], [45, -97, 2.1], [29, -107, 1.3], [41, -108, 1.8], [24.5, -99, 1.1], [47, -91, 0.9]])
    slab(rx, gy(rx, rz) + rs * 0.22, rz, rs, rs * 0.62, qAxis(0, 1, 0, rnd() * TAU), rnd()); // cut-stone rubble

  // --- Secret / Hidden Arch (POI -40,-41,44): a small crystal tucked under the arch.
  solid(8, -38.5, gy(-38.5, 42.5) + 0.1, 42.5, 1.5, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  glintAt(-38.5, gy(-38.5, 42.5) + 0.2, 42.5, 8, 1.2, 0.3, 1.5, 0.84, 0.98, 0.04);

  // --- Sponge Garden notes (POI -60,-31,8): an oversized sponge cluster (ambient
  // sponges are sc 0.35-0.9; these are 1.3-1.9) + one coral accent + green glints.
  // Placed ~5 m WNW of the anchor: the scripted FLY camera passes through
  // (-60, -38, 10) itself, so the cluster must not sit on the anchor point.
  solid(5, -64.5, gy(-64.5, 11) + 0.05, 11, 1.9, qFromY(0, 1, 0), 4, rnd(), 1, 0);
  solid(4, -63, gy(-63, 12.8) + 0.05, 12.8, 1.45, qFromY(0, 1, 0), 4, rnd(), 1, 0);
  solid(6, -66, gy(-66, 9.8) + 0.05, 9.8, 1.35, qFromY(0, 1, 0), 4, rnd(), 1, 0);
  solid(7, -63.8, gy(-63.8, 9.2) + 0.05, 9.2, 1.15, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  glintAt(-64.5, gy(-64.5, 11) + 0.2, 11, 8, 1.5, 0.3, 1.4, 0.35, 0.55, 0.04);

  // --- Whale Ribcage (POI 67,-37,-58): a big pale skull rock at the east (head) end
  // of the rib row + a jaw rock, with gold glints where the eyes would be.
  solid(0, 83, gy(83, -58) + 0.9, -58, 3.0, qMul(qAxis(0, 1, 0, 2.2), qAxis(1, 0, 0, 0.25)), 2, 0.3, 0.5, 0);
  solid(2, 85.6, gy(85.6, -56.2) + 0.3, -56.2, 1.7, qRand(), 2, 0.55, 0.6, 0);
  glintAt(83, gy(83, -58) + 0.6, -58, 8, 1.8, 0.6, 2.2, 0, 0.28, 0.045);

  // --- Sunken Treasure (POI 88,-31,-28): the chest already exists above — this is a
  // fountain of extra gold glints rising off it, so it reads as treasure from afar.
  glintAt(88, gy(88, -28) + 0.5, -28, 16, 1.2, 0.4, 3.2, 0, 0.28, 0.05);

  // --- Heart of the Grotto (POI 6,-34,104): the crystal cluster already exists
  // above — extra, larger magenta glints so the heart visibly glows.
  glintAt(6, gy(6, 104) + 0.3, 104, 10, 1.6, 0.4, 2.2, 0.84, 0.98, 0.05);

  // ==========================================================================
  // RIXXS: the SUNKEN TEMPLE complex (Ancient Ruins zone; since the
  // 2026-12-03 playtest fix it is also POI #15 'Sunken Temple', anchored at
  // the dais below — the About POI/tablet stays at the fluke). Built from
  // Ariiq's classical-ruins references. FIRST VERSION (removed): point-mesa
  // columns + "flattened" chunk stairs — mesas are terrain and the ts field
  // never flattened the chunks, so the whole complex read as natural rock.
  // THIS VERSION uses the real architecture meshes (12 BOX / 13 COLUMN /
  // 14 BEAM, mat 6 cut stone): a BEAM staircase up to a BOX platform, two
  // standing COLUMNs with plinths/capitals and a partial BEAM lintel, a
  // fallen COLUMN across the steps, BOX balustrade blocks, and a 5-column
  // colonnade (below, after the dressing) lining the approach.
  // The complex sits on the canyon floor ~28 m south of the About POI, inside
  // the big canyon CLEARS corridor: verified flat, OUTSIDE the spawn->fluke
  // sightline (nearest primitive ~19 m from that segment) and clear of the
  // FLY spline (see README-RIXXS.md). Layout: colonnade (x -16.5, z -19..-39)
  // lines the approach path (x ~-10.5); the staircase climbs south from
  // z -41 to a raised platform at z -50..-61; the Fallen Guardian stands east
  // of the platform.
  // ==========================================================================
  rseed(17);
  const tBase = gy(-10.5, -46); // canyon floor under the complex
  // A) the staircase: 7 BEAM steps (6 m wide, 1.5 m deep, 0.55 m rise each)
  // climbing southward, then the BOX platform (top = tBase + 4.95)
  for (let i = 0; i < 7; i++) beam(-10.5 + (i % 2 ? 0.12 : -0.12), tBase + 0.275 + i * 0.55, -41.2 - i * 1.45, 6, 0.55, qAxis(0, 1, 0, rr(-0.02, 0.02)), rnd());
  const tPlat = tBase + 4.95; // platform top surface
  slab(-10.5, tBase + 4.4, -55.5, 11, 1.1, qAxis(0, 1, 0, 0.02), 0.42);
  // two standing COLUMNs (10.5 m) on the platform, with plinths + capitals,
  // and a partial BEAM lintel spanning them (its broken-off end lies on the dais)
  for (const cx of [-14, -7]) {
    slab(cx, tPlat + 0.28, -55.5, 2.3, 0.55, QI, rnd());
    pillar(cx, tPlat + 0.55, -55.5, 1.15, 10.5, QI, rnd());
    slab(cx, tPlat + 11.31, -55.5, 2.1, 0.52, QI, rnd());
  }
  beam(-11.8, tPlat + 12.12, -55.5, 9.5, 1.1, qAxis(0, 1, 0, 0.015), 0.4); // the lintel (overhangs west, stops short east = broken)
  beam(-5.4, tPlat + 0.35, -52, 4.6, 0.7, qMul(qAxis(0, 1, 0, 0.5), qAxis(1, 0, 0, 0.06)), rnd()); // its broken-off end on the dais
  // a FALLEN column lying diagonally across the lower steps (ref 1)
  pillar(-6.2, tBase + 0.9, -42.6, 1.0, 6.5, qMul(qAxis(0, 1, 0, 0.35), qAxis(0, 0, 1, 1.45)), 0.45);
  // balustrade rows: small BOX blocks along both stair edges, two knocked missing
  for (let i = 0; i < 7; i++) for (const sx of [-1, 1]) {
    if ((sx < 0 && i === 5) || (sx > 0 && i === 2)) continue; // ruin gaps
    slab(-10.5 + sx * 3.45, tBase + 0.95 + i * 0.55, -41.2 - i * 1.45, 0.72, 0.8, qAxis(0, 1, 0, rr(-0.15, 0.15)), rnd());
  }
  // gold glints scattered along the steps
  for (let i = 0; i < 7; i++) glintAt(-10.5, tBase + 0.8 + i * 0.55, -41.2 - i * 1.45, 2, 1.6, 0.2, 0.8, 0, 0.28, 0.04);
  // coral + sponge dressing at the colonnade bases and stair sides
  for (const cz of [-19, -24, -29, -34, -39]) {
    solid(7 + (rnd() * 3 | 0), -16.5 + rr(-2.2, 2.2), gy(-16.5, cz) + 0.1, cz + rr(-1.2, 1.2), rr(1.1, 1.6), qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
    solid(5, -14.6, gy(-14.6, cz + 2) + 0.05, cz + 2, rr(0.7, 1.1), qFromY(0, 1, 0), 4, rnd(), 1, 0);
  }
  for (let i = 0; i < 6; i++) solid(7 + (rnd() * 3 | 0), -10.5 + (i % 2 ? 4.6 : -4.6), gy(-10.5, -40 - i * 2) + 0.1, -40 - i * 2, rr(0.9, 1.4), qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  // D) the FALLEN GUARDIAN (ref 2): a pedestal of 3 stacked BOX slabs, EMPTY
  // on top — its statue (a pale BEAM) lies toppled and broken at the base.
  // A fallen statue in front of its own pedestal reads honestly as a ruin.
  slab(-3.2, tBase + 0.5, -48, 4.4, 1.0, qAxis(0, 1, 0, 0.03), rnd());
  slab(-3.2, tBase + 1.45, -48, 3.6, 0.9, qAxis(0, 1, 0, -0.02), rnd());
  slab(-3.2, tBase + 2.3, -48, 2.8, 0.8, qAxis(0, 1, 0, 0.04), rnd());
  beam(-3.0, tBase + 0.5, -44.4, 5.2, 1.0, qMul(qAxis(0, 1, 0, 0.4), qAxis(1, 0, 0, 0.08)), 0.35); // the toppled statue, lying flat
  slab(-0.9, tBase + 0.35, -43.4, 1.4, 0.7, qRand(), 0.5); // its broken-off piece
  glintAt(-3.2, tBase + 0.3, -48, 8, 2.2, 0.3, 2.6, 0, 0.28, 0.045);

  // B) the COLONNADE (ref 3): 5 real COLUMNs on plinths lining the approach
  // path at x -16.5 — same positions and top heights as the removed mesas,
  // the middle one snapped at ~5 m (no capital). Coral dressing at their
  // bases is in the loops above.
  for (const [cz, top] of [[-19, -32.5], [-24, -33], [-29, -39.5], [-34, -32], [-39, -33.5]]) {
    const fb = gy(-16.5, cz);
    slab(-16.5, fb + 0.3, cz, 2.1, 0.6, QI, rnd());
    pillar(-16.5, fb + 0.6, cz, 1.2, top - fb - 0.6, QI, rnd());
    if (top > -35) slab(-16.5, top + 0.26, cz, 2.0, 0.52, QI, rnd()); // capital
  }

  // ==========================================================================
  // RIXXS: the POSEIDON GATE (ref 4) on the grotto approach path at (0, 50):
  // two real COLUMNs (11 m) on plinths + capitals + one BEAM lintel across
  // the top + a crest of gold glints where the reference has a trident (no
  // trident geometry exists — the glint crest is the signature). FIRST
  // VERSION (removed) used mesa pillars + chunk slabs and read as rock.
  // The reference's ajar doors are deliberately omitted: they would narrow
  // the swim-through. Opening: ~10.1 m wide (column inner faces x +-5.07) x
  // ~12.3 m tall (floor to lintel underside); the FLY spline threads it at
  // y ~-40 (see README). Two low BEAM steps lead up to it from the north.
  // ==========================================================================
  rseed(18);
  const gGate = gy(0, 50);
  beam(0, gGate + 0.25, 43.6, 5.4, 0.5, qAxis(0, 1, 0, 0.04), rnd()); // approach steps
  beam(0, gGate + 0.6, 45.6, 5.4, 0.5, qAxis(0, 1, 0, -0.03), rnd());
  for (const sx of [-1, 1]) {
    slab(sx * 5.8, gGate + 0.35, 50, 2.4, 0.7, QI, rnd());            // plinth
    pillar(sx * 5.8, gGate + 0.7, 50, 1.3, 11, QI, rnd());           // pillar (11 m)
    slab(sx * 5.8, gGate + 12.0, 50, 2.2, 0.6, QI, rnd());           // capital
  }
  beam(0, gGate + 12.9, 50, 14.5, 1.2, qAxis(0, 1, 0, 0.02), 0.4);   // the lintel
  for (let i = 0; i < 12; i++) glint(-5 + i * 10 / 11, gGate + 14.4 + (i === 5 || i === 6 ? 0.7 : 0), 50, 0, rnd(), rnd() * 0.28, rr(0.03, 0.055), 0); // gold crest on the lintel top (centre pair raised = the trident's nod)
  solid(8, 7.6, gy(7.6, 53) + 0.1, 53, 1.5, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);
  solid(7, -7.8, gy(-7.8, 47) + 0.1, 47, 1.4, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0);

  // ==========================================================================
  // RIXXS EXPANSION — filling the empty regions (Ariiq: "expand lagi area
  // ocean-nya, buat sebagus dan seindah mungkin"). Emptiest sectors from the
  // world data: far NE past the Observatory, west flats past the Sponge
  // Garden, deep south past the Signal Tower, far east past the Treasure.
  // ==========================================================================
  // 1) JELLYFISH DRIFT (POI, far NE open water). The engine has NO jellyfish
  // system. FIRST ATTEMPT FAILED (playtest 2026-12-03): bells were mesh 9
  // flipped upside-down — but mesh 9 (meshTubes) is a CLUSTER OF NINE leaning
  // tubes in a single instance, so inverted it read as pairs of trousers /
  // legs floating in the kelp. REDESIGN: each bell is now ONE boulder mesh
  // (0-3, a single continuous icosphere dome) squashed flat (ts 0.55) with
  // the floating-boulder bob — a silhouette that cannot read as legs — and
  // the jellyfish read is carried by TENTACLES: 4-5 vertical strings of
  // small cyan glints hanging 2-4 m under every bell. Fewer, bigger, wider
  // spaced than the failed version: 11 bells over the same drift arc.
  rseed(19);
  for (let i = 0; i < 11; i++) {
    const t = i / 10, bx = 78 + 34 * t + Math.sin(t * PI) * 6, bz = 92 + 26 * t, by = -23 - 5 * Math.sin(t * PI * 0.7) + rr(-1.5, 1.5);
    const sc = i === 5 ? 1.5 : rr(0.85, 1.3); // bell radius ~0.85-1.5 m -> 1.7-3 m wide dome
    solid(i % 4, bx, by, bz, sc, qMul(qAxis(0, 1, 0, rnd() * TAU), qAxis(1, 0, 0, rr(-0.15, 0.15))), 5, rnd(), 0.55, rr(0.15, 0.35)); // the dome bell (bob = floating-boulder bob)
    // tentacles: strings of cyan glints descending from the bell rim + centre
    const nStr = 4 + (i % 2), tLen = rr(2.2, 3.8);
    for (let s = 0; s < nStr; s++) {
      const a = s / nStr * TAU + rnd() * 0.6, ro = s === 0 ? 0 : sc * rr(0.35, 0.55), sx = bx + Math.cos(a) * ro, sz = bz + Math.sin(a) * ro, sl = tLen * rr(0.75, 1);
      const nG = 5 + (sl / 0.55 | 0);
      for (let gI = 0; gI <= nG; gI++) glint(sx + rr(-0.12, 0.12), by - sc * 0.35 - sl * gI / nG, sz + rr(-0.12, 0.12), 0, rnd(), 0.62 + rnd() * 0.16, rr(0.03, 0.055), 0);
    }
  }
  for (let i = 0; i < 110; i++) glint(rr(74, 116), rr(-30, -16), rr(88, 122), 0, rnd(), 0.62 + rnd() * 0.16, rr(0.02, 0.045), 0); // cyan plankton
  glintAt(95, -24, 105, 14, 2.4, 0.4, 2.4, 0.62, 0.78, 0.05); // a glint halo at the POI anchor bell
  // 2) RAINBOW REEF (new POI, west flats): a hand-laid ring of multi-material
  // coral on top of the dense ZS/HOT/garden dressing added above — every
  // coral mesh (7/8/9) and both dressing materials, with mixed-hue glints.
  rseed(20);
  for (let i = 0; i < 14; i++) {
    const a = i / 14 * TAU, rx2 = -88 + Math.cos(a) * rr(5.5, 9), rz2 = 28 + Math.sin(a) * rr(5.5, 9);
    solid(7 + (i % 3), rx2, gy(rx2, rz2) + 0.12, rz2, rr(1.2, 2.2), qAxis(0, 1, 0, rnd() * TAU), i % 4 === 3 ? 4 : 5, rnd(), 1, 0);
  }
  solid(8, -88, gy(-88, 28) + 0.15, 28, 2.4, qAxis(0, 1, 0, rnd() * TAU), 5, rnd(), 1, 0); // centrepiece
  glintAt(-88, gy(-88, 28) + 0.3, 28, 8, 3, 0.3, 1.8, 0.02, 0.25, 0.045);   // gold
  glintAt(-88, gy(-88, 28) + 0.3, 28, 8, 3, 0.3, 1.8, 0.62, 0.78, 0.045);   // cyan
  glintAt(-88, gy(-88, 28) + 0.3, 28, 8, 3, 0.3, 1.8, 0.84, 0.98, 0.045);   // magenta
  // 3) VENT FIELD dressing (chimneys + bubble vents are in MESAS / VENTS):
  // warm gold glint columns rising off each chimney + dark rock rubble.
  rseed(21);
  for (const v of [[20, -125], [35, -117], [28, -136], [12, -116]]) {
    glintAt(v[0], gy(v[0], v[1]) + 1, v[1], 10, 1.2, 0.5, 9, 0.02, 0.22, 0.04);
    for (let i = 0; i < 5; i++) { const a = rnd() * TAU, rd = rr(2.5, 5); solid(rnd() * 4 | 0, v[0] + Math.cos(a) * rd, gy(v[0] + Math.cos(a) * rd, v[1] + Math.sin(a) * rd) + 0.2, v[1] + Math.sin(a) * rd, rr(0.9, 2.2), qRand(), 1, rnd(), 1, 0); }
  }
  // 6) GLINT TRAILS — sparse, low breadcrumb lines (wayfinding + beauty).
  // Deliberately OFFSET from sightline centres: the fluke approach trails run
  // +-4.5 m to the sides of the spawn->fluke axis, never across the view.
  rseed(22);
  const trail = (x0, z0, x1, z1, step, hue0, hue1) => {
    const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / step));
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t + rr(-0.5, 0.5), z = z0 + (z1 - z0) * t + rr(-0.5, 0.5); glint(x, gy(x, z) + 0.35, z, 0, rnd(), hue0 + rnd() * (hue1 - hue0), rr(0.018, 0.035), 0); }
  };
  trail(12.7, 3.4, -2.3, -7.6, 3, 0, 0.28);   // spawn -> fluke, east side
  trail(7.3, 10.6, -7.7, -0.4, 3, 0, 0.28);   // spawn -> fluke, west side
  trail(68, -17, 87, -27.5, 2.8, 0, 0.28);    // ship bow -> Sunken Treasure
  // Arch Garden glints (the arches themselves are in ARCHES)
  glintAt(-75, gy(-75, -55) + 0.4, -55, 8, 3, 0.3, 2.5, 0.62, 0.78, 0.04);
  glintAt(-88, gy(-88, -68) + 0.4, -68, 6, 2.5, 0.3, 2, 0.62, 0.78, 0.04);
  glintAt(-63, gy(-63, -74) + 0.4, -74, 6, 2.5, 0.3, 2, 0.84, 0.98, 0.04);
  // WAYFINDING TRAILS v2 (playtest fix 2026-12-03): the low sparse trails
  // above were too subtle to follow — Ariiq found only 1 of the new areas.
  // These run at SWIM HEIGHT (~2.2 m above the seabed), spacing ~4.5 m,
  // with larger glints, as continuous dotted light-lines between landmarks.
  const trailH = (x0, z0, x1, z1, hue0, hue1) => {
    const n = Math.max(2, Math.round(Math.hypot(x1 - x0, z1 - z0) / 4.5));
    for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t + rr(-0.4, 0.4), z = z0 + (z1 - z0) * t + rr(-0.4, 0.4); glint(x, gy(x, z) + 2.2, z, 0, rnd(), hue0 + rnd() * (hue1 - hue0), rr(0.035, 0.06), 0); }
  };
  trailH(-9, -14, -10.5, -39, 0, 0.28);        // Ancient Ruins -> Sunken Temple (gold)
  trailH(48, -2, -20, 14, 0.84, 0.98);         // Sunken Ship -> Rainbow Reef, leg 1 (magenta)
  trailH(-20, 14, -86, 26, 0.84, 0.98);        // Sunken Ship -> Rainbow Reef, leg 2 (magenta)
  trailH(67, -58, 45, -95, 0, 0.25);           // Whale Ribcage -> Vent Field, leg 1 (warm gold)
  trailH(45, -95, 24, -124, 0, 0.25);          // Whale Ribcage -> Vent Field, leg 2 (warm gold)
  trailH(-60, 8, -70, -25, 0.62, 0.78);        // Sponge Garden -> Arch Garden, leg 1 (cyan)
  trailH(-70, -25, -75, -55, 0.62, 0.78);      // Sponge Garden -> Arch Garden, leg 2 (cyan)
  trailH(48, 70, 72, 88, 0.62, 0.78);          // Observatory -> Jellyfish Drift, leg 1 (cyan)
  trailH(72, 88, 95, 103, 0.62, 0.78);         // Observatory -> Jellyfish Drift, leg 2 (cyan)
  trailH(14, -68, 27, -85, 0.62, 0.78);        // POSE 4 viewpoint -> Signal Tower plaza (cyan)
  trailH(-10.5, -50.5, -5, -56, 0.62, 0.78);   // Sunken Temple -> Signal Tower plaza, leg 1 (cyan, lit corridor through the cleared SW lane)
  trailH(-5, -56, 0, -62, 0.62, 0.78);         // Sunken Temple -> Signal Tower plaza, leg 2 (cyan)
  trailH(0, -62, 10, -72, 0.62, 0.78);         // Sunken Temple -> Signal Tower plaza, leg 3 (cyan)
  trailH(10, -72, 20, -82, 0.62, 0.78);        // Sunken Temple -> Signal Tower plaza, leg 4 (cyan)
  trailH(20, -82, 27, -85, 0.62, 0.78);        // Sunken Temple -> Signal Tower plaza, leg 5 (cyan; joins the POSE 4 trail at the plaza edge)
  // DESTINATION CONSTELLATIONS: a ring of glints at the centre of the two
  // dressing-only destinations, so arriving feels like arriving somewhere.
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; glint(24 + Math.cos(a) * 6, gy(24 + Math.cos(a) * 6, -126 + Math.sin(a) * 6) + 2.5, -126 + Math.sin(a) * 6, 0, rnd(), 0.02 + rnd() * 0.2, rr(0.04, 0.065), 0); } // Vent Field heart ring (gold)
  for (let i = 0; i < 14; i++) { const a = i / 14 * TAU; glint(-75 + Math.cos(a) * 7, gy(-75 + Math.cos(a) * 7, -64 + Math.sin(a) * 7) + 3, -64 + Math.sin(a) * 7, 0, rnd(), 0.62 + rnd() * 0.16, rr(0.04, 0.065), 0); } // Arch Garden heart ring (cyan)

  // --- bubbles
  const VENTS = [[4, -44, -3], [4.5, -44, -3.5], [-1, -44, 2], [2, -44, -1], [5.5, -44, -7], [3, -44, -9], [6, -44, -90], [8, -44, -84], [4, -44, -93], [-9, -44, 3], [5, -35, -86], [9, -37, -92], [40, -44, 20], [-56, -44, 12], [10, -44, 80], [-2, -44, 30], [0, -44, -30], [12, -44, 2], [6, -44, -2], [46, -44, 30], [-20, -44, -103], [-52, -44, -12], [4, -44, 70], [9, -44, -74], [4, -44, -78], [14, -44, 26], [26, -44, 40], [-45, -44, -64], [-55, -44, -40], [-58, -44, 22], [-40, -44, 40], [-14, -44, 45], [-1, -44, -9], [-7, -44, -6],
    // RIXXS expansion: bubble plumes rising off the deep-south vent field chimneys
    [20, -44, -125], [35, -44, -117], [28, -44, -136], [12, -44, -116]];
  rseed(13);
  for (const s of spots) if (rnd() < 0.28) VENTS.push(s);
  for (const v of VENTS) {
    const n = 90 + rnd() * 70 | 0, y0 = v[1] === -44 ? gy(v[0], v[2]) : v[1];
    for (let i = 0; i < n; i++) {
      const sz = rnd() < 0.24 ? rr(0.1, 0.3) : rr(0.025, 0.08);
      bubbles.push(v[0] + rr(-0.3, 0.3), y0, v[2] + rr(-0.3, 0.3), sz, rnd(), rr(1.1, 2.4) * (0.6 + sz * 3), -y0 - 0.2, rr(0.05, 0.16));
    }
  }

  // --- pack leaves (36 bytes: 8 floats + 4 unorm8), sorted by culling cell
  const pack = (L, step = 1, wm = 1) => {
    let n = 0; const start = new Uint32Array(nCells + 1);
    for (let c = 0; c < nCells; c++) { start[c] = n; n += Math.ceil(L[c].length / 12 / step); }
    start[nCells] = n;
    const buf = new ArrayBuffer(n * 36), f = new Float32Array(buf), u8 = new Uint8Array(buf), lo = new Float32Array(nCells).fill(1e9), hi = new Float32Array(nCells).fill(-1e9);
    let k = 0;
    for (let c = 0; c < nCells; c++) { const a = L[c]; for (let i = 0; i < a.length; i += 12 * step, k++) {
      for (let j = 0; j < 8; j++) f[k * 9 + j] = a[i + j];
      f[k * 9 + 6] *= wm;
      u8[k * 36 + 32] = a[i + 8]; u8[k * 36 + 33] = a[i + 9] * 255; u8[k * 36 + 34] = a[i + 10] * 255; u8[k * 36 + 35] = a[i + 11] * 255;
      const y = a[i + 1], l = a[i + 3]; if (y - l < lo[c]) lo[c] = y - l; if (y + l > hi[c]) hi[c] = y + l;
    } }
    return { buf, n, start, lo, hi };
  };

  // --- half-res volume: r = openness, g = skylight
  const hx = NX / 2, hy = NY / 2, hz = NZ / 2, volD = new Uint8Array(hx * hy * hz * 2);
  let Lp = new Float32Array(hx * hz).fill(1), Ln = new Float32Array(hx * hz), tmp = new Float32Array(hx * hz);
  for (let y = hy - 1; y >= 0; y--) {
    for (let z = 0; z < hz; z++) for (let x = 0; x < hx; x++) { const i = x + hx * z; tmp[i] = (Lp[x > 0 ? i - 1 : i] + 2 * Lp[i] + Lp[x < hx - 1 ? i + 1 : i]) * 0.25; }
    for (let z = 0; z < hz; z++) for (let x = 0; x < hx; x++) {
      const i = x + hx * z, b = (tmp[z > 0 ? i - hx : i] + 2 * tmp[i] + tmp[z < hz - 1 ? i + hx : i]) * 0.25;
      const g0 = gi(x * 2, y * 2, z * 2);
      const d = (D[g0] + D[g0 + 1] + D[g0 + NX] + D[g0 + NX + 1] + D[g0 + NX * NY] + D[g0 + NX * NY + 1] + D[g0 + NX * NY + NX] + D[g0 + NX * NY + NX + 1]) * 0.125;
      const o = x + hx * (y + hy * z);
      const l = b * clamp(0.5 - d / 1.5, 0, 1) * (1 - min(kelpAbs[o], 0.5));
      Ln[i] = l;
      volD[o * 2] = clamp(0.5 - d / 12, 0, 1) * 255; volD[o * 2 + 1] = min(1, b) * 255;
    }
    const t = Lp; Lp = Ln; Ln = t;
  }

  // --- ground map: r magenta cover, b purple zone, a sand
  const gm = new Uint8Array(512 * 512 * 4);
  for (let j = 0; j < 512; j++) for (let i = 0; i < 512; i++) {
    const x = (i + 0.5) / 512 * 384 - 192, z = (j + 0.5) / 512 * 384 - 192, o = (i + 512 * j) * 4;
    gm[o] = magAt(x, z) * 255; gm[o + 2] = zoneP(x, z) * 255; gm[o + 3] = sstep(0.42, 0.6, fbm(x * 0.04, 3, z * 0.04, 3)) * 255;
  }

  // --- fish schools + mantas
  const fish = [];
  rseed(14);
  const SCH = [[-2, -36, -10, 15, 520, 0.3, 1, 0.945], [8, -30, -70, 22, 420, 0.32, -1], [48, -30, 14, 18, 360, 0.3, 1], [-58, -30, -8, 11, 420, 0.28, -1, 0.3], [8, -36, 84, 16, 320, 0.28, 1],
    [-90, -28, -70, 25, 300, 0.3, 1], [95, -30, 70, 25, 300, 0.3, -1], [0, -22, 20, 30, 380, 0.34, -1], [-30, -30, -100, 18, 300, 0.3, 1], [16, -36, 30, 12, 300, 0.3, 1], [-48, -34, -58, 12, 300, 0.3, -1], [-45, -35, 38, 14, 320, 0.3, 1],
    [67, -33, -58, 10, 260, 0.3, 1], // RIXXS: a school circling over the whale ribcage
    [-88, -30, 28, 12, 300, 0.3, 1]]; // RIXXS expansion: a school circling Rainbow Reef
  for (const s of SCH) { const ss = s[7] === undefined ? rnd() : s[7]; for (let i = 0; i < s[4]; i++) fish.push(s[0], s[1], s[2], s[3], rnd(), s[6] * 1.9 / s[3], s[5], ss); }
  const mantas = [];
  for (const m of [[1, -28, 3.5, 14, 3.012, 0.085, 3.6, 0.1], [49, -31, 24.5, 5, 0.029, -0.08, 3.7, 0.4], [0, -14, -80, 34, 0.3, 0.06, 5.2, 0.7], [-50, -18, 20, 26, 5, -0.075, 3.8, 0.55], [10, -16, 86, 26, 2.2, 0.07, 4.4, 0.85], [20, -11, -20, 46, 4.2, -0.045, 5.6, 0.25],
    [48, -23, 70, 20, 1.2, 0.06, 4.2, 0.5], // RIXXS: a manta circling high over the Observatory
    [115, -22, -15, 18, 1.2, 0.06, 4.4, 0.5]]) mantas.push(...m); // RIXXS expansion: a manta circling the far-east kelp grove

  // --- drifting particles
  const snow = new Float32Array(9000 * 4);
  for (let i = 0; i < snow.length; i++) snow[i] = rnd();

  const sol = { data: [], ranges: [] }; let si = 0;
  for (let m = 0; m < 15; m++) { const a = solids[m] || []; sol.ranges.push([si, a.length / 12]); si += a.length / 12; for (let i = 0; i < a.length; i++) sol.data.push(a[i]); } // RIXXS: 15 = 12 original + BOX 12, COLUMN 13, BEAM 14
  const packC = (L) => {
    let n = 0; const start = new Uint32Array(nCells + 1);
    for (let c = 0; c < nCells; c++) { start[c] = n; n += L[c].length / 12; }
    start[nCells] = n;
    const data = new Float32Array(n * 12), lo = new Float32Array(nCells).fill(1e9), hi = new Float32Array(nCells).fill(-1e9);
    let k = 0;
    for (let c = 0; c < nCells; c++) { const a = L[c]; for (let i = 0; i < a.length; i += 12) { for (let j = 0; j < 12; j++) data[k++] = a[i + j]; lo[c] = min(lo[c], a[i + 1] - 3); hi[c] = max(hi[c], a[i + 1] + 3); } }
    return { data, n, start, lo, hi };
  };
  return { gy, glints: new Float32Array(glints), chunks: chunks.map(packC), props: props.map(packC), big: pack(big), bigF: pack(big, 2, 1.5), small: pack(small), solids: { data: new Float32Array(sol.data), ranges: sol.ranges }, bubbles: new Float32Array(bubbles), volD, gm, fish: new Float32Array(fish), mantas: new Float32Array(mantas), snow };
}
const fract = (x) => x - floor(x);

// ---------------------------------------------------------------- procedural meshes
function meshChunk(sd, sub = 2, det = sub > 2) {
  if (LV > 1 && sub > 1) sub--; // Low: a quarter of the triangles
  rseed(100 + sd);
  const pl = []; for (let i = 0; i < 4; i++) { const q = qRand(); pl.push([q[0], q[1], q[2], rr(0.8, 0.98)]); const l = hypot(q[0], q[1], q[2]) || 1; pl[i][0] /= l; pl[i][1] /= l; pl[i][2] /= l; }
  return icosphere(sub, (x, y, z) => {
    let r = 1 + (fbm(x * 1.6 + sd, y * 1.6, z * 1.6, 2) - 0.5) * 0.9 + (det ? (fbm(x * 4 + sd, y * 4, z * 4, 2) - 0.5) * 0.25 : 0);
    let px = x * r, py = y * r * 0.8, pz = z * r;
    for (const p of pl) { const d = px * p[0] + py * p[1] + pz * p[2] - p[3]; if (d > 0) { px -= p[0] * d; py -= p[1] * d; pz -= p[2] * d; } }
    return [px, py, pz];
  });
}
function meshLathe(prof, seg, lump, ribs = 0) {
  const m = new Mesh(), rings = [];
  for (const [r, h, ao] of prof) { const ring = []; for (let s = 0; s < seg; s++) { const a = s / seg * TAU, rl = r * (1 + lump * (fbm(cos(a) * 1.5 + h * 2, h * 3, sin(a) * 1.5, 2) - 0.5) + 0.07 * cos(ribs * a + h * 1.5)); ring.push(m.v(cos(a) * rl, h, sin(a) * rl, ao)); } rings.push(ring); }
  for (let k = 0; k < rings.length - 1; k++) for (let s = 0; s < seg; s++) { const s2 = (s + 1) % seg; m.quad(rings[k][s], rings[k + 1][s], rings[k + 1][s2], rings[k][s2]); }
  return m;
}
function meshCoral(fan, lo = LV > 1) {
  rseed(200 + fan);
  const m = new Mesh();
  const nrm = (v) => { const l = hypot(...v) || 1; return v.map((c) => c / l); };
  const br = (p, d, r, len, depth) => {
    const pts = [p]; let q = p;
    for (let i = 0; i < 3; i++) { d = nrm([d[0] + rr(-0.3, 0.3), d[1] + rr(-0.1, 0.3), d[2] + (fan ? rr(-0.05, 0.05) : rr(-0.3, 0.3))]); q = [q[0] + d[0] * len / 3, q[1] + d[1] * len / 3, q[2] + d[2] * len / 3]; pts.push(q); }
    if (!depth) pts.push([q[0] + d[0] * r * 1.6, q[1] + d[1] * r * 1.6, q[2] + d[2] * r * 1.6]);
    if (lo) m.tube(depth ? [pts[0], pts[3]] : [pts[0], pts[3], pts[4]], (k) => (k > 1 ? r * 0.36 : r * (1 - 0.22 * k)) * 1.25, 3, true, (k) => clamp(1 - (depth + 1 - k) / 5, 0, 1));
    else m.tube(pts, (k) => k > 3 ? r * 0.36 : r * (1 - 0.22 * k / 3), fan ? 5 : 6, true, (k) => clamp(1 - (depth + 1 - k / 3) / 5, 0, 1));
    if (depth > 0) { const n = 2 + (rnd() < 0.5); for (let i = 0; i < n; i++) br(q, nrm([d[0] + rr(-0.8, 0.8), d[1] + rr(-0.1, 0.5), d[2] + (fan ? rr(-0.08, 0.08) : rr(-0.8, 0.8))]), r * 0.78, len * 0.8, depth - 1); }
  };
  const n0 = fan ? 1 : 2 + (rnd() * 2 | 0);
  for (let i = 0; i < n0; i++) br([rr(-0.08, 0.08), 0, rr(-0.08, 0.08)], nrm([rr(-0.5, 0.5), 1, fan ? 0 : rr(-0.5, 0.5)]), fan ? 0.06 : 0.08, fan ? 0.5 : 0.45, 3);
  return m;
}
function meshTubes() {
  rseed(210);
  const m = new Mesh();
  for (let i = 0; i < 9; i++) {
    const a = rnd() * TAU, r0 = rr(0, 0.28), h = rr(0.45, 1.1), rad = rr(0.07, 0.12), lean = rr(0.05, 0.3), pts = [];
    for (let k = 0; k <= 4; k++) pts.push([cos(a) * (r0 + lean * k / 4 * h), h * k / 4, sin(a) * (r0 + lean * k / 4 * h)]);
    m.tube(pts, (k) => rad * (0.8 + 0.25 * k / 4), 12, false, (k) => 0.35 + 0.65 * k / 4);
    // rim + dark throat
    const e = pts[4], n = m.p.length / 3, c = m.v(e[0], e[1] - rad * 1.2, e[2], 0.05);
    for (let s2 = 0; s2 < 12; s2++) m.tri(n - 12 + s2, n - 12 + (s2 + 1) % 12, c);
  }
  return m;
}
// RIXXS: BOX — a unit block (x/z half-extent 0.5 / zh, height 1, centred) with hard
// edges: every face owns its vertices, so build() gives flat face normals and the
// silhouette stays a crisp rectangular solid at any instance scale — the thing the
// noise-displaced chunk meshes (0-3) can never do. The top face is inset ~6% (a
// chamfered cap) so blocks catch a dressed-stone highlight along the top edge.
// Instances use mat 6 (cut stone), whose shader treats the instance ts field as a
// true local-Y scale: world size = (sc, sc*ts, 2*zh*sc). meshBox() is the square
// slab (platforms, plinths, capitals, pedestals); meshBox(0.125) is the BEAM —
// depth fixed at length/4 (steps, lintels).
function meshBox(zh = 0.5) {
  const m = new Mesh(), b = 0.5, t = 0.47, zt = zh * 0.94;
  const F = (a, b2, c, d) => { const A = m.v(...a), B = m.v(...b2), C = m.v(...c), D = m.v(...d); m.quad(A, B, C, D); };
  const B0 = [-b, -b, -zh], B1 = [b, -b, -zh], B2 = [b, -b, zh], B3 = [-b, -b, zh];
  const T0 = [-t, b, -zt], T1 = [t, b, -zt], T2 = [t, b, zt], T3 = [-t, b, zt];
  F(T0, T3, T2, T1);       // top
  F(B0, B1, B2, B3);       // bottom
  F(B1, B0, T0, T1);       // north (-z)
  F(B3, B2, T2, T3);       // south (+z)
  F(B2, B1, T1, T2);       // east (+x)
  F(B0, B3, T3, T0);       // west (-x)
  return m;
}
// RIXXS: COLUMN — a tapered, fluted column of unit height (base at y=0, like the
// lathe sponges): radius ~0.46, radiusTop/radiusBottom ~0.87, with a base flare and
// a capital flare in the profile; 12 radial segments, 12 flutes, near-zero lump so
// the shaft stays smooth. Instances use mat 6: world height = sc*ts, diameter ~0.92*sc.
function meshColumn() {
  return meshLathe([[0, 0, 0.8], [0.47, 0, 0.85], [0.52, 0.035, 1], [0.475, 0.1, 1], [0.44, 0.5, 1], [0.425, 0.9, 1], [0.47, 0.965, 1], [0.5, 1, 1], [0, 1, 0.85]], 12, 0.015, 12);
}
// stone whale fluke: SDF of tapered capsules -> surface nets
function meshFluke() {
  const C = [];
  const chain = (pts, zs) => { for (let i = 0; i < pts.length - 1; i++) C.push([...pts[i], ...pts[i + 1], zs]); };
  chain([[0, -1.6, 3.7, 1.2], [0, 1.8, 2.35, 0.98], [0, 4.6, 1.0, 0.76], [0, 6.9, 0.1, 0.6]], 0.8);
  chain([[0, 6.6, 0.1, 0.72], [1.9, 7.9, 0, 0.98], [3.9, 8.8, -0.1, 0.9], [5.7, 9.8, -0.25, 0.64], [7.0, 11.2, -0.4, 0.38], [7.7, 12.8, -0.55, 0.2], [7.9, 14.1, -0.65, 0.1]], 0.18);
  chain([[0, 6.6, 0.1, 0.72], [-1.7, 8.3, 0.05, 0.96], [-3.3, 9.7, -0.05, 0.88], [-4.7, 11.2, -0.2, 0.64], [-5.6, 12.9, -0.4, 0.38], [-6.0, 14.6, -0.5, 0.2], [-5.9, 15.9, -0.6, 0.1]], 0.18);
  const sdf = (x, y, z) => {
    let d = 1e9;
    for (const c of C) {
      const zs = c[8], pz = z / zs, az = c[2] / zs, bz = c[6] / zs;
      const bax = c[4] - c[0], bay = c[5] - c[1], baz = bz - az, pax = x - c[0], pay = y - c[1], paz = pz - az;
      const h = clamp((pax * bax + pay * bay + paz * baz) / (bax * bax + bay * bay + baz * baz), 0, 1);
      const e = (hypot(pax - bax * h, pay - bay * h, paz - baz * h) - mix(c[3], c[7], h)) * zs;
      const k = 0.45, hh = max(k - abs(d - e), 0) / k;
      d = min(d, e) - hh * hh * k * 0.25;
    }
    return d;
  };
  const vs = 0.09, ox = -7.6, oy = -2.6, oz = -2.2, nx = 186, ny = 216, nz = 76, D = new Float32Array(nx * ny * nz);
  for (let z = 0; z < nz; z++) for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) D[x + nx * (y + ny * z)] = -sdf(ox + x * vs, oy + y * vs, oz + z * vs);
  const sn = surfaceNets(D, nx, ny, nz), smp = sampler3(D, nx, ny, nz);
  const vb = new ArrayBuffer(sn.nv * 16), f = new Float32Array(vb), s = new Int8Array(vb);
  for (let k = 0; k < sn.nv; k++) {
    const x = sn.pos[k * 3], y = sn.pos[k * 3 + 1], z = sn.pos[k * 3 + 2], e = 0.7;
    let ax = smp(x - e, y, z) - smp(x + e, y, z), ay = smp(x, y - e, z) - smp(x, y + e, z), az = smp(x, y, z - e) - smp(x, y, z + e);
    const l = hypot(ax, ay, az) || 1;
    f[k * 4] = ox + x * vs; f[k * 4 + 1] = oy + y * vs; f[k * 4 + 2] = oz + z * vs;
    s[k * 16 + 12] = round(ax / l * 127); s[k * 16 + 13] = round(ay / l * 127); s[k * 16 + 14] = round(az / l * 127); s[k * 16 + 15] = 127;
  }
  return { vb, ib: new Uint32Array(sn.idx), nv: sn.nv };
}
// sunken ship (bow at +x): keel with stem and stern posts, curved ribs, hull planking with a breach,
// raised stern castle with transom, deck remnants, two masts with yards, bowsprit
function meshShip() {
  rseed(220);
  const m = new Mesh(), Lh = 17, B = 5.6, Dp = 7.6;
  const hb = (x) => B * pow(max(1 - pow(abs(x / Lh), x < 0 ? 3.6 : 2.6), 0), 0.5);
  const dp = (x) => Dp * (1 - 0.36 * pow(abs(x / Lh), 2.5));
  const sheer = (x) => 0.5 + (x > 0 ? 3.0 : 3.8) * pow(abs(x / Lh), 2.2);
  const pt = (x, ph, off = 0) => { const b = hb(x) + off, d = dp(x) + off, s = sheer(x); return [x, s - (d + s) * pow(max(cos(ph), 0), 0.66), b * Math.sign(ph) * pow(abs(sin(ph)), 0.8)]; };
  const out = (p) => { const l = hypot(p[1] + 0.5, p[2] * 1.3) || 1; return [0, (p[1] + 0.5) / l, p[2] * 1.3 / l]; };
  const up = () => [0, 1, 0];
  const keel = [];
  for (let i = 0; i <= 44; i++) { const x = mix(-Lh - 1.0, Lh + 2.4, i / 44), e = max(abs(x) / Lh - 0.78, 0) * 4.2; keel.push([x, -dp(clamp(x, -Lh, Lh)) - 0.3 + e * e * e * 4.2, 0]); }
  m.sweep(keel, 0.55, 0.95, up);
  for (let x = -Lh + 0.7; x < Lh - 0.3; x += 0.8) {
    const a0 = rnd() < 0.1 ? rr(-0.9, -0.2) : -PI / 2, a1 = rnd() < 0.1 ? rr(0.2, 0.9) : PI / 2, pts = [];
    for (let i = 0; i <= 16; i++) pts.push(pt(x, mix(a0, a1, i / 16)));
    m.sweep(pts, 0.24, 0.3, out);
  }
  const holeX = rr(-6, 2), holeS = rnd() < 0.5 ? 1 : -1;
  const BR = [[holeX, holeS * 0.8, 3.2, 0.42], [7, -holeS * 0.95, 2.4, 0.34], [12, holeS * 0.5, 1.7, 0.28], [-11, -holeS * 0.55, 2.1, 0.3]];
  const holed = (x, ph) => { for (const h of BR) { const a = (x - h[0]) / h[2], b = (ph - h[1]) / h[3]; if (a * a + b * b < 1 + 0.45 * sin(x * 3.1 + ph * 9)) return true; } return false; };
  const NS = 14, xs = []; for (let x = -Lh + 0.35; x <= Lh - 0.3; x += 0.85) xs.push(x);
  for (let j = 0; j < NS; j++) {
    const p0 = mix(-1.5, 1.5, j / NS), p1 = mix(-1.5, 1.5, (j + 1) / NS), sg = p0 + p1 < 0 ? -1 : 1, lo = sg < 0 ? p1 : p0, hi = sg < 0 ? p0 : p1;
    let pv = null;
    for (const x of xs) {
      const cu = [m.v(...pt(x, lo, 0.27)), m.v(...pt(x, hi, 0.14)), m.v(...pt(x, lo, 0.1)), m.v(...pt(x, hi, 0.1))];
      if (pv && !holed(x - 0.42, (p0 + p1) / 2)) {
        if (sg > 0) { m.quad(pv[0], pv[1], cu[1], cu[0]); m.quad(pv[2], cu[2], cu[3], pv[3]); }
        else { m.quad(pv[0], cu[0], cu[1], pv[1]); m.quad(pv[2], pv[3], cu[3], cu[2]); }
      }
      pv = cu;
    }
  }
  for (const sgn of [-1, 1]) {
    let pts = []; for (let x = -Lh + 0.6; x <= Lh - 0.6; x += 1) pts.push(pt(x, sgn * PI / 2, 0.2)); m.sweep(pts, 0.3, 0.28, up);
    // stern castle bulwarks
    for (let j = 0; j < 3; j++) { pts = []; for (let x = -Lh + 0.4; x <= -Lh + 8.5 - j; x += 0.9) pts.push([x, sheer(x) + 0.55 + j * 0.86, sgn * (max(hb(x), 2.6) + 0.15)]); m.sweep(pts, 0.82, 0.09, () => [0, 0, sgn]); }
  }
  // transom
  for (let y = -3; y < sheer(-Lh) + 3; y += 0.86) { const w = max(1.2, 2.9 * sstep(-4.5, 1.5, y)); if (rnd() < 0.9) m.sweep([[-Lh + 0.35, y, -w], [-Lh + 0.35, y, w]], 0.82, 0.1, () => [1, 0, 0]); }
  for (let x = -Lh + 2; x < Lh - 2; x += rr(1.8, 3.2)) m.sweep([[x, sheer(x) - 0.25, -hb(x)], [x, sheer(x) - 0.2, 0], [x, sheer(x) - 0.25, hb(x)]], 0.26, 0.26, up);
  for (let z = -3.9; z <= 3.9; z += 0.62) { let x = -Lh + rr(1, 5); while (x < Lh - 4) { const x1 = min(x + rr(3, 9), Lh - 3.5); if (rnd() < 0.6) { const pts = []; for (let xx = x; xx <= x1; xx += 1) if (hb(xx) > abs(z) + 0.3) pts.push([xx, sheer(xx) - 0.05, z]); if (pts.length > 1) m.sweep(pts, 0.56, 0.07, up); } x = x1 + rr(0.5, 3); } }
  // foremast with yard, broken main mast, bowsprit
  m.sweep([[7, -Dp + 0.6, 0], [7.1, 1, 0], [7.4, 8, 0.3], [7.8, 15, 0.8]], (k) => 0.62 - k * 0.1, (k) => 0.62 - k * 0.1, () => [1, 0, 0]);
  m.sweep([[7.5, 9.5, -5.2], [7.5, 9.6, 0.3], [7.5, 9.2, 5.6]], 0.26, 0.26, up);
  m.sweep([[7.7, 13.2, -3.2], [7.7, 13.3, 3.6]], 0.2, 0.2, up);
  m.sweep([[-3, -Dp + 0.6, 0], [-3.2, 1, 0.2], [-3.9, 6, 1.0], [-5.2, 9.5, 2.6]], (k) => 0.74 - k * 0.1, (k) => 0.74 - k * 0.1, () => [1, 0, 0]);
  m.sweep([[Lh + 1.4, 2.6, 0], [Lh + 8, 5.2, 0.2]], 0.34, 0.34, up);
  return m;
}
// manta ray: span along x (half span = 1), nose +z; aux = span coordinate for the flap animation
function meshManta() {
  const m = new Mesh(), NU = 72, M = 22, rings = [];
  for (let j = 0; j <= NU; j++) {
    const u = j / NU * 2 - 1, au = abs(u);
    let zl = 0.52 - 0.74 * pow(au, 1.35) + 0.07 * exp(-pow((au - 0.13) / 0.05, 2)) - 0.05 * exp(-pow(au / 0.05, 2)) - 0.08 * pow(au, 5);
    const zt = -0.5 + 0.3 * pow(au, 0.8) + 0.02 - 0.08 * pow(au, 5);
    if (zl < zt + 0.004) zl = zt + 0.004;
    const th = 0.08 * pow(1 - au, 1.15) + 0.004 + 0.12 * exp(-pow(u / 0.2, 2)), ring = [];
    for (let k = 0; k < M; k++) { const a = k / M * TAU; ring.push(m.v(u, th * sin(a) * (0.62 + 0.38 * cos(a)), mix(zt, zl, 0.5 + 0.5 * cos(a)), u)); }
    rings.push(ring);
  }
  for (let j = 0; j < NU; j++) for (let k = 0; k < M; k++) { const k2 = (k + 1) % M; m.quad(rings[j][k], rings[j + 1][k], rings[j + 1][k2], rings[j][k2]); }
  const tail = []; for (let i = 0; i <= 8; i++) tail.push([0, 0, -0.42 - i * 0.19]);
  const n0 = m.p.length / 3;
  m.tube(tail, (k) => 0.016 * (1 - k / 9), 4, true);
  for (let k = n0; k < m.aux.length; k++) m.aux[k] = 0;
  for (const sx of [-1, 1]) { // cephalic fins
    const n1 = m.p.length / 3;
    m.tube([[sx * 0.12, -0.02, 0.48], [sx * 0.135, -0.05, 0.6], [sx * 0.115, -0.09, 0.69], [sx * 0.085, -0.125, 0.74]], (k) => 0.045 * (1 - k / 4.4), 6, true);
    for (let k = n1; k < m.aux.length; k++) m.aux[k] = sx * 0.1;
  }
  return m;
}
function meshFish() {
  const m = new Mesh();
  const X = [0.5, 0.3, 0.05, -0.22, -0.34], H = [0.01, 0.13, 0.17, 0.09, 0.035], Wd = [0.01, 0.05, 0.065, 0.03, 0.012], rings = [];
  for (let i = 0; i < 5; i++) { const r = []; for (let k = 0; k < 6; k++) { const a = k / 6 * TAU; r.push(m.v(X[i], sin(a) * H[i], cos(a) * Wd[i])); } rings.push(r); }
  for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) { const k2 = (k + 1) % 6; m.quad(rings[i][k], rings[i + 1][k], rings[i + 1][k2], rings[i][k2]); }
  const a = m.v(-0.33, 0, 0), b = m.v(-0.56, 0.2, 0), c = m.v(-0.47, 0, 0), d = m.v(-0.56, -0.2, 0);
  m.tri(a, b, c); m.tri(a, c, d);
  return m;
}
