// MAR & JARDÍN — sea, sky and garden families. Each creature: fn(f, view, pose)

// ---------- shared helpers
const EYES = {
  L: ['.wwww.', 'wKKKKw', 'wWWKKw', 'wWWKKw', 'wKKKKw', 'wKCCKw', 'wwCCww', '.wwww.'],      // big, with white
  M: ['.www.', 'wKKKw', 'wWKKw', 'wKKKw', 'wKCKw', '.www.'],                              // medium, with white
  G: ['.KKK.', 'KWWKK', 'KWWKK', 'KKKKK', 'KKCCK', 'KCCCK', '.KKK.'],                      // glossy button
};
const look = (f, x, y, kind, c = '#5a4a9a', k = '#241a38') => f.px(x, y, EYES[kind], { w: '#ffffff', W: '#ffffff', K: k, C: c });
const pol = (cx, cy, r, a) => [cx + Math.cos(a * Math.PI / 180) * r, cy + Math.sin(a * Math.PI / 180) * r];
// scalloped fan (fins, dress ruffles): from angle a to b, n scallops
const fanPts = (cx, cy, r, a, b, n, dep = .16, sq = 1) => { const P = [[cx, cy]], N = n * 6; for (let i = 0; i <= N; i++) { const t = i / N, [x, y] = pol(0, 0, r * (1 - dep + dep * Math.abs(Math.sin(t * n * Math.PI))), a + (b - a) * t); P.push([cx + x, cy + y * sq]); } return P; };
// big soft ruffle (fins): round scallops, pale hem, quiet pleats
const ruffle = (f, cx, cy, r, a, b, n, c, trim, o = {}) => {
  f.poly(fanPts(cx, cy, r, a, b, n, .13), { c: trim, tone: o.tone || 0, bevel: 2 });
  f.inside(() => {
    f.poly(fanPts(cx, cy, r - 2.4, a - 5, b + 5, n, .13), { c, line: false, tone: o.tone || 0, bevel: 6 });
    for (let i = 1; i < n; i++) { const g = a + (b - a) * i / n; f.line([pol(cx, cy, r * .5, g), pol(cx, cy, r * .8, g)], c + ':1'); }
  });
};
// one flounce of a dress: waist x0..x1 at y, hem X0..X1 at Y (sagging in the middle), n scallops
const tier = (f, x0, x1, y, X0, X1, Y, n, c, trim, o = {}) => {
  const hem = d => { const P = [[x0, y], [x1, y]], N = n * 6; for (let i = 0; i <= N; i++) { const t = 1 - i / N; P.push([X0 + (X1 - X0) * t, Y - d + Math.sin(t * Math.PI) * 1.6 + 3 * Math.abs(Math.sin(t * n * Math.PI)) - (o.up || 0) * t * t]); } return P; };
  f.poly(hem(0), { c: trim, bevel: 2, tone: o.tone || 0 });
  f.inside(() => {
    f.poly(hem(2), { c, line: false, bevel: 5, tone: o.tone || 0 });
    for (let i = 1; i < n; i++) { const t = i / n, bx = X0 + (X1 - X0) * t, tx = x0 + (x1 - x0) * t, by = Y - 1 - (o.up || 0) * t * t; f.line([[tx + (bx - tx) * .4, y + (by - y) * .4], [bx, by]], c + ':1'); }
  });
};
// string of puffs merged into one volume
const puffs = (f, list, o) => f.blob(list.map(([x, y, r, r2]) => f.mEll(x, y, r, r2 || r)), o);
const drop = (f, x, y, r, c, o = {}) => f.blob([f.mEll(x, y, r, r), f.mPoly([[x - r * .85, y - r * .3], [x, y - r * 2.1], [x + r * .85, y - r * .3]])], { c, ...o });

const FOAM = ['#3a4a78', '#8fa8dc', '#bcd4f4', '#e8f6ff', '#ffffff', '#ffffff'];

export default {
  // ===== PECECITO — a goldfish-bright baby in its own bubble; his fins stick out and flap like wings
  pececito(f, v, p) {
    f.mat('bub', ['#2f7f9c', '#74c8dc', '#9fe0ea', '#c3f1f3', '#dcfaf8', '#ffffff']).mat('or', '#ff8a34').mat('teal', '#1fb5a8').mat('cream', '#fff0d0');
    const back = v === 'back';
    f.oy = p ? 1 : 0;
    // wing-fins: up on the first beat, down on the second
    const wing = (n, s) => {
      const y = p ? [[13, 36], [6, 34], [1.5, 38], [3, 43], [2.5, 48], [8, 49], [14, 45]] : [[13, 42], [6, 38], [3.5, 31], [1.5, 24], [7, 23], [11, 25], [15, 32]];
      f.poly(y, { c: 'teal', smooth: true, bevel: 4 });
      if (p) f.line([[12, 40], [5, 39]], 'teal:1').line([[12, 43], [6, 46]], 'teal:1'); else f.line([[12, 37], [5, 27]], 'teal:1').line([[14, 34], [10, 27]], 'teal:1');
    };
    f.mirror(31.5, wing);
    f.ell(31.5, 39, 21, 21, { c: 'bub', bevel: 5, shine: false });
    if (back) {
      f.poly([[29, 27], [27, 20], [33, 20], [38, 22], [38, 29]], { c: 'teal', smooth: true }); f.line([[32, 22], [33, 27]], 'teal:1');
      f.ell(33, 39, 14.5, 13, { c: 'or', bevel: 11 });
      f.inside(() => { f.limb([[22, 26, 1.8], [26, 38, 1.8], [23, 52, 1.8]], { c: 'cream', line: false }); f.limb([[42, 24, 1.6], [44, 38, 1.6], [41, 53, 1.6]], { c: 'cream', line: false }); });
      // tail swishing towards us
      ruffle(f, 34, 41, 17, 100 + p * 10, 178 + p * 10, 3, 'or', 'cream');
    } else {
      ruffle(f, 39, 42, 11, -50 + p * 8, 42 + p * 8, 3, 'or', 'cream');
      f.poly([[24, 29], [25, 21], [31, 20], [37, 23], [37, 30]], { c: 'teal', smooth: true }); f.line([[29, 22], [29, 27]], 'teal:1').line([[33, 23], [33, 28]], 'teal:1');
      f.ell(29, 40, 15.5, 13, { c: 'or', bevel: 11 });
      f.inside(() => { f.ell(25, 52, 12, 6, { c: 'cream', line: false }); f.limb([[39, 25, 1.7], [41, 39, 1.7], [38, 54, 1.7]], { c: 'cream', line: false }); });
      look(f, 17, 34, 'L', '#2a9a98'); look(f, 29, 34, 'L', '#2a9a98');
      f.px(23, 43, ['.##.', '#rr#', '#rr#', '.##.'], { '#': 'or:0', r: '#e05868' });
      f.px(15, 43, ['bbb'], { b: '#ff5f6a' }); f.px(34, 43, ['bbb'], { b: '#ff5f6a' });
    }
    // glass
    f.line([[14, 35], [17, 27], [23, 22]], '#ffffff', { smooth: true }).line([[15, 35], [18, 28], [23, 23]], '#ffffff', { smooth: true }); f.px(26, 20, ['##'], { '#': '#ffffff' });
    f.line([[36, 57], [43, 54], [48, 48]], 'bub:4', { smooth: true });
    f.oy = 0;
    f.px(45, 12 - p, ['.ooo.', 'owbbo', 'obbbo', 'obbbo', '.ooo.'], { o: 'bub:2', w: '#ffffff', b: 'bub:4' }); f.px(41, 8 + p, ['.o.', 'owo', '.o.'], { o: 'bub:2', w: '#ffffff' });
  },

  // ===== PEZ — full flamenco leap: silver-blue body, ruffled dress fins, chin up
  pez(f, v, p) {
    f.mat('sil', '#6fa8e4').mat('bel', '#f0f8ff').mat('or', '#ff7a3c').mat('teal', '#1fb5a8').mat('cream', '#ffe9c0').mat('foam', FOAM);
    const back = v === 'back', q = p * 5;
    const splash = () => { puffs(f, [[24, 60, 3, 2], [31, 59, 4, 3], [39, 58, 4.6, 4], [47, 58, 5, 4], [55, 60, 4, 2]], { c: 'foam', bevel: 3 }); drop(f, back ? 28 : 18, back ? 51 - p * 3 : 57 - p * 3, 2, 'sil', { shine: true }); drop(f, 60, 54 + p * 2, 1.6, 'sil', { shine: true }); };
    const draw = () => {
      ruffle(f, 42, 40, 20.5, -42 - q, 86 - q, 6, 'or', 'cream');              // tail: the train of the dress
      ruffle(f, 27, 27, 25, -86 + q, -14 + q, 5, 'or', 'cream');               // dorsal: the shawl
      ruffle(f, 30, 38, 14, 62, 142, 3, 'or', 'cream', { tone: -1 });
      f.blob([f.mLimb([[17, 23, 12], [25, 27, 13.4], [35, 35, 9.6], [44, 44, 4.4]]), f.mEll(9, 24, 6.4, 6.4)], { c: 'sil', bevel: 11 });
      f.inside(() => {
        if (!back) f.limb([[2, 35, 6], [14, 40, 7], [26, 45, 6], [38, 48, 3]], { c: 'bel', line: false });
        for (const [x, y] of [[32, 21], [30, 27], [36, 27], [35, 33], [41, 34], [40, 40]]) f.line([[x, y - 2], [x + 2, y], [x, y + 2]], 'sil:1');
        if (back) for (const [x, y] of [[20, 17], [17, 23], [24, 21]]) f.line([[x, y - 2], [x + 2, y], [x, y + 2]], 'sil:1');
      });
      if (!back) f.line([[24, 14], [28, 22], [26, 33]], 'sil:1', { smooth: true });
      ruffle(f, 24, 31, 17, 28 - q * 1.6, 112 - q * 1.6, 4, 'teal', 'cream');   // sleeve
    };
    if (back) { f.flipped(31.5, draw); return splash(); }
    draw();
    // one big proud eye with upswept lashes, and a grin
    f.px(11, 14, ['..KKKKK..', '.KwwwwwK.', 'KwwKKKwwK', 'KwKWWKKwK', '.wKWWKKw.', '.wKKKKKw.', '.wKKKKKw.', '.wKCCCKw.', '.wwCCCww.', '..wwwww..'], { w: '#ffffff', W: '#ffffff', K: '#241a38', C: '#1f9aa8' });
    f.px(20, 13, ['.K', 'K.'], { K: '#241a38' });
    f.poly([[3, 25], [13, 29], [11, 33], [7, 32]], { c: '#8a2848', flat: 2, line: false }); f.line([[5, 26], [8, 28], [13, 28], [16, 26]], 'sil:0', { smooth: true }); f.px(7, 31, ['ttt'], { t: '#ff8a9a' });
    f.px(19, 26, ['bbbb', '.bb.'], { b: '#ff9ab0' });
    splash();
  },

  // ===== OLA — a wave that waves hello
  ola(f, v, p) {
    f.mat('sea', '#2f9ce0').mat('deep', '#1f6cc0').mat('aqua', '#7fe0e8').mat('foam', FOAM);
    const back = v === 'back', d = p ? -3 : 0;
    const draw = () => {
      // waving arm behind
      f.limb([[45, 44, 4], [53, 38, 3.6], [55 + d, 29, 3]], { c: 'sea' });
      puffs(f, [[55 + d, 24, 4.6], [51 + d, 20, 2], [55 + d, 17, 2.2], [59 + d, 20, 2], [50 + d, 25, 2]], { c: 'foam', bevel: 4 });
      // body and curl
      f.poly([[7, 60], [13, 51], [16, 42], [19, 34], [17, 29], [13, 28], [9, 31], [6, 27], [7, 18], [14, 9], [25, 5], [37, 8], [45, 17], [49, 29], [50, 43], [54, 53], [59, 60]], { c: 'sea', smooth: true, bevel: 12 });
      f.inside(() => { if (back) { for (const k of [0, 7, 14]) f.line([[24 + k, 12], [33 + k * .8, 28], [36 + k * .9, 60]], 'aqua:3', { smooth: true }); return; }
        f.poly([[19, 36], [15, 28], [16, 22], [23, 17], [31, 19], [34, 24], [33, 29], [26, 29]], { c: 'deep', smooth: true, line: false });
        f.line([[21, 14], [32, 13], [40, 22], [44, 36], [47, 50]], 'aqua:3', { smooth: true }); f.line([[27, 10], [37, 15], [44, 27], [47, 40]], 'aqua:3', { smooth: true }); });
      puffs(f, [[10, 32, 3.8], [6, 27, 3.8], [6, 21, 4], [8.5, 15, 4.2], [13, 10, 4.6], [19.5, 6.6, 4.6], [26, 5.4, 3.6], [32, 6, 2.6], [36.5, 8, 1.8]], { c: 'foam', bevel: 4 });
      puffs(f, [[7, 59, 5, 3], [14, 57.5, 5, 4.4], [21, 59, 5, 3], [29, 58, 5.6, 4], [38, 59, 5.4, 3], [46, 57.5, 5, 4.4], [54, 59, 5.4, 3]], { c: 'foam', bevel: 4 });
    };
    if (back) return f.flipped(31.5, draw);
    draw();
    f.limb([[15, 45, 3], [9, 48, 3]], { c: 'sea' }); f.ell(7, 48, 3.4, 3.2, { c: 'foam' });
    look(f, 19, 32, 'L', '#2f8ce0'); look(f, 31, 32, 'L', '#2f8ce0');
    f.px(22, 42, ['###########', '#mmmmmmmmm#', '.#mmmmmmm#.', '.#mtttttm#.', '..#ttttt#..', '...#####...'], { '#': 'sea:0', m: '#8a2848', t: '#ff8a9a' });
    f.px(16, 41, ['bbb'], { b: '#ff9ab0' }); f.px(37, 41, ['bbb'], { b: '#ff9ab0' });
  },

  // ===== OLEAJE — three crests: a curling mohawk and two horns, foam mane, the moon on his brow
  oleaje(f, v, p) {
    f.mat('sea', '#2a62c8').mat('deep', '#1c3a94').mat('aqua', '#58b8ec').mat('foam', FOAM).mat('moon', '#ffe88a');
    const back = v === 'back', b = p;
    const crest = () => {
      f.poly([[22, 34], [25, 24], [26, 17], [23, 14], [19, 16], [17, 12], [20, 6], [28, 2.5], [37, 5], [43, 13], [44, 24], [42, 34]], { c: 'sea', smooth: true, bevel: 9 });
      f.inside(() => { f.poly([[26, 22], [26, 16], [22, 12], [27, 11], [31, 15], [31, 24]], { c: 'deep', smooth: true, line: false, tone: -1 }); f.line([[27, 7], [35, 11], [38, 22], [38, 34]], 'aqua:3', { smooth: true }); f.line([[32, 5], [40, 13], [41, 26]], 'aqua:3', { smooth: true }); });
      puffs(f, [[19, 17, 2.8], [17, 12.5, 3], [20, 8, 3.4], [25, 5, 3.4], [31, 4.6, 2.6]], { c: 'foam', bevel: 3 });
    };
    const horns = () => f.mirror(31.5, () => {
      f.limb([[21, 31, 6], [12, 28, 5.4], [6.5, 20, 4], [8, 12, 2.4]], { c: 'sea' });
      f.inside(() => { f.line([[20, 28], [13, 25], [9, 18], [9, 12]], 'aqua:3', { smooth: true }); });
      puffs(f, [[8.5, 11, 3], [11.5, 7.5, 2.4], [5.4, 15, 2.6]], { c: 'foam', bevel: 3 });
    });
    const arms = () => f.mirror(31.5, () => {
      f.limb([[15, 40, 7], [8.5, 47 - b, 6], [9, 54 - b, 6]], { c: 'sea' }); f.inside(() => f.line([[9, 40], [5, 47], [6, 55]], 'aqua:3', { smooth: true }));
      puffs(f, [[5.5, 57, 3.6], [10, 55.5, 4], [15, 57.5, 3.6], [10, 59, 6, 2.6]], { c: 'foam', bevel: 4 });
    });
    f.oy = p; crest(); horns(); f.oy = 0;
    f.poly([[12, 61], [10, 46], [14, 36], [23, 30], [40, 30], [49, 36], [53, 46], [51, 61]], { c: 'sea', smooth: true, bevel: 13 });
    if (back) {
      f.inside(() => { for (const k of [-13, -5, 5, 13]) f.line([[31.5 + k * .8, 38], [31.5 + k, 50], [31.5 + k * 1.3, 61]], 'aqua:3', { smooth: true }); });
      arms();
      puffs(f, [[13, 37, 4], [19, 33, 5], [27, 31, 5], [36, 31, 5], [44, 33, 5], [50, 37, 4], [21, 39, 4.4], [27, 42, 4.6], [31.5, 46, 4.6], [36, 42, 4.6], [42, 39, 4.4], [31.5, 38, 14, 5]], { c: 'foam', bevel: 5 });
      for (const [x, y] of [[29, 41], [38, 35]]) f.line([[x, y], [x + 2, y + 2], [x + 5, y + 1]], 'foam:1', { smooth: true });
      puffs(f, [[22, 60, 4, 2.4], [31.5, 60, 5, 2.4], [41, 60, 4, 2.4]], { c: 'foam', bevel: 3 });
      return;
    }
    arms();
    // mane, then the face sunk into it
    f.oy = p;
    puffs(f, [[15, 34, 4.4], [13, 41, 4.6], [16, 48, 4.8], [22, 53, 5], [31.5, 56, 5.4], [41, 53, 5], [47, 48, 4.8], [50, 41, 4.6], [48, 34, 4.4], [41, 30, 4.6], [31.5, 28, 5], [22, 30, 4.6], [31.5, 42, 15, 12]], { c: 'foam', bevel: 5 });
    f.ell(31.5, 41, 14.5, 10.6, { c: 'deep', bevel: 9 });
    puffs(f, [[24, 31.5, 3.4], [31.5, 33, 3.6], [39, 31.5, 3.4]], { c: 'foam', bevel: 3, line: false });
    f.mirror(31.5, (_, s) => { f.px(20, 36, ['yy......', 'yyyyy...', 'yyyyyyy.', '.yyyyyy.', '..yyyy..'], { y: 'moon:4' }); f.px(24, 37, ['##', '##', '##', '##'], { '#': '#1a1440' }); f.line([[19, 35], [23, 35], [28, 38]], 'deep:0'); });
    f.dot(24, 38, '#ffffff').dot(38, 38, '#ffffff');
    // broad grin, two tusks of foam
    f.poly([[23, 45], [31.5, 46], [41, 45], [38, 50], [32, 51.4], [25, 50]], { c: '#8a2848', flat: 1, line: false }); f.line([[21, 44], [25, 46], [38, 46], [42, 44]], 'deep:0', { smooth: true });
    f.px(24, 47, ['www', 'ww.', '.w.'], { w: '#ffffff' }); f.px(37, 47, ['www', '.ww', '.w.'], { w: '#ffffff' });
    f.oy = 0;
    puffs(f, [[25, 60, 4, 2.2], [38, 60, 4, 2.2]], { c: 'foam', bevel: 3 });
  },

  // ===== CANGREJO — swaggering castanet player with a barnacle hat
  cangrejo(f, v, p) {
    f.mat('red', '#f04a38').mat('bel', '#ffc890').mat('barn', '#e6dce8').mat('gold', '#ffd24a').mat('hole', '#5a4a70');
    const back = v === 'back';
    // castanet claw: two shells hinged at the wrist. a = opening
    const claw = (x, y, a, s) => {
      const r = 12 + a * 13;
      f.ell(x - s * (3.6 + a * 1.6), y - 3, 5, 8.6, { c: 'red', rot: -s * r, tone: -1 });
      f.ell(x + s * (3.6 + a * 1.6), y - 3, 5.4, 9, { c: 'red', rot: s * r });
      f.inside(() => f.ell(x + s * (4 + a * 1.6), y - 3.4, 3, 5.6, { c: 'bel', line: false, rot: s * r }));
      f.ell(x, y + 6, 3.4, 2, { c: 'gold' });
    };
    const leg = (a, b, c, t) => { f.limb([[...a, 3], [...b, 2.8]], { c: 'red', tone: t }); f.limb([[...b, 2.6], [...c, 1]], { c: 'red', tone: t }); };
    leg([16, 47], [8, 45 - p], [4, 53 - p], -1); leg([47, 47], [55, 45 + p], [59, 53], -1);
    leg([19, 51], [11, 51], [8, 60], 0); leg([44, 51], [52, 51], [55, 60], 0);
    leg([25, 53], [20, 55], [19, 61], 0); leg([38, 53], [43, 55], [44, 61], 0);
    // arms: one low, one thrown high
    const hi = back ? 1 : 0, L = hi ? 16 : 24, R = hi ? 24 : 16;
    f.limb([[17, 41, 3.6], [8, 38, 3.4], [9, L + 8, 2.8]], { c: 'red' }); f.limb([[46, 41, 3.6], [55, 38, 3.4], [54, R + 8, 2.8]], { c: 'red' });
    claw(11.5, L, p ? 0 : 1, 1); claw(51.5, R, p ? 1 : 0, 1);
    // barnacle hat, worn at an angle
    f.at(back ? 29 : 34, back ? 26 : 23, () => {
      f.poly([[-10, 10], [-8, 3], [-3, -9], [5, -10], [9, 1], [11, 10]], { c: 'barn', smooth: true });
      f.line([[-3, -6], [-6, 6]], 'barn:1').line([[1, -5], [1, 7]], 'barn:1').line([[5, -6], [7, 6]], 'barn:1');
      f.line([[-10, 5], [-3, 7], [4, 7], [11, 4]], 'gold:3', { smooth: true }); f.line([[-10, 6], [-3, 8], [4, 8], [11, 5]], 'gold:2', { smooth: true });
      f.ell(1, -8.4, 3.8, 1.8, { c: 'hole', rot: -8 });
    });
    // shell, with two brow bumps for the eyes
    f.blob([f.mEll(31.5, 43, 19, 12.6), ...(back ? [] : [f.mEll(23, 34, 6.4, 6), f.mEll(40, 34, 6.4, 6)])], { c: 'red', bevel: 9 });
    if (back) {
      f.inside(() => { f.line([[16, 40], [24, 44], [31.5, 45], [39, 44], [47, 40]], 'red:1', { smooth: true }); f.line([[22, 49], [31.5, 51], [41, 49]], 'red:1', { smooth: true }); });
      for (const [x, y] of [[23, 36], [38, 36], [30, 39]]) f.px(x, y, ['.hh.', 'hhhh', '.hh.'], { h: 'red:4' });
      return;
    }
    f.inside(() => f.ell(31.5, 56, 14, 6, { c: 'bel', line: false }));
    look(f, 20, 32, 'L', '#8a4a2a'); look(f, 36, 32, 'L', '#8a4a2a');
    // cocky lids: one low, one raised
    f.line([[18, 31], [21, 31], [26, 33]], 'red:0'); f.line([[36, 30], [42, 29], [45, 30]], 'red:0'); f.px(20, 32, ['.####.'], { '#': 'red:2' });
    f.poly([[24, 44], [32, 45], [41, 42], [40, 47], [35, 51], [28, 50]], { c: '#7a1c34', flat: 2, line: false }); f.line([[22, 43], [27, 45], [35, 45], [42, 41]], 'red:0', { smooth: true }); f.px(28, 46, ['wwwwww'], { w: '#ffffff' }); f.px(31, 49, ['tttt'], { t: '#ff9a8a' });
    f.px(15, 42, ['bbb', 'bbb'], { b: '#ff9a78' }); f.px(44, 42, ['bbb', 'bbb'], { b: '#ff9a78' });
  },

  // ===== TORTUGUITA — carries her first garden
  tortuguita(f, v, p) {
    f.mat('skin', '#8ed06a').mat('shell', '#c08848').mat('rim', '#ffe2a0').mat('soil', '#7a4a34').mat('leaf', '#3fae4e').mat('bel', '#fff0b8').mat('pink', '#ff86a8');
    const sprout = (x, y, h, s = 1) => { f.line([[x, y], [x, y - h]], 'leaf:1'); f.ell(x - 3 * s, y - h - 1, 3.2, 2, { c: 'leaf', rot: 25 }); f.ell(x + 3 * s, y - h - 1 - p, 3.2, 2, { c: 'leaf', rot: -25 }); };
    const back = v === 'back';
    const cx = back ? 26 : 38;
    if (back) { f.ell(48, 34 + p, 12, 10.6, { c: 'skin', bevel: 9 }); f.px(50, 27 + p, ['.##.', '####', '.##.'], { '#': 'skin:2' }); f.limb([[26, 56, 2.6], [24, 61, 1]], { c: 'skin' }); }
    else { f.limb([[55, 53, 2.6], [60, 51 - p, 1]], { c: 'skin' }); f.limb([[29, 53, 4], [28, 58, 3.6]], { c: 'skin', tone: -1 }); f.limb([[43, 54, 4], [43, 58, 3.6]], { c: 'skin', tone: -1 }); }
    f.ell(cx, 42, 18, 15, { c: 'shell', bevel: 12 });
    f.inside(() => { for (const [x, y] of [[-10, 46], [0, 47], [10, 46]]) { f.poly([[cx + x - 4, y - 5], [cx + x + 4, y - 5], [cx + x + 5, y], [cx + x + 2, y + 5], [cx + x - 2, y + 5], [cx + x - 5, y]], { c: 'shell', tone: 1, bevel: 2, line: false }); f.line([[cx + x - 5, y], [cx + x - 4, y - 5], [cx + x + 4, y - 5], [cx + x + 5, y], [cx + x + 2, y + 5], [cx + x - 2, y + 5], [cx + x - 5, y]], 'shell:1'); } });
    f.ell(cx, 31.5, 14, 5.6, { c: 'rim', bevel: 2 }); f.ell(cx, 30.8, 11.4, 3.4, { c: 'soil', flat: 2, line: false }); f.line([[cx - 9, 29], [cx - 4, 28], [cx + 4, 28], [cx + 9, 29]], 'soil:1');
    f.limb([[cx - 15, 51, 1.4], [cx - 8, 54, 2.6], [cx + 8, 54, 2.6], [cx + 15, 51, 1.4]], { c: 'rim' });
    sprout(cx - 6, 31, 5); sprout(cx + 7, 31, 4);
    f.line([[cx + 1, 32], [cx + 1, 22]], 'leaf:1'); f.ell(cx + 4, 26, 3, 1.8, { c: 'leaf', rot: -25 });
    for (const [a, b] of [[0, -3], [3, -1], [2, 2.6], [-2, 2.6], [-3, -1]]) f.ell(cx + 1 + a, 19 + b - p, 2.2, 2.2, { c: 'pink', line: false }); f.ell(cx + 1, 19 - p, 1.4, 1.4, { c: '#ffd23c', line: false });
    if (back) { f.limb([[12, 54, 4.6], [10, 59, 4]], { c: 'skin' }); f.limb([[40, 54, 4.6], [42, 59, 4]], { c: 'skin' }); return; }
    f.limb([[24, 54, 4.6], [22, 59, 4]], { c: 'skin' }); f.limb([[51, 54, 4.6], [51, 59, 4]], { c: 'skin' });
    f.ell(18, 39 + p, 14, 12, { c: 'skin', bevel: 10 });
    f.inside(() => { f.ell(15, 49 + p, 9, 5, { c: 'bel', line: false }); f.px(24, 29 + p, ['.##.', '####', '.##.'], { '#': 'skin:2' }); });
    look(f, 8, 34 + p, 'L', '#8a5a2a'); look(f, 19, 34 + p, 'L', '#8a5a2a');
    f.line([[12, 45 + p], [14, 47 + p], [17, 47 + p], [19, 45 + p]], 'skin:0'); f.px(6, 43 + p, ['bb'], { b: '#ff9a8a' }); f.px(24, 43 + p, ['bbb'], { b: '#ff9a8a' });
  },

  // ===== TORTUGA — a village sleeps on her back
  tortuga(f, v, p) {
    f.mat('skin', '#7fae62').mat('shell', '#a87040').mat('rim', '#ffe2a0').mat('leaf', '#3fae4e').mat('grass', '#6cc455').mat('bel', '#f4e8b8').mat('wall', '#fff6e4').mat('roof', '#e8603c').mat('trunk', '#7a4a34').mat('beard', '#f2f4ea').mat('win', '#ffd24a').mat('path', '#f0d090');
    const back = v === 'back';
    const house = (x, y, w, h) => { f.poly([[x, y], [x + w, y], [x + w, y - h], [x, y - h]], { c: 'wall', bevel: 1.5 }); f.poly([[x - 2, y - h + 1], [x + w / 2, y - h - w * .62], [x + w + 2, y - h + 1]], { c: 'roof', bevel: 2 }); };
    const tree = (x, y, s) => { f.limb([[x, y, 1.6], [x, y - 6 * s, 1.3]], { c: 'trunk' }); f.blob([f.mEll(x, y - 12 * s, 6 * s, 5.4 * s), f.mEll(x - 4.6 * s, y - 9 * s, 4 * s, 3.6 * s), f.mEll(x + 4.6 * s, y - 9 * s, 4 * s, 3.6 * s)], { c: 'leaf', bevel: 5 }); };
    const cx = back ? 30 : 38;
    if (back) { f.limb([[42, 40, 7], [51, 32 + p, 7.4]], { c: 'skin' }); f.ell(53, 28 + p, 8.4, 8, { c: 'skin' }); }
    else { f.limb([[56, 53, 3], [61, 55 + p, 1]], { c: 'skin' }); f.limb([[27, 50, 5], [27, 58, 4.6]], { c: 'skin', tone: -1 }); f.limb([[43, 52, 5], [43, 58, 4.6]], { c: 'skin', tone: -1 }); }
    // hill
    tree(cx + 9, 27, 1);
    f.ell(cx, 42, 22, 18, { c: 'shell', bevel: 12 });
    f.inside(() => {
      for (const x of [-16, -5.5, 5.5, 16]) { const y = 48 - Math.abs(x) * .12, P = [[cx + x - 4, y - 6], [cx + x + 4, y - 6], [cx + x + 5, y], [cx + x + 3, y + 6], [cx + x - 3, y + 6], [cx + x - 5, y]]; f.poly(P, { c: 'shell', tone: 1, bevel: 2, line: false }); f.line([...P, P[0]], 'shell:1'); }
      const G = [[cx - 26, 20], [cx + 26, 20], [cx + 24, 38], [cx + 17, 42], [cx + 11, 38], [cx + 4, 43], [cx - 3, 39], [cx - 10, 43], [cx - 16, 38], [cx - 24, 41]];
      f.poly(G, { c: 'grass', smooth: true, bevel: 7 });
      f.line([[cx + 2, 25], [cx - 3, 30], [cx + 3, 34], [cx, 40]], 'path:3', { smooth: true }); f.line([[cx + 3, 25], [cx - 2, 30], [cx + 4, 34], [cx + 1, 40]], 'path:2', { smooth: true });
    });
    house(cx - 5, 27, 8, 6); house(cx - 15, 34, 9, 6); house(cx + 7, 37, 8, 5);
    if (!back) { f.px(cx - 2, 23, ['##', '##', '##', '##'], { '#': 'trunk' }); f.px(cx - 13, 30, ['##', '##'], { '#': 'win' }); f.px(cx - 9, 30, ['##', '##', '##', '##'], { '#': 'trunk' }); f.px(cx + 10, 33, ['##', '##'], { '#': 'win' }); }
    else { f.px(cx - 2, 22, ['##', '##'], { '#': 'win' }); f.px(cx - 12, 29, ['##.##', '##.##'], { '#': 'win' }); f.px(cx + 10, 33, ['##', '##'], { '#': 'win' }); }
    // chimney smoke
    f.ell(cx - 14, 20 - p, 1.8, 1.8, { c: 'beard', line: false }); f.ell(cx - 16, 15 - p, 2.4, 2, { c: 'beard', line: false });
    f.limb([[cx - 18, 52, 1.6], [cx - 10, 56, 2.8], [cx + 10, 56, 2.8], [cx + 18, 52, 1.6]], { c: 'rim' });
    const foot = (x, y) => { f.limb([[x, y - 7, 5.4], [x - 1, y - 2, 5]], { c: 'skin' }); f.px(x - 5, y + 1, ['#.#.#'], { '#': 'bel:4' }); };
    if (back) { foot(13, 60); foot(47, 60); f.limb([[30, 57, 3], [29, 62, 1]], { c: 'skin' }); return; }
    foot(23, 60); foot(53, 60);
    // neck + wise head
    f.limb([[24, 48, 7], [17, 43, 7], [15, 37, 7]], { c: 'skin' });
    f.inside(() => f.limb([[10, 46, 5], [18, 54, 5]], { c: 'bel', line: false }));
    f.line([[13, 49], [18, 47]], 'bel:1').line([[17, 53], [21, 50]], 'bel:1');
    f.oy = p;
    f.blob([f.mEll(14, 33, 12, 10), f.mEll(10, 38, 9, 6)], { c: 'skin', bevel: 9 });
    f.px(18, 25, ['.##', '###', '##.'], { '#': 'skin:2' });
    f.inside(() => f.ell(9, 43, 10, 4, { c: 'bel', line: false }));
    for (const x of [3, 14]) { f.px(x, 30, ['.yyyyyy.', 'ywwwwwwy', 'ywKKKwwy', 'ywWKKwwy', 'ywKCKwwy', 'yggggggy', '.yyyyyy.'], { y: '#c8862a', w: '#ffffff', K: '#241a38', W: '#ffffff', C: '#8a5a2a', g: 'skin:4' }); }
    f.px(11, 32, ['yyy'], { y: '#c8862a' }); f.line([[22, 32], [25, 31]], '#c8862a');
    f.limb([[3, 28, 1.3], [6, 25, 1.6], [10, 26, 1.3]], { c: 'beard', line: false }); f.limb([[14, 26, 1.3], [18, 25, 1.6], [22, 28, 1.3]], { c: 'beard', line: false });
    f.line([[5, 40], [9, 42], [15, 42], [20, 39]], 'skin:0', { smooth: true }); f.px(9, 38, ['#.#'], { '#': 'skin:0' }); f.px(21, 38, ['bb'], { b: '#f0a080' });
    f.oy = 0;
  },

  // ===== NUBE — a daydreaming cloud-lamb, sun peeking out behind her
  nube(f, v, p) {
    f.mat('cl', ['#4a4a7c', '#a8b0dc', '#cfd8f2', '#f2f7ff', '#ffffff', '#ffffff']).mat('face', '#a9c6f2').mat('rain', '#4aa4ee').mat('sun', '#ffcf3c');
    const back = v === 'back', d = p ? -1 : 0;
    const sx = back ? 17 : 47, sy = 24;
    for (let a = 0; a < 360; a += 45) { const g = a + (p ? 22 : 0); f.line([pol(sx, sy, 13, g), pol(sx, sy, 15, g)], 'sun:3'); }
    f.ell(sx, sy, 10, 10, { c: 'sun' });
    for (const [x, q] of back ? [[21, 0], [42, 0]] : [[20, 0], [32, -1], [43, 0]]) drop(f, x, 58 + (q ? -1 : 0), 3.6, 'rain', { tone: q, shine: true });
    f.oy = d;
    if (back) {
      puffs(f, [[31, 42, 20, 11], [14, 43, 9], [49, 43, 9], [22, 33, 10], [33, 28, 11], [43, 34, 9], [31, 50, 14, 6]], { c: 'cl', bevel: 9 });
      f.line([[17, 40], [20, 43], [24, 42]], 'cl:1', { smooth: true }).line([[36, 34], [40, 37], [44, 35]], 'cl:1', { smooth: true }).line([[26, 30], [29, 33], [33, 32]], 'cl:1', { smooth: true });
      puffs(f, [[31, 47, 4.6], [35, 44, 3.4], [28, 43, 3.4]], { c: 'cl', bevel: 4 });
      f.oy = 0; return;
    }
    puffs(f, [[34, 42, 20, 11], [14, 44, 9], [53, 44, 8], [48, 36, 8], [22, 34, 10], [33, 28, 11], [43, 32, 8], [32, 50, 15, 5.6]], { c: 'cl', bevel: 9 });
    f.line([[45, 42], [48, 45], [52, 43]], 'cl:1', { smooth: true }).line([[40, 29], [43, 32], [47, 31]], 'cl:1', { smooth: true });
    // drooping ears
    f.limb([[15, 34, 2.4], [8, 38 - d, 3.6], [6, 44 - d, 3]], { c: 'face' }); f.limb([[37, 34, 2.4], [44, 38 - d, 3.6], [46, 44 - d, 3]], { c: 'face' });
    f.blob([f.mEll(26, 40, 13, 10), f.mEll(25, 45, 10, 6.4)], { c: 'face', bevel: 9 });
    puffs(f, [[16, 31, 4], [21, 28, 5], [28, 27, 5.4], [35, 30, 4.4], [26, 31, 8, 3]], { c: 'cl', bevel: 4 });
    look(f, 16, 36, 'L', '#5a9af0', '#2a2458'); look(f, 29, 36, 'L', '#5a9af0', '#2a2458');
    // daydreaming: wistful brows above wide eyes
    f.line([[15, 35], [18, 33]], '#5a78b8'); f.line([[33, 33], [36, 35]], '#5a78b8');
    f.px(24, 43, ['###', '.#.'], { '#': 'face:0' }); f.px(22, 45, ['#..#..#', '.##.##.'], { '#': 'face:0' }); f.px(14, 45, ['bbb', '.b.'], { b: '#ff9ac0' }); f.px(34, 45, ['bbb', '.b.'], { b: '#ff9ac0' });
    f.oy = 0;
  },

  // ===== NUBARRÓN — a thundercloud bull, head down, horns of lightning
  nubarron(f, v, p) {
    f.mat('dk', ['#1a1838', '#33336a', '#484c8c', '#666cb0', '#8c94d2', '#b4bce8']).mat('cl', ['#2a2a54', '#8890c8', '#b0bae6', '#d6def8', '#ffffff', '#ffffff']).mat('face', '#37346e').mat('muz', '#8a86c0').mat('bolt', ['#7a4210', '#f09a1c', '#ffc02c', '#ffe04a', '#fff08a', '#ffffff']);
    const back = v === 'back';
    // one lightning horn, drawn around the head's centre (left-hand one)
    const horn = () => f.poly([[-7, -5], [-14, -6], [-12, -13], [-14.5, -14], [-16 - p, -27], [-18, -27], [-23.5, -8], [-16, -7], [-18, 1], [-7, 2]], { c: 'bolt', bevel: 2, line: true });
    const leg = (x, y, t) => { puffs(f, [[x, y - 9, 6.4, 6], [x, y - 5, 5]], { c: 'dk', tone: t, bevel: 5 }); f.poly([[x - 5, y - 3], [x + 5, y - 3], [x + 6, y + 2], [x - 6, y + 2]], { c: 'bolt', bevel: 2, tone: t }); f.line([[x, y - 1], [x, y + 1]], 'bolt:0'); };
    const curl = L => { for (const [x, y] of L) f.line([[x - 4, y - 2], [x - 1, y + 1], [x + 4, y]], 'dk:1', { smooth: true }); };
    if (back) {
      f.oy = p;
      f.at(38, 30, () => f.mirror(0, horn));
      f.ell(38, 25, 11, 9, { c: 'dk' });
      f.oy = 0; leg(17, 59, 0); leg(45, 59, 0); f.oy = p;
      puffs(f, [[31, 41, 21, 14], [12, 42, 9], [49, 42, 9.6], [18, 31, 9], [31, 29, 12], [43, 32, 9], [31, 50, 15, 6]], { c: 'dk', bevel: 10 });
      curl([[13, 36], [46, 47]]);
      puffs(f, [[13, 27, 4], [19, 23, 5], [27, 20, 5.4], [35, 20, 5.4], [43, 24, 5], [48, 29, 3.6]], { c: 'cl', bevel: 4 });
      // lightning tail
      f.poly([[27, 36], [35, 36], [31, 43], [37, 43], [23 + p * 2, 58], [28, 47], [22, 47]], { c: 'bolt', bevel: 2 });
      f.oy = 0;
      return;
    }
    leg(38, 57, -1); leg(56, 57, -1);
    puffs(f, [[42, 39, 17, 13], [53, 40, 8.4, 9], [50, 28, 10], [39, 22, 11], [28, 28, 9], [43, 48, 15, 6]], { c: 'dk', bevel: 10 });
    curl([[50, 36], [47, 45], [55, 46]]);
    puffs(f, [[30, 15, 4.4], [37, 11.5, 5.4], [45, 14, 5.4], [52, 19, 5], [57, 25, 3.6]], { c: 'cl', bevel: 4 });
    leg(30, 60, 0); leg(51, 60, 0);
    // lowered head, pawing nod
    f.oy = p;
    f.at(24, 33, () => f.mirror(0, horn));
    f.blob([f.mEll(24, 37, 13, 11), f.mEll(22, 45, 9, 8)], { c: 'face', bevel: 9 });
    puffs(f, [[13, 31, 3.6], [18, 27, 4.6], [25, 26, 5], [32, 28, 4.4], [36, 32, 3.4], [24, 31, 3]], { c: 'cl', bevel: 4 });
    f.ell(21, 48, 9, 6, { c: 'muz', bevel: 5 });
    const E = { y: 'bolt:3', w: 'bolt:5', K: '#1a1838' };
    f.px(12, 36, ['yy.....', 'yyyy...', 'yyKKyy.', 'wyKKyyy', '.yyyyy.'], E); f.px(25, 36, ['.....yy', '...yyyy', '.yyKKyy', 'yyyKKyw', '.yyyyy.'], E);
    f.px(16, 46, ['##', '##'], { '#': 'muz:0' }); f.px(24, 46, ['##', '##'], { '#': 'muz:0' });
    // copper ring
    f.px(18, 49, ['g.....g', 'g.....g', 'hg...gh', '.hgggh.'], { g: 'bolt:3', h: 'bolt:1' });
    f.oy = 0;
    if (p) puffs(f, [[8, 51, 3], [5, 48, 2.4]], { c: 'cl', bevel: 2 });
  },

  // ===== FLORECITA — first dance in a petal skirt
  florecita(f, v, p) {
    f.mat('pet', '#ff8cb8').mat('hot', '#e83a6a').mat('stem', '#58b848').mat('face', '#ffe9b0').mat('gold', '#ffc83c');
    const back = v === 'back';
    const draw = () => {
      // stem legs: one planted, one kicking
      f.limb([[30, 50, 1.8], [29, 56, 1.6], [29, 60, 1.6]], { c: 'stem' }); f.ell(27, 61, 3.4, 1.8, { c: 'stem' });
      f.limb([[35, 50, 1.8], [40, 54, 1.6], [45, 53 - p * 2, 1.6]], { c: 'stem' }); f.ell(47, 51 - p * 2, 1.9, 3.2, { c: 'stem', rot: 15 });
      // skirt
      for (const a of [168, 12, 135, 45, 90]) { const [x, y] = pol(32, 42, 8.5, a); f.ell(x, y, 7, 4.8, { c: 'pet', rot: a, tone: a === 90 ? 0 : -1 }); }
      f.limb([[32, 37, 3], [32, 42, 3.6]], { c: 'stem' });
      // leaf arms
      f.limb([[29, 39, 1.4], [20, 41, 3], [13, 36 + p * 2, 1]], { c: 'stem' }); f.limb([[35, 39, 1.4], [44, 37, 3], [51, 30 - p * 2, 1]], { c: 'stem' });
      // blossom
      for (let i = 0; i < 6; i++) { const a = -90 + i * 60 + (p ? 5 : 0), [x, y] = pol(31, 25, 11, a); f.ell(x, y, 8, 6.6, { c: 'pet', rot: a }); const q = pol(31, 25, 15.5, a), r = pol(31, 25, 11, a); f.line([q, r], 'hot:4'); }
    };
    if (back) {
      f.flipped(31.5, draw);
      f.flipped(31.5, () => { for (const a of [0, 72, 144, 216, 288]) { const [x, y] = pol(31, 25, 5.4, a - 90); f.ell(x, y, 4.6, 2.4, { c: 'stem', rot: a - 90 }); } f.ell(31, 25, 3.4, 3.4, { c: 'stem' }); });
      return;
    }
    draw();
    f.ell(30, 26, 11, 9.6, { c: 'face', bevel: 8 });
    look(f, 22, 22, 'G', '#e85a8a', '#3a1838'); look(f, 32, 22, 'G', '#e85a8a', '#3a1838');
    f.px(27, 30, ['#..#', '.##.'], { '#': '#a83a4a' }); f.px(20, 29, ['bb'], { b: '#ff9a9a' }); f.px(37, 29, ['bb'], { b: '#ff9a9a' });
    f.px(29, 16, ['g.g', '.g.'], { g: 'gold:2' });
  },

  // ===== FLOR — ¡olé! a rose in a layered crimson dress, leaf arms in the air
  flor(f, v, p) {
    f.mat('pet', '#ff8cb8').mat('hot', '#e8305a').mat('stem', '#58b848').mat('face', '#ffe9b0').mat('gold', '#ffc83c').mat('pale', '#ffd6e0');
    const back = v === 'back', w = p ? 1.5 : 0;
    const arms = () => {
      // one arched over the head, one thrown out to the side
      f.limb([[27, 33, 1.8], [18, 31, 1.8], [11, 23, 1.7], [12, 12, 1.5]], { c: 'stem' }); f.poly([[11, 15], [9, 8], [14, 3 + p], [23, 2 + p], [20, 8 + p], [15, 12]], { c: 'stem', smooth: true, bevel: 3 }); f.line([[13, 11], [19, 5 + p]], 'stem:1');
      f.limb([[36, 33, 1.8], [45, 33, 1.8], [52, 26, 1.7], [53, 20, 1.5]], { c: 'stem' }); f.poly([[53, 23], [49, 16 - p], [51, 9 - p], [58, 5 - p], [59, 13 - p], [57, 19]], { c: 'stem', smooth: true, bevel: 3 }); f.line([[54, 20], [56, 10 - p]], 'stem:1');
    };
    const dress = () => {
      tier(f, 38, 46, 48, 40, 61, 59 - w, 3, 'hot', 'pale', { tone: -1, up: 4 });   // train
      tier(f, 24, 40, 44, 9 + w, 52 + w, 57, 5, 'hot', 'pale');
      tier(f, 26, 38, 38, 14 + w, 48 + w, 48, 4, 'pet', 'pale');
      tier(f, 28, 36, 32, 20 + w, 43 + w, 40, 3, 'hot', 'pale');
      f.limb([[32, 30, 3.8], [32, 35, 4.4]], { c: 'hot' });
    };
    if (back) {
      f.flipped(31.5, () => { arms(); dress(); });
      for (const a of [150, 30, 90, 200, -20, 245, 295]) { const [x, y] = pol(31.5, 19, 7.8, a); f.ell(x, y, 7, 5.8, { c: 'hot', rot: a }); }
      f.ell(31.5, 18, 7.4, 6.6, { c: 'hot', tone: 1 }); f.line([[27, 18], [29, 14], [34, 14], [36, 18], [33, 21], [30, 19], [32, 17]], 'hot:1', { smooth: true });
      f.ell(28, 29, 4.6, 2, { c: 'stem', rot: 20 }); f.ell(35.5, 29, 4.6, 2, { c: 'stem', rot: -20 });
      return;
    }
    arms(); dress();
    f.ell(28, 32, 4, 1.8, { c: 'stem', rot: 15 }); f.ell(36, 32, 4, 1.8, { c: 'stem', rot: -15 });
    // rose-petal hair
    for (const a of [15, 165, -15, 195, -50, 230, -90]) { const [x, y] = pol(31.5, 20, 9.6, a); f.ell(x, y, 7.4, 6, { c: 'hot', rot: a }); }
    f.ell(30.5, 22, 10, 9, { c: 'face', bevel: 8 });
    f.poly([[20, 21], [21, 13], [30, 10], [40, 13], [41, 22], [36, 17], [29, 16], [24, 17]], { c: 'hot', smooth: true });
    f.ell(41, 12, 5, 4.6, { c: 'pet' }); f.line([[38, 12], [40, 9], [43, 10], [43, 13], [41, 13]], 'pet:1');
    look(f, 22, 18, 'G', '#e85a8a', '#3a1838'); look(f, 33, 18, 'G', '#e85a8a', '#3a1838');
    f.px(20, 18, ['##', '.#'], { '#': '#3a1838' }); f.px(38, 18, ['##', '#.'], { '#': '#3a1838' });   // lashes
    f.px(28, 27, ['#..#', '.##.'], { '#': '#c81e40' }); f.px(21, 26, ['bb'], { b: '#ff8f96' }); f.px(37, 26, ['bb'], { b: '#ff8f96' });
    f.px(20, 29, ['gg', 'gh'], { g: 'gold:3', h: 'gold:1' }); f.px(40, 29, ['gg', 'gh'], { g: 'gold:3', h: 'gold:1' });
  },

  // ===== SEMILLA — small today. Tomorrow, who knows?
  semilla(f, v, p) {
    f.mat('nut', '#e0a050').mat('cap', '#8a5230').mat('leaf', '#5cc24a').mat('bel', ['#6a3a20', '#e8a860', '#f8cc84', '#ffe6ae', '#fff4d0', '#ffffff']);
    const back = v === 'back';
    const draw = () => {
      f.limb([[27, 53, 3], [25, 60, 3]], { c: 'cap' }); f.limb([[38, 53, 3], [40, 60, 3]], { c: 'cap' });
      f.limb([[18, 44, 2.4], [12, 47, 2.2]], { c: 'nut' }); f.limb([[45, 45, 2.4], [51, 43 - p, 2.4], [56, 38 - p * 3, 2]], { c: 'nut' });
      f.poly([[17, 36], [32, 31], [48, 36], [48, 46], [42, 54], [33, 59], [23, 54], [17, 46]], { c: 'nut', smooth: true, bevel: 12 });
      if (!back) f.inside(() => f.ell(31, 47, 12, 9.5, { c: 'bel', line: false }));
      // sprout
      f.limb([[33, 24, 1.6], [34, 17, 1.3]], { c: 'leaf' });
      f.poly([[34, 18], [28, 10 + p], [19, 8 + p * 2], [15, 12 + p * 2], [21, 18 + p], [29, 20]], { c: 'leaf', smooth: true }); f.line([[31, 17], [20, 12 + p * 2]], 'leaf:1');
      f.poly([[34, 18], [37, 9 + p], [45, 4 + p * 2], [51, 7 + p * 2], [48, 14 + p], [41, 19]], { c: 'leaf', smooth: true }); f.line([[36, 17], [47, 8 + p * 2]], 'leaf:1');
      // cap
      f.poly([[14, 37], [17, 28], [26, 23], [38, 23], [48, 28], [51, 37], [42, 39], [32, 40], [22, 39]], { c: 'cap', smooth: true, bevel: 9 });
      f.inside(() => { for (let i = -5; i < 12; i++) { f.line([[i * 6, 41], [i * 6 + 13, 20]], 'cap:1'); f.line([[i * 6 + 13, 41], [i * 6, 20]], 'cap:1'); } });
    };
    if (back) return void f.flipped(31.5, draw);
    draw();
    look(f, 21, 41, 'L', '#4a9a3a'); look(f, 35, 41, 'L', '#4a9a3a');
    f.px(29, 48, ['#..#', '.##.'], { '#': 'cap:0' }); f.px(19, 49, ['bbb'], { b: '#ff9a7a' }); f.px(40, 49, ['bbb'], { b: '#ff9a7a' });
  },

  // ===== ÁRBOL — gentle giant, birds live in his hair
  arbol(f, v, p) {
    f.mat('bark', '#a8683c').mat('leaf', '#4cb444').mat('nut', '#e0a050').mat('cap', '#8a5230').mat('nest', '#d8b06a').mat('bird', '#4aa8f0').mat('gold', '#ffc83c').mat('bel', '#ffe6ae');
    const back = v === 'back';
    const acorn = (x, y) => { f.ell(x, y + 2, 2.4, 3, { c: 'nut' }); f.ell(x, y, 3, 1.8, { c: 'cap' }); };
    const draw = () => {
      // branch arms
      f.limb([[21, 42, 3.6], [12, 44, 3.2], [7, 50 + p, 3]], { c: 'bark' }); f.blob([[3.5, 54], [10.5, 54]].map(q => f.mLimb([[7, 49 + p, 2.4], [q[0], q[1] + p, 1.3]])), { c: 'bark', line: false });
      f.limb([[42, 42, 3.6], [51, 43, 3.2], [57, 36 - p, 2.6]], { c: 'bark' }); f.limb([[57, 37 - p, 1.8], [60, 33 - p, 1.2]], { c: 'bark' }); f.ell(53, 34 - p, 3.4, 2, { c: 'leaf', rot: 35 });
      // trunk + roots
      f.poly([[20, 28], [44, 28], [44, 44], [46, 52], [54, 58], [52, 62], [42, 61], [38, 59], [34, 62], [28, 62], [25, 59], [20, 62], [10, 61], [10, 57], [18, 52], [20, 44]], { c: 'bark', smooth: true, bevel: 9 });
      if (back) { f.line([[27, 38], [26, 47], [28, 56]], 'bark:1', { smooth: true }); f.line([[36, 36], [37, 46], [35, 55]], 'bark:1', { smooth: true }); f.ell(32, 46, 3.4, 4.4, { c: 'bark', tone: -1 }); f.ell(32, 46, 1.4, 2.2, { c: 'cap', flat: 1, line: false }); }
      else { f.line([[23, 53], [22, 58]], 'bark:1'); f.line([[41, 53], [42, 58]], 'bark:1'); f.line([[33, 55], [32, 59]], 'bark:1'); }
      // crown
      f.blob([f.mEll(32, 18, 19, 13), f.mEll(13, 24, 9.6, 8.6), f.mEll(51, 24, 9.6, 8.6), f.mEll(17, 15, 9, 8), f.mEll(28, 9, 10, 7), f.mEll(44, 16, 10, 8), f.mEll(26, 28, 9, 6), f.mEll(39, 28, 9, 6)], { c: 'leaf', bevel: 11 });
      for (const [x, y] of [[11, 24], [20, 13], [27, 23], [36, 15], [45, 26], [52, 19], [17, 28]]) f.line([[x - 3, y], [x, y + 2], [x + 3, y]], 'leaf:1', { smooth: true });
      for (const [x, y] of [[16, 11], [30, 10], [23, 19], [40, 21]]) f.line([[x - 2, y], [x, y + 1], [x + 2, y]], 'leaf:4', { smooth: true });
      acorn(9, 31); acorn(54, 29);
      // nest and bird
      f.ell(43, 7 - p, 4.6, 4.4, { c: 'bird' }); f.poly([[47, 6 - p], [52, 3 - p], [51, 8 - p]], { c: 'bird', tone: -1 });
      if (!back) { f.poly([[39, 6 - p], [35, 8 - p], [39, 9 - p]], { c: 'gold', flat: 3, line: false }); f.px(40, 4 - p, ['##', '##', '##'], { '#': '#241a38' }); f.dot(40, 4 - p, '#ffffff'); }
      f.poly([[36, 9], [52, 9], [50, 14], [46, 16], [41, 16], [38, 14]], { c: 'nest', smooth: true, bevel: 3 }); f.line([[39, 11], [43, 13], [47, 11]], 'nest:1').line([[42, 14], [46, 13], [49, 12]], 'nest:1');
    };
    if (back) return void f.flipped(31.5, draw);
    draw();
    look(f, 22, 34, 'L', '#4a9a3a'); look(f, 35, 34, 'L', '#4a9a3a');
    f.line([[21, 33], [23, 32], [27, 32]], 'leaf:3').line([[36, 32], [40, 32], [42, 33]], 'leaf:3');
    f.ell(31, 43, 3, 2.6, { c: 'bark', tone: 1 });
    f.line([[25, 46], [28, 49], [34, 49], [38, 46]], 'bark:0', { smooth: true }); f.px(20, 44, ['bbb'], { b: '#f08a5a' }); f.px(40, 44, ['bbb'], { b: '#f08a5a' });
  },
};
