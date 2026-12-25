// CIELO & CUERPO — hands, eyes, paper, a shoe, a clock and the things that hang in the sky.
// Each creature: fn(f, view, pose)  view: 'front' | 'back'   pose: 0 idle, 1 second animation frame

import { Forge } from '../../core/forge.js';

const INK = '#2a1838';
// Big storybook eye: white, coloured iris (dark rim, bright belly), pupil, two sparkles, top lash line.
function bigEye(f, x, y, { rx = 4, ry = 5, c = '#3a78d8', look = -1, dy = 0, lash = INK, wink = false, lid = 0 } = {}) {
  if (wink) { f.line([[x - rx, y], [x - rx / 2, y + 2], [x + rx / 2, y + 2], [x + rx, y]], lash, { smooth: true }); return; }
  const small = rx <= 4.2, w = f.w; if (small) { x = Math.round(x); y = Math.round(y); rx = Math.round(rx); ry = Math.round(ry); }
  const M = small ? f._mask((a, b) => (Math.abs(a - x) / (rx + .35)) ** 2.5 + (Math.abs(b - y) / (ry + .35)) ** 2.5 <= 1) : f.mEll(x, y, rx + .3, ry + .3);
  f.fill(M, { c: '#ffffff', flat: 5, line: false });
  if (small) f.inside(() => { // small eyes are hand-placed pixels
    const n = rx < 3 ? 3 : 5, rows = n === 3 ? ['.K.', 'WWK', 'WKK', 'KKK', 'DLD', 'LLL', '.L.'] : ['.KKK.', 'KWWKK', 'KWWKK', 'KKKKK', 'KDDDK', 'DLLWD', '.LLL.'];
    if (ry < 4) rows.splice(3, 1);
    f.px(x + look - (n >> 1), y - 3 + Math.round(dy), rows, { K: INK, W: '#ffffff', D: c, L: c + ':4' });
  });
  else f.inside(() => {
    const ix = x + look, iy = y + dy, a = Math.max(1.5, rx * .72), b = ry * .82;
    f.ell(ix, iy, a + .3, b + .3, { c, flat: 1, line: false });
    f.ell(ix, iy + b * .35, a * .7, b * .55, { c, flat: 4, line: false });
    f.ell(ix, iy - .3, Math.max(.8, a * .5), b * .55, { c: INK, flat: 0, line: false });
    f.dot(ix - 1, iy - b * .55, '#ffffff:5'); if (ry > 4) { f.dot(ix - 1, iy - b * .55 + 1, '#ffffff:5'); f.dot(ix - 2, iy - b * .55, '#ffffff:5'); f.dot(ix + 1, iy + b * .5, '#ffffff:5'); }
    if (lid) for (let i = -rx - 1; i <= rx + 1; i++) for (let j = 0; j < lid; j++) f.dot(x + i, y - ry + j, lash);
  });
  for (let i = w; i < M.length; i++) if (M[i] && !M[i - w] && (i / w | 0) < y + f.oy) { const X = i % w, Y = (i / w | 0) - 1, m = f._flip; f._flip = null; f.dot(X - f.ox, Y - f.oy, lash); f._flip = m; }
}
const bead = (f, x, y, c, r = 1.9) => f.ell(x, y, r, r, { c, line: true });
const spark = (f, x, y, c, big) => { f.dot(x, y, c + ':5'); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { f.dot(x + a, y + b, c); if (big) f.dot(x + 2 * a, y + 2 * b, c); } };

// Origami: flat facets with crisp folds, optionally ruled like a school notebook
const paperMats = f => f.mat('paper', ['#3a3468', '#8c8cc4', '#c0c4e8', '#e6e8f8', '#fbfaf4', '#ffffff']).mat('blue', '#5aa0e8').mat('back', '#48b4f0').mat('red', '#f04858').mat('gold', '#ffc83c');
function facet(f, pts, tone, { rule = 0, c = 'paper' } = {}) {
  const m = f.mPoly(pts), w = f.w, solid = i => !m[i] && f.d[i * 4 + 3], E = [];
  m.forEach((q, i) => { if (q && (solid(i - 1) || solid(i + 1) || solid(i - w) || solid(i + w))) E.push(i); });
  f.fill(m, { c, flat: tone, line: false });
  if (rule) f.inside(() => { const cx = pts.reduce((a, q) => a + q[0], 0) / pts.length; for (let y = 1; y < 64; y += 4) f.line([[0, y + (32 - cx) * .1], [63, y - (32 - cx) * .1]], tone > 3 ? 'blue:4' : 'blue:3'); }, m);
  for (const i of E) f.dot(i % w, i / w | 0, c + ':0');
}
const star5 = (cx, cy, R, r, rot) => Array.from({ length: 10 }, (_, i) => { const a = (-90 + rot + i * 36) * Math.PI / 180, q = i & 1 ? r : R; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; });

export default {
  // ------------------------------------------------------------------ la mano
  mano(f, v, p) {
    f.mat('clay', '#e8935e').mat('nail', '#f0407a').mat('teal', '#28b0a8').mat('gold', '#ffc83c').mat('fluff', '#fff2dc').mat('mouth', '#8a2440');
    const F = v === 'front', X = x => F ? x : 64 - x, k = p ? 2 : 0, b = p ? 1 : 0;
    const L = (pts, o = {}) => f.limb(pts.map(([x, y, r]) => [X(x), y, r]), { c: 'clay', ...o });
    const nail = (x, y) => { if (!F) return; f.px(Math.round(x) - 2, Math.round(y) - 2, ['.nn.', 'nwnn', 'nnnn', '.dd.'], { n: 'nail', w: 'nail:5', d: 'nail:1' }); };
    // fingertip legs, trotting: outer pair first
    L([[43, 43, 5], [49, 49, 4.6], [49, 57 - k, 4.3]], { tone: -1 }); nail(49, 58 - k);
    L([[22, 44, 5], [16, 50, 4.6], [16, 57.6 - (p ? 0 : 2), 4.3]]); nail(15.5, 58.6 - (p ? 0 : 2));
    // palm
    f.blob([f.mEll(X(32.5), 41, 14, 10.5), f.mEll(X(33), 45, 12.5, 7), f.mLimb([[X(34), 36, 9], [X(38), 25, 7.4]])], { c: 'clay' });
    L([[37.5, 48, 4.8], [38, 53, 4.6], [38, 57 - (p ? 0 : 1), 4.4]]); nail(38, 58 - (p ? 0 : 1));
    L([[27, 48, 4.8], [26, 53, 4.6], [26, 57.4 - k, 4.4]]); nail(26, 58.4 - k);
    f.blob([f.mEll(X(32.5), 42.5, 12.5, 9)], { c: 'clay', line: false, flat: 3 });
    // it lives in the end of a woven sleeve
    f.poly([[30, 26 - b], [32, 16 - b], [49, 18 - b], [47, 28 - b]].map(([x, y]) => [X(x), y]), { c: 'teal' });
    f.inside(() => { for (let i = 0; i < 6; i++) f.line([[X(28 + i * 4), 23 - b], [X(30 + i * 4), 21 - b], [X(32 + i * 4), 23 - b]], 'gold'); });
    f.ell(X(40.5), 17 - b, 9, 2.8, { c: 'nail' });
    f.limb([[X(30), 25 - b, 2.5], [X(38), 25.6 - b, 2.7], [X(46.5), 27.6 - b, 2.5]], { c: 'fluff' });
    // thumb: always a thumbs-up
    L([[23, 43, 5], [13, 40, 5], [10.5, 32 - k, 4.4], [10.5, 26 - k, 4.2]]); f.line([[X(8), 34 - k], [X(12), 35 - k]], 'clay:1'); nail(9.6, 25 - k);
    if (F) {
      f.ell(31, 40, 7.6, 7.8, { c: INK, flat: 0 }); bigEye(f, 31, 40, { rx: 6.4, ry: 6.6, c: '#28b0a8', look: -1 });
      f.poly([[28, 49], [35, 49], [33.6, 53], [29.6, 53]], { c: 'mouth', flat: 2, line: false }); f.px(27, 48, ['#.......#', '.#######.'], { '#': INK }); f.px(30, 52, ['###'], { '#': 'nail:4' });
      f.px(21, 45, ['###', '###'], { '#': 'nail:4' }); f.px(40, 45, ['###', '###'], { '#': 'nail:4' });
    } else for (const x of [22, 29, 36, 43]) f.line([[X(x - 2), 46], [X(x), 44.6], [X(x + 2), 46]], 'clay:1');
  },
  // ------------------------------------------------------------------ el manotazo
  manotazo(f, v, p) {
    f.mat('clay', '#d8764a').mat('rock', '#a8583e').mat('nail', '#f0407a').mat('teal', '#28b0a8').mat('gold', '#ffc83c').mat('glow', '#ffd84a');
    const F = v === 'front', X = x => F ? x : 63 - x, s = p ? 2 : 0;
    for (const x of [21, 42]) { f.limb([[X(x), 52, 5.5], [X(x + (x < 30 ? -2 : 2)), 58, 5.4]], { c: 'rock' }); f.ell(X(x + (x < 30 ? -3 : 2)), 59.6, 7, 3, { c: 'rock' }); }
    const seg = (pts) => { for (let i = 0; i < pts.length; i++) { const [x0, y0, x1, y1, r] = pts[i]; f.limb([[X(x0), y0, r], [X(x1), y1, r - .3]], { c: 'clay', bevel: 4 }); } };
    seg([[14, 27, 10, 22, 5], [8 - s / 2, 17, 6.6 - s / 2, 13 + s / 2, 4.7]]);
    seg([[22, 20, 20, 15, 5.4], [18 - s, 10, 17 - s, 7, 5]]);
    seg([[34, 18, 34, 13, 5.6], [34 - s, 8, 34 - s, 6.6, 5.1]]);
    seg([[45, 21, 47, 16, 5.3], [50 - s, 11, 51 - s, 8.6, 4.9]]);
    seg([[48, 40, 53, 36, 5.8], [56, 31, 57 - s, 27, 4.9]]);
    f.blob([f.mPoly([[9, 27], [16, 20], [30, 17], [44, 19], [52, 28], [52, 41], [44, 50], [20, 50], [11, 42]])], { c: 'clay', bevel: 9 });
    f.line([[X(18), 13], [X(22), 14]], 'gold');
    // rings + bracelet
    f.limb([[X(17), 49, 4], [X(31), 52, 4.2], [X(46), 49, 4]], { c: 'gold', bevel: 4 });
    [[17, 'teal'], [24, 'nail'], [31.5, 'teal'], [39, 'nail'], [46, 'teal']].forEach(([x, c]) => bead(f, X(x), 51.5 - Math.abs(x - 31.5) * .16, c, 2.7));
    const crack = pts => { f.line(pts.map(([x, y]) => [X(x), y + 1]), 'rock:1'); f.line(pts.map(([x, y]) => [X(x), y]), 'glow:4'); };
    crack([[48, 25], [45, 29], [47, 32], [44, 36]]); crack([[13, 38], [17, 41], [16, 44]]); crack([[22, 21], [24, 24], [22, 26]]);
    if (F) {
      bigEye(f, 30, 32, { rx: 7, ry: 5.4, c: '#28b0a8', look: -1 });
      f.poly([[19, 22], [31, 26], [41, 21], [42, 25], [31, 30], [20, 26]], { c: 'rock' });
      f.poly([[18, 39], [30, 41], [42, 38], [40, 45], [31, 47], [21, 45]], { c: 'rock', flat: 0 });
      f.inside(() => { for (let i = 0; i < 6; i++) f.px(18 + i * 4, 39, ['###', '###', '###'], { '#': '#fff4dc' }); });
    } else {
      // the back of a hand: fingernails, knuckles, tendons
      for (const [x, y, a] of [[7 - s, 14, 2.9], [17 - s, 8, 3.1], [34 - s, 7.4, 3.2], [50.6 - s, 9.8, 3], [57 - s, 28, 2.8]]) { f.ell(X(x), y, a, a + .6, { c: 'nail', bevel: 2 }); f.dot(X(x) - 1, y - 2, 'nail:5'); }
      for (const [x, y] of [[16, 27], [26, 24], [36, 24], [45, 27]]) { f.ell(X(x), y, 4, 2.8, { c: 'clay', line: false, tone: 1 }); f.line([[X(x - 3), y + 3], [X(x), y + 4], [X(x + 3), y + 3]], 'clay:1'); }
      for (const [x, d] of [[18, 3], [27, 1], [36, -1], [44, -3]]) f.line([[X(x), 32], [X(x + d), 42]], 'clay:2');
      crack([[24, 34], [29, 37], [27, 41], [33, 45]]); crack([[40, 33], [38, 37], [41, 40]]);
    }
  },
  // ------------------------------------------------------------------ el ojo
  ojo(f, v, p) {
    f.mat('white', '#fff6e8').mat('lid', '#2c50c8').mat('sky', '#5cc8f4').mat('gold', '#ffc83c').mat('red', '#f05868');
    const F = v === 'front', k = p ? 5 : 0;
    // tassel tail
    f.line([[32, 48], [32, 53]], 'gold:1'); f.poly([[30, 53], [35, 53], [37, 61 - p], [28 + p, 61]], { c: 'red' }); f.line([[31, 56], [30, 60]], 'red:1').line([[33, 56], [34, 60]], 'red:1'); bead(f, 32.5, 51, 'gold', 2.7);
    // lash wings
    f.mirror(32, () => { for (const [a, b, c, d, r] of [[42, 38, 55, 40 - k * .4, 57, 35 - k], [44, 31, 57, 29 - k * .7, 60, 22 - k], [42, 23, 53, 17 - k * .7, 56, 9 - k * .4]].map(q => [q[0], q[1], q[2], q[3], [q[4], q[5]]])) f.limb([[a, b, 4.4], [c, d, 3], [r[0], r[1], .8]], { c: 'lid' }); });
    f.ell(32, 32, 17.5, 17.5, { c: F ? 'white' : 'lid' });
    if (F) {
      f.line([[43, 42], [40, 43], [38, 46]], 'red:4').line([[46, 36], [44, 38]], 'red:4');
      f.ell(29, 34, 11, 11.5, { c: 'lid', flat: 2, line: false }); f.ell(29, 34, 8.6, 9, { c: 'white', flat: 4, line: false }); f.ell(29, 34, 6.8, 7.2, { c: 'sky', flat: 3, line: false }); f.ell(29, 36, 5, 4, { c: 'sky', flat: 4, line: false });
      f.ell(29, 34, 3.7, 4.5, { c: INK, flat: 0, line: false });
      f.px(23, 27, ['.##', '###', '##.'], { '#': '#ffffff:5' }); f.px(33, 38, ['.#', '#.'], { '#': '#ffffff:5' });
      // upper lid
      const lid = f.cut(f.mEll(32, 32, 18.4, 18.4), f.mEll(30, p ? 40 : 41, 22, 17.5)); f.fill(lid, { c: 'lid' });
      f.line([[23, 19], [32, 17], [40, 19]], 'gold', { smooth: true });
    } else {
      f.line([[17, 40], [32, 45], [47, 40]], 'white:3', { smooth: true }); f.line([[23, 20], [32, 17], [41, 20]], 'gold', { smooth: true }); f.ell(32, 30, 5, 5, { c: 'gold' }); f.ell(32, 30, 2.6, 2.6, { c: 'sky' });
    }
  },
  // ------------------------------------------------------------------ el ojazo
  ojazo(f, v, p) {
    f.mat('white', '#fff6e8').mat('lid', '#2c50c8').mat('sky', '#5cc8f4').mat('gold', '#ffc83c').mat('red', '#f05868')
      .mat('fan', '#2cb89a').mat('lash', '#2a2a78');
    const F = v === 'front', cx = 32, cy = 40;
    const plume = (deg, len, r) => { const a = deg * Math.PI / 180, x = cx + Math.cos(a) * len, y = cy - Math.sin(a) * len; f.limb([[cx, cy, 3], [cx + Math.cos(a) * len * .6, cy - Math.sin(a) * len * .6, 4], [x, y, r]], { c: 'fan' }); if (F) { f.ell(x, y, r - 1.4, r - 1.4, { c: 'gold', flat: 3, line: false }); f.ell(x, y, r - 2.4, r - 2.4, { c: 'lid', flat: 2, line: false }); f.dot(x, y, 'sky:4'); f.dot(x - 1, y, 'sky:4'); f.dot(x, y - 1, 'sky:5'); } else { f.line([[cx, cy], [x, y]], 'fan:4'); f.ell(x, y, r - 1.6, r - 1.6, { c: 'fan', flat: 1, line: false }); f.ell(x, y, r - 2.8, r - 2.8, { c: 'gold', flat: 3, line: false }); } };
    f.ell(32, 30, 24, 21, { c: 'fan', tone: -1 });
    for (const d of [-8, 24, 57, 90, 123, 156, 188]) plume(d + (p ? 2 : 0), Math.abs(d - 90) < 50 ? 32 : 25.5, 5.4);
    for (const d of [8, 41, 73, 107, 139, 172]) plume(d - (p ? 2 : 0), 23, 4.8);
    f.mirror(32, () => { f.line([[36, 54], [37, 61]], 'gold:2').line([[37, 54], [38, 61]], 'gold:3').line([[34, 61], [41, 61]], 'gold:2'); });
    f.blob([f.mEll(32, 48, 9, 8.5), f.mEll(32, 38, 6, 8)], { c: 'lid' });
    if (F) {
      f.line([[27, 47], [32, 50], [37, 47]], 'gold', { smooth: true }); f.ell(32, 51, 2, 2.4, { c: 'red' });
      f.mirror(32, () => { for (const [a, b, c, d] of [[40, 20, 47, 10], [44, 23, 54, 15], [46, 27, 59, 23]]) f.limb([[a, b, 3], [(a + c) / 2 + 1.5, (b + d) / 2 + 1.5, 2.4], [c, d - (p ? 1 : 0), 1]], { c: 'lash' }); });
      f.poly([[16, 27], [24, 18], [33, 16], [42, 19], [49, 27], [41, 36], [32, 38], [23, 36]], { c: 'white', smooth: true });
      const M = f.last; f.inside(() => { f.ell(31, 27, 10, 10.5, { c: 'lid', flat: 2, line: false }); f.ell(31, 27, 8, 8.5, { c: 'white', flat: 4, line: false }); f.ell(31, 27, 6.6, 7.2, { c: 'sky', flat: 3, line: false }); f.ell(31, 29.5, 4.6, 3.6, { c: 'sky', flat: 4, line: false }); f.ell(31, 27, 3.5, 4.3, { c: INK, flat: 0, line: false }); f.px(26, 21, ['.##', '###', '##.'], { '#': '#ffffff:5' }); f.dot(35, 31, '#ffffff:5'); }, M);
      f.fill(f.cut(f.mPoly([[13, 27], [20, 16], [32, 12], [44, 16], [52, 27], [42, 22], [32, 19], [23, 22]]), f._mask(() => false)), { c: 'lid' });
      f.line([[21, 18], [32, 14], [43, 18]], 'gold', { smooth: true });
      f.poly([[29, 37], [35, 37], [32, 43]], { c: 'gold' });
    } else {
      f.ell(32, 27, 13, 11, { c: 'lid' }); f.line([[21, 30], [32, 35], [43, 30]], 'gold', { smooth: true });
    }
  },
  // ------------------------------------------------------------------ el papel
  papel(f, v, p) {
    paperMats(f); const F = v === 'front', X = x => F ? x : 63 - x, k = p ? 3 : 0;
    const P = (pts, t, o) => facet(f, pts.map(([x, y]) => [X(x), y]), t, o);
    const ears = () => {
      P([[10, 20], [18, 20], [15, 32], [5, 45 - k], [2, 33]], 3, { c: 'back' }); P([[30, 20], [38, 20], [46, 32], [44, 45 - k], [34, 32]], 2, { c: 'back' });
      f.line([[X(10), 22], [X(5), 33], [X(6), 41 - k]], 'back:4').line([[X(36), 22], [X(42), 33]], 'back:3');
    };
    const tail = () => { P([[45, 53], [50, 36 + k / 2], [60, 25 + k], [60, 41 + k / 2], [53, 57]], 3, { c: 'back' }); f.line([[X(49), 54], [X(59), 27 + k]], 'back:1'); P([[50, 36 + k / 2], [60, 25 + k], [60, 41 + k / 2]], 4, { c: 'back' }); };
    if (F) {
      tail();
      P([[24, 38], [40, 38], [52, 49], [55, 61], [27, 61]], 3, { rule: 1 });               // sitting back
      P([[40, 52], [48, 49], [57, 61], [36, 61]], 4); f.line([[42, 53], [46, 60]], 'paper:2'); // haunch
      P([[18, 42], [35, 42], [37, 52], [27, 57], [18, 52]], 5);                              // chest
      P([[28, 50], [36, 48], [36, 61], [28, 61]], 3); P([[18, 48], [27, 50], [26, 61], [17, 61]], 4);
      P([[10, 20], [38, 20], [42, 33], [30, 48], [19, 48], [6, 33]], 4); const H = f.last;
      f.inside(() => { for (const y of [27, 30]) f.line([[0, y], [46, y]], 'blue:4'); f.poly([[6, 38], [24, 39], [42, 38], [30, 49], [18, 49]], { c: 'paper', flat: 3, line: false }); for (const x of [19, 23, 27]) f.px(x, 22, ['##', '##'], { '#': 'paper:1' }); }, H);
      ears();
      bigEye(f, 18, 33, { rx: 3, ry: 4, c: '#3a78d8', look: 0 }); bigEye(f, 30, 33, { rx: 3, ry: 4, c: '#3a78d8', look: 0 });
      f.px(21, 38, ['#####', '.###.', '..#..'], { '#': '#3a3058' }); f.dot(22, 38, '#ffffff');
      f.px(20, 41, ['#..#..#', '.##.##.'], { '#': '#3a3058' }); f.px(22, 43, ['###', '.#.'], { '#': 'red' });
      f.px(12, 38, ['###', '###'], { '#': 'red:4' }); f.px(33, 38, ['###', '###'], { '#': 'red:4' });
    } else {
      P([[14, 42], [40, 42], [53, 51], [56, 61], [10, 61], [11, 50]], 4, { rule: 1 });
      f.line([[X(27), 44], [X(31), 60]], 'paper:1'); P([[10, 52], [18, 51], [22, 61], [7, 61]], 3); P([[42, 50], [50, 50], [57, 61], [38, 61]], 3);
      tail();
      P([[10, 20], [38, 20], [42, 33], [32, 46], [17, 46], [6, 33]], 4, { rule: 1 }); f.line([[X(24), 21], [X(24), 45]], 'paper:2');
      for (const x of [19, 23, 28]) f.px(X(x) - 1, 22, ['##', '##'], { '#': 'paper:1' });
      ears();
    }
  },
  // ------------------------------------------------------------------ el papelón
  papelon(f, v, p) {
    paperMats(f); f.mat('mouth', '#a82848'); const F = v === 'front', X = x => F ? x : 63 - x, k = p ? 3 : 0;
    const P = (pts, t, o) => facet(f, pts.map(([x, y]) => [X(x), y]), t, o), M = (pts, t, o) => P(pts.map(([x, y]) => [62 - x, y]), t, o);
    const mark = (x, y, r) => f.px(F ? x : 63 - x - r[0].length + 1, y, r, { '#': 'red', 'o': 'red:4' });
    const wing = [[25, 36], [18, 13], [2, 4 + k], [5, 15 + k], [2, 27 + k], [9, 27 + k], [11, 39 + k], [24, 43]];
    const wings = () => {
      P(wing, 4, { rule: 1 }); M(wing, F ? 3 : 4, { rule: 1 });
      for (const q of [[5, 15 + k], [9, 27 + k]]) { f.line([[X(24), 38], [X(q[0]), q[1]]], 'paper:1'); f.line([[X(38), 38], [X(62 - q[0]), q[1]]], 'paper:1'); }
      // the teacher's red pen
      mark(6, 14 + k, ['##...##', '.##.##.', '..###..', '..###..', '.##.##.', '##...##']);
      mark(51, 14 + k, ['.####.', '##..##', '....##', '..###.', '..##..', '......', '..##..']);
    };
    const tail = () => { P([[40, 51], [51, 54], [54, 48], [50, 47], [58, 36], [61, 48], [58, 47], [57, 58], [48, 61], [40, 60]], 3, { c: 'back' }); f.line([[X(58), 37], [X(55), 50], [X(49), 58]], 'back:4'); };
    if (F) {
      wings(); tail();
      M([[17, 49], [30, 50], [30, 61], [12, 61]], 3); P([[17, 49], [30, 50], [30, 61], [12, 61]], 4);
      P([[23, 34], [39, 34], [46, 49], [39, 59], [23, 59], [16, 49]], 3);
      P([[25, 34], [37, 34], [40, 49], [31, 59], [22, 49]], 4, { c: 'back' }); for (const y of [50, 53]) f.line([[25, y], [31, y + 2], [37, y]], 'back:2');
      // two bashful forefingers
      P([[18, 38], [25, 37], [31, 45], [28, 49]], 5); M([[18, 38], [25, 37], [31, 45], [28, 49]], 3);
      P([[19, 14], [13, 2], [28, 9]], 4, { c: 'back' }); M([[19, 14], [13, 2], [28, 9]], 2, { c: 'back' });
      
      P([[21, 9], [41, 9], [47, 20], [42, 30], [38, 38], [24, 38], [20, 30], [15, 20]], 4); const H = f.last;
      f.inside(() => { f.poly([[31, 8], [50, 8], [50, 40], [38, 40]], { c: 'paper', flat: 3, line: false }); f.poly([[26, 8], [36, 8], [31, 21]], { c: 'back', flat: 3, line: false }); f.poly([[21, 28], [41, 28], [37, 40], [25, 40]], { c: 'paper', flat: 5, line: false }); }, H);
      f.line([[21, 29], [27, 27], [35, 27], [41, 29]], 'paper:2');
      f.px(27, 29, ['#.......#'], { '#': INK });
      bigEye(f, 24, 20, { rx: 4, ry: 5, c: '#3a78d8', look: -1 }); bigEye(f, 38, 20, { rx: 4, ry: 5, c: '#3a78d8', look: -1 });
      f.line([[18, 13], [24, 11]], INK).line([[37, 11], [43, 13]], INK);                        // worried brows
      f.px(17, 25, ['.####', '#####', '.####'], { '#': 'red:4' }); f.px(41, 25, ['####.', '#####', '####.'], { '#': 'red:4' });
      f.px(24, 32, ['###############', '#wwKwwKwwKwwKw#', '.#wKwwKwwKwwK#.', '..###########..'].map(r => r.slice(0, 15)), { '#': 'mouth:1', w: '#ffffff', K: 'paper:2' });
    } else {
      P([[17, 49], [30, 50], [30, 61], [12, 61]], 3); M([[17, 49], [30, 50], [30, 61], [12, 61]], 3);
      P([[23, 32], [39, 32], [47, 48], [40, 59], [22, 59], [15, 48]], 4, { rule: 1 });
      wings();
      P([[27, 33], [35, 33], [37, 47], [31, 53], [25, 47]], 3); f.line([[X(31), 34], [X(31), 52]], 'paper:1'); tail();
      P([[19, 14], [13, 2], [28, 9]], 3, { c: 'back' }); M([[19, 14], [13, 2], [28, 9]], 3, { c: 'back' });
      
      P([[21, 9], [41, 9], [47, 20], [42, 30], [36, 37], [26, 37], [20, 30], [15, 20]], 4, { rule: 1 });
      P([[25, 9], [37, 9], [31, 30]], 3, { c: 'back' }); f.line([[X(31), 10], [X(31), 29]], 'back:1');
    }
  },
  // ------------------------------------------------------------------ el zapato
  zapato(f, v, p) {
    f.mat('hide', '#a8643a').mat('sole', '#5a3a34').mat('sock', '#ffeccc').mat('lace', '#ffc83c').mat('patch', '#38b0a0').mat('mouth', '#a82848').mat('tongue', '#ff7a88').mat('tooth', '#fff6e0');
    const k = p ? 2 : 0;
    if (v === 'back') {
      f.limb([[38, 16, 1.5], [46, 9, 1.4], [54, 11 - k, 1.4], [56, 5 - k, 1.6]], { c: 'lace' }); f.limb([[27, 16, 1.5], [20, 7, 1.4], [12, 10 - k, 1.4], [9, 4 - k, 1.6]], { c: 'lace' });
      f.ell(40, 48, 17, 10, { c: 'hide' }); f.limb([[24, 58, 4], [54, 56, 3.6]], { c: 'sole', bevel: 3 });
      f.poly([[17, 18], [46, 18], [45, 36], [48, 50], [44, 56], [19, 56], [15, 48], [18, 34]], { c: 'hide', smooth: true });
      f.poly([[26, 25], [37, 25], [39, 55], [24, 55]], { c: 'hide', tone: -1 }); for (let y = 28; y < 54; y += 3) { f.dot(25, y, 'lace'); f.dot(38, y, 'lace'); }
      f.limb([[19, 58, 4.4], [44, 58, 4.4]], { c: 'sole', bevel: 3 });
      f.limb([[17, 18, 4.5], [31, 20, 4.8], [46, 18, 4.5]], { c: 'sock' }); for (let x = 16; x < 48; x += 4) f.line([[x, 17], [x, 21]], 'sock:2');
      f.limb([[31, 15, 2], [31, 24, 2]], { c: 'patch' }); return;
    }
    // sole = lower jaw
    f.limb([[8, 55 + k * .5, 4], [22, 58, 4.4], [40, 57.5, 4.4], [55, 57, 4.6]], { c: 'sole', bevel: 3 });
    f.poly([[6, 42], [38, 42], [44, 55], [22, 55], [7, 52 + k * .5]], { c: 'mouth', flat: 1, line: false });
    f.limb([[36, 53, 3], [24, 51, 3], [15, 51 + k * .5, 2.6]], { c: 'tongue' });
    for (const x of [6, 11, 16]) f.poly([[x - 1, 53], [x + 1.5, 47], [x + 4, 53]], { c: 'tooth', flat: 4 });
    // upper
    f.poly([[34, 15], [57, 15], [56, 32], [59, 50], [55, 55], [40, 54], [34, 48], [18, 45 - k], [6, 45 - k], [4, 38 - k], [10, 30 - k], [22, 28], [32, 26]], { c: 'hide', smooth: true });
    f.poly([[4, 45 - k], [4, 36 - k], [11, 29 - k], [17, 33 - k], [18, 46 - k]], { c: 'hide', tone: 1, smooth: true }); // toecap
    for (const x of [7, 12, 17, 22, 27]) f.poly([[x - 2, 44 - k * (x < 20)], [x + 3, 44 - k * (x < 20)], [x + .5, 50 - k * (x < 20)]], { c: 'tooth', flat: 5 });
    f.line([[4, 43 - k], [18, 44 - k], [32, 46], [40, 53], [54, 54]], 'lace:2', { smooth: true });
    f.limb([[36, 15, 4], [46, 17, 4.6], [56, 14, 4]], { c: 'sock' }); for (const x of [36, 40, 44, 48, 52, 56]) f.line([[x, 13], [x, 18]], 'sock:2');
    // patch
    f.poly([[44, 35], [54, 33], [56, 44], [46, 46]], { c: 'patch' }); for (const [x, y] of [[46, 33], [50, 32], [48, 47], [53, 46], [43, 38], [44, 43]]) f.dot(x, y, 'sock');
    // lacing + antennae
    for (const [x, y] of [[36, 23], [35, 29]]) f.limb([[x - 2, y, 1.3], [x + 5, y + 2, 1.3]], { c: 'lace' });
    f.limb([[34, 19, 1.7], [28, 10, 1.5], [18, 9 + k, 1.5], [16, 15 + k, 1.7]], { c: 'lace' }); f.limb([[38, 18, 1.7], [37, 7, 1.5], [29, 3 + k * .5, 1.5], [24, 5 + k * .5, 1.7]], { c: 'lace' });
    bigEye(f, 28, 29, { rx: 4, ry: 5, c: '#38b0a0', look: -1 }); bigEye(f, 17, 30 - k * .5, { rx: 3, ry: 4, c: '#38b0a0', look: -1 });
    f.line([[24, 20], [31, 21]], 'sole:1').line([[13, 24], [17, 22]], 'sole:1');
  },
  // ------------------------------------------------------------------ el reloj
  reloj(f, v, p) {
    f.mat('red', '#e84848').mat('gold', '#ffc438').mat('face', '#fff4d8').mat('ink', '#4a3050').mat('glove', '#ffffff').mat('blue', '#58c0f0');
    const F = v === 'front', X = x => F ? x : 64 - x, L = (pts, c, o = {}) => f.limb(pts.map(([x, y, r]) => [X(x), y, r]), { c, ...o });
    // legs on the run
    if (p) { L([[38, 48, 2.6], [40, 54, 2.4], [39, 58, 2.2]], 'ink'); f.ell(X(37), 59.5, 5, 2.8, { c: 'red' }); L([[26, 48, 2.6], [22, 53, 2.4], [28, 56, 2.2]], 'ink'); f.ell(X(30), 57, 4, 3, { c: 'red' }); }
    else { L([[38, 48, 2.6], [46, 53, 2.4], [53, 51, 2.2]], 'ink'); f.ell(X(56), 50, 3, 5, { c: 'red' }); L([[26, 48, 2.6], [18, 53, 2.4], [14, 57, 2.2]], 'ink'); f.ell(X(11.5), 58.5, 5.4, 3, { c: 'red' }); }
    // hammer, handle, bells
    f.limb([[X(32), 14, 1.6], [X(32 + (p ? 3 : -3)), 7, 1.6]], { c: 'ink' }); f.ell(X(32 + (p ? 3 : -3)), 6, 3.6, 2.6, { c: 'gold' });
    for (const [x, r, j] of [[18, -38, p], [46, 38, -p]]) { L([[x, 18, 1.8], [x + (x < 32 ? -1 : 1), 14, 1.8]], 'ink'); f.fill(f.cut(f.mEll(X(x + (x < 32 ? -2 : 2)), 12 + j, 9.5, 9, 0), f.mPoly([[X(x < 32 ? 2 : 62), 14 + j], [X(x < 32 ? 24 : 40), 8 + j + 8 * 0 + 14 - 14], [X(32), 30], [X(x < 32 ? 2 : 62), 30]].map((q, i) => i === 1 ? [X(x < 32 ? 28 : 36), 9 + j] : i === 0 ? [X(x < 32 ? 3 : 61), 20 + j] : q))), { c: 'gold', shine: true }); }
    // back arm, body
    L([[48, 32, 2.6], [56, 36, 2.4], [58, 30 - p * 3, 2.2]], 'ink'); f.ell(X(58), 27 - p * 3, 3.4, 3.6, { c: 'glove' });
    f.ell(32, 33, 19.5, 19, { c: 'red' });
    if (F) {
      f.ell(31, 33, 15.5, 15.5, { c: 'gold' }); f.ell(31, 33, 14, 14, { c: 'face', flat: 4 });
      f.inside(() => { f.fill(f.cut(f.mEll(31, 33, 15, 15), f.mEll(30, 32, 13.6, 13.6)), { c: 'face', flat: 2, line: false }); });
      for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, x = 31 + Math.sin(a) * 11.6, y = 33 - Math.cos(a) * 11.6; f.dot(x, y, i % 3 ? 'gold:2' : 'red'); if (i % 3 === 0) f.dot(31 + Math.sin(a) * 10.6, 33 - Math.cos(a) * 10.6, 'red'); }
      bigEye(f, 25, 29, { rx: 3.4, ry: 4.6, c: '#8a5030', look: -1 }); bigEye(f, 36, 29, { rx: 3.4, ry: 4.6, c: '#8a5030', look: -1 });
      f.ell(30, 42, 3, 2.4, { c: 'red', flat: 1 }); f.dot(30, 43, 'red:4');
      // moustache = the clock hands
      const m = p ? 1 : 0;
      f.limb([[30, 37, 2.6], [23, 39.5, 2.4], [17, 37 - m, 1.6], [15, 33 - m, .8]], { c: 'ink' }); f.limb([[31, 37, 2.6], [38, 39.5, 2.4], [44, 37 - m, 1.6], [46, 33 - m, .8]], { c: 'ink' });
      f.ell(30.5, 36, 2, 2, { c: 'gold', shine: true });
      f.poly([[5, 24], [8, 29], [5, 32], [2, 29]], { c: 'blue', smooth: true });
    } else { f.ell(32, 33, 15, 14.5, { c: 'red', tone: 1 }); f.ell(26, 30, 4, 4, { c: 'gold' }); f.line([[26, 27], [26, 33]], 'gold:1'); f.ell(39, 37, 2.6, 2.6, { c: 'gold' }); f.line([[38, 37], [40, 37]], 'gold:1'); for (const x of [28, 32, 36]) f.line([[x, 41], [x, 44]], 'red:1'); }
    L([[14, 35, 2.6], [8, 40, 2.4], [6, 45 + p, 2.2]], 'ink'); f.ell(X(6), 47 + p, 3.6, 3.4, { c: 'glove' });
  },
  // ------------------------------------------------------------------ la estrellita
  estrellita(f, v, p) {
    f.mat('star', ['#5a3448', '#e09060', '#f8c468', '#ffe988', '#fff6bc', '#ffffff']).mat('cap', '#5a68d8').mat('fluff', '#ffffff').mat('blush', '#ff9a7a').mat('spark', '#fff2a8');
    const F = v === 'front', cx = 31, cy = 43 - p, X = x => F ? x : 62 - x;
    f.poly(star5(cx, cy, 20, 12.5, 0), { c: 'star', smooth: true });
    if (F) {
      bigEye(f, 25, cy - 1, { rx: 3.4, ry: 5, c: '#7a4ac0', look: 1, dy: 1 }); bigEye(f, 36, cy - 1, { rx: 3.4, ry: 5, c: '#7a4ac0', look: 1, dy: 1 });
      f.px(20, cy + 5, ['###', '###'], { '#': 'blush' }); f.px(38, cy + 5, ['###', '###'], { '#': 'blush' });
      f.px(29, cy + 6, ['#..#', '.##.'], { '#': 'star:0' });
    }
    // nightcap flopping over
    f.poly([[19, 33], [23, 20], [33, 12], [45, 13], [53, 22 + p], [50, 28 + p], [44, 22], [42, 26], [43, 34]].map(([x, y]) => [X(x), y - p]), { c: 'cap', smooth: true });
    f.inside(() => { f.line([[X(23), 26 - p], [X(43), 26 - p]], 'cap:4'); for (const [x, y] of [[30, 20], [39, 18], [36, 24]]) spark(f, X(x), y - p, 'spark'); });
    f.limb([[X(18), 33 - p, 3.4], [X(31), 30.5 - p, 3.8], [X(44), 33 - p, 3.4]], { c: 'fluff' });
    f.ell(X(51), 28, 4.6, 4.6, { c: 'fluff' });
    if (p) { spark(f, 8, 26, 'star'); spark(f, 56, 44, 'star'); } else { spark(f, 9, 24, 'star', 1); spark(f, 57, 46, 'star', 1); }
  },
  // ------------------------------------------------------------------ la estrella
  estrella(f, v, p) {
    f.mat('star', '#ffd43c').mat('cape', '#5a48c8').mat('hot', '#ff4a94').mat('ice', '#5ce0f0').mat('mic', '#5c5678').mat('chrome', '#d4dcf0').mat('spark', '#fff2a8').mat('mouth', '#a01850');
    const F = v === 'front', X = x => F ? x : 63 - x, Q = pts => pts.map(([x, y, r]) => r === undefined ? [X(x), y] : [X(x), y, r]), k = p ? 2 : 0;
    const cape = () => {
      f.poly(Q([[13, 27], [50, 25], [55, 36], [61, 51 - k], [53, 50], [49, 57 - k], [41, 53], [31, 57], [22, 53], [13, 57 - k], [10, 50], [3, 51 - k], [9, 36]]), { c: 'cape', bevel: 7 });
      f.inside(() => { for (const [x, y] of [[8, 45], [55, 44], [31, 53], [50, 51]]) spark(f, X(x), y - (F ? 0 : 1), 'spark'); });
    };
    const boots = () => { for (const [x, d] of [[18, -1], [44, 1]]) {
      f.limb(Q([[x, 47, 4.6], [x + d, 55, 4.6]]), { c: 'hot' }); f.limb(Q([[x + d * 5 - 3, 59, 2.5], [x + d * 5 + 4, 59, 2.5]]), { c: 'ice', bevel: 3 }); f.limb(Q([[x - 4.5, 47, 2], [x + 4.5, 47, 2]]), { c: 'ice' });
    } };
    if (F) cape();
    // the star itself: quiff on top, one arm to the heavens
    f.poly(Q([[27, 2], [36, 8], [39, 17], [48, 15], [57, 5 + k], [60, 9 + k], [57, 21], [47, 31], [46, 40], [49, 50], [40, 51], [31, 44], [22, 51], [13, 50], [16, 40], [15, 32], [7, 32], [6, 24], [14, 19], [23, 17], [27, 10]]), { c: 'star', smooth: true, bevel: 8 });
    boots();
    if (F) {
      f.poly(star5(37.5, 26, 10.5, 5, 8), { c: 'hot', line: false, flat: 3 });
      bigEye(f, 24, 26, { rx: 4, ry: 5, c: '#7a4ac0', look: -1 }); bigEye(f, 37, 26, { rx: 4, ry: 5, c: '#7a4ac0', look: -1 });
      f.line([[19, 18], [26, 18]], INK).line([[35, 18], [41, 17]], INK);
      const g = p ? 1 : 0; f.poly([[24, 34], [38, 33], [36, 40 + g], [31, 43 + g], [26, 40 + g]], { c: 'mouth', flat: 2 }); f.line([[26, 35], [36, 34]], '#ffffff').line([[26, 36], [35, 35]], '#ffffff'); f.limb([[30, 41 + g, 1.4], [33, 40.6 + g, 1.4]], { c: 'hot', flat: 4, line: false });
      // microphone, held close
      f.limb([[6, 46, 1.8], [15, 38, 2.2]], { c: 'mic' }); f.ell(18, 35.6, 4, 4, { c: 'chrome', shine: true }); f.px(17, 35, ['#.#', '.#.', '#.#'], { '#': 'chrome:1' });
      f.limb([[8, 28, 4.6], [5.6, 34, 4], [9, 41, 3.8]], { c: 'star' }); f.line([[9, 40], [12, 42]], 'star:1');
    } else {
      f.limb(Q([[8, 28, 4.6], [5.6, 34, 4], [9, 40, 3.8]]), { c: 'star' });
      cape();
      f.poly(star5(X(32), 42, 9.5, 4.4, 0), { c: 'hot', bevel: 3 }); f.poly(star5(X(32), 42, 4.5, 2.2, 0), { c: 'star', flat: 4, line: false });
      f.poly(Q([[13, 27], [20, 20], [31, 25], [43, 19], [50, 26], [44, 31], [31, 32], [19, 32]]), { c: 'ice', bevel: 3 });
    }
  },
  // ------------------------------------------------------------------ la montaña
  montana(f, v, p) {
    f.mat('rock', '#8a78b0').mat('snow', '#f4f8ff').mat('ice', '#6cc4ee').mat('grass', '#6cc050').mat('earth', '#c08048').mat('bird', '#3a3450').mat('blush', '#e88aa8').mat('red', '#e85048').mat('gold', '#ffc83c');
    const F = v === 'front', X = x => F ? x : 63 - x, Q = pts => pts.map(([x, y, r]) => r === undefined ? [X(x), y] : [X(x), y, r]);
    // massif
    f.poly(Q([[2, 61], [4, 50], [10, 38], [17, 32], [22, 18], [30, 6], [39, 16], [44, 30], [53, 36], [58, 46], [61, 61]]), { c: 'rock', bevel: 14 }); const M = f.last;
    // terraces
    if (F) f.inside(() => { [[62, 25, 21], [63, 22, 16], [64, 18, 11], [65, 13, 6]].forEach(([y, rx, ry], i) => { f.ell(31, y, rx, ry, { c: 'earth', flat: 2 }); f.ell(31, y - 0, rx, ry, { c: 'earth', flat: 2 }); f.ell(31, y + 2, rx, ry, { c: 'grass', flat: i & 1 ? 4 : 3, line: false }); }); for (const [x, y] of [[20, 49], [27, 46], [36, 46], [43, 50], [24, 53], [38, 53], [31, 51], [31, 58]]) { f.dot(x, y, 'grass:1'); f.dot(x + 1, y, 'grass:1'); } }, M);
    else f.inside(() => { for (const q of [[[14, 40], [20, 48], [17, 58]], [[46, 38], [42, 47], [48, 57]], [[30, 40], [33, 50], [29, 60]]]) f.line(Q(q), 'rock:1'); [[60, 27, 16], [62, 24, 11], [64, 19, 7]].forEach(([y, rx, ry], i) => { f.ell(31, y, rx, ry, { c: 'earth', flat: 2 }); f.ell(31, y + 2, rx, ry, { c: 'grass', flat: i & 1 ? 4 : 3, line: false }); }); }, M);
    // arms folded over the terraces
    if (F) { f.limb([[9, 42, 5.5], [8, 52, 5.6], [17, 58, 4.6]], { c: 'rock' }); f.limb([[54, 43, 5.5], [55, 52, 5.6], [46, 58, 4.6]], { c: 'rock' }); }
    // snow hair with meltwater braids
    const braid = s => { const a = s < 0 ? 15 : 47; [[0, 27, 4.4], [s * 1.5, 33, 4.2], [s * 1.5, 39, 3.8]].forEach(([d, y, r]) => f.ell(X(a + d), y, r, r, { c: 'snow' })); f.ell(X(a + s * 1.5), 43.5, 2.6, 1.8, { c: 'red' }); f.limb(Q([[a + s * 1.5, 46, 2.4], [a + s * 1.5, 50 + p, 1]]), { c: 'ice' }); };
    if (F) {
      f.poly([[13, 27], [17, 15], [25, 6], [30, 2], [36, 6], [45, 15], [49, 27], [31, 32]], { c: 'snow', smooth: true });
      f.poly([[19, 26], [22, 19], [26, 21], [30, 14], [35, 21], [39, 18], [43, 26], [42, 35], [31, 40], [20, 35]], { c: 'rock', tone: 1 });
      braid(-1); braid(1);
      const e = (x) => p ? bigEye(f, x, 28, { rx: 3, ry: 3, c: '#58b0e0', look: 0 }) : f.line([[x - 3, 28], [x - 1, 30], [x + 1, 30], [x + 3, 28]], INK).line([[x - 3, 27], [x - 1, 29], [x + 1, 29], [x + 3, 27]], INK); e(25); e(37);
      f.line([[31, 28], [30, 32], [32, 32]], 'rock:1'); f.line([[28, 35], [30, 36], [32, 36], [34, 35]], INK); f.px(20, 32, ['###', '###'], { '#': 'blush' }); f.px(39, 32, ['###', '###'], { '#': 'blush' });
    } else {
      f.limb(Q([[9, 42, 5.5], [8, 52, 5.6], [15, 58, 4.6]]), { c: 'rock' }); f.limb(Q([[54, 43, 5.5], [55, 52, 5.6], [48, 58, 4.6]]), { c: 'rock' });
      f.poly(Q([[12, 30], [17, 15], [25, 6], [30, 2], [36, 6], [45, 15], [50, 30], [44, 29], [40, 36], [35, 31], [31, 35], [26, 31], [21, 36], [17, 30]]), { c: 'snow' });
      f.line(Q([[30, 5], [28, 16], [30, 26]]), 'snow:2', { smooth: true }); f.line(Q([[37, 12], [40, 20], [41, 29]]), 'snow:2', { smooth: true }); f.line(Q([[23, 12], [19, 21], [20, 29]]), 'snow:2', { smooth: true });
      [[29, 5.4], [36, 5], [42, 4.5]].forEach(([y, r]) => f.ell(X(31), y, r, r * .9, { c: 'snow' })); f.ell(X(31), 47, 3.2, 2, { c: 'red' }); f.limb(Q([[31, 50, 2.8], [31, 55 + p, 1]]), { c: 'ice' });
    }
    // condor
    f.at(F ? 0 : -44, 0, () => { const b = p ? 1 : 0; f.poly([[50, 34], [49, 24], [54, 20], [59, 25], [61, 38], [56, 36]], { c: 'bird', smooth: true }); f.line([[56, 25], [59, 33]], 'snow:3').line([[57, 25], [60, 33]], 'snow:3'); f.ell(53, 21 - b, 3.4, 2.2, { c: 'snow' }); f.ell(52.5, 17 - b, 3.2, 3, { c: 'red' }); f.poly([[50, 16 - b], [46, 18 - b], [48, 20 - b], [51, 19 - b]], { c: 'gold' }); f.dot(52, 16 - b, INK); f.dot(51, 34, 'gold'); f.dot(54, 35, 'gold'); });
  },
  // ------------------------------------------------------------------ la luna
  luna(f, v, p) {
    f.mat('moon', '#ffe48c').mat('hair', '#c4cef4').mat('skin', '#fbeaf2').mat('veil', '#3a3a98').mat('sleeve', '#7a6ad0').mat('bun', ['#4a3a70', '#a088c0', '#cfc0e8', '#f4eefc', '#ffffff', '#ffffff']).mat('spark', '#fff2a8').mat('blush', '#f49ab8').mat('gold', '#ffc83c');
    const F = v === 'front', X = x => F ? x : 63 - x, Q = pts => pts.map(([x, y, r]) => r === undefined ? [X(x), y] : [X(x), y, r]), k = p ? 1 : 0;
    const cres = () => { f.fill(f.cut(f.mEll(X(34), 32, 27, 29), f.mEll(X(24), 25, 23, 24)), { c: 'moon', bevel: 9 }); f.inside(() => { for (const [x, y, r] of [[55, 27, 2.4], [51, 42, 3], [41, 55, 2], [56, 36, 1.4], [47, 51, 1.3]]) { f.ell(X(x), y, r, r, { c: 'moon', flat: 2, line: false }); f.ell(X(x) + .6, y + .6, r - .8, r - .8, { c: 'moon', flat: 3, line: false }); } }); };
    if (F) {
      cres();
      // one river of hair
      f.blob([f.mEll(24, 19, 14, 14), f.mLimb([[15, 20, 9], [10, 34, 7], [9, 47, 5.6], [6, 56 - k, 3], [3.5, 60 - k, 1]]), f.mLimb([[33, 20, 7], [37, 32, 5], [36, 42, 3]])], { c: 'hair' });
      f.line([[9, 24], [5, 38], [6, 52]], 'hair:2', { smooth: true }).line([[35, 26], [38, 34], [37, 41]], 'hair:2', { smooth: true });
      f.poly([[18, 31], [31, 31], [36, 42], [42, 52], [50, 58], [44, 61], [12, 61], [9, 56], [13, 42]], { c: 'veil', smooth: true });
      f.inside(() => { for (const [x, y, b] of [[15, 57, 0], [36, 56, 1], [43, 58, 0], [26, 59, 0]]) spark(f, x, y, 'spark', b); f.line([[18, 33], [24, 36], [30, 33]], 'gold'); });
      f.limb([[17, 36, 3.4], [12, 43, 3.8], [18, 51, 3.2]], { c: 'sleeve' }); f.limb([[31, 36, 3.4], [36, 43, 3.8], [31, 51, 3.2]], { c: 'sleeve' });
      // the rabbit in the moon, asleep in her arms
      f.limb([[22, 43, 2], [20.4, 37, 2.3], [20, 35, 1.8]], { c: 'bun' }); f.limb([[27, 43, 2], [28.6, 38, 2.3], [31, 36 + k, 1.8]], { c: 'bun' }); f.line([[20, 36], [21, 41]], 'blush').line([[29, 38], [28, 41]], 'blush');
      f.ell(24.5, 52, 7, 5.5, { c: 'bun' }); f.ell(24.5, 46.6, 6.2, 5, { c: 'bun' });
      f.px(20, 46, ['#.#...#.#', '.#..b..#.', 'bb.###.bb'], { '#': 'bun:0', b: 'blush' }); f.ell(20, 53, 2.4, 2, { c: 'skin' }); f.ell(29.5, 53, 2.4, 2, { c: 'skin' });
      f.ell(23.5, 21, 10.6, 11, { c: 'skin' });
      f.poly([[11, 25], [11, 13], [18, 7], [26, 7], [22, 14], [15, 18]], { c: 'hair', smooth: true }); f.poly([[36, 25], [36, 14], [30, 7], [23, 7], [25, 13], [32, 18]], { c: 'hair', smooth: true });
      for (const x of [18, 29]) p ? f.line([[x - 3, 22], [x - 1, 24], [x + 1, 24], [x + 3, 22]], INK) : bigEye(f, x, 22, { rx: 3, ry: 4, c: '#6a68d8', look: 0 });
      f.px(13, 27, ['###', '###'], { '#': 'blush' }); f.px(31, 27, ['###', '###'], { '#': 'blush' }); f.px(21, 28, ['#...#', '.###.'], { '#': 'blush:1' });
      f.px(19, 4, ['#.......#', '##.....##', '.##...##.', '..#####..', '...###...'], { '#': 'gold:4' }); f.dot(23, 7, '#ffffff:5');
    } else {
      f.blob([f.mEll(X(24), 20, 14, 15), f.mPoly(Forge.smooth(Q([[11, 18], [37, 18], [40, 34], [38, 50], [30, 55], [22, 58], [12, 56], [4, 60 - k], [6, 46], [8, 32]])))], { c: 'hair' });
      for (const q of [[[24, 8], [20, 26], [21, 46]], [[31, 12], [33, 30], [31, 46]], [[15, 14], [12, 32], [12, 50]]]) f.line(Q(q), 'hair:1', { smooth: true });
      for (const [x, y, b] of [[17, 24, 0], [28, 32, 1], [15, 42, 1], [25, 18, 0], [34, 22, 0]]) spark(f, X(x), y, 'gold', b);
      cres();
      // rabbit keeping watch from the moon's lap
      const u = X(40); f.limb([[u - 2, 38, 2], [u - 3, 31, 2.2], [u - 3, 29 + k, 1.5]], { c: 'bun' }); f.limb([[u + 2, 38, 2], [u + 3, 31, 2.2], [u + 3, 29, 1.5]], { c: 'bun' });
      f.ell(u, 48, 6.6, 6, { c: 'bun' }); f.ell(u, 40.6, 5, 4.4, { c: 'bun' }); f.ell(u, 51, 2.6, 2.4, { c: 'bun' });
    }
  },
  // ------------------------------------------------------------------ el sol
  sol(f, v, p) {
    f.mat('gold', '#ffc42c').mat('ray', '#ff8a24').mat('hot', '#ec4a30').mat('teal', '#28b0a8').mat('pale', '#ffe88a');
    const F = v === 'front', c = 31.5, y0 = 32, T = (d, r) => { const a = (d + (p ? 6 : 0)) * Math.PI / 180; return [c + Math.cos(a) * r, y0 - Math.sin(a) * r]; }, s = F ? 1 : -1;
    for (let i = 0; i < 8; i++) { const a = i * 45 + 22.5; f.limb([[...T(a - 4 * s, 16), 5], [...T(a - 5 * s, 21.5), 3.8], [...T(a + 3 * s, 26), 2.6], [...T(a + 10 * s, 29), .9]], { c: 'hot', bevel: 4 }); }
    for (let i = 0; i < 8; i++) { const a = i * 45; f.poly([T(a - 20, 16), T(a, 29.5), T(a + 20, 16)], { c: 'ray', bevel: 4 }); f.line([T(a, 18), T(a, 25)], 'pale'); }
    f.ell(c, y0, 19.5, 19.5, { c: 'teal', bevel: 3 }); for (let i = 0; i < 16; i++) { const [x, y] = T(i * 22.5 + 11, 17.4); f.px(Math.round(x) - 1, Math.round(y) - 1, ['##', '##'], { '#': i & 1 ? 'pale' : 'hot' }); }
    f.ell(c, y0, 15.8, 15.8, { c: 'gold', bevel: 5 });
    if (F) {
      for (const [x, sx] of [[20, 1], [43, 1]]) { f.ell(x, 37, 3.2, 3.2, { c: 'ray', flat: 3, line: false }); f.ell(x, 37, 1.4, 1.4, { c: 'hot', flat: 3, line: false }); }
      bigEye(f, 24, 30, { rx: 4, ry: 4.6, c: '#c84820', look: -1 }); bigEye(f, 38, 30, { rx: 4, ry: 4.6, c: '#c84820', look: -1 });
      f.poly([[18, 24], [22, 21], [27, 22], [28, 25], [23, 24], [19, 26]], { c: 'hot', flat: 2, line: false }); f.poly([[45, 24], [41, 21], [36, 22], [35, 25], [40, 24], [44, 26]], { c: 'hot', flat: 2, line: false });
      f.poly([[29, 26], [33, 26], [34, 36], [31, 38], [28, 36]], { c: 'gold', tone: 1 });
      f.poly([[23, 39], [40, 39], [37, 44], [32, 46], [26, 44]], { c: 'hot', flat: 1, line: false }); f.line([[25, 40], [38, 40]], '#ffffff').line([[26, 41], [37, 41]], '#ffffff'); f.line([[29, 45], [34, 45]], 'hot:4'); f.line([[22, 38], [23, 39], [40, 39], [41, 38]], INK);
      f.poly([[31.5, 16], [35, 20], [31.5, 24], [28, 20]], { c: 'teal', shine: true });
    } else { f.ell(c, y0, 10, 10, { c: 'ray', bevel: 3 }); f.ell(c, y0, 6.5, 6.5, { c: 'teal', bevel: 3 }); f.ell(c, y0, 3, 3, { c: 'gold' }); for (let i = 0; i < 4; i++) f.line([T(i * 90 + 45, 10), T(i * 90 + 45, 14)], 'hot'); }
  },
};
