// GROUND TILES — every pixel is computed in WORLD coordinates, so texture never repeats per cell and
// borders between terrains are organic. A lower-priority terrain cell draws its higher-priority
// neighbours spilling into it (grass over path, sand over water...), so only the cell itself is touched.
import { hex } from '../../core/forge.js';

export const GROUND = {
  '.': { name: 'grass', walk: true }, ',': { name: 'flowers', walk: true }, '-': { name: 'path', walk: true },
  '=': { name: 'plaza', walk: true }, '_': { name: 'sand', walk: true }, 'd': { name: 'desert', walk: true },
  '~': { name: 'deep', walk: false, water: true, frames: 3 }, 'v': { name: 'shallow', walk: false, water: true, frames: 3 },
  'b': { name: 'dock', walk: true }, 'm': { name: 'mountain', walk: true }, '^': { name: 'cliff', walk: false },
  '>': { name: 'stairs', walk: true }, 'c': { name: 'cavefloor', walk: true }, 'C': { name: 'cavewall', walk: false },
  'a': { name: 'asphalt', walk: true }, 'p': { name: 'pavement', walk: true }, 'z': { name: 'zebra', walk: true },
  ' ': { name: 'void', walk: false },
  'f': { name: 'wood', walk: true }, 't': { name: 'tiles', walk: true }, 's': { name: 'stone', walk: true },
  'r': { name: 'rug', walk: true }, 'W': { name: 'wall', walk: false }, 'D': { name: 'doormat', walk: true },
};

// ---------------------------------------------------------------- palette (dark -> light)
const pal = (...a) => a.map(hex);
const C = {
  grass: pal('#3b7f4e', '#5aa553', '#78bd5a', '#80c45d', '#89ca62', '#ade07a'),
  path: pal('#9a7250', '#bd9464', '#dab57e', '#e2c088', '#ecd09c', '#f7e4b8'),
  sand: pal('#bf9c6e', '#d9bd85', '#eed7a1', '#f3e0ac', '#f8eabd', '#fff6d8'),
  desert: pal('#b2734e', '#d69b62', '#e6b06f', '#edbb78', '#f4ca8a', '#fbdda6'),
  mount: pal('#76604f', '#98806a', '#b59d80', '#bfa88a', '#c9b394', '#e0cfb2'),
  rock: pal('#46344a', '#6b4d55', '#8d6a62', '#ae8a74', '#cbaa8a', '#e8cfa8'),
  cob: pal('#a4937f', '#c0b098', '#cdbea5', '#d7c9b0', '#dfd3bb', '#ece2cc'),
  water: pal('#2264ae', '#3585cb', '#3b8dd1', '#4297d6', '#84caee', '#f4ffff'),
  shal: pal('#48a4d8', '#58bbdd', '#66c6df', '#70cee1', '#aaebee', '#f4ffff'),
  wood: pal('#5c3a34', '#84563f', '#a5714c', '#b88457', '#c59262', '#dcb07c'),
  pave: pal('#83828e', '#a7a5ab', '#bfbcbe', '#cbc8c7', '#d6d3d0', '#e8e5df'),
  asph: pal('#474a5c', '#5c5f72', '#686c7e', '#6d7183', '#727688', '#8a8e9e'),
  stair: pal('#6a5a60', '#917f79', '#b3a093', '#cbbaa6', '#ddceb8', '#f3e8d1'),
  cave: pal('#453c5a', '#575070', '#655e7f', '#70698a', '#7d7697', '#978fb0'),
  cwall: pal('#1d182c', '#322a48', '#4a4064', '#635880', '#8177a0', '#a79dc2'),
  floor: pal('#9a6440', '#ba8250', '#cd955e', '#d39c64', '#d9a56c', '#e8bd84'),
  tile: pal('#b08a78', '#d8c0a8', '#e6d2ba', '#efdfc8', '#f5e9d6', '#fff8ea'),
  tileb: pal('#b08a78', '#cf9f84', '#daab8e', '#e2b69a', '#e9c3a8', '#fff0dc'),
  slab: pal('#6e6878', '#8a8492', '#9c97a2', '#a8a3ac', '#b4b0b7', '#ccc8cc'),
  plaster: pal('#b08c78', '#d6b896', '#e8d0a8', '#f1dfbb', '#f7ead0', '#fff6e4'),
  rug: pal('#6e1f3a', '#96293f', '#b53a45', '#c64a4c', '#e8b45a', '#fbe3a4'),
};
const JOINT = hex('#b4b1b6'), FOAM = hex('#f6ffff'), VOID = hex('#0d0a14');

// ---------------------------------------------------------------- noise
const H = (x, y, s = 0) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul((s | 0) + 11, 1540483477); h = Math.imul(h ^ (h >>> 13), 1274126177); h = Math.imul(h ^ (h >>> 15), 2246822519); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const sm = t => t * t * (3 - 2 * t);
const noise = (x, y, k, s) => { x /= k; y /= k; const X = Math.floor(x), Y = Math.floor(y), u = sm(x - X), v = sm(y - Y); const a = H(X, Y, s), b = H(X + 1, Y, s), c = H(X, Y + 1, s), d = H(X + 1, Y + 1, s); return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v; };
const BAY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);
const bay = (x, y) => BAY[(y & 3) * 4 + (x & 3)];
const mod = (a, n) => ((a % n) + n) % n;
// nearest / second nearest feature points on a jittered grid (rock chunks, flagstones)
function vor(x, y, gx, gy, s, jit = .8) { const X = Math.floor(x / gx), Y = Math.floor(y / gy); let a = 1e9, b = 1e9, id = 0, rx = 0, ry = 0; for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const px = (X + i + .5 + (H(X + i, Y + j, s) - .5) * jit) * gx, py = (Y + j + .5 + (H(X + i, Y + j, s + 1) - .5) * jit) * gy; const dx = (x - px) / gx, dy = (y - py) / gy, d = Math.hypot(dx, dy); if (d < a) { b = a; a = d; id = H(X + i, Y + j, s + 2); rx = dx; ry = dy; } else if (d < b) b = d; } return { a, b, e: (b - a) * Math.min(gx, gy), id, rx, ry }; }
// one little stamp per jittered grid cell. returns the stamp character under this pixel, or null
function stamp(x, y, gw, gh, s, prob, stamps) { const Y = Math.floor(y / gh), off = (Y & 1) * (gw >> 1), X = Math.floor((x + off) / gw); if (H(X, Y, s) > prob) return null; const st = stamps[Math.floor(H(X, Y, s + 1) * stamps.length)], w = st[0].length, h = st.length; const lx = x + off - X * gw - Math.floor(H(X, Y, s + 2) * (gw - w + 1)), ly = y - Y * gh - Math.floor(H(X, Y, s + 3) * (gh - h + 1)); if (lx < 0 || ly < 0 || lx >= w || ly >= h) return null; const c = st[ly][lx]; return c === '.' ? null : { c, r: H(X, Y, s + 4) }; }

// ---------------------------------------------------------------- textures: (world x, world y) -> rgb
const TUFT = [['l...l', 'dl.ld', '.dld.'], ['.l..', 'dl.l', '.dd.'], ['l.l', 'dld'], ['.l.l.', 'dldld'], ['d.', '.d']];
const FLOW = [['.aa.', 'ayya', 'ayys', '.as.'], ['.a.', 'aya', '.s.'], ['a.a', '.y.', 'a.s'], ['aa', 'as']];
const PEB = [['ll.', 'lmd', '.dd'], ['lm', 'dd'], ['l'], ['d.'], ['.ll.', 'lmmd', '.dd.']];
const FCOL = pal('#fff6f0', '#ffb0c4', '#ffe27a', '#c4b4ff').map((c, i) => ({ a: c, y: i === 2 ? hex('#f08a3c') : hex('#ffcf4a'), s: c.map((v, k) => v * [.8, .74, .86][k]) }));
const tex = {
  grass(x, y) { const n = noise(x, y, 26, 1) * .7 + noise(x, y, 9, 2) * .3; let t = n > .62 ? 4 : n < .36 ? 2 : 3; if (t === 3 && Math.abs(n - .49) > .115 && bay(x, y) > .3) t = n > .5 ? 4 : 2; const s = stamp(x, y, 11, 8, 3, .42, TUFT); if (s) t = s.c === 'l' ? 5 : 1; if (s && s.c === 'l' && s.r > .5) t = 4; return C.grass[t]; },
  flowers(x, y) { const s = stamp(x, y, 9, 8, 40, .8, FLOW); if (s) { const q = FCOL[Math.floor(noise(x, y, 30, 44) * 5.2) % 4]; return q[s.c]; } const u = stamp(x, y - 2, 9, 8, 40, .8, FLOW); if (u) return C.grass[1]; return tex.grass(x, y); },
  path(x, y) { const n = noise(x, y, 18, 5) * .65 + noise(x, y, 6, 6) * .35; let t = n > .64 ? 4 : n < .33 ? 2 : 3; const s = stamp(x, y, 13, 11, 7, .34, PEB); if (s) t = s.c === 'l' ? 5 : s.c === 'm' ? 4 : 1; return C.path[t]; },
  sand(x, y) { const n = noise(x, y, 24, 8) * .7 + noise(x, y, 8, 9) * .3; let t = n > .62 ? 4 : n < .34 ? 2 : 3; const s = stamp(x, y, 14, 12, 10, .36, [['d'], ['dl'], ['l.', '.d'], ['ld', 'd.']]); if (s) t = s.c === 'l' ? 5 : 2; return C.sand[t]; },
  desert(x, y) { const yy = y + Math.sin(x / 11) * 2.2 + (noise(x, y, 22, 11) - .5) * 9, k = mod(yy, 10), on = noise(x, y, 14, 12) > .42; let t = 3; if (on) t = k < 1 ? 5 : k < 2.4 ? 4 : k > 9 ? 1 : k > 7.6 ? 2 : 3; if (on && k > 9) t = 2; const s = stamp(x, y, 19, 17, 13, .22, PEB); if (s) t = s.c === 'd' ? 1 : 5; return C.desert[t]; },
  mount(x, y) { const n = noise(x, y, 20, 14) * .65 + noise(x, y, 6, 15) * .35; let t = n > .62 ? 4 : n < .36 ? 2 : 3; const s = stamp(x, y, 12, 10, 16, .4, [...PEB, ['d..', '.dd', '...'], ['dd.', '..d']]); if (s) t = s.c === 'l' ? 5 : s.c === 'm' ? 4 : 1; return C.mount[t]; },
  rock(x, y) { const wx = x + (noise(x, y, 8, 18) - .5) * 4, v = vor(wx, y, 9, 17, 17, .9); const l = -v.rx * 1.15 - v.ry * .55 + (v.id - .5) * .3 + bay(x, y) * .12; let t = l > .46 ? 5 : l > .14 ? 4 : l > -.22 ? 3 : l > -.5 ? 2 : 1; if (v.e < 1 && l < .1) t = 1; else if (v.e < 1.6 && l < -.25) t = 1; if (t === 5 && v.id < .6) t = 4; return C.rock[t]; },
  plaza(x, y) { const wy = y, r = Math.floor(wy / 8), off = r & 1 ? 4 : 0; const col = Math.floor((x + off) / 8), lx = mod(x + off, 8), ly = mod(wy, 8), h = H(col, r, 20); if (lx === 7 || ly === 7) return C.cob[1]; if ((lx === 0 || lx === 6) && (ly === 0 || ly === 6)) return C.cob[1]; let t = h > .8 ? 4 : h < .2 ? 2 : 3; if (ly === 0) t = Math.min(5, t + 1); else if (ly === 6) t = 2; if (h > .93 && lx > 2 && lx < 5 && ly === 3) t = 2; return C.cob[t]; },
  pave(x, y) { const lx = mod(x, 16), ly = mod(y, 16), h = H(Math.floor(x / 16), Math.floor(y / 16), 22); let t = h > .75 ? 4 : h > .5 && h < .62 ? 2 : 3; const t0 = t; if (lx === 15 || ly === 15) return JOINT; if (lx === 0 || ly === 0) t = Math.min(5, t0 + 1); else if (h < .12 && (lx === ly + 6 || lx === ly + 7 && ly > 5) && ly < 9) t = 2; else { const s = stamp(x, y, 17, 13, 23, .16, [['d'], ['dd'], ['l']]); if (s) t = s.c === 'd' ? 2 : 5; } return C.pave[t]; },
  asphalt(x, y) { const n = noise(x, y, 28, 24); let t = n > .66 ? 4 : n < .3 ? 2 : 3; const s = stamp(x, y, 9, 8, 25, .36, [['l'], ['d'], ['d.', '.l']]); if (s) t = s.c === 'l' ? 5 : 1; return C.asph[t]; },
  cavefloor(x, y) { const n = noise(x, y, 22, 26) * .7 + noise(x, y, 7, 27) * .3; let t = n > .61 ? 4 : n < .37 ? 2 : 3; const s = stamp(x, y, 13, 11, 28, .4, [...PEB, ['dd..', '..dd'], ['d.', 'd.', '.d']]); if (s) t = s.c === 'l' ? 5 : s.c === 'm' ? 4 : 1; return C.cave[t]; },
  cavewall(x, y) { const wx = x + (noise(x, y, 6, 30) - .5) * 3, v = vor(wx, y, 9, 13, 31), l = -v.rx * .8 - v.ry * .9 + (v.id - .5) * .3 + bay(x, y) * .15; let t = l > .44 ? 5 : l > .1 ? 4 : l > -.3 ? 3 : 2; if (v.e < 1.1) t = 1; return C.cwall[t]; },
  slab(x, y) { const r = Math.floor(y / 11), v = vor(x, y, 13, 11, 33, .5); let t = v.id > .7 ? 4 : v.id < .25 ? 2 : 3; if (v.e < 1.2) t = 1; else if (v.e < 2.3 && v.rx + v.ry < 0) t = 5; void r; return C.slab[t]; },
  wood(x, y) { const r = Math.floor(y / 5), ly = mod(y, 5), off = Math.floor(H(0, r, 35) * 31), lx = mod(x + off, 29), p = Math.floor((x + off) / 29), h = H(p, r, 36); if (ly === 4) return C.floor[1]; if (lx === 28) return C.floor[1]; let t = h > .72 ? 4 : h < .28 ? 2 : 3; if (ly === 0) t = Math.min(5, t + 1) === 5 ? 4 : t + 1; const g = noise(x, y * 5, 7, 37 + r); if (ly === 2 && g > .72) t = Math.max(2, t - 1); if ((lx === 1 || lx === 26) && ly === 2) t = 1; return C.floor[t]; },
  tiles(x, y) { const X = Math.floor(x / 8), Y = Math.floor(y / 8), lx = mod(x, 8), ly = mod(y, 8), P = (X + Y) & 1 ? C.tileb : C.tile; if (lx === 7 || ly === 7) return C.tile[1]; if (lx === 0 && ly === 0) return P[5]; if (lx === 0 || ly === 0) return P[4]; return P[H(X, Y, 38) > .85 ? 2 : 3]; },
};
const KIND = { '.': 'grass', ',': 'flowers', '-': 'path', '=': 'plaza', '_': 'sand', d: 'desert', m: 'mount', a: 'asphalt', z: 'asphalt', p: 'pave', c: 'cavefloor', f: 'wood', t: 'tiles', s: 'slab', '^': 'rock', C: 'cavewall' };
const EDGE = { grass: C.grass, flowers: C.grass, path: C.path, sand: C.sand, desert: C.desert, mount: C.mount, cavefloor: C.cave };
// who spills over whom (soft terrains only). hard terrains keep crisp edges but let grass/sand creep in a little
const PRI = { '.': 9, ',': 9, _: 7, d: 6, m: 5, '-': 4, c: 3, '=': 2, p: 1, a: 1, z: 1, '>': 1, b: 1 };
const LIPW = { '-': 2.6, _: 2.6, d: 2.6, m: 2.6, c: 2.4, '=': 1.1, p: .6, a: .6, z: .6, '>': .4, b: -9 };
const WATER = c => c === '~' || c === 'v';
const smin = (a, b, k) => { if (a > 90 || b > 90) return Math.min(a, b); const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const dimIn = (c, k = 1) => [c[0] * (1 - .2 * k), c[1] * (1 - .26 * k), c[2] * (1 - .24 * k)];
const dim = (c, k = 1) => [c[0] * (1 - .27 * k), c[1] * (1 - .27 * k), c[2] * (1 - .15 * k)];

// distance (px) from pixel to the nearest neighbour cell accepted by `ok`; also its direction & char
const AROUND = [[-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
const any = (N, ok) => AROUND.some(([a, b]) => ok(N(a, b)));
const FAR = { d: 99, dir: 'U', c: '.' };
function near(px, py, N, ok, k = 9, rd = 0) {
  const x = px + .5, y = py + .5, F = 99; const L = ok(N(-1, 0)), R = ok(N(1, 0)), U = ok(N(0, -1)), D = ok(N(0, 1));
  let l = L ? x : F, r = R ? 16 - x : F, u = U ? y : F, b = D ? 16 - y : F;
  if (rd) { const cv = (e, a, b) => { // e distance to the side, a/b distance to the ends of that side when that end is a convex corner
      const m = Math.min(a, b); return m < rd ? Math.hypot(e + rd, rd - m) - rd : e; };
    const ul = ok(N(-1, -1)), ur = ok(N(1, -1)), dl = ok(N(-1, 1)), dr = ok(N(1, 1));
    if (L) l = cv(l, !U && !ul ? y : F, !D && !dl ? 16 - y : F); if (R) r = cv(r, !U && !ur ? y : F, !D && !dr ? 16 - y : F); if (U) u = cv(u, !L && !ul ? x : F, !R && !ur ? 16 - x : F); if (D) b = cv(b, !L && !dl ? x : F, !R && !dr ? 16 - x : F); } const h = Math.min(l, r), v = Math.min(u, b);
  let d = smin(h, v, k), dir = h < v ? (l < r ? 'L' : 'R') : (u < b ? 'U' : 'D'), c = h < v ? (l < r ? N(-1, 0) : N(1, 0)) : (u < b ? N(0, -1) : N(0, 1));
  if (d > 90) d = 99;
  for (const [dx, dy, s] of [[-1, -1, L || U], [1, -1, R || U], [-1, 1, L || D], [1, 1, R || D]]) if (!s && ok(N(dx, dy))) { const e = Math.hypot((dx < 0 ? x : 16 - x) + rd, (dy < 0 ? y : 16 - y) + rd) - rd; if (e < d) { d = e; c = N(dx, dy); dir = (dx < 0 ? x : 16 - x) > (dy < 0 ? y : 16 - y) ? (dx < 0 ? 'L' : 'R') : (dy < 0 ? 'U' : 'D'); } }
  return { d, dir, c };
}

const WAVE = [
  [['.www..', 'w...ww'], ['..ww...', 'ww..www']],
  [['.ww..', 'w..w.'], ['..www', 'ww...']],
  [['www'], ['.ww.']],
];
const LAND = k => k !== undefined && !WATER(k) && k !== ' ' && k !== 'W' && k !== 'b';
function waterPix(ch, px, py, wx, wy, N, fr) {
  const ph = Math.sin(fr * 2.0944) * .75, wob = (noise(wx, wy, 6, 50) - .5) * 4.6;
  const deep = ch === '~'; if (N.sh === undefined) { N.sh = any(N, k => k === 'v'); N.land = any(N, LAND); N.hard = any(N, k => LAND(k) && !(PRI[k] >= 3)); } const P = deep ? C.water : C.shal;
  // body: broad calm swell bands + little crests
  const n = noise(wx + fr * 1.2, wy * 1.9, 24, 51) * .75 + noise(wx, wy * 1.6, 9, 52) * .25; let t = n > .6 ? 3 : n < .36 ? 1 : 2; let c = P[t];
  if (!deep && t === 3) c = P[3];
  const ff = (fr + Math.floor(H(Math.floor(wx / 19), Math.floor(wy / 9), 53) * 3)) % 3; const s = stamp(wx, wy, 19, 9, 54, .42, WAVE[ff]); if (s) c = P[4];
  // deep <-> shallow blending
  if (deep && N.sh) { const q = near(px, py, N, k => k === 'v', 12, 6), e = q.d - wob * .9 + bay(wx, wy) * 1.6; if (e < 4.5) { c = s ? C.shal[4] : C.shal[e < 2 ? 2 : 1]; } else if (e < 7.5) c = s ? C.water[4] : C.shal[0]; }
  // land
  let q = N.land ? near(px, py, N, LAND, 11, N.hard ? 0 : 6) : FAR; if (q.d < 20 && !(PRI[q.c] >= 3) && q.c !== '^' && q.c !== 'C' && ![[-1, 0], [1, 0], [0, -1], [0, 1]].some(([a, b]) => LAND(N(a, b)))) q = FAR; c = shore(); return dockOver(c);
  function shore() { if (q.d > 20) return c;
  const k = q.c, soft = PRI[k] >= 4 || k === 'c'; const foam = (e, w = 1.25) => e > 0 && e < w;
  const shallowTint = e => { const z = e + bay(wx, wy) * 2; if (!deep) return z < 3 && !s ? C.shal[3] : c; return z < 3.5 ? (s ? C.shal[4] : C.shal[2]) : z < 6 ? (s ? C.shal[4] : C.shal[1]) : z < 8 && !s ? C.water[3] : c; };
  if (soft) {
    const grassy = PRI[k] === 9 || k === 'm' || k === '-' || k === 'c'; const T = tex[KIND[k]], E = EDGE[KIND[k]]; const up = q.dir === 'U';
    if (grassy) { const B = k === 'c' ? C.cwall : C.rock; let e = q.d - 3.2 - wob * .7; if (e < 0) return e > -1.1 ? E[1] : T(wx, wy); const face = up ? 3.6 : q.dir === 'D' ? 0 : 1; if (e < face) return e < 1 ? B[1] : e < face - 1 ? B[mod(wx, 5) < 2 ? 3 : 2] : B[1]; e -= face; e -= ph * .5; if (e < (k === 'c' ? 1.1 : 1.5)) return k !== 'c' && noise(wx + fr * 5, wy, 4, 57) > .25 ? FOAM : C.shal[4]; return shallowTint(e); }
    let e = q.d - 3.4 - wob; if (e < 0) return T(wx, wy); const wet = 2.4 + ph * 1.1; if (e < 2.4 + ph * 1.1) return e < 1 ? E[2] : E[1]; e -= wet; if (foam(e, 1.7)) return FOAM; if (e < 2.6) return C.shal[4]; e -= 2.6; if (e > 2.2 && e < 3.3 && noise(wx - fr * 4, wy, 7, 58) > .5) return C.shal[4]; return shallowTint(e);
  }
  if (k === '^' || k === 'C') { const R = k === '^' ? C.rock : C.cwall; void R; const e = q.d - ph * .4 - wob * .35; if (e < (q.dir === 'U' ? 2.4 : 1.7) && noise(wx + fr * 6, wy, 4, 57) > .52) return FOAM; return e < 3 ? C.shal[4] : shallowTint(e); }
  // built quay (plaza, pavement, stairs, indoor floors)
  if (q.dir === 'U') { if (py < 6) return py === 0 ? C.stair[5] : py === 5 ? C.stair[0] : mod(wx + (py > 2 ? 4 : 0), 8) === 7 || py === 3 ? C.stair[1] : C.stair[py < 3 ? 3 : 2]; if (py < 7 + (noise(wx + fr * 3, 1, 5, 59) > .62 ? 1 : 0) && noise(wx - fr * 2, py, 4, 56) > .3) return FOAM; if (py < 10) return dim(c, .9); return c; }
  const e = q.d; if (e < 2) return C.stair[q.dir === 'L' ? (e < 1 ? 3 : 0) : (e < 1 ? 4 : 1)]; if (e < 3 + (noise(3, wy + fr * 3, 5, 59) > .62 ? 1 : 0) && noise(e, wy - fr * 2, 4, 56) > .3) return FOAM; if (q.dir === 'L' && e < 5) return dim(c, .8); return c; }
  function dockOver(c) { // the dock casts shade and shows its front beam and piles
    if (N(0, -1) === 'b') { const m = mod(wx, 16), pile = m >= 2 && m < 5; if (py < 3) return py === 0 ? C.wood[0] : pile ? C.wood[m === 2 ? 3 : 1] : C.wood[py === 1 ? 2 : 1]; if (pile && py < 9) return C.wood[m === 2 ? 3 : m === 3 ? 2 : 0]; if (pile && py < 10) return FOAM; if (py < 7) return dim(c, 1.25); return c; }
    if (N(-1, 0) === 'b' && px < 3) return dim(c, 1.1); return c; }
}

function run(N, ch, dx, dy, max = 9) { let n = 0; const ok = typeof ch === 'string' ? k => k === ch : ch; while (n < max && ok(N(dx * (n + 1), dy * (n + 1)))) n++; return n; }

export function drawGround(f, ch, info) {
  const { x: X, y: Y } = info, fr = (info.frame || 0) % 3, d = f.d;
  const N = (dx, dy) => { if (!dx && !dy) return ch; if (info.same && info.same(dx, dy)) return ch; const c = info.ch ? info.ch(dx, dy) : ch; return c === undefined || c === null || c === '' ? ch : c; };
  const memo = new Map(); const M = (dx, dy) => { const k = dx * 100 + dy; let v = memo.get(k); if (v === undefined) memo.set(k, v = N(dx, dy)); return v; };
  const all = fn => { for (let py = 0; py < 16; py++) for (let px = 0; px < 16; px++) { const c = fn(px, py, X * 16 + px, Y * 16 + py), i = (py * 16 + px) * 4; d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255; } };
  if (ch === ' ') return all(() => VOID);
  if (WATER(ch)) return all((px, py, wx, wy) => waterPix(ch, px, py, wx, wy, M, fr));
  if (ch === '^') return drawCliff(all, M);
  const MO = mouth(ch, M); if (MO) return drawMouth(all, M, ch, MO);
  if (ch === 'C') return drawWallTop(all, M, true);
  if (ch === 'W') return drawWallTop(all, M, false);
  const base = BASE[ch] ? BASE[ch](M, X, Y) : null, T = tex[KIND[ch]] || tex.grass, me = PRI[ch] ?? 0;
  const over = k => PRI[k] > me && PRI[k] >= 4, edged = PRI[ch] !== undefined && LIPW[ch] > -5 && any(M, over);
  const indoor = 'ftsrDc'.includes(ch); const uW = M(0, -1), lW = M(-1, 0), wallU = indoor ? uW === 'W' || uW === 'C' || uW === '^' : uW === '^', wallL = indoor ? lW === 'W' || lW === 'C' || lW === '^' : lW === '^';
  const wallUL = !wallU && !wallL && (M(-1, -1) === '^' || (indoor && 'WC'.includes(M(-1, -1))));
  all((px, py, wx, wy) => {
    let c = base ? base(px, py, wx, wy) : T(wx, wy);
    if (edged) {
      const q = near(px, py, M, over, 9, 4);
      if (q.d < 12) { const k = KIND[q.c], E = EDGE[k], wob = (noise(wx, wy, 4.2, 60) - .5) * 4.4 + (noise(wx, wy, 13, 61) - .5) * 2.4, e = q.d - LIPW[ch] - wob * (LIPW[ch] > 2 ? 1 : .55);
        const g = PRI[q.c] === 9; if (e < 0) c = g && e > -1.15 ? C.grass[q.dir === 'U' || q.dir === 'L' ? 1 : 2] : !g && e > -1 ? E[q.dir === 'U' || q.dir === 'L' ? 4 : 3] : tex[k === 'flowers' ? 'grass' : k](wx, wy);
        else if (g && e < (q.dir === 'U' || q.dir === 'L' ? 1.9 : 1)) c = dimIn(c, .8); else if (!g && e < 1 && (q.dir === 'U' || q.dir === 'L')) c = dim(c, .35); }
    }
    // contact shade beneath cliffs and walls (light comes from the top-left)
    const S = indoor && ch !== 'c' ? dimIn : dim; if (wallU) { const cliff = uW === '^', dep = cliff ? 3.4 + noise(wx, 7, 5, 62) * 2.6 : 4; if (cliff && ch !== '=' && ch !== 'p' && ch !== '>' ) { const K = Math.floor(wx / 7), hh = H(K, Y, 63); if (hh > .74) { const sx = mod(wx, 7) - 1 - Math.floor(hh * 40) % 3, sy = py - Math.floor(hh * 90) % 3, big = hh > .88 ? 4 : 3; if (sx >= 0 && sx < big && sy >= 0 && sy < 3 && !(sy === 0 && (sx === 0 || sx === big - 1))) return C.rock[sy === 2 ? 0 : sx === big - 1 ? 1 : sy === 0 || sx === 0 ? 4 : 3]; if (sy === 3 && sx >= 0 && sx < big) return S(c, 1.2); } } if (py < dep && !(cliff && M(-1, -1) !== '^' && px < 3 + py)) c = S(c, py < 2 ? 1.25 : .85); }
    else if (wallL) { const open = lW === '^' && M(-1, -1) !== '^', lim = open ? Math.min(3, (py - 2) * .5) : 2.6; if (px < lim + (lW === '^' ? (noise(1, wy, 4, 64) - .5) * 1.6 : 0)) c = S(c, .8); } else if (wallUL && Math.hypot(px, py) < 3.4) c = S(c, .8);
    return c;
  });
}

const BASE = {
  // ---- wooden dock: planks lie across the walking direction
  b(N) { const isb = k => k === 'b'; const hrun = 1 + run(N, isb, 1, 0) + run(N, isb, -1, 0), vrun = 1 + run(N, isb, 0, 1) + run(N, isb, 0, -1); const horiz = hrun > vrun; const eL = N(-1, 0) !== 'b', eR = N(1, 0) !== 'b', eU = N(0, -1) !== 'b', eD = N(0, 1) !== 'b';
    return (px, py, wx, wy) => { const a = horiz ? wx : wy, o = horiz ? wy : wx, i = Math.floor(a / 5), l = mod(a, 5), h = H(i, horiz ? Math.floor(wy / 64) : Math.floor(wx / 64), 70); let t = h > .7 ? 4 : h < .25 ? 2 : 3; if (l === 4) t = 1; else if (l === 0) t = Math.min(5, t + 1); else if (noise(horiz ? wx * 5 : wx, horiz ? wy : wy * 5, 8, 71) > .74) t = Math.max(1, t - 1);
      const side = horiz ? [eU ? py : 99, eD ? 15 - py : 99] : [eL ? px : 99, eR ? 15 - px : 99]; const e = Math.min(...side); if (e === 0 && (horiz ? N(0, side[0] < side[1] ? -1 : 1) : N(side[0] < side[1] ? -1 : 1, 0)) !== 'b') { t = WATER(horiz ? N(0, side[0] < side[1] ? -1 : 1) : N(side[0] < side[1] ? -1 : 1, 0)) ? 0 : 1; } else if (e === 2 && l === 2) t = 1; void o; return C.wood[t]; }; },
  // ---- stone stairs
  '>'(N) { const L = N(-1, 0) !== '>', R = N(1, 0) !== '>', cl = N(-1, 0) === '^', cr = N(1, 0) === '^'; return (px, py, wx, wy) => { const q1 = 2 + (noise(1, wy, 4, 74) > .55 ? 1 : 0), q2 = 14 - (noise(2, wy, 4, 75) > .55 ? 1 : 0); if (cl && L && px < q1) return px === q1 - 1 ? C.rock[0] : C.rock[H(0, wy >> 2, 76) > .5 ? 2 : 1]; if (cr && R && px >= q2) return px === q2 ? C.rock[noise(3, wy, 5, 77) > .5 ? 5 : 4] : C.rock[3]; if (L && !cl && px < 3) return C.stair[px === 0 ? 1 : px === 1 ? 5 : 2]; if (R && !cr && px > 12) return C.stair[px === 15 ? 0 : px === 13 ? 4 : 3]; const l = mod(wy, 5.334), k = l | 0; let c = C.stair[k === 0 ? 5 : k < 3 ? 4 : k === 3 ? 2 : 1]; if (L && px < 5 || R && px === 12) c = dim(c, L && px < 5 ? .7 : .2); if (k === 1 && H(wx >> 2, wy, 72) > .9) c = C.stair[3]; return c; }; },
  // ---- road with automatic centre line
  a(N) { const A = k => k === 'a' || k === 'z'; const u = run(N, A, 0, -1), dn = run(N, A, 0, 1), l = run(N, A, -1, 0), r = run(N, A, 1, 0), hh = u + dn + 1, ww = l + r + 1; const nearZ = k => k === 'z'; const midH = ww > hh && hh >= 2 && hh <= 6 && hh % 2 === 0 && u === hh / 2 - 1, midV = hh > ww && ww >= 2 && ww <= 6 && ww % 2 === 0 && l === ww / 2 - 1; const midH2 = ww > hh && hh % 2 === 0 && hh <= 6 && u === hh / 2, midV2 = hh > ww && ww % 2 === 0 && ww <= 6 && l === ww / 2; const lineC = hex('#ecd98c'); void nearZ;
    const pU = N(0, -1) === 'p', pL = N(-1, 0) === 'p';
    return (px, py, wx, wy) => { let c = tex.asphalt(wx, wy); const dash = a => mod(a, 16) >= 3 && mod(a, 16) < 13; if (((midH && py === 15) || (midH2 && py === 0)) && dash(wx)) c = lineC; if (((midV && px === 15) || (midV2 && px === 0)) && dash(wy)) c = lineC; if (pU && py < 2) c = dim(c, 1); if (pL && px < 1) c = dim(c, .8); return c; }; },
  z(N) { const l = run(N, 'z', -1, 0), r = run(N, 'z', 1, 0); const roadH = N(-l - 1, 0) === 'a' || N(r + 1, 0) === 'a'; const pU = N(0, -1) === 'p', pL = N(-1, 0) === 'p'; return (px, py, wx, wy) => { let c = tex.asphalt(wx, wy); const a = roadH ? wy : wx, o = roadH ? wx : wy; const e = roadH ? (l === 0 && px < 1) || (r === 0 && px > 14) : false; const k = mod(a, 8); if (!e && k >= 1 && k < 6 && !(H(wx >> 1, wy, 73) > .985 && k > 1)) c = k === 5 ? hex('#cfcfd4') : hex('#ecebe6'); void o; if (pU && py < 2) c = dim(c, 1); if (pL && px < 1) c = dim(c, .8); return c; }; },
  // ---- pavement with kerb
  p(N) { const A = k => k === 'a' || k === 'z'; const L = A(N(-1, 0)), R = A(N(1, 0)), U = A(N(0, -1)), D = A(N(0, 1)); const di = [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => A(N(a, b)));
    return (px, py, wx, wy) => { let c = tex.pave(wx, wy); const e = Math.min(L ? px : 99, R ? 15 - px : 99, U ? py : 99); if (D && py > 11) return py === 12 ? C.pave[5] : py === 15 ? C.pave[0] : (mod(wx, 8) === 7 ? C.pave[0] : C.pave[py === 13 ? 2 : 1]); if (e < 3) return e === 0 ? C.pave[1] : e === 1 ? C.pave[5] : C.pave[2]; di.forEach((v, i) => { if (v && !(i & 1 ? R : L) && !(i & 2 ? D : U)) { const q = Math.max(i & 1 ? 15 - px : px, i & 2 ? 15 - py : py); if (q < 3) c = q === 2 ? C.pave[5] : C.pave[2]; } }); return c; }; },
  // ---- woven rug with border that wraps the whole rug shape
  r(N) { const o = (a, b) => N(a, b) !== 'r'; const L = o(-1, 0), R = o(1, 0), U = o(0, -1), D = o(0, 1), d4 = [o(-1, -1), o(1, -1), o(-1, 1), o(1, 1)];
    return (px, py, wx, wy) => { let e = Math.min(L ? px : 99, R ? 15 - px : 99, U ? py : 99, D ? 15 - py : 99); d4.forEach((v, i) => { if (v) e = Math.min(e, Math.max(i & 1 ? 15 - px : px, i & 2 ? 15 - py : py)); }); const P = C.rug; if ((L && px < 1 || R && px > 14) && true) return (wy & 1) ? P[5] : dim(tex.wood(wx, wy), .8); if (e === 1) return P[0]; if (e === 0) return P[0]; if (e === 2 || e === 5) return P[4]; if (e < 5) return mod(wx + wy, 4) < 2 ? P[1] : P[2]; const a = Math.abs(mod(wx, 16) - 7.5), b = Math.abs(mod(wy, 16) - 7.5), s = a + b; if (s < 2) return P[5]; if (s < 4) return P[1]; if (s < 5) return P[4]; if (s > 14) return P[1]; return (wy & 1) ? P[2] : P[3]; }; },
  D(N, X, Y) { const under = ['f', 't', 's'].find(k => [[0, -1], [-1, 0], [1, 0]].some(([a, b]) => N(a, b) === k)) || 'f'; const T = tex[KIND[under]]; const G = pal('#3e5a3c', '#557a48', '#6f9a56', '#86b064', '#f3e6b4'); const L = N(-1, 0) !== 'D', R = N(1, 0) !== 'D'; void X; void Y; return (px, py, wx, wy) => { const x0 = L ? 1 : 0, x1 = R ? 14 : 15; if (px < x0 || px > x1 || py < 3 || py > 14) return T(wx, wy); if (py === 14) return G[0]; if (py === 3 || (L && px === x0) || (R && px === x1)) return G[1]; if (py === 5 || py === 12 || (L && px === x0 + 2) || (R && px === x1 - 2)) return G[4]; return ((px + py) & 1) ? G[2] : G[3]; }; },
};

// ---- cliff: grassy / rocky lip on top, chunky lit rock face, rubble foot. Flanks are eroded, never a straight edge
function cliffPix(N) {
  const rk0 = k => k === '^' || k === 'C'; const top = !rk0(N(0, -1)), bot = !rk0(N(0, 1)), sd = k => rk0(k) || k === 'c', L = !sd(N(-1, 0)), R = !sd(N(1, 0)); const above = N(0, -1); const soft = KIND[above] && PRI[above] >= 4 ? KIND[above] : null; const grassy = above === '.' || above === ','; const low = top && bot;
  const lk = N(-1, 0), rk = N(1, 0), bk = N(0, 1), st = k => k === '>'; const softB = PRI[bk] >= 4 && bk !== '=' ? KIND[bk === ',' ? '.' : bk] : null;
  const bg = (k, e, wx, wy) => WATER(k) ? (e < 1.4 ? FOAM : C.shal[3]) : KIND[k] ? tex[KIND[k]](wx, wy) : VOID;
  return (px, py, wx, wy) => {
    const cor = (bot && py > 9 ? (py - 9) ** 2 * .085 : 0) + (top && py < 5 && (WATER(lk) || WATER(rk) || !soft) ? (5 - py) * .5 : 0); const w1 = noise(wx, wy, 4, 80), wl = noise(0, wy, 4.5, 81) * 3 - .5 + cor, wr = noise(9, wy, 4.5, 82) * 3 - .5 + cor; const lz = top && soft && py < 5 ? 1.2 : 0;
    if (L && !st(lk) && px < wl - lz) return bg(lk, wl - px, wx, wy); if (R && !st(rk) && 15 - px < wr - lz) { const g = bg(rk, wr - 15 + px, wx, wy); return WATER(rk) ? g : dim(g, .7); }
    if (bot && softB) { const up = noise(wx, 9, 3.2, 85) * 4.4 - 1.5; if (15 - py < up) return dim(tex[softB](wx, wy), 1.2); if (15 - py < up + 1) return C.rock[0]; }
    let c = tex.rock(wx, wy);
    if (L && !st(lk) && px - wl < 1.4) c = C.rock[4]; if (R && !st(rk)) { const e = 15 - px - wr; if (e < 1) c = C.rock[0]; else if (e < 3.4) c = dim(c, .9); }
    if (bot) { if (py === 15) c = C.rock[0]; else if (py > (low ? 13 : 11) + w1 * 3) c = dim(c, .7); }
    if (top) {
      const T = soft ? tex[soft === 'flowers' ? 'grass' : soft] : KIND[above] && !WATER(above) ? tex[KIND[above]] : null, hard = T && !soft, E = soft ? EDGE[soft] : hard ? C.stair : C.rock; const lip = hard ? 4 : (grassy ? 4.6 : 3) + (noise(wx, 3, 3.4, 84) - .5) * (grassy ? 5 : 2.2);
      if (py < lip) { if (hard) return py === 0 ? C.stair[1] : py === 3 ? C.stair[2] : mod(wx, 12) === 11 ? C.stair[2] : C.stair[py === 1 ? 5 : 4]; if (py > lip - 1.2) return grassy ? C.grass[1] : E[2]; if (py > lip - 2.4) return grassy ? C.grass[4] : E[5]; return T ? T(wx, wy) : E[4]; }
      if (py < lip + 1) return C.rock[0]; if (py < lip + (low ? 1.8 : 2.6)) return dim(c, 1.1); if (py < lip + 4 && c === C.rock[3]) c = C.rock[4];
    }
    return c;
  };
}
const drawCliff = (all, N) => all(cliffPix(N));

// ---- cave mouth: 'C' or 'c' cells set into a cliff become a dark arch in the rock
function mouth(ch, N) {
  if (ch !== 'C' && ch !== 'c') return null; const l = run(N, ch, -1, 0, 5), r = run(N, ch, 1, 0, 5); if (l + r > 3 || N(-l - 1, 0) !== '^' || N(r + 1, 0) !== '^') return null; const up = N(0, -1), wide = (l + r + 1) * 16;
  if (ch === 'C') return up !== 'C' && N(0, 1) !== 'C' ? { l, wide, arch: true } : null; return up === '^' ? { l, wide, arch: true, floor: true } : up === 'C' || up === 'c' ? { l, wide, floor: true, deep: up === 'c' } : null;
}
function drawMouth(all, N, ch, m) {
  const N2 = (a, b) => { const k = N(a, b); return b === 0 && k === ch ? '^' : b === 1 && (k === 'c' || k === 'C') ? '^' : k; }; const R = cliffPix(N2), c0 = hex('#120e1c'), hw = m.wide / 2; void m.deep;
  all((px, py, wx, wy) => {
    const x = m.l * 16 + px + .5 - hw, w = noise(wx, wy, 3.4, 95) * 1.8; const side = hw - 1.4 - w; let e; // >0 inside the opening
    if (m.arch) { const top = m.floor ? 3 : 4, h = 16 - top, v = Math.max(0, 16 - py) / h; e = v > 1.3 ? -9 : (1 - Math.hypot(x / side, Math.pow(v, 1.5))) * Math.min(hw, 12); } else e = side - Math.abs(x);
    if (e < 0) return e > -1.6 && (x < 0 || py < 7) ? C.rock[x < 0 ? 1 : 4] : e > -1.6 ? C.rock[4] : R(px, py, wx, wy); if (e < 1.2) return C.rock[0];
    if (!m.floor) return c0; const f = tex.cavefloor(wx, wy), k = m.arch ? Math.max(0, (py - 6) / 10) : Math.min(1, .12 + py / 15); return mix(c0, f, Math.round(Math.min(1, Math.max(0, k + bay(wx, wy) * .22)) * 5) / 5);
  });
}

// ---- walls: front face when floor lies below, otherwise the dark top seen from above, with a lit rim
function drawWallTop(all, N, cave) {
  const me = cave ? 'C' : 'W'; const solid = k => k === me || k === ' '; const face = !solid(N(0, 1)); const P = cave ? C.cwall : null;
  const topC = cave ? hex('#221c34') : hex('#33263a'), rimA = cave ? C.cwall[3] : hex('#8d6456'), rimB = cave ? C.cwall[2] : hex('#5c3f48');
  const o = (a, b) => !solid(N(a, b)); const L = o(-1, 0), R = o(1, 0), U = o(0, -1), dUL = o(-1, -1), dUR = o(1, -1), dDL = o(-1, 1), dDR = o(1, 1);
  // a neighbouring face cell occupies its whole cell: the top's rim must also run along it
  all((px, py, wx, wy) => {
    if (face) {
      if (cave) { const lip = 3 + (noise(wx, 5, 4, 90) - .5) * 3; if (py < lip) return py > lip - 1.2 ? C.cwall[5] : py > lip - 2.2 ? C.cwall[3] : topC; let c = tex.cavewall(wx, wy); if (py < lip + 1) return P[0]; if (py > 13) c = py === 15 ? P[0] : dim(c, 1); if (L && px < 2) c = P[4]; if (R && px > 13) c = P[px === 15 ? 0 : 1]; return c; }
      if (py < 2) return py === 0 ? rimB : rimA; if (py === 2) return C.wood[0]; if (L && px === 0 || R && px === 15) return C.plaster[0];
      if (py < 10) { if (py === 3) return C.plaster[1]; const st = mod(wx, 8); return st === 3 && mod(wy, 4) === 1 ? C.plaster[1] : st === 7 && mod(wy, 4) === 3 ? C.plaster[1] : C.plaster[py === 4 ? 2 : 3]; }
      if (py === 10) return C.wood[5]; if (py === 11) return C.wood[1]; if (py === 15) return C.wood[0]; if (py === 14) return C.wood[1]; const l = mod(wx, 8); return C.wood[l === 0 ? 4 : l === 7 ? 1 : 3];
    }
    const wv = cave ? (noise(wx, wy, 5, 91) - .5) * 2.4 : 0; let e = Math.min(L ? px : 99, R ? 15 - px : 99, U ? py : 99); if (!L && !U && dUL) e = Math.min(e, Math.max(px, py)); if (!R && !U && dUR) e = Math.min(e, Math.max(15 - px, py)); if (!L && dDL) e = Math.min(e, Math.max(px, 15 - py)); if (!R && dDR) e = Math.min(e, Math.max(15 - px, 15 - py));
    e += wv; if (e < 1) return rimB; if (e < 2) return rimA; if (e < 3) return rimB; if (cave && noise(wx, wy, 9, 92) > .72) return C.cwall[1]; return topC;
  });
}
export { C as TILE_PALETTE, tex as TILE_TEX, H as tileHash };
