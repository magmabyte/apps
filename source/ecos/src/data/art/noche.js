import { Forge } from '../../core/forge.js';
// Night & music creatures. fn(f, view 'front'|'back', pose 0|1)

// Big glossy eye: dark rim on top, iris that glows towards the bottom, two catch-lights.
// rx,ry radii · iris material (tones 1..5 used) · look/ly shift of the iris · lash: colour of upper rim (null = none)
function gem(f, x, y, rx, ry, { iris = 'eye', white = '#ffffff', look = 0, ly = 0, ir = rx - 1, jr = ry - .6, ink = '#1c1024', lash = ink, bright = 4, core: cs = 1.3 } = {}) {
  const inE = (i, j, a, b) => (i / (a + .35)) ** 2 + (j / (b + .35)) ** 2 <= 1;
  const X = Math.ceil(rx) + 1, Y = Math.ceil(ry) + 1;
  for (let j = -Y; j <= Y; j++) for (let i = -X; i <= X; i++) {
    if (!inE(i, j, rx, ry)) { if (lash && j < 0 && inE(i, j + 1, rx, ry)) f.dot(x + i, y + j, lash); continue; }
    const u = i - look, v = j - ly;
    if (!inE(u, v, ir, jr)) { f.dot(x + i, y + j, white); continue; }
    const core = inE(u, v + .4, ir - cs, jr - cs - .1) && ir > 1.5;
    f.dot(x + i, y + j, core ? ink : v > jr * .45 ? `${iris}:${bright}` : v > -jr * .2 ? `${iris}:3` : `${iris}:1`);
  }
  const hx = x + look - Math.max(1, Math.round(ir * .5)), hy = y + ly - Math.max(1, Math.round(jr * .55));
  f.dot(hx, hy, '#ffffff'); if (rx > 2.5) { f.dot(hx + 1, hy, '#ffffff').dot(hx, hy + 1, '#ffffff'); f.dot(x + look + Math.round(ir * .5), y + ly + Math.round(jr * .6), '#ffffff'); }
}
const eyeHappy = (f, x, y, c = '#1c1024') => f.px(x - 2, y - 2, ['.###.', '#####', '#...#'], { '#': c });
const star = (cx, cy, R, r, n = 5, a0 = -90) => Array.from({ length: n * 2 }, (_, i) => { const a = (a0 + i * 180 / n) * Math.PI / 180, q = i % 2 ? r : R; return [cx + Math.cos(a) * q, cy + Math.sin(a) * q]; });
const arc = (cx, cy, rx, ry, a, b, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = (a + (b - a) * i / n) * Math.PI / 180; return [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]; });

export default {
  // ---------------------------------------------------------------- la arañita
  aranita(f, v, p) {
    f.mat('fur', '#8a58c8').mat('sock', '#e8b8f0').mat('silk', '#f4f0ff').mat('eye', '#a040d8').mat('blush', '#ff8ab0').mat('star', '#ffe27a');
    const back = v === 'back', b = p;
    f.line([[back ? 26 : 41, 2], [back ? 26 : 41, 22]], 'silk:4');
    // little bow of silk where the thread is tied
    const legs = (tone) => {
      f.limb([[17, 40 + b, 2.6], [8, 33 + b, 2.4], [5, 41 + b * 2, 1.9]], { c: 'fur', tone }); f.limb([[6, 38 + b * 2, 2.1], [5, 42 + b * 2, 1.9]], { c: 'sock', line: false });
      f.limb([[18, 45 + b, 2.6], [9, 45 + b, 2.4], [8, 53 + b, 1.9]], { c: 'fur', tone }); f.limb([[8, 50 + b, 2.1], [8, 54 + b, 1.9]], { c: 'sock', line: false });
      f.limb([[22, 49 + b, 2.6], [17, 53 + b, 2.4], [18, 59 + b, 1.9]], { c: 'fur', tone }); f.limb([[17, 56 + b, 2.1], [18, 59 + b, 1.9]], { c: 'sock', line: false });
    };
    if (back) {
      f.mirror(32, () => legs(-1));
      f.blob([f.mEll(35, 43 + b, 14, 11)], { c: 'fur' });
      f.ell(29, 34 + b, 16, 14.5, { c: 'fur' });
      f.inside(() => { f.poly(star(27, 33 + b, 8.5, 4), { c: 'star', line: false }); f.ell(40, 44 + b, 5, 3, { c: 'fur', tone: -1, line: false }); });
      f.poly([[26, 20], [20, 16], [20, 23]], { c: 'silk' }); f.poly([[26, 20], [32, 16], [32, 23]], { c: 'silk' }); f.ell(26, 20, 1.6, 1.6, { c: 'silk' });
      return;
    }
    f.ell(41, 32 + b, 12, 11, { c: 'fur', tone: -1 });
    f.inside(() => f.poly(star(45, 29 + b, 5.5, 2.5), { c: 'star', line: false }));
    f.poly([[41, 21], [35, 17], [35, 24]], { c: 'silk' }); f.poly([[41, 21], [47, 17], [47, 24]], { c: 'silk' }); f.ell(41, 21, 1.6, 1.6, { c: 'silk' });
    f.mirror(29, () => legs(0));
    f.blob([f.mEll(29, 41 + b, 16, 13.5), f.mPoly([[20, 32 + b], [22, 25 + b], [26, 30 + b], [29, 24 + b], [31, 30 + b], [36, 26 + b], [38, 34 + b]])], { c: 'fur', bevel: 10 });
    gem(f, 21, 40 + b, 5, 6, { look: 0, white: '#ffffff' }); gem(f, 34, 40 + b, 5, 6, { look: 0 });
    gem(f, 13 + 1, 34 + b, 1, 1.4, { ir: 1, jr: 1.4, lash: null }); gem(f, 42, 34 + b, 1, 1.4, { ir: 1, jr: 1.4, lash: null });
    f.px(15, 47 + b, ['###'], { '#': 'blush' }); f.px(38, 47 + b, ['###'], { '#': 'blush' });
    f.line([[25, 49 + b], [27, 50 + b], [28, 49 + b], [30, 50 + b], [31, 49 + b]].slice(0, 5), 'fur:0'); f.dot(26, 51 + b, 'silk').dot(29, 51 + b, 'silk');
  },

  // ---------------------------------------------------------------- la araña
  arana(f, v, p) {
    f.mat('fur', '#8048c8').mat('dark', '#4c2c88').mat('sock', '#ecc0f4').mat('silk', '#f6f2ff').mat('eye', '#c048d8').mat('blush', '#ff8ab0').mat('star', '#ffe27a');
    const back = v === 'back', b = p;
    const leg = (pts, c, tone) => { const n = pts.length, a = pts[n - 2], z = pts[n - 1], t = .55; f.limb(pts, { c, tone, bevel: 2 }); f.limb([[a[0] + (z[0] - a[0]) * t, a[1] + (z[1] - a[1]) * t, 1.9], z], { c: 'sock', line: false }); };
    // three pairs of ballerina legs on pointe
    const far = () => f.mirror(31.5, () => leg([[25, 44, 2.4], [12, 34 - b, 2.2], [6, 42, 2], [4, 56, 1.2]], 'dark', -1));
    const mid = () => f.mirror(31.5, () => leg([[26, 46, 2.5], [16, 42 - b, 2.3], [12, 50, 2.1], [11, 60, 1.2]], 'fur', -1));
    const near = () => f.mirror(31.5, () => leg([[28, 49, 2.6], [22, 49 - b, 2.4], [20, 54, 2.1], [21, 61, 1.2]], 'fur', 0));
    // the web worn as a great lace collar: scalloped rim, spokes and rings
    const web = (cx, cy, R) => {
      const A = [172, 197, 221, 245, 270, 295, 319, 343, 368].map(a => a * Math.PI / 180), P = [];
      A.forEach((a, i) => { P.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); if (i < 8) { const m = (a + A[i + 1]) / 2; P.push([cx + Math.cos(m) * R * .88, cy + Math.sin(m) * R * .88]); } });
      f.poly([...P, [cx + 7, cy + 8], [cx - 7, cy + 8]], { c: 'silk', bevel: 2, flat: 4 });
      const w = f.last; f.inside(() => {
        for (const k of [.82, .58]) { const T = []; A.forEach((a, i) => { T.push([cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k]); if (i < 8) { const m = (a + A[i + 1]) / 2; T.push([cx + Math.cos(m) * R * k * .86, cy + Math.sin(m) * R * k * .86]); } }); f.line(T, 'fur:4'); }
        for (const a of A) f.line([[cx, cy], [cx + Math.cos(a) * (R - 1), cy + Math.sin(a) * (R - 1)]], 'fur:3');
      }, w);
      for (const a of A.slice(1, -1)) f.ell(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 1.5, 1.5, { c: 'silk', flat: 5, line: false });
    };
    if (back) {
      far(); mid(); near();
      f.blob([f.mEll(31.5, 19 + b, 11, 9), f.mPoly([[23, 13 + b], [25, 4 + b], [29, 9 + b], [32, 2 + b], [35, 9 + b], [39, 4 + b], [40, 13 + b]])], { c: 'fur', bevel: 8 });
      web(31.5, 30 + b, 23);
      f.ell(31.5, 44, 14, 13.5, { c: 'dark' }); f.inside(() => { f.poly(star(31, 44, 9.5, 4.4), { c: 'star', line: false }); f.ell(25, 35, 3.4, 1.5, { c: 'dark', tone: 2, line: false, rot: -30 }); });
      return;
    }
    web(30, 28 + b, 25); far(); mid();
    f.ell(43, 44, 12.5, 11.5, { c: 'dark' }); f.inside(() => f.poly(star(47.5, 43, 7, 3.2), { c: 'star', line: false }));
    f.ell(30, 45, 8, 8, { c: 'fur' }); near();
    // gloved hands folded under the chin
    f.poly([[20, 37 + b], [40, 37 + b], [42, 41 + b], [37, 45 + b], [30, 47 + b], [23, 45 + b], [18, 41 + b]], { c: 'silk', bevel: 4, smooth: true });
    f.blob([f.mEll(29, 26 + b, 14, 11.5), f.mEll(28.5, 31 + b, 11, 7), f.mPoly([[20, 18 + b], [21, 9 + b], [26, 14 + b], [30, 6 + b], [33, 14 + b], [38, 10 + b], [38, 19 + b]])], { c: 'fur', bevel: 10 });
    for (const x of [24, 34]) { f.ell(x, 18 + b, 1.7, 1.7, { c: 'eye', line: false, flat: 1 }); f.dot(x - 1, 17 + b, '#ffffff'); }
    gem(f, 21, 27 + b, 4, 5, {}); gem(f, 35, 27 + b, 4, 5, {});
    f.line([[17, 23 + b], [15, 21 + b]], '#1c1024').line([[16, 25 + b], [14, 24 + b]], '#1c1024').line([[39, 23 + b], [41, 21 + b]], '#1c1024').line([[40, 25 + b], [42, 24 + b]], '#1c1024');
    f.px(17, 32 + b, ['##', '##'], { '#': 'blush' }); f.px(37, 32 + b, ['##', '##'], { '#': 'blush' });
    f.px(24, 32 + b, ['#......#', '.######.', '..w..w..'], { '#': '#1c1024', w: '#ffffff' });
    f.ell(30, 42 + b, 2.6, 2.6, { c: 'star' });
  },

  // ---------------------------------------------------------------- el fantasma
  fantasma(f, v, p) {
    f.mat('sheet', '#d2c4fa').mat('in', '#7a62c4').mat('hat', '#443a68').mat('band', '#f0587c').mat('eye', '#6a48d0').mat('blush', '#ff9ac0').mat('tongue', '#ff7a98').mat('gold', '#ffd860');
    const back = v === 'back', b = p;
    // everything is drawn for the front; the back is the same body seen mirrored
    const hat = (x, y, a) => { // battered top hat, tilted by a degrees, x,y = centre of brim
      const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180), q = (u, w) => [x + u * c - w * s, y + u * s + w * c];
      f.ell(x, y, 13.5, 4, { c: 'hat', rot: a, dither: 0 });
      f.poly([q(-8, 0), q(-9.5, -13), q(-6, -15), q(0, -14), q(6, -15.5), q(10, -13), q(8, 0), q(0, 2)], { c: 'hat', dither: 0, bevel: 5 });
      f.inside(() => f.limb([[...q(-11, -3), 2], [...q(0, -1.6), 2], [...q(11, -3), 2]], { c: 'band', line: false }));
    };
    const body = () => {
      const S = Forge.smooth([[27, 13 + b], [38, 16 + b], [44, 26 + b], [45, 37 + b], [49, 45 + b], [57, 47], [60, 43], [60, 50], [56, 56], [51, 55], [47, 60], [42, 56], [36, 61 - b], [31, 56], [25, 60 - b], [21, 54], [15, 57], [13, 49], [15, 38 + b], [14, 26 + b], [18, 17 + b]]);
      f.blob([f.mPoly(S), f.mLimb([[42, 36 + b, 5.5], [51, 33 + b, 4.4], [57, 25 + b * 2, 3]]), f.mLimb([[18, 34 + b, 5.5], [10, 29 + b, 4.4], [8, 19, 3.2]])], { c: 'sheet', bevel: 9 });
      f.inside(() => {
        for (const P of [[[22, 44], [20, 50], [21, 56]], [[31, 47], [30, 52], [31, 58]], [[40, 45], [41, 51], [42, 58]], [[45, 42], [48, 48], [51, 56]]]) f.line(P, 'sheet:2', { smooth: true });
        f.line([[41, 41 + b], [47, 39 + b], [51, 37 + b]], 'sheet:2', { smooth: true }).line([[20, 40 + b], [15, 37 + b]], 'sheet:2');
      });
    };
    const veil = () => { // truly see-through: the sheet thins out towards the hem
      for (let y = 30; y < 64; y++) for (let x = 0; x < 64; x++) { const i = (y * 64 + x) * 4 + 3; if (f.d[i]) f.d[i] = Math.round(255 - Math.min(1, (y - 30) / 28) * 95); }
    };
    if (back) { f.flipped(31.5, () => { body(); f.line([[21, 24 + b], [20, 32 + b]], 'sheet:2').line([[30, 26 + b], [30, 36 + b]], 'sheet:2').line([[38, 27 + b], [39, 34 + b]], 'sheet:2'); }); veil(); hat(36, 16 + b, 9); return; }
    body(); veil();
    // a wink that says "hola", not "uuu"
    gem(f, 21, 27 + b, 4, 6, {}); gem(f, 35, 27 + b, 4, 6, {});
    f.poly([[23, 36 + b], [33, 36 + b], [32, 41 + b], [28, 44 + b], [24, 41 + b]], { c: 'in', flat: 1, smooth: true }); f.inside(() => f.ell(28, 43 + b, 3.6, 2.6, { c: 'tongue', line: false, flat: 3 }));
    f.px(14, 34 + b, ['####', '.##.'], { '#': 'blush' }); f.px(38, 34 + b, ['####', '.##.'], { '#': 'blush' });
    hat(27, 16 + b, -9);
  },

  // ---------------------------------------------------------------- el búho
  buho(f, v, p) {
    f.mat('fea', '#8a6a9c').mat('dark', '#54426e').mat('cream', '#f4e2c4').mat('eye', '#ffab1c').mat('gold', '#f0b840').mat('beak', '#e89030').mat('book', '#c04858').mat('page', '#fff6e0').mat('moon', '#ffe690');
    const back = v === 'back';
    const crescent = (x, y, r) => { const m = f.cut(f.mEll(x, y, r, r), f.mEll(x + r * .7, y - r * .45, r * .8, r * .8)); f.fill(m, { c: 'moon', bevel: 3 }); };
    const foot = x => { for (const d of [-3, 0, 3]) f.limb([[x + d * .5, 58, 1.8], [x + d, 60.5, 1.5]], { c: 'beak' }); };
    if (back) {
      foot(23); foot(41);
      f.poly([[24, 46], [40, 46], [42, 58], [37, 61], [32, 59], [27, 61], [22, 58]], { c: 'fea', tone: -1 }); f.inside(() => { for (const y of [53, 57]) f.limb([[20, y, 1], [32, y + 1, 1], [44, y, 1]], { c: 'dark', line: false }); });
      f.poly([[53, 40], [61, 36], [61, 49], [52, 53]], { c: 'book', bevel: 2 }); f.poly([[53, 38], [60, 34.5], [60, 37], [53, 41]], { c: 'page', bevel: 1 });
      f.mirror(32, () => f.ell(45, 27, 8.5, 9.5, { c: 'cream' })); // edges of the face disc
      f.blob([f.mEll(32, 41, 20, 16), f.mEll(32, 24, 18, 14.5), f.mPoly([[14, 26], [7, 5], [18, 9], [32, 15], [46, 9], [57, 5], [50, 26]])], { c: 'fea', bevel: 12 });
      f.inside(() => { f.line([[13, 23], [22, 26], [32, 27], [42, 26], [51, 23]], 'dark:1', { smooth: true }); f.line([[13, 24], [22, 27], [32, 28], [42, 27], [51, 24]], 'gold:3', { smooth: true }); for (const [x, y] of [[23, 18], [32, 19], [41, 18], [27, 22], [37, 22]]) f.px(x - 1, y, ['#.#', '.#.'], { '#': 'fea:1' }); });
      f.px(30, 25, ['####', '#..#', '#..#', '#..#', '####'], { '#': 'gold:4' });
      f.mirror(32, (g, s) => {
        f.poly([[30, 34], [22, 32], [12, 36], [7, 46 + (s > 0 ? p : 0)], [10, 55], [20, 57], [30, 52], [31, 43]], { c: 'dark', smooth: true, bevel: 8 });
        f.inside(() => { for (const [y, o] of [[38, 0], [43, 3], [48, 0]]) for (let x = 6 + o; x < 32; x += 6) f.px(x, y, ['#...#', '.###.'], { '#': 'fea:4' }); for (const x of [14, 19, 24]) f.line([[x, 52], [x + 2, 58]], 'dark:0'); });
      });
      crescent(33, 41, 6.5);
      return;
    }
    foot(24); foot(38);
    f.poly([[44, 44], [55, 56], [47, 58], [40, 54]], { c: 'dark' });
    f.blob([f.mEll(31, 42, 19, 17), f.mEll(31, 25, 20, 15), f.mPoly([[12, 25], [5, 6], [15, 9], [27, 15], [31, 17], [35, 15], [47, 9], [57, 6], [50, 25]])], { c: 'fea', bevel: 12 });
    f.ell(30, 47, 14, 13, { c: 'cream', line: false });
    f.inside(() => { for (const [x, y] of [[23, 41], [31, 41], [39, 41], [27, 46], [35, 46], [23, 51], [31, 51], [39, 51]]) f.px(x - 2, y, ['#...#', '.###.'], { '#': 'fea:3' }); });
    f.ell(20, 26, 11, 11, { c: 'cream' }); f.ell(42, 26, 11, 11, { c: 'cream' });
    gem(f, 20, 26, 8, 8, { white: 'dark:1', ir: 7, jr: 7, lash: null, core: 3, look: -p, ly: p }); gem(f, 42, 26, 8, 8, { white: 'dark:1', ir: 7, jr: 7, lash: null, core: 3, look: -p, ly: p });
    f.line([[28, 24], [31, 23], [34, 24]], 'dark:1');
    f.poly([[27.5, 28], [34.5, 28], [31, 37]], { c: 'beak' });
    crescent(31, 13, 6);
    // wing behind, wing holding the book
    f.poly([[47, 36], [54, 42], [54, 53], [49, 57], [44, 50]], { c: 'dark', smooth: true });
    f.poly([[6, 45 + p], [16, 48 + p], [27, 45 + p], [27, 58 + p], [16, 61 + p], [6, 58 + p]].map(([x, y]) => [x, y - 1]), { c: 'book', bevel: 2 });
    f.poly([[8, 43 + p], [12, 43 + p], [16.5, 46 + p], [21, 43 + p], [25, 43 + p], [25, 47 + p], [16.5, 49 + p], [8, 47 + p]], { c: 'page', bevel: 2 });
    f.px(17, 51 + p, ['.###.', '##...', '##...', '##..#', '.###.'], { '#': 'moon:4' });
    f.poly([[12, 36], [6, 41], [4, 50 + p], [8, 56 + p], [12, 50 + p], [16, 41]], { c: 'dark', smooth: true });
  },

  // ---------------------------------------------------------------- el zorro
  zorro(f, v, p) {
    f.mat('fur', '#ee7a2c').mat('cream', '#fff0dc').mat('black', '#3a2c4a').mat('eye', '#3cb86a').mat('leaf', '#58b848').mat('stem', '#8ad070').mat('nose', '#2a1a34');
    const back = v === 'back';
    const tail = (pts, t) => { // one sweeping cape of a tail: orange, dark hem, cream tip
      f.poly(pts, { c: 'fur', smooth: true, bevel: 7 });
      f.inside(() => { f.poly(t[0], { c: 'black', smooth: true, line: false, bevel: 5 }); f.poly(t[1], { c: 'cream', smooth: true, line: false, bevel: 5 }); });
    };
    const sword = (x, y, X, Y) => { f.limb([[x, y, 1.6], [X, Y, 1.05]], { c: 'stem', flat: 4 }); f.ell(x + (X - x) * .12 - 2.5, y + (Y - y) * .12, 3.2, 1.7, { c: 'leaf', rot: 25 }); f.ell(x + (X - x) * .12 + 3, y + (Y - y) * .12, 3.2, 1.7, { c: 'leaf', rot: -25 }); };
    const leg = (a, b, c, t) => { f.limb([a, b, c], { c: 'fur', tone: t }); f.limb([[b[0] * .5 + c[0] * .5, b[1] * .5 + c[1] * .5, 2.9], c], { c: 'black', line: false }); f.ell(c[0] - 1.5, 60, 4.2, 2, { c: 'black' }); };
    if (back) {
      sword(51, 31, 58, 4 + p);
      leg([27, 48, 5], [23, 53, 4], [21, 59, 2.6], 0); leg([37, 48, 5], [42, 53, 4], [44, 59, 2.6], 0);
      f.limb([[39, 36, 3.6], [47, 39, 3.2], [51, 32, 3]], { c: 'fur' }); f.limb([[47, 38, 3], [51, 32, 3.3]], { c: 'black', line: false });
      f.limb([[33, 34, 7], [33, 48, 7.5]], { c: 'fur' });
      // the tail, thrown over like a cape, tip flicked up
      tail([[36, 50], [35, 41], [27, 38], [20, 34], [14, 24], [5, 16 + p], [3, 27], [4, 41], [10, 53], [22, 59], [33, 57]], [[[0, 32], [12, 32], [22, 25], [22, 0], [0, 0]], [[0, 25], [9, 26], [20, 20], [20, 0], [0, 0]]]);
      f.line([[31, 45], [24, 45], [17, 41]], 'fur:2', { smooth: true }).line([[29, 51], [20, 51], [12, 45]], 'fur:2', { smooth: true });
      f.poly([[22, 24], [15, 28], [21, 28], [20, 32], [27, 31]], { c: 'cream' }); f.poly([[46, 24], [53, 28], [47, 28], [48, 32], [41, 31]], { c: 'cream' });
      f.blob([f.mEll(34, 21, 14, 11), f.mPoly([[21, 20], [21, 3], [32, 13]]), f.mPoly([[36, 13], [47, 3 + p], [47, 20]])], { c: 'fur', bevel: 8 });
      f.inside(() => f.mirror(34, () => f.poly([[16, 0], [25, 0], [25, 6], [19, 10]], { c: 'black', line: false })));
      f.line([[23, 14], [27, 13]], 'fur:4').line([[41, 13], [45, 14]], 'fur:1');
      f.poly([[20, 19], [34, 22], [48, 19], [48, 23], [34, 26], [20, 23]], { c: 'black', bevel: 2 });
      f.poly([[34, 24], [27, 29], [25, 37 + p], [30, 35], [35, 27]], { c: 'black', bevel: 2 }); f.poly([[34, 24], [40, 30], [44, 37 - p], [38, 36], [33, 27]], { c: 'black', bevel: 2 }); f.ell(34, 24, 2.8, 2.5, { c: 'black', tone: 1 });
      return;
    }
    tail([[36, 47], [38, 34], [44, 22], [52, 13 - p], [59, 12], [61, 26], [59, 40], [52 + p, 50], [44, 54]], [[[34, 25], [48, 25], [64, 32], [64, 0], [40, 0]], [[44, 17], [53, 19], [64, 23], [64, 0], [44, 0]]]);
    leg([29, 48, 4.6], [24, 53, 3.8], [18, 59, 2.6], -1);
    leg([36, 48, 5.2], [40, 53, 4.2], [40, 59, 2.8], 0);
    f.limb([[30, 34, 6.5], [33, 48, 7]], { c: 'fur' });
    f.inside(() => f.poly([[22, 28], [32, 28], [31, 38], [33, 45], [29, 52], [22, 48]], { c: 'cream', smooth: true, line: false }));
    f.limb([[36, 35, 3], [44, 40, 2.8], [38, 46, 2.6]], { c: 'fur' }); f.limb([[42, 43, 2.6], [38, 46, 2.8]], { c: 'black', line: false });
    sword(8, 38 - p, 4 + p * 3, 8 - p);
    f.limb([[26, 35, 3.2], [17, 41, 3], [9, 38 - p, 2.6]], { c: 'fur' }); f.limb([[15, 41, 2.9], [9, 38 - p, 3.2]], { c: 'black', line: false });
    // head
    f.poly([[15, 14], [15, 2 + p], [25, 10]], { c: 'fur' }); f.poly([[31, 9], [41, 2 + p], [42, 15]], { c: 'fur' });
    f.poly([[16.5, 11], [17, 6 + p], [22, 10]], { c: 'black', line: false, flat: 2 }); f.poly([[34, 10], [39, 6 + p], [40, 13]], { c: 'black', line: false, flat: 2 });
    f.blob([f.mEll(27, 18, 14, 10), f.mPoly([[14, 16], [9, 24], [16, 26], [24, 32], [33, 29], [36, 30], [38, 27], [43, 28], [42, 24], [45, 22], [40, 14]])], { c: 'fur', bevel: 8 });
    f.inside(() => { f.poly([[8, 25], [16, 21], [23, 26], [31, 23], [40, 25], [44, 28], [40, 34], [10, 34]], { c: 'cream', smooth: true, line: false }); });
    f.poly([[11, 17], [18, 13], [23.5, 16], [30, 13], [42, 16], [39, 22], [31, 24], [24, 20], [17, 24], [12, 21]], { c: 'black', bevel: 3, line: false });
    gem(f, 17, 19, 2, 3, { lash: null, ir: 1.4 }); gem(f, 31, 19, 2, 3, { lash: null, ir: 1.4 });
    f.line([[13, 14], [19, 15]], 'black:0').line([[29, 15], [36, 13]], 'black:0');
    f.px(21, 25, ['###', '###', '.#.'], { '#': 'nose:1' }); f.dot(21, 25, 'cream');
    f.line([[22, 28], [24, 30], [27, 30], [30, 28]], 'fur:0');
  },

  // ---------------------------------------------------------------- la caja
  caja(f, v, p) {
    f.mat('card', '#e0a868').mat('in', '#3a2440').mat('tape', '#ff7c8e').mat('eye', '#ffb428').mat('ink', '#a04838').mat('blush', '#ff8a70').mat('white', '#fff4e0');
    const b = p, back = v === 'back';
    const foot = (x, y, t = 0) => f.ell(x, y, 4.2, 2.6, { c: 'card', tone: t });
    if (back) {
      foot(20, 59.5); foot(43, 59.5);
      f.poly([[13, 38], [32, 32], [52, 38], [32, 45]], { c: 'in', flat: 1 });
      f.poly([[13, 38], [32, 32], [24, 20 + b], [8, 24 + b]], { c: 'card', bevel: 2 }); f.poly([[52, 38], [32, 32], [41, 20 + b], [57, 24 + b]], { c: 'card', bevel: 2, tone: -1 });
      f.poly([[13, 38], [32, 45], [32, 61], [15, 55]], { c: 'card', bevel: 1.5 }); f.poly([[32, 45], [52, 38], [50, 55], [32, 61]], { c: 'card', bevel: 1.5, tone: -2 });
      f.poly([[13, 38], [32, 45], [27, 52], [8, 45]], { c: 'card', bevel: 1.5, tone: 1 }); f.poly([[32, 45], [52, 38], [57, 45], [37, 52]], { c: 'card', bevel: 1.5 });
      f.poly([[20, 40.5], [25, 42.5], [21, 50], [16, 48]], { c: 'tape', bevel: 1 });
      f.poly([[39, 52], [42, 50.5], [42, 57], [39, 58]], { c: 'ink', flat: 1 });
      return;
    }
    foot(47, 55, -2); foot(18, 59.5); foot(34, 60);
    // back flap, dark inside, eyes
    f.poly([[20, 32], [51, 34], [50, 23], [22, 21]], { c: 'card', bevel: 1, tone: -2 });
    f.poly([[11, 38], [39, 41], [52, 34], [51, 29], [20, 27]], { c: 'in', flat: 1 });
    gem(f, 23, 33 + b * 2, 5, 6, { white: 'eye:5', ir: 4, lash: null, core: 1.8 }); gem(f, 36, 34 + b * 2, 5, 6, { white: 'eye:5', ir: 4, lash: null, core: 1.8 });
    // ears: one pricked, one flopped over like a puppy's
    f.poly([[11, 38], [20, 31], [12, 18 + b * 2], [3, 27 + b * 2]], { c: 'card', bevel: 2 });
    f.poly([[39, 41], [52, 34], [58, 24 + b], [46, 29 + b]], { c: 'card', bevel: 2, tone: -1 }); f.poly([[46, 29 + b], [58, 24 + b], [61, 34 + b * 2], [51, 39 + b * 2]], { c: 'card', bevel: 2 });
    f.poly([[11, 38], [39, 41], [39, 61], [13, 58]], { c: 'card', bevel: 1.5 });
    f.poly([[39, 41], [52, 34], [50, 54], [39, 61]], { c: 'card', bevel: 1.5, tone: -2 });
    f.px(42, 43, ['...#.', '..###', '.####', '#####', '..##.', '..##.', '..#..'], { '#': 'ink:0' });
    // sticky-tape tongue, lolling over the edge
    f.poly([[21, 39], [30, 40], [30, 49 + b], [28, 53 + b], [24, 53 + b], [21, 49 + b]], { c: 'tape', bevel: 3 }); f.line([[25, 41], [25, 48 + b]], 'tape:2');
    f.px(14, 44, ['###', '###'], { '#': 'blush' }); f.px(33, 46, ['###', '###'], { '#': 'blush' });
  },

  // ---------------------------------------------------------------- el cajón
  cajon(f, v, p) {
    f.mat('wood', '#d0863c').mat('side', '#a85a34').mat('card', '#eab878').mat('in', '#3a2440').mat('tape', '#ffe09c').mat('eye', '#ffb428').mat('red', '#e0484c').mat('teal', '#2ea8a0').mat('hit', '#fff2a0').mat('tongue', '#ff7c8e');
    const back = v === 'back';
    const hand = (x, y, up) => { // up: raised open hand; otherwise slapping flat, fingers pointing in
      if (up) { for (const d of [-1, 0, 1]) f.limb([[x + d * 2.6, y - 1, 2], [x + d * 4, y - 6.5 + Math.abs(d), 1.9]], { c: 'card' }); f.ell(x, y, 5, 4.4, { c: 'card' }); }
    };
    const slap = (x, y, s) => { f.blob([f.mEll(x, y, 5, 5), f.mLimb([[x, y - 3, 1.9], [x + s * 6, y - 4, 1.7]]), f.mLimb([[x, y, 2], [x + s * 7.5, y, 1.8]]), f.mLimb([[x, y + 3, 1.9], [x + s * 6, y + 4, 1.7]])], { c: 'card', bevel: 4 }); };
    const rays = P => { for (const [a, b, c, d] of P) f.line([[a, b], [c, d]], 'hit:4'); };
    const band = (x0, y0, x1, y1, h) => { // woven sash round the box
      f.poly([[x0, y0], [x1, y1], [x1, y1 + h], [x0, y0 + h]], { c: 'red', line: false, bevel: 1 }); const n = Math.floor((x1 - x0) / 4);
      for (let i = 0; i < n; i++) { const x = x0 + 1 + i * 4, y = Math.round(y0 + (y1 - y0) * (x + 1 - x0) / (x1 - x0) + 1); f.px(x, y, ['.#.', '###'], { '#': 'tape' }); }
      f.line([[x0, y0 - 1], [x1, y1 - 1]], 'teal').line([[x0, y0 + h], [x1, y1 + h]], 'teal');
    };
    const shoe = (x, y) => { f.limb([[x, y - 5, 3], [x, y - 2, 3]], { c: 'side' }); f.ell(x - 1, y, 5.4, 2.8, { c: 'in' }); };
    const lid = (P, Q) => { f.poly(P, { c: 'card', bevel: 1.5 }); f.poly(Q, { c: 'wood', bevel: 1.5 }); };
    if (back) {
      shoe(22, 59.5); shoe(43, 58.5);
      f.limb([[48, 35, 3.2], [56, 33, 3], [56, 23 + p * 3, 2.8]], { c: 'side' }); hand(56, 16 + p * 3, true);
      f.poly([[12, 22], [15, 14], [52, 12], [51, 20], [40, 23]], { c: 'in', flat: 1 });
      f.poly([[40, 23], [51, 18], [50, 52], [40, 58]], { c: 'side', bevel: 2, tone: -1 }); f.inside(() => band(40, 51, 52, 45, 5));
      f.poly([[12, 22], [40, 23], [40, 58], [13, 57]], { c: 'wood', bevel: 2 }); f.inside(() => band(10, 49, 42, 50, 5));
      f.ell(26, 35, 9, 9, { c: 'tape', bevel: 1 }); f.ell(26, 35, 7.6, 7.6, { c: 'in', flat: 1, line: false });
      lid([[9, 14], [20, 6], [56, 7], [43, 14]], [[9, 14], [43, 14], [43, 19], [10, 19]]); f.poly([[43, 14], [56, 7], [55, 12], [43, 19]], { c: 'side', bevel: 1.5 });
      f.limb([[14, 33, 3.2], [6, 37, 3], [6, 30 - p * 3, 2.8]], { c: 'side' }); f.at(1, 0, () => hand(6, 24 - p * 3, true));
      return;
    }
    shoe(47, 55); shoe(19, 59.5); shoe(35, 60);
    // dark gap under the lid, where the eyes live
    f.poly([[12, 29], [13, 13], [53, 10], [52, 24], [42, 29]], { c: 'in', flat: 1 });
    gem(f, 21, 23, 5, 6, { white: 'eye:5', ir: 4, lash: null, core: 1.8 }); gem(f, 35, 23, 5, 6, { white: 'eye:5', ir: 4, lash: null, core: 1.8 });
    f.poly([[42, 28.5], [52, 22.5], [51, 51], [41, 58]], { c: 'side', bevel: 2, tone: -1 }); f.inside(() => band(41, 51, 53, 43, 5));
    f.poly([[12, 27.5], [42, 28.5], [41, 58], [13, 57]], { c: 'wood', bevel: 2 });
    f.inside(() => { band(10, 50, 43, 51, 5); f.px(14, 30, ['#'], { '#': 'tape' }); f.px(39, 30, ['#'], { '#': 'tape' }); });
    // lid worn like a flat cap
    const u = p ? 1 : 0;
    lid([[8, 11 + u], [22, 3 + u], [58, 5 + u], [45, 13 + u]], [[8, 11 + u], [45, 13 + u], [44, 18 + u], [9, 16 + u]]); f.poly([[45, 13 + u], [58, 5 + u], [57, 10 + u], [44, 18 + u]], { c: 'side', bevel: 1.5 });
    // sound-hole mouth
    f.ell(27, 38.5, 8.6, 8, { c: 'tape', bevel: 1 }); f.ell(27, 38.5, 7.2, 6.6, { c: 'in', flat: 1, line: false }); f.inside(() => f.ell(27, 44, 4.6, 3.4, { c: 'tongue', line: false }));
    // pum, pum, ta
    if (!p) { f.limb([[48, 37, 3.2], [57, 36, 3], [56, 26, 2.8]], { c: 'side' }); hand(55, 20, true); f.limb([[13, 34, 3.2], [5, 39, 3], [9, 46, 2.8]], { c: 'side' }); slap(13, 47, 1); rays([[24, 48, 26, 48], [15, 39, 15, 36], [18, 40, 19, 38]]); }
    else { f.limb([[13, 34, 3.2], [6, 36, 3], [7, 29, 2.8]], { c: 'side' }); f.at(1, 0, () => hand(6, 22, true)); f.limb([[49, 33, 3.2], [57, 39, 3], [48, 46, 2.8]], { c: 'side' }); slap(43, 47, -1); rays([[32, 48, 30, 48], [39, 39, 39, 36], [36, 40, 36, 38]]); }
  },

  // ---------------------------------------------------------------- la guitarra
  guitarra(f, v, p) {
    f.mat('wood', '#f0a440').mat('rim', '#a8482c').mat('neck', '#6a3434').mat('cream', '#fff0d0').mat('in', '#3a1c2c').mat('silk', '#fffbe8').mat('eye', '#2a9a98').mat('teal', '#30b0a4').mat('gold', '#ffd048').mat('blush', '#ff7a78');
    const back = v === 'back', b = p;
    // guitar silhouette: small upper bout, waist, big lower bout
    const bout = (cx, g) => f.mPoly(Forge.smooth([[cx, 32 - g], [cx + 9 + g, 34 - g], [cx + 9 + g, 40], [cx + 8 + g, 43], [cx + 14 + g, 48], [cx + 14 + g, 56], [cx + 7, 61 + g * .3], [cx - 7, 61 + g * .3], [cx - 14 - g, 56], [cx - 14 - g, 48], [cx - 8 - g, 43], [cx - 9 - g, 40], [cx - 9 - g, 34 - g]]));
    const tail = () => { // curls up into a quaver
      f.limb([[42, 56, 2.2], [52, 58, 2.1], [57, 50, 1.9], [54, 43, 1.7]], { c: 'wood' }); f.inside(() => { for (const L of [[[46, 54], [47, 62]], [[52, 54], [55, 61]], [[53, 50], [61, 51]]]) f.limb(L.map(q => [...q, 1.2]), { c: 'rim', line: false }); });
      f.ell(51 + b, 42, 4, 3, { c: 'teal', rot: -20 }); f.limb([[54 + b, 41, 1.3], [54 + b, 29, 1.3]], { c: 'teal' }); f.poly([[53.5 + b, 27], [60, 31], [60, 37], [57 + b, 33], [54 + b, 33]], { c: 'teal' });
    };
    const pegs = (cx, y) => f.mirror(cx, (g, s) => { for (const [k, d] of [[0, 0], [6, 1]]) { const w = s > 0 ? b : -b; f.limb([[cx + 12, y + k, 1.3], [cx + 17 - d, y + k - 1, 1.3]], { c: 'neck' }); f.ell(cx + 18 - d, y + k - 1, 2, 2.9, { c: 'gold', rot: w * 25 }); } });
    const ears = (cx, y, inner) => f.mirror(cx, (g, s) => { const t = s > 0 ? b : 0; f.poly([[cx + 2, y + 1], [cx + 13, y - 8 + t], [cx + 15, y + 9]], { c: 'wood' }); if (inner) f.poly([[cx + 6, y], [cx + 11.7, y - 4 + t], [cx + 13, y + 4]], { c: 'blush', line: false }); });
    if (back) {
      tail(); f.mirror(31, () => f.ell(21, 59.5, 5, 2.8, { c: 'cream' }));
      f.fill(bout(31, 1), { c: 'rim', bevel: 7 });
      f.inside(() => { f.limb([[31, 30, 1.8], [31, 64, 1.8]], { c: 'wood', line: false, flat: 3 }); f.line([[28.6, 34], [28.6, 62]], 'rim:0').line([[33.4, 34], [33.4, 62]], 'rim:0'); f.line([[27, 55], [22, 57]], 'rim:2').line([[35, 55], [40, 57]], 'rim:2'); });
      f.poly([[26, 28], [36, 28], [35, 37], [31, 40], [27, 37]], { c: 'neck', bevel: 4 });
      pegs(31, 21); ears(31, 16); f.ell(31, 23, 14.5, 10.5, { c: 'wood', bevel: 9 });
      f.inside(() => { f.poly([[28.5, 10], [33.5, 10], [31, 22]], { c: 'rim', line: false }); f.poly([[21, 10], [25, 12], [25, 19]], { c: 'rim', line: false }); f.poly([[41, 10], [37, 12], [37, 19]], { c: 'rim', line: false }); });
      return;
    }
    tail(); f.fill(bout(32, 1), { c: 'rim', bevel: 6 }); f.fill(bout(29.5, 0), { c: 'wood', bevel: 4 });
    f.ell(29, 45, 6.6, 6.4, { c: 'teal', bevel: 1 }); f.ell(29, 45, 5.2, 5, { c: 'silk', line: false, flat: 4 }); f.ell(29, 45, 4.4, 4.2, { c: 'in', line: false, flat: 1 });
    f.poly([[23, 54], [35, 54], [36, 57], [22, 57]], { c: 'neck', bevel: 1 });
    f.poly([[25, 30], [34, 30], [34, 40], [25, 40]], { c: 'neck', bevel: 3 });
    for (const [x, k] of [[26, 0], [29, 1], [32, 0]]) f.line(b && k ? [[x, 31], [x + 1, 47], [x, 54]] : [[x, 31], [x, 54]], 'silk:4');
    f.ell(18, 59.5, 5, 3, { c: 'cream' }); f.ell(40, 59.5, 5, 3, { c: 'cream' }); for (const x of [17, 19, 39, 41]) f.line([[x, 60], [x, 61]], 'cream:1');
    // strumming paw, resting paw
    f.limb([[40, 39, 3], [44, 46, 2.9], [37, 48 + b * 3, 2.7]], { c: 'wood' }); f.ell(35, 48 + b * 3, 3.6, 3, { c: 'cream' });
    f.limb([[20, 38, 3], [15, 44, 2.9], [17, 50, 2.7]], { c: 'wood' }); f.ell(18, 51, 3.4, 3, { c: 'cream' });
    pegs(28.5, 21); ears(28.5, 16, true);
    f.blob([f.mEll(28.5, 23, 14.5, 10.5), f.mEll(28.5, 27, 13, 6.5)], { c: 'wood', bevel: 9 });
    f.inside(() => { f.ell(24, 30, 4.5, 3.6, { c: 'cream', line: false }); f.ell(30.5, 30, 4.5, 3.6, { c: 'cream', line: false }); f.poly([[26, 10], [31, 10], [28.5, 19]], { c: 'rim', line: false }); f.poly([[19, 10], [22, 12], [22.5, 17]], { c: 'rim', line: false }); f.poly([[38, 10], [35, 12], [34.5, 17]], { c: 'rim', line: false }); });
    gem(f, 20, 23, 3, 5, {}); gem(f, 35, 23, 3, 5, {});
    f.px(26, 27, ['###', '.#.'], { '#': 'neck:1' });
    f.px(24, 29, ['#..#..#', '.##.##.', '..ooo..', '...o...'], { '#': 'neck:1', o: 'blush:3' });
    f.px(16, 29, ['###', '.##'], { '#': 'blush' }); f.px(38, 29, ['###', '##.'], { '#': 'blush' });
  },

  // ---------------------------------------------------------------- el guitarrón
  guitarron(f, v, p) {
    f.mat('wood', '#e08a34').mat('rim', '#a8482c').mat('neck', '#6a3434').mat('cream', '#fff0d0').mat('in', '#3a1c2c').mat('silk', '#fff8e0').mat('eye', '#2a9a98').mat('teal', '#30b0a4').mat('blush', '#ff7a78').mat('suit', '#3a3058').mat('gold', '#ffcc48').mat('red', '#e0404c');
    const back = v === 'back', b = p;
    const hat = (x, y) => {
      f.poly([[x - 28, y - 3], [x - 20, y + 3], [x, y + 5], [x + 20, y + 3], [x + 28, y - 3], [x + 20, y - 3], [x, y - 5], [x - 20, y - 3]], { c: 'suit', smooth: true, bevel: 4 });
      f.inside(() => f.line([[x - 27, y - 2], [x - 20, y + 2], [x, y + 4], [x + 20, y + 2], [x + 27, y - 2]], 'gold', { smooth: true }));
      f.poly([[x - 10, y], [x - 7, y - 8], [x, y - 9.5], [x + 7, y - 8], [x + 10, y], [x, y + 2]], { c: 'suit', smooth: true });
      f.inside(() => { f.limb([[x - 12, y - 2, 1.4], [x, y, 1.4], [x + 12, y - 2, 1.4]], { c: 'red', line: false }); });
      f.px(x - 1, y - 7, ['.#.', '###', '.#.'], { '#': 'gold' });
    };
    const boots = () => { for (const x of [21, 41]) { f.limb([[x, 54, 4.5], [x, 59, 4]], { c: 'suit' }); f.ell(x - 1.5, 60, 5.6, 2.4, { c: 'neck' }); } };
    if (back) {
      boots(); f.blob([f.mEll(32, 44, 27, 15), f.mEll(32, 32, 20, 10)], { c: 'suit', bevel: 14 });
      f.inside(() => { f.line([[32, 26], [32, 60]], 'suit:1'); for (const s of [-1, 1]) f.line([[32 + s * 5, 28], [32 + s * 10, 37], [32 + s * 6, 44], [32 + s * 11, 56]], 'gold', { smooth: true }); });
      f.poly(star(32, 45, 8, 4.4, 6), { c: 'red', bevel: 4 }); f.ell(32, 45, 3, 3, { c: 'gold' });
      f.mirror(33, () => { f.limb([[45, 22, 1.4], [50, 22, 1.4]], { c: 'neck' }); f.ell(51, 22, 2.6, 3, { c: 'gold' }); });
      f.ell(33, 20, 13, 11, { c: 'wood' }); f.poly([[21, 27], [33, 30], [45, 27], [45, 31], [33, 34], [21, 31]], { c: 'red', bevel: 2 }); hat(33, 13 + b); return;
    }
    boots();
    f.blob([f.mEll(32, 44, 28, 15), f.mEll(32, 32, 20, 9)], { c: 'suit', bevel: 14 });
    f.blob([f.mEll(30, 45, 19, 13.5), f.mEll(30, 33, 13, 9)], { c: 'wood', bevel: 9 });
    f.ell(30, 42, 8, 7, { c: 'teal', bevel: 1 }); f.ell(30, 42, 6.6, 5.6, { c: 'silk', line: false, flat: 4 }); f.ell(30, 42, 5.8, 4.8, { c: 'in', line: false, flat: 1 });
    f.poly([[21, 51], [39, 51], [41, 55], [19, 55]], { c: 'neck', bevel: 1 });
    for (const x of [25, 28, 32, 35]) f.line([[x, 30], [x, 52]], 'silk:4');
    // arms resting on that belly
    f.mirror(30.5, (g, s) => { f.limb([[51, 34, 5], [55, 43, 4.6], [49, 49, 4]], { c: 'suit' }); f.ell(46, 49, 4, 3.6, { c: 'cream' }); for (const [x, y] of [[52, 34], [54, 38], [55, 42]]) f.dot(x, y, 'gold'); });
    f.ell(30, 22, 15, 11, { c: 'wood' }); f.inside(() => f.ell(29, 30, 11, 6, { c: 'cream', line: false }));
    for (const x of [23, 36]) { f.px(x - 3, 16, ['.#####.', '#wwwww#', 'wwkkkww', 'wkwkkgw', 'wkkkkgw', 'wwkggww', '.wwwww.'], { '#': '#1c1024', w: '#ffffff', k: '#1c1024', g: 'eye:4' }); }
    f.poly([[29, 31], [20, 27], [20, 36]], { c: 'red' }); f.poly([[31, 31], [40, 27], [40, 36]], { c: 'red' }); f.ell(30, 31.5, 2.6, 2.6, { c: 'red' });
    // moustache of strings
    f.mirror(29.5, (g, s) => { const u = s > 0 ? b : 0; f.at(0, 2, () => { f.poly([[29, 23], [35, 22], [42, 25], [48, 22 - u], [49, 18 - u], [51, 22 - u], [47, 28], [39, 29], [33, 27], [29, 26]], { c: 'silk', smooth: true, bevel: 2 }); f.line([[32, 24], [39, 26], [46, 25]], 'silk:1', { smooth: true }); }); });
    f.ell(29.5, 24, 2.8, 2, { c: 'neck' });
    hat(30, 11 + b);
  },

  // ---------------------------------------------------------------- la maraca
  maraca(f, v, p) {
    f.mat('leaf', '#8cd848').mat('red', '#ee4c4c').mat('yel', '#ffcc38').mat('grn', '#3cae68').mat('stem', '#c88848').mat('cream', '#fff0d0').mat('in', '#4a1838').mat('eye', '#7a3a18').mat('blush', '#ff9a90');
    const back = v === 'back', d = p ? 2 : 0;
    const gourd = (x, y, rot, c, c2) => {
      const R = rot * Math.PI / 180, q = (a, b) => [x + a * Math.cos(R) - b * Math.sin(R), y + a * Math.sin(R) + b * Math.cos(R)];
      f.poly([[...q(-9, 7)], [...q(9, 7)], [...q(3.5, 17)], [...q(-3.5, 17)]], { c });
      f.limb([[...q(0, -12), 2.4], [...q(0, -15), 1.8]], { c: 'stem' });
      f.blob([f.mEll(x, y, 12.5, 14, rot), f.mPoly([q(-10, 7), q(10, 7), q(4, 17), q(-4, 17)])], { c }); f.inside(() => {
        const band = (o, r, m) => f.limb([[...q(-15, o + 1), r], [...q(0, o - 1), r], [...q(15, o + 1), r]], { c: m, line: false });
        const dots = (o, m) => { for (let k = -2; k <= 2; k++) { const [X, Y] = q(k * 4.6, o + k * k * .35).map(Math.round); f.px(X - 1, Y - 1, ['##', '##'], { '#': m }); } };
        band(-9, 1.7, c2); band(10.5, 3.2, 'grn'); dots(10.5, 'cream');
        if (back) { band(1, 3.2, 'cream'); dots(1, c); }
      });
      f.limb([q(-4, 17).concat(1.7), q(4, 17).concat(1.7)], { c: c2 });
    };
    const A = [18, 19 - d], B = [46, 17 + d], sg = back ? -1 : 1;
    const seeds = p ? [[33, 5], [4, 37], [58, 38], [30, 30]] : [[31, 8], [6, 41], [58, 36], [33, 27]];
    for (const [x, y] of seeds) f.limb([[x, y, 1.1], [x + 1, y - 1, 1]], { c: 'yel', flat: 4 });
    f.limb([[27, 54, 2.8], [23, 60, 2.6]], { c: 'grn' }); f.limb([[37, 54, 2.8], [41, 60 - p * 2, 2.6]], { c: 'grn' }); f.ell(21, 60.5, 4, 2, { c: 'stem' }); f.ell(43, 60.5 - p * 2, 4, 2, { c: 'stem' });
    f.limb([[20, 32, 3], [31, 46, 3.6]], { c: 'stem' }); f.limb([[43, 30, 3], [33, 46, 3.6]], { c: 'stem' });
    f.limb([[26, 47, 2.2], [17, 47, 2], [12, 41 + d, 1.8]], { c: 'grn' }); f.limb([[38, 47, 2.2], [47, 47, 2], [52, 43 - d, 1.8]], { c: 'grn' });
    f.ell(12, 40 + d, 2.8, 2.8, { c: 'cream' }); f.ell(52, 42 - d, 2.8, 2.8, { c: 'cream' });
    f.ell(32, 49, 8, 7.5, { c: 'grn' }); f.inside(() => { f.limb([[22, 49, 1.3], [32, 51, 1.3], [42, 49, 1.3]], { c: 'yel', line: false }); });
    gourd(...A, -20, 'red', 'yel'); gourd(...B, 20, 'yel', 'red');
    // leafy collar
    for (const [x, r] of [[25, 25], [32, 0], [39, -25]]) f.ell(x, 42 + Math.abs(r) / 25, 4.4, 2.4, { c: 'leaf', rot: r });
    if (back) return;
    // left twin: laughing; right twin: wide-eyed
    eyeHappy(f, 12, A[1]); eyeHappy(f, 22, A[1]);
    f.poly([[12, A[1] + 3], [22, A[1] + 3], [20, A[1] + 8], [17, A[1] + 9], [14, A[1] + 8]], { c: 'in', flat: 1 }); f.inside(() => f.ell(17, A[1] + 9, 3, 2, { c: 'blush', line: false }));
    gem(f, 40, B[1] - 1, 3, 4, {}); gem(f, 50, B[1] - 1, 3, 4, {});
    f.px(43, B[1] + 5, ['#####', '#####', '.ooo.'], { '#': 'in:1', o: 'red:4' });
  },

  // ---------------------------------------------------------------- la campana
  campana(f, v, p) {
    f.mat('br', '#f0ae3c').mat('dk', '#a8602c').mat('in', '#4a2434').mat('eye', '#3a78c8').mat('glow', '#fff2a8').mat('blush', '#ff8a6a').mat('sun', '#ffe886').mat('bow', '#e8486a').mat('teal', '#3aa898').mat('tongue', '#ff8a90');
    const back = v === 'back', a = (p ? 7 : -7) * Math.PI / 180, C = Math.cos(a), N = Math.sin(a);
    const q = (x, y) => [31.5 + (x - 31.5) * C - (y - 8) * N, 8 + (x - 31.5) * N + (y - 8) * C], Q = P => P.map(([x, y, ...r]) => [...q(x, y), ...r]);
    // the ring in the air: short crescents either side of the crown
    for (const k of [-1, 1]) { const P = arc(31.5, 18, 25.5 + p, 24, -32, 6).map(([x, y]) => [31.5 + (x - 31.5) * k, y]); f.line(P, 'glow:4', { smooth: true }).line(P.map(([x, y]) => [x - k, y]), 'glow:3', { smooth: true }); }
    // clapper feet, swinging late behind the bell
    for (const [x, k] of [[25, 0], [38, 1]]) { const dx = p ? 2 : -2, up = (k === 1) === !!p ? 2 : 0; f.limb([[...q(x, 50), 2.2], [x + dx, 57 - up, 2]], { c: 'dk' }); f.ell(x + dx - 1, 58.4 - up, 5.2, 3.6, { c: 'dk', shine: true }); }
    f.fill(f.cut(f.mEll(...q(31.5, 9), 6.5, 6), f.mEll(...q(31.5, 9), 2.8, 2.6)), { c: 'br' });
    // open mouth of the bell
    f.poly(Q([[8, 49], [18, 45], [45, 45], [55, 49], [45, 55], [31, 56.5], [18, 55]]), { c: 'in', flat: 1, smooth: true });
    f.poly(Q([[25, 14], [31.5, 13], [38, 14], [45, 19], [47, 28], [48, 37], [55, 46], [55.5, 50], [44, 52.5], [31.5, 53], [19, 52.5], [7.5, 50], [8, 46], [15, 37], [16, 28], [18, 19]]), { c: 'br', smooth: true, bevel: 11, shine: true });
    const m = f.last, hoop = y => Q([[2, y - 4], [18, y], [31.5, y + 1], [45, y], [61, y - 4]]);
    f.inside(() => {
      f.limb(hoop(38).map(P => [...P, 1.7]), { c: 'teal', line: false, bevel: 2 }); f.line(hoop(36), 'br:5', { smooth: true }); f.line(hoop(40), 'dk:1', { smooth: true });
      f.line(hoop(49.5), 'dk:2', { smooth: true }); f.line(hoop(50.5), 'br:5', { smooth: true });
    }, m);
    const [sx, sy] = q(31.5, back ? 31 : 44).map(Math.round), R = back ? 9 : 5.6;
    if (back) { f.poly(star(sx, sy, R + 1.2, 5, 8), { c: 'dk', flat: 2 }); f.poly(star(sx, sy, R, 4, 8), { c: 'sun', flat: 4 }); f.ell(sx, sy, 3.6, 3.6, { c: 'br', flat: 3 }); }
    else { f.px(sx - 4, sy - 4, ['....#....', '.#..#..#.', '..#####..', '..#ooo#..', '###ooo###', '..#ooo#..', '..#####..', '.#..#..#.', '....#....'], { '#': 'sun:4', o: 'br:2' }); }
    const bow = (x, y) => { f.poly([[x, y], [x - 9, y - 5], [x - 8, y + 5]], { c: 'bow' }); f.poly([[x, y], [x + 9, y - 5], [x + 8, y + 5]], { c: 'bow' }); f.ell(x, y, 2.3, 2.3, { c: 'bow' }); };
    if (back) { const [x, y] = q(31.5, 15); f.poly([[x - 1, y], [x - 6, y + 11], [x - 1, y + 9]], { c: 'bow' }); f.poly([[x + 1, y], [x + 6, y + 11], [x + 1, y + 9]], { c: 'bow' }); bow(x, y); return; }
    // arms thrown wide, singing
    f.limb(Q([[17, 33, 2.8], [10, 33, 2.5], [6, 27, 3]]), { c: 'br' }); f.limb(Q([[46, 33, 2.8], [53, 33, 2.5], [57, 27, 3]]), { c: 'br' });
    const E = (x, y) => q(x, y).map(Math.round);
    gem(f, ...E(23, 24), 4, 5, {}); gem(f, ...E(38, 24), 4, 5, {});
    f.px(...E(15, 30), ['###'], { '#': 'blush' }); f.px(...E(42, 30), ['###'], { '#': 'blush' });
    f.poly(Q([[27, 28.5], [34, 28.5], [33.5, 32], [30.5, 34.5], [27.5, 32]]), { c: 'in', flat: 1 }); f.inside(() => f.ell(...q(30.5, 34), 2.4, 1.8, { c: 'tongue', flat: 3 }));
    bow(...q(42, 13));
  },
};
