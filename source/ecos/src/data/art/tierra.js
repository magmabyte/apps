// TIERRA & COCINA — stones, furniture, crockery, donkeys, peppers and bread.
// Families share palette + motif; every stage has its own pose.

// Big glossy eye: dark pupil-iris, colour glow at the bottom, two sparkles. lid: 0..1 how much is covered from above.
function orb(f, x, y, rx, ry, { ink = '#2a1830', glow = '#7a4a68', lid = 0, lidc = null, white = 0, look = 0, tilt = 0 } = {}) {
  const cut = i => -ry + lid * 2 * ry + tilt * i;
  if (white) for (let j = -ry - 1; j <= ry + 1; j++) for (let i = -rx - white; i <= rx + white; i++) if ((i / (rx + white + .3)) ** 2 + (j / (ry + .9)) ** 2 <= 1) f.dot(x + i, y + j, '#ffffff');
  for (let j = -ry; j <= ry; j++) for (let i = -rx; i <= rx; i++) {
    const v = (i / (rx + .35)) ** 2 + (j / (ry + .35)) ** 2; if (v > 1) continue;
    f.dot(x + i + look, y + j, j >= ry - Math.max(1, Math.floor(ry / 2)) && v < .72 ? glow : ink);
  }
  f.dot(x - rx + 1 + look, y - ry + 1, '#ffffff'); f.dot(x - rx + 1 + look, y - ry + 2, '#ffffff'); if (rx > 1) { f.dot(x - rx + 2 + look, y - ry + 1, '#ffffff'); f.dot(x + rx - 1 + look, y + ry - 1, '#ffffff'); }
  if (lid && lidc) { const W = rx + white + 1; for (let i = -W; i <= W; i++) { const c = Math.round(cut(i)); for (let j = -ry - 2; j < c; j++) if ((i / (W + .3)) ** 2 + (j / (ry + 1.6)) ** 2 <= 1) f.dot(x + i, y + j, lidc); if (Math.abs(i) < W) f.dot(x + i, y + c, ink); } }
}
// closed eye: happy=-1 arcs up (^), 1 arcs down (sleepy)
const shut = (f, x, y, r = 4, c = '#2a1830', dir = 1) => { if (r === 3) { const R = ['##...##', '.#####.', '..###..']; f.px(x - 3, y - (dir > 0 ? 0 : 1), dir > 0 ? R : ['..###..', '.#####.', '##...##'], { '#': c }); return; } for (let i = -r; i <= r; i++) { const q = y + dir * Math.round((1 - (i / r) ** 2) * r * .5); f.dot(x + i, q, c); if (Math.abs(i) < r - 1) f.dot(x + i, q + 1, c); } };
const arc = (f, x, y, r, c) => { for (let i = -r; i <= r; i++) f.dot(x + i, y + Math.round((i / r) ** 2 * r * .5), c); };
// rounded-square blob (no spiky single-pixel tips): paws, boots, hooves
const pill = (f, x, y, rx, ry, o) => f.fill(f._mask((X, Y) => Math.abs((X - x) / (rx - .15)) ** 2.8 + Math.abs((Y - y) / (ry - .15)) ** 2.8 <= 1), o);
const spiral = (cx, cy, r, turns = 2, a0 = 0, sq = 1) => Array.from({ length: 40 }, (_, k) => { const t = k / 39, a = a0 + t * turns * Math.PI * 2; return [cx + Math.cos(a) * r * t, cy + Math.sin(a) * r * t * sq]; });
// chunky chiselled stone: rounded polygon + lit top plane + shaded side plane
function rock(f, pts, { c = 'rock', top, side, bevel = 5, tone = 0, line } = {}) {
  f.poly(pts, { c, bevel, tone, line }); const m = f.last;
  f.inside(() => { if (side) f.poly(side, { c, flat: 2, line: false }); if (top) f.poly(top, { c, flat: 4, line: false }); }, m); f.last = m; return m;
}
const moss = (f, bl) => f.blob(bl.map(([x, y, a, b]) => f.mEll(x, y, a, b)), { c: 'moss', bevel: 3 });
const stone = f => f.mat('rock', '#a9a3b6').mat('moss', '#74bd42').mat('leaf', '#a4dc4c').mat('rune', '#ffa63c').mat('blush', '#e89098').mat('bark', '#8a5a3c');
function sprout(f, x, y, p, k = 1) {
  f.line([[x, y], [x, y - 5 * k]], 'moss:1');
  f.poly([[x, y - 5 * k], [x - 3 * k, y - 10 * k + p], [x - 9 * k, y - 9 * k + p], [x - 6 * k, y - 5 * k + p]], { c: 'leaf', smooth: true, bevel: 2 });
  f.poly([[x, y - 5 * k], [x + 3 * k, y - 9 * k - p], [x + 8 * k, y - 8 * k - p], [x + 5 * k, y - 4 * k - p]], { c: 'leaf', smooth: true, bevel: 2, tone: -1 });
}

// == family helpers
// the stone family's trademark: one heavy V-shaped ledge of rock for a brow
const ledge = (f, x, y, w, d, t = 3) => { f.poly([[x - w, y], [x - w * .45, y - 1], [x, y + d * .55], [x + w * .45, y - 1], [x + w, y], [x + w - 1, y + t], [x + w * .4, y + d * .6 + t], [x, y + d + t], [x - w * .4, y + d * .6 + t], [x - w + 1, y + t]], { c: 'rock', bevel: 3, tone: .8 }); };
// tiny conifer: on a shoulder it turns a golem into a mountain
const pine = (f, x, y, k = 1, s = 0) => { f.limb([[x, y + 1, 1], [x, y - 3, 1]], { c: 'bark', line: false }); f.poly([[x - 4 * k, y - 2], [x - 2 * k, y - 5 * k], [x - 3 * k, y - 5.5 * k], [x + s, y - 12 * k], [x + 3 * k, y - 5.5 * k], [x + 2 * k, y - 5 * k], [x + 4 * k, y - 2]], { c: 'pine', bevel: 3 }); };
// baked slash: a leaf-shaped cut opening on soft crumb. (x,y) centre, l half length, w half width, a angle
const slash = (f, x, y, l, w, a) => f.mEll(x, y, l, w, a);
// oven steam: a wisp that floats free of the crust, thin at both ends
const wisp = (f, x, y, s, k = 1, p = 0) => f.limb([[x, y, .8], [x - 3 * s, y - 4 * k, 1.7], [x + (1 + p) * s, y - 8 * k, 1.9], [x - (2 - p) * s, y - 12 * k, .8]], { c: 'steam' });
// a cape that is a ristra: long dried chillies fanning out from the neck
const ristra = (f, x, y, n, top, hem, len, p, skip = () => false) => { for (const k of Array.from({ length: n }, (_, i) => i - (n - 1) / 2).sort((a, b) => Math.abs(b) - Math.abs(a))) { if (skip(k)) continue; const x0 = x + k * top, x1 = x + k * hem, L = len - Math.abs(k) * 1.2 + (p && Math.round(k) % 2 ? -1 : 0); f.limb([[x0, y, 2.4], [(x0 + x1) / 2 + k * .4, y + L * .5, 4], [x1, y + L * .82, 3.4], [x1 + (k < 0 ? -2 : 2), y + L, 1.2]], { c: 'dark', tone: k < 0 ? .3 : -.3 }); } };

export default {
  piedrita(f, v, p) {
    stone(f); f.mat('quartz', '#f2eefa'); const b = v === 'back', X = x => b ? 63 - x : x, P = l => l.map(([x, y]) => [X(x), y]);
    pill(f, X(42), 59, 5.4, 3, { c: 'rock', tone: -1 }); pill(f, X(21), 59 - p * 2, 5.4, 3, { c: 'rock', tone: b ? -1 : 0 }); // stamping foot
    sprout(f, X(33), 31, p, 1);
    rock(f, P([[14, 51], [12, 43], [16, 35], [24, 31], [38, 30], [47, 35], [52, 43], [51, 52], [44, 58], [21, 58]]), { bevel: 9 }); const m = f.last;
    f.inside(() => {
      f.poly(P([[47, 33], [56, 42], [54, 62], [36, 62], [47, 52]]), { c: 'rock', flat: 2, line: false });
      f.poly(P([[53, 46], [55, 62], [38, 62], [48, 57]]), { c: 'rock', flat: 1, line: false });
      // the vein of white quartz every good pebble has
      const q = b ? [[8, 38], [22, 43], [38, 42], [58, 50], [58, 54], [38, 47], [22, 48], [8, 43]] : [[36, 62], [42, 54], [47, 44], [48, 30], [52, 30], [52, 45], [47, 56], [42, 63]];
      f.poly(q, { c: 'quartz', smooth: true, bevel: 2, line: false });
    }, m);
    moss(f, [[X(32), 31, 9.5, 3.4], [X(25), 33, 3.6, 3], [X(39), 33, 4, 3], ...(b ? [[X(33), 34, 3.4, 4]] : [])]);
    f.dot(X(27), 30, 'moss:5').dot(X(28), 29, 'moss:5').dot(X(37), 31, 'moss:5');
    // clenched little fists
    pill(f, X(52), 51 - p, 3.8, 4, { c: 'rock', tone: -.6 }); pill(f, X(12), 51 - p, 4, 4.2, { c: 'rock', tone: .4 });
    if (b) { f.line([[24, 52], [27, 54], [26, 57]], 'rock:1'); return; }
    for (const x of [22, 37]) orb(f, x, 45, 3, 4, { white: 1, glow: '#a0506a' });
    ledge(f, 29.5, 37.5, 14, 4.5, 3);
    f.px(26, 51, p ? ['.######.', '##....##', '#.####.#'] : ['..####..', '.##..##.', '.#....#.'], { '#': 'rock:0' });
    f.px(16, 50, ['###', '###'], { '#': 'blush' }).px(39, 50, ['###', '###'], { '#': 'blush' });
  },

  piedra(f, v, p) {
    stone(f); const b = v === 'back', X = x => b ? 63 - x : x, P = l => l.map(([x, y]) => [X(x), y]);
    const flower = (x, y) => f.px(x - 2, y - 2, ['.ww.w', 'wwyww', '.yyy.', 'wwyww', 'w.ww.'], { w: '#ffffff', y: '#ffd23c' });
    const rune = (x, y, r, t = 2) => { const s = spiral(x, y, r, t, .6); f.at(1, 1, () => f.line(s, 'rock:5')); f.line(s, p ? 'rune:4' : 'rune:2'); };
    // a boulder on its knuckles: heavy arms in front, small hind legs, sloping mossy back
    if (b) {
      rock(f, [[47, 40], [57, 38], [59, 50], [57, 61], [47, 61], [45, 50]], { bevel: 5, tone: -.6 });
      rock(f, [[36, 18], [41, 10], [51, 9], [58, 16], [59, 27], [54, 35], [40, 36]], { bevel: 7 }); moss(f, [[46, 10, 7, 3], [40, 14, 4, 4], [52, 12, 4, 2.6]]);
      rock(f, [[5, 50], [4, 35], [9, 23], [20, 14], [35, 13], [47, 21], [53, 34], [52, 49], [44, 57], [14, 57]], { bevel: 12 }); const m = f.last;
      f.inside(() => { f.poly([[46, 18], [58, 34], [56, 62], [34, 62], [47, 46]], { c: 'rock', flat: 2, line: false }); f.poly([[8, 52], [54, 50], [54, 62], [8, 62]], { c: 'rock', flat: 1, line: false }); }, m);
      moss(f, [[24, 15, 12, 4], [36, 16, 8, 4], [14, 21, 5, 5], [23, 20, 5, 6], [34, 21, 4, 6], [43, 21, 4, 4], [10, 27, 3, 4]]);
      f.px(20, 15, ['..l....l', 'l....l..'], { l: 'leaf:4' }); flower(15, 14 + p); rune(29, 37, 8, 2.2);
      f.line([[11, 36], [15, 40], [13, 45]], 'rock:1').line([[45, 32], [42, 36], [44, 40]], 'rock:1');
      rock(f, [[7, 51], [11, 46], [20, 47], [23, 54], [21, 61], [8, 61]], { bevel: 5 }); rock(f, [[32, 53], [36, 48], [44, 48], [48, 54], [46, 61], [33, 61]], { bevel: 5, tone: -.4 });
      return;
    }
    rock(f, [[47, 47], [57, 45], [60, 53], [59, 61], [47, 61]], { bevel: 5, tone: -.8 }); // hind leg
    rock(f, [[8, 40], [17, 40], [19, 52], [17, 61], [6, 61], [5, 51]], { bevel: 5, tone: -.6 }); // far arm
    rock(f, [[13, 34], [18, 19], [28, 11], [42, 11], [54, 20], [60, 34], [59, 47], [49, 55], [24, 53]], { bevel: 12 }); const m = f.last;
    f.inside(() => { f.poly([[54, 22], [64, 30], [62, 60], [20, 60], [22, 48], [50, 49]], { c: 'rock', flat: 2, line: false }); f.poly([[62, 40], [62, 60], [22, 60], [24, 52], [48, 53]], { c: 'rock', flat: 1, line: false }); }, m);
    moss(f, [[38, 12, 12, 4], [49, 18, 6, 4.5], [55, 25, 4, 5], [40, 17, 5, 5], [31, 13, 6, 4], [48, 23, 3, 4]]); f.px(36, 11, ['..l....l', 'l....l..'], { l: 'leaf:4' });
    flower(48, 12 + p);
    // near arm, the size of a door
    rock(f, [[35, 28], [41, 22], [50, 24], [54, 33], [52, 45], [53, 55], [49, 61], [35, 61], [32, 54], [35, 44]], { bevel: 7 }); f.line([[38, 60], [39, 56]], 'rock:0').line([[43, 60], [43, 56]], 'rock:0').line([[48, 60], [47, 56]], 'rock:0'); rune(43, 36, 6.5);
    // broad kind head, low between the shoulders
    rock(f, [[4, 35], [5, 24], [12, 17], [25, 16], [34, 22], [36, 33], [33, 43], [24, 48], [12, 47], [6, 43]], { bevel: 9 }); const h = f.last;
    f.inside(() => { f.poly([[30, 16], [40, 30], [36, 50], [18, 50], [29, 41]], { c: 'rock', flat: 2, line: false }); }, h);
    moss(f, [[17, 17, 9, 3.2], [26, 20, 5, 3.4], [10, 20, 3, 3], [29, 24, 2.6, 3.4]]);
    for (const x of [13, 27]) if (p) shut(f, x, 32, 3, 'rock:0'); else orb(f, x, 32, 3, 4, { white: 1, glow: '#a0506a', lid: .25, lidc: 'rock:4' });
    f.blob([f.mEll(12, 25.5, 4.6, 2, -10)], { c: 'moss', bevel: 2 }); f.blob([f.mEll(28, 25.5, 4.6, 2, 10)], { c: 'moss', bevel: 2 });
    f.px(15, 40, ['#.......#', '.##...##.', '...###...'], { '#': 'rock:0' }); f.px(7, 37, ['###', '###'], { '#': 'blush' }).px(29, 37, ['###', '###'], { '#': 'blush' });
  },

  pedrusco(f, v, p) {
    stone(f); f.mat('pine', '#3f9450'); const b = v === 'back', X = x => b ? 63 - x : x, P = l => l.map(([x, y]) => [X(x), y]);
    const glow = (x, y, r, t, a) => { const s = spiral(X(x), y, r, t, a); f.at(1, 1, () => f.line(s, 'rune:1')); f.line(s, p ? 'rune:5' : 'rune:4'); };
    // a walking mountain: forest on its shoulders, fists like landslides
    pine(f, X(53), 20, .8); pine(f, X(39), 13, .8); pine(f, X(46), 15, 1.05, p);
    if (b) rock(f, P([[18, 18], [20, 9], [28, 5], [37, 7], [41, 14], [40, 22]]), { bevel: 6 }), moss(f, [[X(28), 6, 7, 2.8], [X(22), 9, 3, 3]]);
    rock(f, P([[22, 47], [21, 61], [32, 61], [32, 47]]), { bevel: 5, tone: -.6 }); rock(f, P([[34, 47], [34, 61], [45, 61], [44, 46]]), { bevel: 5, tone: -1 });
    rock(f, P([[8, 31], [11, 20], [21, 13], [43, 12], [54, 19], [57, 31], [50, 43], [42, 51], [23, 51], [14, 43]]), { bevel: 11 }); const m = f.last;
    f.inside(() => { f.poly(P([[52, 12], [62, 30], [50, 56], [18, 56], [24, 46], [42, 43]]), { c: 'rock', flat: 2, line: false }); f.poly(P([[20, 48], [42, 47], [56, 36], [46, 58], [18, 58]]), { c: 'rock', flat: 1, line: false }); }, m);
    moss(f, [[X(47), 16, 9, 3.4], [X(54), 21, 4, 4], [X(41), 17, 4, 4], [X(48), 20, 3, 4], [X(14), 19, 5, 3], ...(b ? [[X(32), 14, 13, 3.6], [X(26), 18, 3, 4], [X(36), 17, 4, 4]] : [])]);
    if (b) {
      glow(31, 32, 9, 2.3, 0); f.line([[X(17), 26], [X(20), 31], [X(17), 36], [X(20), 41]], 'rock:1').line([[X(46), 30], [X(43), 35], [X(46), 40]], 'rock:1');
    } else {
      // head sunk low between the shoulders, jaw like a shelf
      rock(f, [[17, 27], [18, 14], [24, 8], [34, 7], [41, 12], [43, 26], [38, 33], [22, 33]], { bevel: 7 }); const h = f.last; f.inside(() => f.poly([[37, 6], [48, 16], [46, 36], [34, 36], [39, 24]], { c: 'rock', flat: 2, line: false }), h);
      for (const [x, s] of [[23, 1], [37, -1]]) f.px(x - 3, 19, ['#######', '#ooyyo#', '#oywyo#', '#oywyo#', '.#ooo#.'].map(q => s > 0 ? q : [...q].reverse().join('')), { '#': 'rock:0', o: 'rune:2', y: p ? 'rune:5' : 'rune:4', w: '#fff8d0' });
      f.poly([[28.5, 23], [31.5, 23], [33, 27], [27, 27]], { c: 'rock', bevel: 2, tone: 1 });
      rock(f, [[17, 29], [22, 31], [38, 31], [43, 29], [43, 36], [38, 41], [22, 41], [17, 36]], { bevel: 5 }); f.px(21, 28, ['.w.', 'www', 'www'], { w: '#fff8ec' }).px(36, 28, ['.w.', 'www', 'www'], { w: '#fff8ec' });
      ledge(f, 30, 14, 14, 4.5, 3.4); moss(f, [[29, 8, 8, 3], [22, 11, 4, 3], [36, 10, 4, 3]]);
      f.line([[31, 44], [29, 47], [31, 50]], 'rune:3');
    }
    // arms: shoulder block, then a forearm bigger than the legs
    rock(f, P([[46, 26], [54, 21], [61, 26], [62, 35], [55, 39], [47, 35]]), { bevel: 5, tone: -.5 }); rock(f, P([[45, 42], [50, 36], [59, 36], [62, 43], [62, 55], [58, 61], [48, 61], [44, 54]]), { bevel: 7, tone: -.4 });
    rock(f, P([[2, 25], [9, 18], [17, 22], [18, 33], [10, 38], [2, 34]]), { bevel: 6 }); rock(f, P([[2, 42], [7, 36], [16, 36], [21, 43], [21, 54], [17, 61], [6, 61], [2, 55]]), { bevel: 7 });
    if (b) { f.line([[X(8), 45], [X(12), 48], [X(10), 53]], 'rock:1'); return; }
    for (const x of [7, 11.5, 16]) f.line([[x, 60], [x, 56]], 'rock:0'); for (const x of [49, 53, 57]) f.line([[x, 60], [x, 56]], 'rock:0'); glow(11, 46, 5, 1.8, .3); f.line([[52, 41], [55, 44], [52, 47], [55, 51]], 'rune:3');
  },

  silla(f, v, p) {
    f.mat('wood', '#d08a48').mat('red', '#e8465a').mat('gold', '#ffd05a').mat('blush', '#ff9a7a');
    if (v === 'back') {
      // seen from behind: backrest near, seat peeking beyond, tail-knob wagging
      f.limb([[18, 44, 2.6], [16, 54, 2.6]], { c: 'wood', tone: -1 }); f.limb([[49, 40, 2.6], [52, 50, 2.6]], { c: 'wood', tone: -1 });
      f.poly([[18, 41], [22, 36], [46, 36], [48, 44], [20, 47]], { c: 'red', bevel: 3 });
      f.mirror(33, (g, s) => { f.limb([[21, 46, 3], [19 - (s > 0 ? p : 0), 60, 3]], { c: 'wood' }); });
      f.poly([[17, 40], [49, 40], [48, 47], [18, 47]], { c: 'wood', bevel: 3 });
      f.limb([[47, 43, 2], [54, 43, 2], [57 + p, 37 - p, 2], [57 + p, 31 - p, 2.6]], { c: 'wood', tone: 1 });
      f.mirror(33, () => f.limb([[20, 42, 3], [17, 12, 3]], { c: 'wood' }));
      f.poly([[19, 30], [47, 30], [47, 36], [19, 36]], { c: 'wood', bevel: 3 });
      f.poly([[16, 10], [25, 6], [41, 6], [50, 10], [48, 25], [18, 25]], { c: 'wood', bevel: 4 }); f.line([[22, 12], [32, 10], [44, 12]], 'wood:2'); f.line([[22, 19], [30, 20], [43, 18]], 'wood:2');
      f.mirror(33, (g, s) => f.poly([[17, 9], [12, 6], [7, 10], [6 - (s > 0 ? p : 0), 19], [10, 22], [14, 17]], { c: 'wood', smooth: true, tone: -1 }));
      // cushion ribbons tied round the posts
      for (const x of [19, 47]) { f.poly([[x, 38], [x - 5, 35], [x - 5, 41]], { c: 'red', bevel: 2 }); f.poly([[x, 38], [x + 5, 35], [x + 5, 41]], { c: 'red', bevel: 2 }); f.limb([[x - 1, 40, 1], [x - 2 - p, 46, 1]], { c: 'red' }); pill(f, x, 38, 2, 2, { c: 'red', tone: 1 }); }
      return;
    }
    // far legs, tail
    f.limb([[50, 36, 2], [56, 34, 2], [59 - p * 3, 28 - p, 2.6]], { c: 'wood', tone: 1 });
    f.limb([[27, 46, 2.6], [25, 55, 2.6]], { c: 'wood', tone: -1 }); f.limb([[50, 42, 3], [53, 52, 2.6], [51, 57, 2.4]], { c: 'wood', tone: -1 });
    // backrest = head: two posts, big face plank, lower slat
    f.limb([[20, 42, 2.8], [15, 13, 2.8]], { c: 'wood' }); f.limb([[48, 40, 2.8], [46, 12, 2.8]], { c: 'wood', tone: -.6 });
    f.poly([[12, 11], [21, 5], [39, 4], [49, 9], [48, 28], [38, 31], [22, 32], [14, 29]], { c: 'wood', bevel: 5 });
    f.line([[24, 8], [31, 7], [38, 8]], 'wood:2').line([[28, 11], [33, 10]], 'wood:2').line([[45, 20], [45, 25]], 'wood:2');
    // floppy ears from the finials
    f.poly([[15, 9], [10, 5], [5, 9], [3, 19 - p * 3], [6 - p, 24 - p * 3], [11, 18]], { c: 'wood', smooth: true, tone: -1 }); f.poly([[47, 8], [52, 4], [57, 8], [59, 18 - p * 3], [55 + p, 23 - p * 3], [51, 17]], { c: 'wood', smooth: true, tone: -1 });
    for (const x of [21, 38]) if (p) shut(f, x, 19, 3, 'wood:0', -1); else orb(f, x, 18, 3, 4, { glow: '#6a3448' });
    f.px(27, 21, ['.###.', '#####', '.###.'], { '#': '#4a2420' }).dot(28, 21, '#ffffff');
    f.px(25, 25, ['#...#...#', '.###.###.'], { '#': 'wood:0' }); f.px(15, 23, ['###', '###'], { '#': 'blush' }).px(41, 23, ['###', '###'], { '#': 'blush' });
    // seat with cushion that lolls over the edge like a tongue
    f.poly([[11, 45], [18, 37], [52, 35], [54, 41], [45, 49], [13, 50]], { c: 'wood', bevel: 2 });
    f.blob([f.mPoly([[16, 42], [21, 36], [48, 35], [49, 38], [42, 44], [17, 45]]), f.mLimb([[27, 42, 6], [26, 51, 5.5], [25 - p, 54 + p * 2, 5]])], { c: 'red', bevel: 4 }); f.line([[27, 44], [26, 53 + p]], 'red:1'); f.line([[37, 38], [40, 38]], 'red:4');
    // near legs with paws — one lifted, ready to run
    f.limb([[14, 48, 3], [9, 53, 2.8], [8, 57 - p, 2.8]], { c: 'wood' }); pill(f, 7, 57 - p, 4, 2.6, { c: 'wood', tone: 1 });
    f.limb([[43, 47, 3], [43, 58, 2.8]], { c: 'wood' }); pill(f, 42, 59, 4.4, 2.6, { c: 'wood', tone: 1 });
  },

  sillon(f, v, p) {
    f.mat('red', '#d63a4e').mat('cush', '#f0707a').mat('wood', '#a8683c').mat('gold', '#ffc84a').mat('cream', '#ffe6c4');
    if (v === 'back') {
      f.mirror(32, () => { pill(f, 13, 59, 5, 3, { c: 'wood' }); f.blob([f.mEll(9, 42, 7, 7), f.mPoly([[3, 42], [16, 42], [16, 58], [4, 58]])], { c: 'red', bevel: 6, tone: -.5 }); });
      f.mirror(32, (g, s) => f.poly([[16, 14], [9, 8 - (s > 0 ? p : 0)], [6, 15], [10, 22]], { c: 'red', smooth: true }));
      f.poly([[12, 57], [9, 34], [11, 16], [20, 6], [32, 3], [44, 6], [53, 16], [55, 34], [52, 57]], { c: 'red', smooth: true, bevel: 12 }); const m = f.last;
      f.inside(() => {
        // deep-buttoned velvet
        for (const k of [-3, -2, -1, 0, 1, 2, 3, 4]) { f.line([[k * 14 - 4, 0], [k * 14 + 38, 48]], 'red:2'); f.line([[68 - k * 14, 0], [26 - k * 14, 48]], 'red:2'); }
        for (const [x, y] of [[32, 9], [25, 17], [39, 17], [18, 25], [32, 25], [46, 25], [25, 33], [39, 33], [18, 41], [32, 41], [46, 41]]) f.px(x - 1, y - 1, ['hg', 'gd'], { h: 'gold:5', g: 'gold:3', d: 'gold:1' });
        f.poly([[0, 49], [64, 49], [64, 62], [0, 62]], { c: 'red', flat: 2, line: false }); f.poly([[0, 48], [64, 48], [64, 52], [0, 52]], { c: 'gold', bevel: 2, line: false }); for (let x = 9; x < 56; x += 3) f.line([[x, 52], [x, 55]], 'gold:2');
      }, m);
      f.limb([[33, 50, 3], [42, 53, 3], [51, 49, 2.8], [54, 41 - p, 2.4]], { c: 'red', tone: 1 }); f.poly([[51, 43 - p], [49, 35 - p], [55, 27 - p], [60, 34 - p], [58, 42 - p]], { c: 'gold', smooth: true, bevel: 4 }); f.line([[54, 40 - p], [55, 33 - p]], 'gold:2');
      return;
    }
    // tail tuft
    f.limb([[52, 40, 2], [58, 36, 2], [58, 28, 1.6]], { c: 'red', tone: -1 }); f.poly([[55, 29], [55, 22 + p], [59, 17 + p], [61, 24 + p], [60, 30]], { c: 'gold', smooth: true });
    // ears
    f.poly([[17, 13], [11, 3 + p], [6, 11], [10, 20]], { c: 'red', smooth: true }); f.poly([[45, 12], [52, 3], [56, 11], [52, 20]], { c: 'red', smooth: true, tone: -1 });
    // backrest = maned head
    f.poly([[11, 44], [8, 28], [12, 13], [21, 6], [31, 4], [42, 6], [51, 13], [55, 28], [52, 44]], { c: 'red', smooth: true, bevel: 10 }); const m = f.last;
    f.inside(() => { for (const [x, y, X, Y] of [[31, 4, 31, 12], [20, 6, 24, 14], [42, 6, 38, 14], [11, 14, 17, 20], [51, 14, 46, 20], [31, 12, 24, 17], [31, 12, 38, 17]]) f.line([[x, y], [X, Y]], 'red:2'); }, m);
    for (const [x, y] of [[31, 12], [23, 15], [39, 15]]) f.px(x - 1, y - 1, ['hg', 'gd'], { h: 'gold:5', g: 'gold:3', d: 'gold:1' });
    // eyes, half shut
    if (p) { shut(f, 21, 25, 4, 'red:0'); shut(f, 41, 25, 4, 'red:0'); } else for (const x of [21, 41]) { orb(f, x, 25, 3, 4, { glow: '#a05a30', white: 1, lid: .4, lidc: 'red:4' }); f.px(x - 2, 25, ['##', '##'], { '#': '#ffffff' }); }
    f.line([[16, 19], [24, 20]], 'red:0').line([[38, 20], [46, 19]], 'red:0');
    // seat cushion jowls
    f.poly([[13, 50], [49, 50], [48, 58], [14, 58]], { c: 'red', bevel: 3, tone: -1 });
    f.ell(31, 44, 9, 5, { c: 'red', flat: 0 }); f.px(25, 45, ['w...........w', 'ww.........ww'], { w: '#ffffff' });
    f.poly([[15, 53], [15, 47], [47, 47], [47, 53], [31, 56]], { c: 'cush', smooth: true, bevel: 4 });
    f.blob([f.mEll(23, 38, 9, 7), f.mEll(20, 43, 6, 6)], { c: 'cush', bevel: 6 }); f.blob([f.mEll(39, 38, 9, 7), f.mEll(42, 43, 6, 6)], { c: 'cush', bevel: 6 });
    for (const [x, y] of [[21, 38], [24, 41], [38, 41], [41, 38]]) f.dot(x, y, 'cush:1');
    f.px(27, 30, ['.#######.', '##ww#####', '#########', '.#######.', '...###...'], { '#': '#4a1a2c', w: '#ff9aa8' });
    // armrest paws
    for (const [x, t] of [[9, 0], [53, -.5]]) {
      f.blob([f.mEll(x, 41, 7.5, 7), f.mPoly([[x - 6, 41], [x + 6, 41], [x + 6, 59], [x - 6, 59]])], { c: 'red', bevel: 6, tone: t });
      f.ell(x, 41, 4.5, 4.5, { c: 'cush', line: false }); f.line(spiral(x, 41, 3.5, 1.5), 'red:1');
      f.blob([f.mEll(x, 57, 7.5, 4.6)], { c: 'red', bevel: 4, tone: t + 1 }); f.line([[x - 3, 56], [x - 3, 60]], 'red:0').line([[x + 2, 56], [x + 2, 60]], 'red:0');
    }
    f.line([[16, 57], [46, 57]], 'gold:3'); for (let x = 17; x < 46; x += 2) f.dot(x, 58, 'gold:2');
  },

  taza(f, v, p) {
    f.mat('china', '#f4f2fa').mat('blue', '#3c6ae0').mat('gold', '#ffc84a').mat('tea', '#c8743a').mat('steam', '#dff0ff').mat('blush', '#ff9aa0');
    const b = v === 'back', S = b ? -1 : 1, X = x => b ? 63 - x : x;
    // little legs + boots
    for (const x of [24, 38]) { f.limb([[X(x), 50, 2.6], [X(x), 57, 2.4]], { c: 'china', tone: -1 }); pill(f, X(x) - (b ? 0 : 1), 59, 4.6, 2.8, { c: 'blue' }); }
    // handle arm (hand on hip)
    f.limb([[X(44), 31, 3], [X(54), 29, 3], [X(56), 38, 2.8], [X(51), 45, 2.8], [X(43), 46, 2.6]], { c: 'china' }); f.line([[X(48), 29], [X(53), 29]], 'blue').line([[X(56), 34], [X(56), 39]], 'blue');
    // waving arm
    f.limb([[X(18), 38, 2.6], [X(10), 36, 2.6], [X(6), 29 - p * 3, 3]], { c: 'china' }); pill(f, X(6), 28 - p * 3, 3.4, 3.4, { c: 'blue' });
    // steam hair (behind rim)
    const hair = () => { f.limb([[X(32), 25, 7], [X(28), 17, 6], [X(33 + p), 10, 4.5], [X(40 + p), 9, 3], [X(40 + p), 13, 1.6]], { c: 'steam', bevel: 5 }); f.limb([[X(24), 25, 4], [X(17), 19, 3.4], [X(17), 13 + p, 2]], { c: 'steam' }); f.limb([[X(40), 25, 4], [X(47), 21, 3], [X(49), 16 - p, 1.8]], { c: 'steam' }); };
    const cup = () => { f.blob([f.mPoly([[14, 27], [49, 27], [48, 40], [43, 50], [37, 54], [26, 54], [20, 50], [15, 40]])], { c: 'china', bevel: 9 }); return f.last; };
    if (!b) { f.ell(31.5, 27, 18, 5, { c: 'china' }); f.ell(31.5, 27, 15, 3.4, { c: 'tea', flat: 3 }); f.line([[20, 26], [27, 25]], 'tea:5'); hair(); f.inside(() => {}, f.last); }
    else { hair(); }
    const m = cup();
    f.inside(() => {
      if (!b) f.ell(31.5, 26, 15, 3.6, { c: 'tea', line: false, flat: 2 });
      f.poly([[10, 47], [54, 47], [54, 49], [10, 49]], { c: 'blue', flat: 3, line: false });
      for (let k = 0; k < 7; k++) { const x = 16 + k * 5 + (b ? 1 : 0); f.px(x, 50, ['.#.', '###', '.#.'], { '#': 'blue:3' }); }
    }, m);
    if (!b) { hair(); }
    f.limb([[14.5, 28, 2], [31.5, 31.5, 2], [48.5, 28, 2]], { c: 'china', bevel: 2 }); f.line([[15, 29], [31.5, 32.5], [48, 29]], 'blue', { smooth: true });
    if (b) { // talavera flower
      f.mirror(31.5, () => { f.ell(26, 41, 3.4, 2.2, { c: 'blue', line: false }); f.line([[21, 45], [18, 40], [20, 36]], 'blue:4', { smooth: true }); f.dot(22, 37, 'blue').dot(17, 37, 'blue'); });
      f.ell(31.5, 37, 2.2, 3, { c: 'blue', line: false }); f.ell(31.5, 44, 2.2, 2.6, { c: 'blue', line: false }); f.ell(31.5, 41, 2, 2, { c: 'gold', line: false });
      return;
    }
    for (const x of [24, 37]) if (p) shut(f, x, 39, 3, 'blue:0', -1); else orb(f, x, 39, 3, 4, { glow: '#3c5ad0' });
    f.px(28, 42, ['#####', '#rrr#', '#rrr#', '.###.'], { '#': '#3a1c40', r: '#ff7a8a' });
    f.px(18, 43, ['###', '###'], { '#': 'blush' }).px(41, 43, ['###', '###'], { '#': 'blush' });
  },

  tazon(f, v, p) {
    f.mat('china', '#f4f2fa').mat('blue', '#3c6ae0').mat('gold', '#ffc84a').mat('noodle', '#ffd873').mat('soup', '#e0703a').mat('shell', '#f0744a').mat('wood', '#b87840').mat('steam', '#dff0ff').mat('green', '#6cc04a').mat('blush', '#ff9aa0');
    const b = v === 'back', X = x => b ? 63 - x : x;
    // steam
    f.limb([[X(25), 20, 3], [X(22 + p), 13, 2.6], [X(27), 8, 2.2], [X(25 + p), 3.5, 1.2]], { c: 'steam' }); f.limb([[X(38), 19, 2.8], [X(41 - p), 13, 2.2], [X(38), 8, 1.4]], { c: 'steam' });
    // crab legs
    for (const [a, q, c, d, t] of [[17, 50, 6, 60, 0], [22, 53, 15, 61, .5], [46, 50, 57, 60, -1], [41, 53, 48, 61, -.5]]) f.limb([[X(a), q, 3.4], [X((a + c) / 2 + (c < a ? -2 : 2)), q + 2, 3], [X(c), d - 1, 1.6]], { c: 'shell', tone: t });
    // chopstick pincer arm (far)
    f.limb([[X(51), 38, 2.8], [X(56), 34, 3]], { c: 'shell', tone: -1 });
    f.limb([[X(55), 36, 1.6], [X(52 + p), 9, 1.5]], { c: 'wood', flat: 2 }); f.limb([[X(57), 35, 1.6], [X(60 - p), 10, 1.5]], { c: 'wood', flat: 4 }); pill(f, X(56), 33, 4, 4, { c: 'shell' });
    // bowl rim back + soup
    const top = () => {
      f.ell(31.5, 24, 24, 6.5, { c: 'china' }); f.ell(31.5, 24, 21.5, 4.6, { c: 'soup', flat: 3 });
      f.ell(X(42), 19, 7, 6, { c: 'china' }); f.ell(X(41.5), 19, 3.4, 3.4, { c: 'gold', line: false }); // boiled egg
      f.poly([[X(13), 24], [X(11), 13], [X(17), 9], [X(21), 14], [X(20), 24]], { c: 'green', smooth: true, bevel: 3 }); f.line([[X(16), 12], [X(17), 22]], 'green:5');
    };
    top();
    f.blob([f.mPoly([[7, 26], [56, 26], [54, 38], [47, 48], [39, 54], [24, 54], [16, 48], [9, 38]])], { c: 'china', bevel: 12 }); const m = f.last;
    f.inside(() => {
      f.ell(31.5, 24.5, 21.5, 4.6, { c: 'soup', line: false, flat: 3 });
      f.poly([[0, 46], [64, 46], [64, 48], [0, 48]], { c: 'blue', flat: 3, line: false }); f.poly([[0, 52.5], [64, 52.5], [64, 58], [0, 58]], { c: 'blue', flat: 2, line: false });
      for (let k = 0; k < 9; k++) f.px(9 + k * 5 + (b ? 1 : 0), 49, ['.#.', '###', '.#.'], { '#': k % 2 ? 'gold:3' : 'blue:3' });
    }, m);
    // noodles in front of the soup, then the front rim
    { f.blob([f.mEll(X(28), 22, 11, 5), f.mEll(X(23), 18, 5, 4), f.mEll(X(32), 17, 5, 4)], { c: 'noodle', bevel: 6 }); const n = f.last; f.inside(() => { for (const [x, y, q] of [[24, 17, 6], [32, 16, 6], [28, 21, 7]]) { arc(f, X(x), y, q, 'noodle:2'); arc(f, X(x), y - 3, q - 2, 'noodle:2'); } }, n); }
    f.limb([[7, 26, 2.4], [19, 30, 2.4], [31.5, 31, 2.4], [44, 30, 2.4], [56, 26, 2.4]], { c: 'china', bevel: 2 }); f.line([[8, 27], [19, 31], [31.5, 32], [44, 31], [55, 27]], 'blue', { smooth: true });
    if (b) {
      f.mirror(31.5, () => { f.ell(25, 40, 4, 2.4, { c: 'blue', line: false }); f.line([[20, 43], [15, 40], [16, 35], [19, 36]], 'blue:4', { smooth: true }); f.px(20, 35, ['.#', '##'], { '#': 'blue' }); f.dot(12, 38, 'gold:2'); });
      f.ell(31.5, 36, 2.4, 3, { c: 'blue', line: false }); f.ell(31.5, 43.5, 2.4, 2.4, { c: 'blue', line: false }); f.ell(31.5, 40, 2.4, 2.4, { c: 'gold', line: false });
    } else {
      // noodle fringe spilling over the rim
      for (const [x, y, q] of [[27, 35, 1.8], [31, 37, 1.8]]) f.limb([[x + 1, 25, 2], [x, y - 4, 2], [x - 1, y - (p && x === 31 ? 1 : 0), q]], { c: 'noodle' });
      orb(f, 19, 39, 3, 4, { glow: '#3c5ad0' }); orb(f, 39, 39, 3, 4, { glow: '#3c5ad0' });
      f.line([[15, 34], [18, 33]], 'blue:1').line([[38, 34], [42, 35]], 'blue:1');
      f.px(26, 42, ['#######', '#rrrrr#', '.#rrr#.', '..###..'], { '#': '#3a1c40', r: '#ff7a8a' }); f.px(12, 42, ['###', '###'], { '#': 'blush' }).px(45, 42, ['###', '###'], { '#': 'blush' });
    }
    // spoon arm (near)
    f.limb([[X(11), 39, 3], [X(6), 36 - p, 3.2]], { c: 'shell' }); f.limb([[X(7), 38 - p, 1.7], [X(8), 20 - p, 1.5]], { c: 'wood' });
    f.ell(X(8), 13 - p, 5.5, 7, { c: 'wood' }); f.ell(X(8), 13 - p, 3, 4.4, { c: 'wood', flat: 1, line: false }); pill(f, X(6.5), 34 - p, 4, 4, { c: 'shell', tone: .5 });
  },

  burrito(f, v, p) {
    f.mat('fur', '#ab9690').mat('muz', '#f4e6dc').mat('mane', '#5a4456').mat('tort', '#f6d79a').mat('green', '#74c848').mat('hoof', '#5a4048').mat('ear', '#f0a0a0').mat('tom', '#f05a48').mat('blush', '#ff9a94');
    const b = v === 'back', X = x => b ? 63 - x : x;
    const ears = () => { f.poly([[X(21), 22], [X(12 - p), 14], [X(10 - p), 4], [X(16), 3], [X(24), 10], [X(28), 19]], { c: 'fur', smooth: true, bevel: 4 }); f.poly([[X(36), 20], [X(38), 9], [X(45 + p), 2], [X(51 + p), 4], [X(49 + p), 13], [X(43), 22]], { c: 'fur', smooth: true, bevel: 4, tone: -.5 });
      if (!b) { f.poly([[21, 18], [15 - p, 12], [13 - p, 6], [18, 8], [23, 14]], { c: 'ear', smooth: true, line: false, bevel: 2 }); f.poly([[40, 18], [41, 10], [47 + p, 5], [47 + p, 11]], { c: 'ear', smooth: true, line: false, bevel: 2 }); } };
    const leaf = pts => f.blob(pts.map(([x, y, q = 4]) => f.mEll(X(x), y, q, q)), { c: 'green', bevel: 3 });
    const spots = (m, l) => { f.inside(() => { for (const [x, y, q] of l) { f.ell(X(x), y, q + .9, q, { c: 'tort', flat: 2, line: false }); f.dot(X(x), y, '#d8984c'); } }, m); f.last = m; };
    const foil = () => { const m = f.last; f.inside(() => { f.poly([[8, 54], [14, 51], [20, 54], [26, 51], [32, 54], [38, 51], [44, 54], [50, 51], [56, 54], [56, 64], [8, 64]], { c: 'foil', bevel: 5 }); f.line([[X(24), 55], [X(26), 61]], 'foil:5').line([[X(36), 55], [X(35), 61]], 'foil:2'); }, m); };
    f.mat('foil', '#c4d4e8');
    if (b) {
      pill(f, 24, 60, 4, 2.6, { c: 'hoof' }); pill(f, 39, 60, 4, 2.6, { c: 'hoof' });
      ears(); f.blob([f.mEll(32, 24, 15, 12)], { c: 'fur' }); f.poly([[27, 13], [30, 5], [34, 9], [38, 6], [38, 16], [36, 36], [28, 36]], { c: 'mane', smooth: true, bevel: 3 });
      leaf([[16, 31], [22, 32], [28, 31], [34, 32], [40, 31], [46, 30]]);
      f.poly([[14, 28], [20, 33], [30, 34], [42, 33], [50, 26], [51, 38], [47, 60], [18, 60], [13, 40]], { c: 'tort', bevel: 10 }); spots(f.last, [[18, 42, 1.6], [42, 38, 2], [26, 49, 1.6], [40, 48, 1.4]]);
      f.line([[X(16), 33], [X(26), 43], [X(46), 52]], 'tort:1', { smooth: true }); f.line([[X(16), 32], [X(26), 42], [X(46), 51]], 'tort:5', { smooth: true }); foil();
      f.limb([[46, 48, 2.2], [54, 47, 2], [57 + p, 41, 1.8]], { c: 'fur' }); f.ell(57 + p, 38, 3, 4.4, { c: 'mane' }); return;
    }
    // tortilla collar + lettuce behind the head
    pill(f, 24, 60, 4, 2.6, { c: 'hoof' }); pill(f, 39, 60, 4, 2.6, { c: 'hoof' });
    ears();
    f.poly([[36, 18], [48, 14], [54, 22], [52, 40], [30, 40]], { c: 'tort', smooth: true, bevel: 5, tone: -.5 }); leaf([[45, 18, 3], [49, 23, 3.4], [49, 29, 3.4], [47, 35, 4]]);
    f.blob([f.mEll(30, 24, 15.5, 12)], { c: 'fur' });
    f.poly([[24, 13], [23, 6], [28, 8], [32, 4 + p], [34, 9], [38, 9], [35, 16], [29, 19]], { c: 'mane', smooth: true, bevel: 3 });
    f.ell(28, 30, 11, 7, { c: 'muz', line: false }); f.px(23, 28, ['##.....##', '##.....##'], { '#': 'mane:2' });
    f.px(24, 32, ['#.....#', '.#####.'], { '#': 'mane:1' });
    for (const x of [21, 39]) { f.ell(x, 22, 4.4, 5, { c: 'muz', line: false, flat: 3 }); if (p) shut(f, x, 22, 3); else orb(f, x, 22, 3, 4, { glow: '#8a5070' }); }
    f.px(16, 27, ['.##', '.##'], { '#': 'blush' }).px(41, 27, ['##', '##'], { '#': 'blush' });
    leaf([[15, 34], [20, 37], [26, 38], [32, 38], [38, 37], [44, 35]]); f.ell(23, 37, 3, 2.6, { c: 'tom' }); f.ell(41, 36, 3, 2.6, { c: 'tom' });
    // the roll: right side first, then the left flap swaddled across it
    f.poly([[13, 36], [28, 41], [44, 38], [53, 29], [52, 42], [47, 60], [18, 60], [14, 48]], { c: 'tort', bevel: 10 }); spots(f.last, [[46, 42, 2], [43, 50, 1.4], [18, 50, 1.6]]); foil();
    f.poly([[11, 30], [18, 38], [30, 43], [44, 52], [41, 55], [28, 56], [16, 53], [11, 42]], { c: 'tort', smooth: true, bevel: 6 }); spots(f.last, [[17, 44, 1.8], [31, 51, 1.6], [24, 49, 1]]);
    for (const x of [25, 34]) { f.limb([[x, 41, 3], [x, 44, 3]], { c: 'fur' }); pill(f, x, 45, 3.6, 2.6, { c: 'hoof' }); }
  },

  burro(f, v, p) {
    f.mat('fur', '#ab9690').mat('muz', '#f4e6dc').mat('mane', '#5a4456').mat('hoof', '#5a4048').mat('ear', '#f0a0a0').mat('sr', '#e84a4a').mat('sy', '#ffc83c').mat('sb', '#3c9ad8').mat('sg', '#5cb84a').mat('chi', '#e8342c').mat('green', '#5cb84a');
    const stripes = (m, pts) => f.inside(() => { pts.forEach(([a, c, w], i) => f.poly([[a, 20], [a + w, 20], [a + w + c, 62], [a + c, 62]], { c: ['sy', 'sb', 'sy', 'sg', 'sy', 'sb'][i % 6], line: false, bevel: 6 })); }, m);
    const chilli = (x, y, d = 0, t = 0) => { f.limb([[x, y, 2], [x + d, y + 3, 1.7], [x + d * 2, y + 6, .8]], { c: 'chi', tone: t }); f.dot(x, y - 2, 'green:3').dot(x, y - 1, 'green:2'); };
    if (v === 'back') {
      f.limb([[25, 40, 5], [25, 54, 4.2]], { c: 'fur', tone: -1 }); pill(f, 25, 57, 4.6, 3, { c: 'hoof', tone: -1 }); f.limb([[48, 38, 4], [50, 56, 3.6]], { c: 'fur', tone: -1 }); pill(f, 50, 57, 4.4, 3, { c: 'hoof' });
      // head & neck beyond, turned up-right
      f.poly([[34, 14], [27, 9], [25 - p, 2], [31 - p, 2.5], [38, 10]], { c: 'fur', smooth: true }); f.poly([[46, 14], [49, 5], [57, 2.5 + p], [58, 7 + p], [51, 16]], { c: 'fur', smooth: true });
      f.limb([[38, 34, 9], [42, 19, 8]], { c: 'fur' }); f.blob([f.mEll(44, 17, 9, 8), f.mEll(52, 21, 6, 5)], { c: 'fur', bevel: 7 }); f.ell(55, 22, 4, 4.4, { c: 'muz', line: false });
      f.poly([[38, 9], [42, 5], [44, 11], [42, 22], [37, 33], [31, 32], [35, 18]], { c: 'mane', smooth: true, bevel: 3 });
      f.blob([f.mEll(28, 41, 19, 14), f.mEll(40, 38, 12, 11)], { c: 'fur', bevel: 11 });
      f.poly([[13, 33], [22, 26], [38, 26], [46, 33], [47, 50], [38, 53], [18, 53], [10, 47]], { c: 'sr', bevel: 8 }); const m = f.last; stripes(m, [[15, -3, 3], [22, -2, 3], [29, 0, 4], [37, 2, 3], [43, 3, 3]]); for (let x = 12; x < 47; x += 3) f.line([[x, 53 - Math.abs(x - 29) * .1], [x, 55 - Math.abs(x - 29) * .1]], 'sy:2');
      f.limb([[14, 44, 6], [13, 56, 4.6]], { c: 'fur' }); f.limb([[40, 46, 6], [40, 56, 4.6]], { c: 'fur' }); pill(f, 13, 59, 5.4, 3, { c: 'hoof' }); pill(f, 40, 59, 5.4, 3, { c: 'hoof' });
      f.limb([[27, 37, 2.8], [24 - p, 44, 2.6], [27 + p, 50, 2.4]], { c: 'fur', tone: .6 }); f.poly([[24 + p, 49], [30 + p, 49], [32 + p, 55], [27 + p, 61], [23 + p, 55]], { c: 'mane', smooth: true, bevel: 3 });
      return;
    }
    // tail
    f.limb([[54, 36, 2], [59, 42, 1.8], [59 - p, 48, 1.6]], { c: 'fur' }); f.ell(58 - p, 52, 3, 5, { c: 'mane' });
    // far legs, braced
    f.limb([[33, 46, 5], [30, 59, 3.8]], { c: 'fur', tone: -1 }); pill(f, 29, 59, 4.6, 3, { c: 'hoof', tone: -1 }); f.limb([[49, 46, 5], [54, 58, 3.8]], { c: 'fur', tone: -1 }); pill(f, 54, 59, 4.6, 3, { c: 'hoof', tone: -1 });
    f.blob([f.mEll(37, 40, 18, 12), f.mEll(48, 39, 9, 11)], { c: 'fur', bevel: 10 });
    // near legs planted wide
    f.limb([[26, 44, 6.4], [19, 56, 4.6]], { c: 'fur' }); pill(f, 17.5, 59, 5.6, 3.2, { c: 'hoof' }); f.limb([[46, 45, 7], [43, 56, 4.6]], { c: 'fur' }); pill(f, 42, 59, 5.6, 3.2, { c: 'hoof' });
    // serape
    f.poly([[29, 27], [48, 27], [55, 34], [53, 50], [32, 51], [27, 42]], { c: 'sr', bevel: 7 }); const m = f.last; stripes(m, [[31, 0, 3], [36, 0, 3], [41, 1, 3], [46, 3, 3], [51, 5, 3]]);
    for (let x = 32; x < 53; x += 2) f.line([[x, 51], [x, 53]], x % 4 ? 'sy:3' : 'sr:2');
    // neck + head
    f.limb([[28, 38, 10], [24, 26, 9]], { c: 'fur' });
    f.poly([[26, 9], [31, 7], [36, 12], [39, 22], [38, 32], [33, 30], [31, 18]], { c: 'mane', smooth: true, bevel: 3 });
    f.poly([[14, 13], [9, 6], [9 - p, 2], [15 - p, 2.5], [21, 11]], { c: 'fur', smooth: true }); f.poly([[13, 9], [11, 4], [15, 5], [18, 11]], { c: 'ear', line: false, bevel: 2 });
    f.poly([[27, 13], [33, 5], [42, 2.5 + p], [44, 6 + p], [39, 13], [31, 18]], { c: 'fur', smooth: true, tone: -.3 }); f.poly([[31, 12], [35, 7], [41, 5 + p], [38, 10], [32, 15]], { c: 'ear', line: false, bevel: 2 });
    f.blob([f.mEll(21, 19, 13, 10.5), f.mEll(16, 27, 11, 8)], { c: 'fur', bevel: 10 });
    f.poly([[17, 9], [16, 4], [21, 6], [24, 3], [26, 8], [24, 14], [20, 13]], { c: 'mane', smooth: true, bevel: 3 });
    f.ell(15, 28.5, 12, 7.5, { c: 'muz', line: false }); f.px(8, 26, ['##......##', '##......##'], { '#': 'mane:1' });
    // stubborn pout + eyes
    f.px(9, 32, ['.######.', '#......#'], { '#': 'mane:0' }).px(20, 30, ['#', '#'], { '#': 'muz:1' });
    for (const x of [13, 26]) {
      if (p) { f.ell(x, 19, 4.6, 5, { c: 'muz', line: false, flat: 3 }); shut(f, x, 19, 3, 'mane:0'); continue; }
      f.px(x - 4, 16, ['#########', '#wwwwwww#', '.w##www#.', '.w#o#ww#.', '.w#o#ww#.', '..####w..'].map(q => q), { '#': '#2a1830', w: '#ffffff', o: '#8a5070' }); f.dot(x - 2, 18, '#ffffff');
      f.dot(x - 1, 18, '#2a1830');
    }
    f.poly([[8, 12.5], [18, 14], [18, 16.5], [8, 15]], { c: 'mane', flat: 0, line: false }); f.poly([[31, 12.5], [21, 14], [21, 16.5], [31, 15]], { c: 'mane', flat: 0, line: false });
    // chilli garland
    f.line([[13, 36], [20, 41], [29, 41], [37, 34]], 'sg:1', { smooth: true }); chilli(14, 38, -1); chilli(18, 41, -1, 1); chilli(23, 42, 0); chilli(28, 42, 1, 1); chilli(33, 39, 1);
  },

  pimiento(f, v, p) {
    f.mat('red', '#e8342c').mat('green', '#4cae3c').mat('stem', '#7cc848').mat('blush', '#ff8a5a');
    const b = v === 'back', X = x => b ? 63 - x : x;
    // imp tail with a leaf tip
    f.limb([[X(43), 50, 2], [X(52), 52, 2], [X(56), 45, 1.8], [X(54), 38 - p, 1.4]], { c: 'green' }); f.poly([[X(54), 40 - p], [X(49), 36 - p], [X(54), 28 - p], [X(60), 34 - p]], { c: 'stem', bevel: 2 });
    // legs mid-skip
    f.limb([[X(24), 52, 3], [X(19), 56, 2.8]], { c: 'red', tone: -1 }); pill(f, X(17), 57 - p, 4.6, 3, { c: 'green' });
    f.limb([[X(37), 52, 3], [X(39), 57, 2.8]], { c: 'red', tone: -1 }); pill(f, X(39), 59, 4.8, 2.8, { c: 'green' });
    f.limb([[X(47), 36, 2.6], [X(54), 31, 2.6], [X(55), 24 + p, 2.8]], { c: 'red', tone: -.5 }); pill(f, X(55), 23 + p, 3.4, 3.4, { c: 'green' });
    // bell-pepper body: bulging shoulders round a sunken stem, tapering to three lobes
    f.blob([f.mEll(X(21), 26, 11, 11), f.mEll(X(41), 26, 11, 11), f.mPoly([[11, 27], [51, 27], [47, 47], [15, 47]]), f.mEll(X(20.5), 46, 6.4, 7.5), f.mEll(X(31), 48, 7, 8), f.mEll(X(41.5), 46, 6.4, 7.5)], { c: 'red', bevel: 9, shine: true }); const m = f.last;
    f.inside(() => { f.line([[X(26), 47], [X(25), 52]], 'red:0').line([[X(36.5), 47], [X(37), 52]], 'red:0'); f.ell(X(15), 26, 1.8, 5, { c: 'red', flat: 5, line: false, rot: b ? -12 : 12 }); f.dot(X(17), 19, 'red:5').dot(X(18), 18, 'red:5'); f.line([[X(27), 19], [X(24), 25]], 'red:1', { smooth: true }).line([[X(36), 19], [X(39), 25]], 'red:1', { smooth: true }); if (b) { f.line([[27, 24], [25, 38], [27, 50]], 'red:1', { smooth: true }); f.line([[36, 24], [38, 38], [36, 50]], 'red:1', { smooth: true }); } }, m);
    // stem hat sitting in the dip
    f.limb([[X(31), 17, 3.4], [X(31), 11, 2.8], [X(37), 6 + p, 3]], { c: 'stem' }); f.ell(X(38.5), 5.5 + p, 1.6, 2.2, { c: 'stem', flat: 5, line: false });
    f.poly([[X(19), 20], [X(25), 15.5], [X(31), 14.5], [X(37), 15.5], [X(43), 20], [X(37), 20], [X(35), 25], [X(31), 21], [X(27), 25], [X(25), 20]], { c: 'green', bevel: 3 });
    // near arm, hand on hip
    f.limb([[X(13), 38, 2.6], [X(6), 42, 2.6], [X(10), 47, 2.6]], { c: 'red' }); pill(f, X(11), 47, 3.2, 3.2, { c: 'green' });
    if (b) return;
    for (const [x, s] of [[22, 1], [39, -1]]) { f.ell(x, 34, 5, 5.4, { c: 'red', flat: 0, line: false }); orb(f, x, 34, 3, 4, { white: 1, glow: '#c86a1c', look: 0 }); f.poly([[x - 6 * s, 26], [x + 6 * s, 30.5], [x + 6 * s, 33], [x - 6 * s, 29.5]], { c: 'red', flat: 1, line: false }); f.line([[x - 5 * s, 29.5], [x + 5 * s, 33]], 'red:0'); }
    f.px(22, 41, p ? ['#..............#', '##############.', '.#w##########w#.', '..#ww######ww#..', '...##rrrrrr##...', '.....######.....'] : ['#..............#', '###############.', '.#wwwwwwwwwwww#.', '..#w#wwwwww#w#..', '...##########...'], { '#': 'red:0', w: '#ffffff', r: '#ff8a7a' });
    f.px(16, 41, ['###', '###'], { '#': 'blush' }).px(41, 41, ['###', '###'], { '#': 'blush' });
  },

  pimenton(f, v, p) {
    f.mat('red', '#e8342c').mat('dark', '#8a1440').mat('green', '#4cae3c').mat('stem', '#7cc848').mat('gold', '#ffc83c').mat('dust', ['#5a1a24', '#d84a30', '#f06a3a', '#ff8a4c', '#ffac6c', '#ffd09a']).mat('teal', '#24a08c').mat('white', '#fff4e4');
    const b = v === 'back', X = x => b ? 63 - x : x;
    const dust = () => { f.blob([[6, 56, 5], [11, 51, 5.5], [18, 55, 6], [26, 53, 6], [34, 55, 6], [42, 52, 6], [50, 55, 6], [56, 53, 5], [58, 57, 4], [14, 58, 5], [30, 58, 5], [48, 58, 5]].map(([x, y, q], i) => f.mEll(X(x), y + (p && i % 2 ? -1 : 0), q, q * .8)).concat(f.mPoly([[5, 54], [58, 54], [58, 61], [5, 61]])), { c: 'dust', bevel: 4, line: false }); const m = f.last;
      f.inside(() => { for (const [x, y] of [[10, 52], [27, 55], [35, 57], [52, 54]]) f.line(spiral(X(x), y, 3.6, 1.2, 2), 'dust:4'); }, m);
      for (const [x, y] of [[4, 45], [12, 42], [59, 44], [2, 40], [59, 37]]) { f.dot(X(x), y - p, 'dust'); f.dot(X(x) + 1, y - p, 'dust:2'); } };
    const head = () => {
      f.limb([[X(28), 9, 2.8], [X(30), 5, 2.4], [X(36), 3.5 + p, 2.2]], { c: 'stem' });
      f.blob([f.mEll(X(22), 16, 8.5, 8.5), f.mEll(X(35), 16, 8.5, 8.5), f.mPoly([[X(14), 17], [X(43), 17], [X(38), 29], [X(33), 32], [X(24), 32], [X(19), 29]])], { c: 'red', bevel: 7, shine: true });
      f.poly([[X(18), 11.5], [X(22), 7.5], [X(28), 6], [X(35), 7.5], [X(39), 11.5], [X(34), 11], [X(32), 15], [X(28), 11], [X(25), 15], [X(23), 11]], { c: 'green', bevel: 3 });
    };
    if (b) {
      dust();
      f.limb([[X(22), 44, 5.4], [X(16), 58, 4]], { c: 'red' }); f.limb([[X(40), 44, 5.4], [X(47), 58, 4]], { c: 'red' }); pill(f, X(15), 59, 5.5, 3, { c: 'gold' }); pill(f, X(48), 59, 5.5, 3, { c: 'gold' });
      f.limb([[X(17), 32, 5], [X(8), 27, 4.4], [X(8), 16, 3.8]], { c: 'red' }); pill(f, X(8), 12 - p, 5, 5, { c: 'gold' });
      f.limb([[X(42), 32, 5], [X(53), 36, 4.4], [X(56), 27, 3.8]], { c: 'red' }); pill(f, X(56), 23 + p, 5, 5, { c: 'gold' });
      ristra(f, X(29), 29, 9, 3, 5.6, 29, p);
      head(); f.line([[X(28), 14], [X(28), 28]], 'white:3'); for (const y of [17, 21, 25]) f.line([[X(26), y], [X(30), y + 2]], 'white:2'); f.limb([[X(20), 29, 2.2], [X(28), 31, 2.2], [X(37), 29, 2.2]], { c: 'gold' });
      return;
    }
    dust();
    ristra(f, 30, 29, 9, 3, 6.2, 27, p);
    // flexed far arm
    f.limb([[43, 32, 6], [54, 33, 5.6], [54, 22, 4.4]], { c: 'red', tone: -.5 }); f.limb([[51.5, 22, 4], [56.5, 22, 4]], { c: 'white', bevel: 3 }); pill(f, 54, 14.5 + p, 6, 5.6, { c: 'gold' }); for (const x of [52, 55]) f.line([[x, 14 + p], [x, 18 + p]], 'gold:1');
    // legs in a wide stance, laced boots
    f.limb([[37, 46, 6.6], [45, 51, 5.4], [47, 55, 4.4]], { c: 'red', tone: -.5 }); f.limb([[23, 46, 6.8], [15, 51, 5.6], [14, 55, 4.4]], { c: 'red' });
    for (const [x, t] of [[47, -.5], [14, 0]]) { f.poly([[x - 5, 52], [x + 5, 52], [x + 5, 61], [x - 5, 61]], { c: 'white', bevel: 4, tone: t }); f.limb([[x - 4.5, 52.5, 1.8], [x + 4.5, 52.5, 1.8]], { c: 'teal', bevel: 2 }); f.px(x - 1, 55, ['w.w', '.w.', 'w.w'], { w: 'teal:3' }); f.poly([[x - 7, 58], [x + 5, 58], [x + 6, 62], [x - 8, 62]], { c: 'gold', bevel: 2 }); }
    // barrel chest: a bell pepper's bulges as muscles
    f.blob([f.mEll(22, 34, 9.5, 8), f.mEll(38, 34, 9.5, 8), f.mPoly([[18, 36], [42, 36], [39, 48], [21, 48]])], { c: 'red', bevel: 8, shine: true });
    f.line([[30, 32], [30, 43]], 'red:1'); f.line([[16, 38], [22, 41], [29, 39]], 'red:1', { smooth: true }).line([[31, 39], [38, 41], [44, 38]], 'red:1', { smooth: true });
    f.poly([[20, 45], [40, 45], [43, 52], [35, 54.5], [30, 50], [25, 54.5], [17, 52]], { c: 'teal', bevel: 3 });
    f.limb([[19, 44, 2.4], [30, 45.5, 2.4], [41, 44, 2.4]], { c: 'white', bevel: 2 }); f.ell(30, 45.5, 6, 4.4, { c: 'gold', shine: true }); f.px(28, 43, ['..g..', '.rrr.', '.rrr.', '..r..'], { r: 'red', g: 'green' });
    // near arm: fist thrust forward
    f.limb([[16, 33, 6.2], [8, 39, 5.6], [8, 32, 4.6]], { c: 'red' }); f.limb([[5.5, 31, 4], [10.5, 31, 4]], { c: 'white', bevel: 3 }); pill(f, 8, 23.5 - p, 6.4, 6, { c: 'gold' }); for (const x of [5, 8, 11]) f.line([[x, 23 - p], [x, 27 - p]], 'gold:1');
    head();
    // luchador mask
    for (const s of [1, -1]) { const x = q => 28 + s * q; f.poly([[x(2), 21], [x(5), 15.5], [x(12.5), 13.5], [x(13), 20], [x(8), 24]], { c: 'white', bevel: 3, line: false }); f.poly([[x(2.6), 21], [x(5), 18], [x(11), 16], [x(10), 21], [x(6), 23]], { c: 'red', flat: 0, line: false }); f.px(s > 0 ? 33 : 20, 18, ['.www', 'wooo', 'wo#o', '.oo.'].map(q => s > 0 ? q : [...q].reverse().join('')), { w: '#ffffff', o: 'gold:3', '#': '#2a1018' }); }
    f.poly([[28, 10], [31, 15], [28, 20], [25, 15]], { c: 'gold', bevel: 2 });
    f.poly([[20, 25], [28, 23.5], [36, 25], [33, 30], [28, 31.5], [23, 30]], { c: 'white', bevel: 3, line: false }); f.px(23, 26, ['##########', '#ww####ww#', '.#wrrrrw#.', '..######..'], { '#': 'red:0', w: '#ffffff', r: '#ff8a7a' });
  },

  panecillo(f, v, p) {
    f.mat('crust', '#e0923c').mat('ear', '#b8622c').mat('crumb', '#fff0cc').mat('steam', '#eef6ff').mat('blush', '#ff9478').mat('nose', '#6a3420');
    const b = v === 'back', X = x => b ? 63 - x : x, up = p ? 1 : 0;
    wisp(f, X(41), 25 - p, b ? -1 : 1, .9, p); wisp(f, X(51), 28 + p, b ? 1 : -1, .85, p);
    if (!b) f.limb([[55, 53, 3.6], [58, 49, 3], [56, 45 - p, 2.4]], { c: 'crust', tone: 1 });
    if (b) { // sleepy head beyond the crust, tail stub curling on our side
      f.ell(49, 40, 11, 9.5, { c: 'crust' }); f.poly([[40, 31], [45, 29], [48, 34], [47, 44], [41, 44]], { c: 'ear', smooth: true }); f.poly([[53, 31], [58, 33], [61, 42], [60, 52 + p], [56, 54 + p], [54, 46]], { c: 'ear', smooth: true, tone: -.4 });
      f.limb([[12, 50, 3.8], [6, 45, 3.6], [8 + p, 38, 2.6]], { c: 'crust', tone: 1 });
    }
    // a plump round roll, breathing, split on top by the baker's cross
    const bx = b ? 28 : 38; f.blob([f.mEll(bx, 45 - up * .5, 21, 16 + up * .6), f._mask((x, y) => Math.abs((x - bx) / 20) ** 3 + Math.abs((y - 51) / 9.5) ** 3 <= 1)], { c: 'crust', bevel: 14, shine: true }); const m = f.last;
    f.inside(() => {
      f.poly([[4, 56], [62, 56], [62, 62], [4, 62]], { c: 'crust', flat: 1, line: false });
      const q = l => f.mPoly(f.constructor.smooth(l)); f.blob(b ? [q([[10, 40], [27, 34], [46, 40], [28, 41]]), q([[28, 28], [31, 38], [28, 53], [25, 38]])] : [q([[32, 32], [47, 35], [59, 44], [46, 41]]), q([[43, 28], [50, 37], [52, 53], [45, 41]])], { c: 'crumb', bevel: 3 });
      for (const [x, y] of b ? [[16, 46], [20, 50], [38, 47], [35, 32], [19, 34], [42, 45]] : [[56, 50], [55, 53], [38, 31], [53, 36], [47, 51]]) f.dot(x, y, 'crumb');
    }, m);
    if (b) {
      for (const x of [14, 40]) { pill(f, x, 57, 6, 4.4, { c: 'crust', tone: 1 }); f.ell(x, 58, 2.6, 2, { c: 'ear', line: false, flat: 3 }); f.dot(x - 3, 55, 'ear').dot(x, 54, 'ear').dot(x + 3, 55, 'ear'); }
      return;
    }
    pill(f, 50, 58.5, 6.6, 3.4, { c: 'crust', tone: 1 });
    pill(f, 12, 58.5, 6.4, 3.4, { c: 'crust', tone: 1 }); pill(f, 33, 58.5, 6.4, 3.4, { c: 'crust', tone: 1 });
    // big heavy head
    f.blob([f.mEll(22, 43, 15, 11), f.mEll(22, 49, 15.5, 9)], { c: 'crust', bevel: 11, shine: true });
    f.poly([[14, 33], [7, 34], [3, 43], [2, 52 + p], [7, 56 + p], [11, 49], [12, 41]], { c: 'ear', smooth: true }); f.poly([[30, 33], [37, 34], [42, 42], [43, 52 + p], [38, 56 + p], [34, 49], [33, 41]], { c: 'ear', smooth: true, tone: -.4 });
    f.ell(22, 51.5, 9, 6, { c: 'crumb', line: false }); f.px(19, 46, ['.#####.', '#######', '.#####.', '...#...'], { '#': 'nose' }).px(20, 46, ['ww'], { w: '#ffd8c0' });
    if (p) f.ell(22, 53, 2, 2.2, { c: 'nose', flat: 1, line: false }); else f.px(18, 51, ['#...#...#', '.###.###.'], { '#': 'nose:1' });
    shut(f, 15, 43, 3, 'nose:0'); shut(f, 29, 43, 3, 'nose:0'); f.px(12, 48, ['##', '##'], { '#': 'blush' }).px(31, 48, ['##', '##'], { '#': 'blush' });
  },

  pan(f, v, p) {
    f.mat('crust', '#dc8a38').mat('ear', '#b8622c').mat('crumb', '#fff0cc').mat('steam', '#eef6ff').mat('blush', '#ff9478').mat('nose', '#6a3420');
    const score = (m, l) => f.inside(() => { for (const q of l) f.poly(q, { c: 'crumb', smooth: true, bevel: 2 }); }, m);
    const crumbs = l => { for (const [x, y] of l) f.dot(x, y, 'crumb'); };
    if (v === 'back') {
      // big scored loaf rump toward us, tail up, head looking away up-right
      f.limb([[49, 42, 5.4], [51, 55, 5]], { c: 'crust', tone: -1 }); pill(f, 52, 59, 6, 3, { c: 'crumb', tone: -.6 });
      f.poly([[34, 9], [28, 13], [27, 25], [31, 30], [36, 24], [38, 14]], { c: 'ear', smooth: true });
      f.ell(56, 23, 5, 4.6, { c: 'crumb' }); f.px(59, 19, ['##', '##'], { '#': 'nose' });
      f.blob([f.mEll(44, 19, 12.5, 12), f.mEll(44, 12, 9, 7)], { c: 'crust', bevel: 11, shine: true }); const h = f.last; f.inside(() => f.blob([slash(f, 43, 9, 7, 2.2, -4)], { c: 'crumb', bevel: 2 }), h);
      f.poly([[51, 9], [56, 13], [57, 25], [53, 31], [49, 25], [48, 14]], { c: 'ear', smooth: true, tone: -.4 });
      f.limb([[16, 42, 3.8], [8, 35, 3.6], [7 - p, 27, 3.2], [12 - p * 2, 21 + p, 2.2]], { c: 'crust', tone: 1 });
      f.limb([[25, 45, 17], [32, 40, 16.5], [39, 35, 13.5]], { c: 'crust', bevel: 14, shine: true }); const m = f.last;
      f.inside(() => { for (const [x, y, l] of [[40, 28, 8], [32, 33, 10], [23, 38, 10]]) f.blob([slash(f, x, y, l, 2.7, 32)], { c: 'crumb', bevel: 2 }); }, m); crumbs([[40, 44], [44, 40], [30, 45], [12, 40], [27, 55]]);
      for (const x of [14, 36]) { f.limb([[x, 50, 7], [x, 55, 5.8]], { c: 'crust' }); pill(f, x, 59, 7.2, 2.8, { c: 'crumb' }); f.line([[x - 2, 59], [x - 2, 60]], 'crumb:1').line([[x + 2, 59], [x + 2, 60]], 'crumb:1'); }
      return;
    }
    wisp(f, 46, 24 - p, 1, 1.25, p);
    f.limb([[54, 34, 3.4], [58, 27, 3], [57 - p * 2, 20, 2]], { c: 'crust', tone: 1 });
    // far legs
    for (const x of [30, 48]) { f.limb([[x, 48, 5], [x, 55, 4.6]], { c: 'crust', tone: -1.4 }); pill(f, x - 1, 59, 5.4, 2.8, { c: 'crumb', tone: -1 }); }
    // long loaf body
    f.limb([[19, 43, 13], [33, 42, 14], [47, 42, 13.5]], { c: 'crust', bevel: 12, shine: true }); const m = f.last;
    score(m, [[[33, 29], [38, 30], [43, 45], [37, 41]], [[42, 29], [47, 30], [52, 44], [46, 40]], [[51, 31], [56, 34], [60, 45], [55, 42]]]); f.inside(() => f.poly([[10, 53], [62, 53], [62, 62], [10, 62]], { c: 'crust', flat: 4, line: false }), m); crumbs([[37, 49], [45, 49], [30, 46], [27, 50]]);
    for (const x of [18, 54]) { f.limb([[x, 48, 6], [x - 1, 55, 5.4]], { c: 'crust' }); pill(f, x - 2, 59, 6.6, 3, { c: 'crumb' }); f.dot(x - 4, 59, 'crumb:1').dot(x, 59, 'crumb:1'); f.line([[x - 4, 59], [x - 4, 60]], 'crumb:1').line([[x, 59], [x, 60]], 'crumb:1'); }
    // head
    f.blob([f.mEll(19, 23, 15, 13), f.mEll(19, 14, 11, 8)], { c: 'crust', bevel: 11, shine: true }); const h = f.last; f.inside(() => { f.blob([slash(f, 15, 9, 5.5, 2, -24)], { c: 'crumb', bevel: 2 }); f.blob([slash(f, 25, 9, 5.5, 2, -24)], { c: 'crumb', bevel: 2 }); }, h);
    f.poly([[8, 12], [3, 14], [2, 28 + p], [5, 34 + p], [9, 27]], { c: 'ear', smooth: true }); f.poly([[30, 11], [36, 14], [39, 27 + p], [35, 34 + p], [30, 26]], { c: 'ear', smooth: true });
    f.ell(17, 29, 10, 7, { c: 'crumb', line: false }); f.px(14, 23, ['.#####.', '#######', '#######', '.#####.', '...#...'], { '#': 'nose' }).px(15, 24, ['ww'], { w: '#ffffff' });
    f.px(12, 28, ['#....#....#', '##..#.#..##', '.###...###.'], { '#': 'nose:1' });
    for (const x of [11, 26]) if (p) shut(f, x, 20, 3, 'nose:0', -1); else orb(f, x, 20, 3, 4, { glow: '#6a3040' });
    f.px(6, 25, ['###', '###'], { '#': 'blush' }).px(28, 25, ['###', '###'], { '#': 'blush' });
  },
};
