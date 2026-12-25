// CASA — the creatures of house, yard and garden: cats, birds, chickens, butterflies, dogs, a thief.
// Local toolkit: `tint` paints markings that keep the volume shading underneath; `gaze` stamps hand-pixelled eyes.

// recolour every pixel of material `from` lying inside `mask` with the same tone of material `to`
const tint = (f, mask, from, to, cap = 5) => {
  const A = f._r(from), B = f._r(to), d = f.d;
  for (let i = 0; i < mask.length; i++) if (mask[i] && d[i * 4 + 3]) for (let t = 5; t > 0; t--) { const c = A[t], k = i * 4; if (d[k] === c[0] && d[k + 1] === c[1] && d[k + 2] === c[2]) { const q = B[Math.min(cap, t)]; d[k] = q[0]; d[k + 1] = q[1]; d[k + 2] = q[2]; break; } }
};
const stripe = (f, pts, from = 'fur', to = 'dark') => tint(f, f.mLimb(pts), from, to, 3);

// eyes: # dark, W glint, i iris, I iris light, s sclera, l lid (fur colour), k lid line
const EYES = {
  baby: ['.####.', '#WW###', '#WW###', '######', '#iiiW#', '#iIIi#', '.#ii#.'],
  big: ['.####.', '#WW##s', '#WW##s', '####is', '#iiIis', '.#ii#.'],
  sly: ['.######.', '##WW##s#', '.sWW##s.', '.si##is.', '..iIIi..'],
  wide: ['..####..', '.#WW##s.', '##WW##s#', '.s####s.', '.si##is.', '..iIIi..'],
  smug: ['#########', '.#WW##ss#', '.#WW##ss.', '.s####is.', '..siIi...'],
  bold: ['.###.', '#WW##', '#WW##', '#####', '#iIi#', '.###.'],
  dozy: ['..####..', '.#kkkk#.', '########', '#WW####s', '#WW####s', 's##ii##s', '.#iIIi#.', '..####..'],
  loyal: ['.####.', '#WW##s', '#WW##s', '###i#s', '#iIIi.', '.####.'],
  sneak: ['yyyyyyyy', 'yy####yy', 'y#WW##yy', 'y#WW##yy', '.y####y.', '..yyyy..'],
  keen: ['####...', '#W###..', '#W###s.', '##ii#s.', '.#Ii#..'],
};
const gaze = (f, x, y, kind, iris, flip = false, dark = '#2a1626') => {
  f.mat('_i', iris); let rows = EYES[kind]; if (flip) { const m = rows.map(r => [...r].reverse().join('')); rows = m.map(r => r.replace(/#WW/, '#WW')); }
  f.px(x, y, rows, { '#': dark, W: '#ffffff', i: '_i:3', I: '_i:4', s: '#ffffff', k: 'leafy:4', y: '_i:4' });
};
const cat = f => f.mat('fur', '#f79a3e').mat('dark', '#a8421c').mat('cream', '#fff0d6').mat('pink', '#ff8c94').mat('yarn', '#e2446c').mat('ink', '#4a2030');

const bird = f => f.mat('blue', '#4cb0f2').mat('navy', '#33479e').mat('white', '#f6f9ff').mat('beak', '#ffae34').mat('leg', '#e88438').mat('pink', '#ff9ab0');
const hen = f => f.mat('gold', '#ffd235').mat('pale', '#fff2c4').mat('beak', '#ff9430').mat('leg', '#f08a34').mat('blush', '#ff9468');
const bug = f => f.mat('leafy', '#7fd44a').mat('lime', '#aee86a').mat('deep', '#3c7a3a').mat('leaf', '#2fa05a').mat('pinkk', '#f0509a').mat('sun', '#ffb02e').mat('teal', '#2cc4c0').mat('violet', '#7c50d0').mat('paper', '#fff6e0').mat('shoe', '#e83a48');
const sneaker = (f, x, y) => { f.blob([f.mEll(x - 1, y, 4.6, 2.8), f.mEll(x + 1, y - 1.6, 3, 3)], { c: 'shoe' }); f.line([[x - 5, y + 2], [x + 3, y + 2]], 'paper:4'); f.dot(x - 1, y - 1, 'paper:4'); };
const dog = f => f.mat('coat', '#fff3e2').mat('brown', '#b06a3c').mat('red', '#e6343e').mat('nose', '#4a2c3a').mat('tongue', '#ff8496');
const yarnBall = (f, x, y) => { f.ell(x, y, 6, 6, { c: 'yarn', shine: true }); f.line([[x - 5, y + 1], [x, y - 2], [x + 4, y - 3]], 'yarn:1', { smooth: true }).line([[x - 4, y + 3], [x + 1, y], [x + 5, y]], 'yarn:1', { smooth: true }).line([[x - 1, y - 5], [x + 2, y - 1], [x + 1, y + 5]], 'yarn:5', { smooth: true }); };

const ART = {
  // ───────────────────────── cats
  gatito(f, v, p) {
    cat(f);
    if (v === 'back') {
      f.limb([[38, 57, 3.5], [50, 57, 4], [56, 50, 3.6], [53, 42 - p, 3]], { c: 'fur' });
      stripe(f, [[57, 50, 2], [51, 48, 2]]); stripe(f, [[48, 53, 1.5], [47, 62, 1.5]]); f.ell(53, 41 - p, 3, 3, { c: 'dark', line: false });
      f.blob([f.mEll(31, 51, 13, 10.5), f.mEll(23, 57, 7, 4.5), f.mEll(39, 57, 7, 4.5)], { c: 'fur' });
      for (const y of [46, 51, 56]) stripe(f, [[26, y, .8], [31, y + 1, 1.6], [36, y, .8]]);
      f.mirror(31, (g, s) => f.poly([[17, 28], [17, 13 + (s > 0 ? p : 0)], [28, 21]], { c: 'fur' }));
      f.blob([f.mEll(31, 32, 17, 13), f.mPoly([[15, 32], [11, 36], [17, 40]]), f.mPoly([[47, 32], [51, 36], [45, 40]])], { c: 'fur', bevel: 10 });
      stripe(f, [[31, 18, 1.6], [31, 30, 1.2]]); stripe(f, [[25, 20, 1.4], [26, 28, .8]]); stripe(f, [[37, 20, 1.4], [36, 28, .8]]);
      f.mirror(31, () => { stripe(f, [[14, 32, 1.4], [20, 33, .6]]); stripe(f, [[14, 37, 1.4], [21, 37, .6]]); });
      yarnBall(f, 53, 56);
      return;
    }
    // tail wound in yarn, thread running to the ball
    f.limb([[36, 57, 3.5], [48, 57, 4], [54, 50, 3.6], [50, 41 - p, 3.4]], { c: 'fur' });
    f.ell(50, 40 - p, 3.4, 3.4, { c: 'dark', line: false });
    for (const [a, b, c, d] of [[47, 46, 55, 44], [49, 50, 58, 49]]) f.line([[a, b], [(a + c) / 2, b + 1], [c, d]], 'yarn:3', { smooth: true }).line([[a, b + 1], [(a + c) / 2, b + 2], [c, d + 1]], 'yarn:1', { smooth: true });
    yarnBall(f, 54, 56);
    f.blob([f.mEll(32, 51, 11, 10.5), f.mEll(39, 56, 6.5, 5)], { c: 'fur' });
    stripe(f, [[43, 46, 1.4], [38, 47, .7]]); stripe(f, [[45, 52, 1.4], [39, 52, .7]]);
    tint(f, f.mEll(27, 49, 6.5, 8), 'fur', 'cream');
    f.ell(41, 59, 4.5, 2.6, { c: 'cream' });
    for (const x of [23, 31]) { f.limb([[x + .5, 51, 3.2], [x, 58, 3.4]], { c: 'fur' }); f.ell(x, 59, 3.8, 2.6, { c: 'cream', line: false }); f.px(x - 1, 59, ['#.#', '#.#'], { '#': 'cream:1' }); }
    // head
    f.mirror(27, (g, s) => { const w = s > 0 ? p * 2 : 0; f.poly([[13, 30], [12 - w, 14 + w], [25, 22]], { c: 'fur' }); f.poly([[15, 27], [14.5 - w, 18 + w], [21, 23]], { c: 'pink', line: false, flat: 2 }); });
    f.blob([f.mEll(27, 34, 17, 13), f.mPoly([[12, 34], [7, 38], [13, 42]]), f.mPoly([[42, 34], [47, 38], [41, 42]])], { c: 'fur', bevel: 10 });
    stripe(f, [[26, 20, 1.6], [26, 27, .9]]); stripe(f, [[21, 21, 1.3], [22, 26, .7]]); stripe(f, [[31, 21, 1.3], [30, 26, .7]]);
    stripe(f, [[45, 33, 1.3], [40, 34, .5]]); stripe(f, [[45, 38, 1.3], [40, 38, .5]]); stripe(f, [[8, 34, 1.2], [12, 35, .5]]);
    tint(f, f.mEll(25, 41, 8, 5.5), 'fur', 'cream');
    gaze(f, 14, 30, 'baby', '#45b86a'); gaze(f, 30, 30, 'baby', '#45b86a');
    f.px(24, 37, ['nnn', '.n.'], { n: 'pink:2' }); f.px(22, 39, p ? ['...#...', '#.###.#', '.#ttt#.', '...t...'] : ['...#...', '#.#.#.#', '.#...#.'].map(r => r), { '#': 'ink:1', t: 'pink' });
    f.px(12, 38, ['pp'], { p: 'pink' }); f.px(36, 38, ['pp'], { p: 'pink' });
  },
  gato(f, v, p) {
    cat(f);
    if (v === 'back') {
      // rump first, head turned away up-right, question-mark tail in the foreground
      f.poly([[29, 20], [28, 4], [39, 12]], { c: 'fur' }); f.poly([[45, 12], [55 + p, 4 + p], [55, 21]], { c: 'fur' });
      f.limb([[43, 40, 5], [45, 52, 3.2], [45, 60, 2.8]], { c: 'fur', tone: -1 });
      f.blob([f.mLimb([[40, 28, 7], [37, 38, 8.5], [30, 46, 11]])], { c: 'fur' });
      for (const [x, y] of [[44, 32], [41, 38]]) stripe(f, [[x - 12, y - 2, .7], [x - 4, y + 1, 1.7], [x + 4, y + 1, .7]]);
      f.limb([[36, 48, 6.5], [38, 54, 4], [37, 60, 3.2]], { c: 'fur' }); f.limb([[23, 48, 6.5], [20, 54, 4], [20, 60, 3.2]], { c: 'fur' });
      f.ell(37, 60, 4, 2.2, { c: 'cream', line: false }); f.ell(20, 60, 4, 2.2, { c: 'cream', line: false });
      f.mirror(29.5, () => { stripe(f, [[16, 46, 1.4], [21, 47, .6]]); stripe(f, [[16, 51, 1.3], [21, 51, .6]]); });
      f.blob([f.mEll(42, 21, 13, 10), f.mPoly([[30, 20], [26, 25], [30, 25], [28, 30], [35, 29]]), f.mPoly([[54, 20], [58, 25], [54, 25], [56, 30], [49, 29]])], { c: 'fur', bevel: 8 });
      stripe(f, [[42, 11, 1.7], [42, 21, .8]]); stripe(f, [[37, 12, 1.3], [38, 18, .7]]); stripe(f, [[47, 12, 1.3], [46, 18, .7]]);
      f.limb([[29, 44, 3], [23, 37, 3], [20, 29, 3], [22, 20, 3.2], [20, 11, 3.2], [12, 8, 3.2], [6, 14 + p * 2, 2.8]], { c: 'fur' });
      for (const [a, b, c, d] of [[20, 36, 28, 33], [16, 28, 24, 27], [18, 20, 26, 20], [18, 15, 23, 7], [12, 4, 12, 12]]) stripe(f, [[a, b, 1.3], [c, d, 1.3]]);
      f.ell(6, 14 + p * 2, 3, 3, { c: 'dark', line: false });
      return;
    }
    // question-mark tail
    f.limb([[47, 42, 3], [51, 34, 3], [51, 27, 3], [57, 20, 3.2], [57, 11, 3.2], [50, 6, 3.2], [43, 10 + p * 2, 2.8]], { c: 'fur' });
    for (const [a, b, c, d] of [[47, 35, 55, 35], [48, 26, 56, 29], [53, 19, 60, 22], [54, 13, 60, 9], [50, 2, 50, 10]]) stripe(f, [[a, b, 1.3], [c, d, 1.3]]);
    f.ell(43, 10 + p * 2, 3, 3, { c: 'dark', line: false });
    // far legs, slinky tucked body, then near legs: front paws crossed like a gentleman at a bar
    f.limb([[41, 46, 4.5], [43, 53, 2.8], [39, 60, 2.8]], { c: 'fur', tone: -1 });
    f.limb([[20, 44, 4], [23, 53, 3], [29, 60, 2.8]], { c: 'fur', tone: -1 }); f.ell(30, 60.4, 4, 2.2, { c: 'cream', line: false, tone: -1 });
    f.blob([f.mLimb([[21, 32, 6.5], [23, 40, 8], [33, 41, 6], [44, 42, 7.5]])], { c: 'fur' });
    for (const x of [32, 37, 42]) stripe(f, [[x, 32, 1.7], [x + 1, 42, .7]]);
    tint(f, f.mPoly([[12, 30], [20, 33], [23, 40], [19, 50], [12, 48]]), 'fur', 'cream');
    f.blob([f.mEll(46, 45, 7.5, 8), f.mLimb([[47, 49, 4.5], [52, 54, 3], [48, 60, 2.7]])], { c: 'fur' }); f.ell(46.5, 60.4, 4.4, 2.2, { c: 'cream', line: false });
    stripe(f, [[54, 42, 1.4], [47, 43, .7]]); stripe(f, [[54, 47, 1.4], [48, 47, .7]]);
    f.limb([[25, 44, 4.4], [22, 53, 3.2], [16, 60, 2.8]], { c: 'fur' }); f.ell(15, 60.4, 4.4, 2.2, { c: 'cream', line: false });
    // head
    f.poly([[8, 20], [5 - p, 3 + p], [18, 11]], { c: 'fur' }); f.poly([[9, 16], [8 - p, 8 + p], [15, 12]], { c: 'pink', line: false, flat: 2 });
    f.poly([[24, 11], [36, 3], [35, 21]], { c: 'fur' }); f.poly([[27, 12], [33.5, 8], [33, 17]], { c: 'pink', line: false, flat: 2 });
    f.blob([f.mEll(20.5, 23, 15, 10.5), f.mPoly([[7, 22], [2, 25], [7, 26], [4, 31], [13, 31]]), f.mPoly([[34, 22], [40, 25], [35, 26], [38, 31], [28, 31]])], { c: 'fur', bevel: 8 });
    stripe(f, [[20, 12, 1.7], [20, 18, .7]]); stripe(f, [[15, 13, 1.2], [16, 16, .6]]);
    stripe(f, [[36, 24, 1.1], [32, 24, .5]]);
    tint(f, f.mEll(19, 30, 8.5, 4.6), 'fur', 'cream');
    f.mat('iris', '#4cc470'); const E = { '#': 'ink:0', W: '#ffffff', s: '#ffffff', i: 'iris:3', I: 'iris:4', d: 'dark:3', o: 'fur:2' };
    f.px(8, 20, ['ooooooo.', '########', '.sWW##s.', '.si##Is.', '..iII...'], E);
    f.px(23, 18, ['..####..', '.#WW##s.', '##WW##s#', '.s####s.', '.si##Is.', '..iII...'], E);
    f.px(23, 13 - p, ['...###.', '.######', '##....#'], { '#': 'dark:1' });
    f.px(18, 25, ['nnn', '.n.'], { n: 'pink:2' });
    f.px(13, 27, ['............#', '......#....#.', '#....#.#..##.', '.####...##...'], { '#': 'ink:1' });
  },
  gatazo(f, v, p) {
    cat(f); f.mat('gold', '#ffd046').mat('cush', '#8a3aa8');
    // plump tasselled cushion, sagging under him
    f.poly([[4, 53], [14, 52], [32, 54], [50, 52], [60, 53], [58, 57], [60, 62], [48, 62], [32, 63], [16, 62], [4, 62], [6, 57]], { c: 'cush', bevel: 5 }); f.line([[7, 58], [32, 60], [57, 58]], 'gold:3', { smooth: true });
    f.mirror(32, () => { f.ell(5, 54, 2.4, 2.4, { c: 'gold' }); f.ell(5, 60, 2.4, 2.4, { c: 'gold' }); });
    const fluff = (cx, cy, rx, ry, n, a0 = 0) => { const P = []; for (let i = 0; i < n * 2; i++) { const a = a0 + i * Math.PI / n, k = i % 2 ? 1 : .88; P.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k]); } return f.mPoly(P); };
    const crown = (x, y) => { f.poly([[x - 9, y + 9], [x - 10, y - 1 + p], [x - 5, y + 3], [x, y - 4 + p], [x + 5, y + 3], [x + 10, y - 1 + p], [x + 9, y + 9]], { c: 'gold', bevel: 4 }); f.ell(x, y + 3 + p, 1.6, 1.6, { c: 'yarn', line: false, shine: true }); };
    if (v === 'back') {
      f.blob([fluff(32, 38, 28 + p * .6, 21, 15)], { c: 'fur', bevel: 16 });
      for (const [y, w] of [[36, 10], [43, 13], [50, 11]]) stripe(f, [[32 - w, y - 2, .8], [32, y + 1, 2.2], [32 + w, y - 2, .8]]);
      f.mirror(32, () => { stripe(f, [[4, 36, 2.4], [13, 38, .8]]); stripe(f, [[5, 45, 2.4], [14, 45, .8]]); });
      f.limb([[32, 54, 5.5], [20, 57, 5.8], [9, 50, 5.4], [7, 39, 5], [12, 32 - p * 2, 3.8]], { c: 'fur' }); for (const [a, b, c, d] of [[22, 50, 21, 63], [15, 47, 8, 60], [13, 44, 2, 47]]) stripe(f, [[a, b, 1.7], [c, d, 1.7]]); f.ell(12, 32 - p * 2, 4.4, 4.4, { c: 'dark', line: false });
      crown(35, 5); f.mirror(35, () => f.poly([[18, 19], [16, 4], [29, 12]], { c: 'fur' }));
      f.blob([fluff(35, 21, 22, 13, 13)], { c: 'fur', bevel: 10 });
      stripe(f, [[35, 9, 2], [35, 21, 1]]); stripe(f, [[29, 10, 1.6], [30, 18, .8]]); stripe(f, [[41, 10, 1.6], [40, 18, .8]]);
      f.mirror(35, () => stripe(f, [[12, 22, 2], [19, 24, .7]]));
      return;
    }
    f.blob([fluff(32, 40, 29 + p * .6, 19, 15)], { c: 'fur', bevel: 16 });
    f.mirror(32, () => { stripe(f, [[2, 38, 2.4], [10, 40, .8]]); stripe(f, [[3, 46, 2.4], [11, 47, .8]]); });
    tint(f, fluff(30, 45, 16, 13, 11), 'fur', 'cream');
    f.limb([[57, 48, 5], [49, 56, 5.8], [37, 57, 5.2], [29, 53 - p * 2, 3.8]], { c: 'fur' }); for (const x of [53, 46, 39]) stripe(f, [[x + 1, 49, 1.6], [x - 1, 63, 1.6]]); f.ell(29, 53 - p * 2, 4.2, 4.2, { c: 'dark', line: false });
    f.ell(15, 56, 7, 4.2, { c: 'cream' }); f.px(12, 56, ['#..#', '#..#', '#..#'], { '#': 'cream:1' });
    crown(31, 5);
    f.mirror(31, (g, s) => { f.poly([[13, 21], [10, 4 + (s > 0 ? p : 0)], [25, 12]], { c: 'fur' }); f.poly([[15, 17], [13.5, 9], [21, 13]], { c: 'pink', line: false, flat: 2 }); });
    f.blob([fluff(31, 24, 25, 15, 15)], { c: 'fur', bevel: 11 });
    f.mirror(31, () => { stripe(f, [[5, 21, 2], [12, 23, .7]]); stripe(f, [[5, 28, 2], [12, 28, .7]]); });
    stripe(f, [[31, 11, 1.6], [31, 17, .7]]); stripe(f, [[25, 11, 1.3], [26, 15, .6]]); stripe(f, [[37, 11, 1.3], [36, 15, .6]]);
    f.blob([f.mEll(23, 31, 8, 5.6), f.mEll(37, 31, 8, 5.6), f.mEll(30, 34, 6, 4.4)], { c: 'cream', line: false, bevel: 5 });
    // heavy lids, gold eyes looking down on everyone
    f.mat('iris', '#f0b820'); const E = { '#': 'ink:0', W: '#ffffff', i: 'iris:3', I: 'iris:5', o: 'fur:2', O: 'fur:1' };
    f.px(11, 17, ['..OOOOOO..', '.oooooooo.', '##########', '#iWW###iI.', '.iWW###iI.', '..i###iI..', '...IIII...'], E);
    f.px(35, 17, ['..OOOOOO..', '.oooooooo.', '##########', '.iWW###iI#', '.iWW###iI.', '..i###iI..', '...IIII...'], E);
    f.px(27, 25, ['nnnnnnn', '.nnnnn.', '...n...'], { n: 'pink:2' }); f.px(28, 25, ['pp'], { p: 'pink:4' });
    f.px(16, 27, ['#............................', '.#............#............#.', '..##.........#.#.........##..', '....#########...#########....'], { '#': 'ink:1' });
    f.px(18, 30 - 1, ['c'], { c: 'cream:2' });
  },
  // ───────────────────────── birds
  pajarito(f, v, p) {
    bird(f);
    const note = (x, y, s = 1) => { // the crest is a quaver
      f.poly([[x + 4 * s, y - 18], [x + 9 * s, y - 13], [x + 14 * s, y - 11], [x + 14 * s, y - 3], [x + 10 * s, y - 8], [x + 4 * s, y - 11]], { c: 'navy' });
      f.limb([[x + 4 * s, y - 17, 1.5], [x + 4 * s, y, 1.5]], { c: 'navy', line: false }); f.ell(x, y, 5.5, 4, { c: 'navy', rot: -20 * s, shine: true });
    };
    for (const x of [25, 36]) { f.limb([[x, 54, 1.3], [x, 60, 1.3]], { c: 'leg' }); f.limb([[x - 4, 61, 1.2], [x + 2, 61, 1.2]], { c: 'leg' }); }
    if (v === 'back') {
      note(32, 25 - p);
      f.blob([f.mEll(31, 42, 17, 15)], { c: 'blue', bevel: 13 });
      f.poly([[24, 48], [31, 45], [38, 48], [37, 60 + p], [31, 56 + p], [26, 60 + p]], { c: 'navy' });
      f.mirror(31, () => { f.poly([[14, 36], [21, 38], [24, 47], [20, 52], [18, 49], [14, 51], [13, 47], [9, 48 - p * 2]], { c: 'blue', tone: -1, bevel: 4 }); f.line([[13, 45], [18, 49], [22, 48]], 'navy:3'); });
      return;
    }
    f.poly([[44, 44], [57, 39 - p], [55, 44], [60, 46], [46, 53]], { c: 'navy' });
    note(27, 25 - p);
    f.ell(30, 42, 17, 15, { c: 'blue', bevel: 13 });
    tint(f, f.mEll(24, 50, 12, 10), 'blue', 'white'); tint(f, f.mEll(15, 43, 6, 6), 'blue', 'white'); tint(f, f.mEll(29, 43, 6, 6), 'blue', 'white');
    if (p) f.poly([[37, 42], [46, 33], [56, 30], [54, 35], [56, 38], [51, 41], [50, 45], [41, 50]], { c: 'blue', bevel: 4 }).line([[43, 48], [48, 43], [53, 39]], 'navy:3');
    else f.poly([[37, 41], [46, 43], [52, 51], [47, 51], [46, 55], [42, 53], [38, 53], [35, 47]], { c: 'blue', bevel: 4 }).line([[38, 50], [43, 50], [47, 49]], 'navy:3');
    gaze(f, 14, 37, 'baby', '#6a5cff'); gaze(f, 27, 37, 'baby', '#6a5cff');
    f.poly([[17, 43], [22, 40.5], [27, 43], [22, 45.5]], { c: 'beak' }); if (p) f.poly([[19, 45], [26, 45], [22, 49]], { c: 'beak', tone: -1 });
    f.px(33, 45, ['pp'], { p: 'pink' });
  },
  pajaro(f, v, p) {
    bird(f);
    // a wing: overlapping primaries dipped in navy, then a smooth covert laid over their roots
    const wing = (sx, sy, tips, cov, tone) => {
      tips.forEach(([x, y, bx, by]) => { f.fill(f.mLimb([[sx, sy, 4], [(sx + x) / 2 + bx, (sy + y) / 2 + by, 4.6], [x, y, 2]]), { c: 'blue', tone, bevel: 3 }); tint(f, f.mEll(x, y, 10, 10), 'blue', 'navy'); });
      f.limb(cov, { c: 'blue', tone, bevel: 4 });
    };
    if (v === 'back') {
      const d = p ? 8 : 0;
      f.poly([[24, 44], [33, 47], [31, 60], [26, 56], [22, 61], [19, 55], [12, 56]], { c: 'navy', bevel: 4 });
      wing(26, 33, [[13, 47 + d * .3, 0, 0], [6, 41 + d * .5, 0, 0], [3, 32 + d * .7, 0, -1], [4, 22 + d, 0, -2], [9, 12 + d, 0, -3]], [[28, 34, 5], [19, 27 + d * .4, 4.5], [12, 17 + d, 2.4]], 0);
      wing(40, 33, [[50, 49 + d * .3, 0, 0], [57, 43 + d * .5, 0, 0], [60, 34 + d * .7, 0, -1], [60, 24 + d, 0, -2], [56, 13 + d, 0, -3]], [[38, 34, 5], [47, 28 + d * .4, 4.5], [54, 18 + d, 2.4]], 0);
      f.limb([[36, 26, 8.5], [32, 38, 8.5], [27, 48, 5]], { c: 'blue' });
      f.poly([[34, 14], [27, 9], [21, 9], [24, 5], [20, 3 + p], [33, 4], [42, 9]], { c: 'navy', bevel: 4 });
      f.ell(38, 18, 11, 10, { c: 'blue', bevel: 9 }); tint(f, f.mPoly([[24, 6], [54, 6], [54, 18], [40, 20], [24, 16]]), 'blue', 'navy');
      return;
    }
    // banking hard: far wing dips low on the left while the near one is thrown up
    wing(20, 38, p ? [[14, 58, 0, 0], [8, 55, 0, 0], [4, 49, 0, 0]] : [[13, 55, 0, 0], [6, 51, 0, 0], [3, 44, 0, 0]], [[20, 38, 4.5], [12, 44, 4], [p ? 9 : 8, p ? 49 : 46, 2.6]], -1);
    // tail, tucked feet
    f.poly([[40, 42], [48, 43], [61, 51 + p], [54, 53], [57, 60], [48, 57], [44, 61], [36, 50]], { c: 'navy', bevel: 4 });
    for (const [x, y] of [[25, 51], [32, 53]]) { f.limb([[x, y, 1.6], [x + 3, y + 4, 1.4]], { c: 'leg' }); f.line([[x + 3, y + 4], [x + 1, y + 7]], 'leg:3').line([[x + 3, y + 4], [x + 4, y + 8]], 'leg:3').line([[x + 3, y + 4], [x + 7, y + 6]], 'leg:3'); }
    f.limb([[23, 36, 11], [31, 44, 10], [42, 48, 5]], { c: 'blue' }); tint(f, f.mLimb([[17, 40, 8], [27, 50, 7], [38, 53, 4]]), 'blue', 'white');
    // near wing, mid-beat
    if (p) wing(37, 38, [[47, 50, 0, 1], [55, 45, 0, 1], [60, 37, 0, 0], [61, 28, 0, -1], [58, 18, 0, -2]], [[34, 39, 5.5], [44, 32, 5], [54, 21, 2.6]], 0);
    else wing(37, 37, [[54, 41, 1, 1], [59, 33, 1, 1], [61, 24, 1, 0], [60, 15, 0, -1], [55, 7, -1, -1]], [[34, 38, 5.5], [43, 26, 5], [51, 10, 2.6]], 0);
    // flying cap: navy helmet swept into a crest, white goggle patch, cheek strap
    f.poly([[22, 14], [31, 10], [40, 9 + p], [37, 13], [43, 16 + p], [36, 19], [38, 23], [28, 26]], { c: 'navy', bevel: 4 });
    f.ell(20, 26, 13.5, 12, { c: 'blue', bevel: 10 });
    tint(f, f.mPoly([[4, 27], [4, 10], [36, 10], [36, 27], [30, 25], [26, 21], [18, 19], [10, 21]]), 'blue', 'navy');
    tint(f, f.mEll(15, 34, 12, 6), 'blue', 'white');
    f.ell(21.5, 26, 6, 6.2, { c: 'white', flat: 3, line: false }); f.inside(() => f.ell(9.5, 26, 3.6, 5.6, { c: 'white', flat: 3, line: false }), f.mEll(20, 26, 13.5, 12));
    f.mat('gog', '#ffb030'); const E = { '#': '#2a1626:0', W: '#ffffff', i: 'gog:3', I: 'gog:4' };
    f.px(19, 22, ['.####.', '#WW###', '#WW###', '######', '#iiI##', '.#II#.'], E); f.px(8, 22, ['.##.', '#W##', '#W##', '####', '#iI#', '.##.'], E);
    f.line([[17, 21], [20, 19], [26, 18]], 'navy:0').line([[7, 20], [11, 21]], 'navy:0');
    if (p) f.poly([[8, 31], [15, 32], [9, 37]], { c: 'beak', tone: -1 });
    f.poly([[11, 27], [17, 29], [16, 33], [9, 33], [2, 35], [5, 29]], { c: 'beak', shine: true }); f.px(9, 30, ['#'], { '#': 'beak:0' });
    f.px(24, 33, ['ppp', '.pp'], { p: 'pink' });
  },
  pajarraco(f, v, p) {
    bird(f); f.mat('bald', '#f59a9a').mat('ruff', '#eef0fa').mat('cloak', '#3a5cae');
    const leg = (x, y) => { f.limb([[x, y - 12, 2], [x + 2, y - 6, 2.2], [x, y, 1.6]], { c: 'leg' }); for (const q of [-6, -2, 3]) f.limb([[x, y - 1, 1.2], [x + q, y + 1, 1.2]], { c: 'leg', line: false }); };
    const shag = (list, c, tone) => list.forEach(([a, b, x, y, r]) => f.limb([[a, b, r], [(a + x) / 2 + 1, (b + y) / 2, r * .85], [x, y, .8]], { c, tone, bevel: 3 }));
    if (v === 'back') {
      leg(26, 60); leg(38, 60);
      shag([[30, 46, 24, 59, 4], [34, 46, 40, 59, 4], [32, 46, 32, 61, 4]], 'navy');
      f.limb([[34, 32, 5], [36, 24, 4], [33, 17, 5]], { c: 'bald' });
      f.at(0, 3, () => {
        f.limb([[37, 16, 5], [49, 18, 4], [58, 25, 1.5]], { c: 'beak' });
        shag([[31, 12, 18, 7 + p, 2.2], [32, 10, 24, 1, 2.2], [34, 10, 36, 0 + p, 2.2], [36, 11, 45, 4 + p, 2]], 'navy');
        f.ell(34, 16, 9.5, 8.5, { c: 'bald' });
      });
      f.ell(32, 41, 18, 13, { c: 'cloak' });
      shag([[20, 36, 6, 50 - p, 4.5], [22, 40, 9, 57 - p, 4.5], [25, 43, 16, 59, 4.5], [28, 43, 24, 58, 4], [44, 36, 58, 50 - p, 4.5], [42, 40, 55, 57 - p, 4.5], [39, 43, 48, 59, 4.5], [36, 43, 40, 58, 4]], 'cloak');
      shag([[24, 32, 13, 40, 4], [28, 32, 21, 43, 4], [32, 32, 31, 45, 4.5], [36, 32, 42, 43, 4], [40, 32, 51, 40, 4]], 'ruff');
      return;
    }
    leg(29, 60); leg(41, 60);
    shag([[48, 44, 59, 56, 4], [46, 46, 56, 60, 4]], 'navy');
    f.ell(39, 41, 15, 13, { c: 'cloak' }); tint(f, f.mEll(28, 45, 8, 11), 'cloak', 'navy');
    shag([[28, 46, 25, 53, 3], [33, 48, 32, 55, 3]], 'navy');
    shag([[48, 34, 60, 40 - p, 4.5], [47, 38, 60, 48 - p, 4.5], [45, 42, 56, 54 - p, 4.5], [42, 42, 49, 57, 4.2], [39, 42, 42, 55, 4]], 'cloak');
    f.limb([[36, 33, 5], [40, 25, 4.5], [33, 17, 5]], { c: 'bald' }); f.line([[38, 23], [42, 24]], 'bald:1').line([[38, 27], [42, 28]], 'bald:1');
    shag([[44, 32, 52, 41, 4], [40, 33, 43, 45, 4.5], [35, 34, 34, 47, 4.5], [30, 34, 25, 45, 4], [28, 31, 19, 38, 3.5]], 'ruff');
    f.at(0, 3, () => {
      shag([[32, 11, 48, 9 + p, 2.2], [31, 9, 43, 2 + p, 2.2], [29, 8, 31, 0, 2.2], [26, 9, 19, 1 - p, 2]], 'navy');
      f.ell(29, 16, 10.5, 9, { c: 'bald', bevel: 7 });
      f.limb([[23, 22, 4], [13, 28 + p, 3.2], [6, 32 + p, 1.2]], { c: 'beak', tone: -1 }); f.limb([[23, 18, 5.5], [12, 21, 4.6], [5, 27, 2.6], [4, 32, 1.2]], { c: 'beak', shine: true }); f.px(15, 17, ['##'], { '#': 'beak:0' });
      f.ell(23, 12, 4.6, 4.6, { c: 'white', flat: 3 }); f.ell(33, 13, 5.8, 5.8, { c: 'white', flat: 3 });
      f.px(20, 11, ['.##.', '#W##', '####', '.##.'], { '#': '#2a1626:0', W: '#ffffff' }); f.px(29, 11, ['.###.', '#WW##', '#WW##', '#####', '.###.'], { '#': '#2a1626:0', W: '#ffffff' });
      f.line([[18, 8], [25, 9]], 'navy:1').line([[30, 8], [37, 6 - p]], 'navy:1').line([[30, 7], [37, 5 - p]], 'navy:1');
    });
  },
  // ───────────────────────── chickens
  pollito(f, v, p) {
    hen(f); f.mat('shell', '#fbf1e2').mat('spot', '#d8b48c');
    for (const x of [22, 38]) { f.limb([[x, 54, 1.6], [x, 60, 1.6]], { c: 'leg' }); f.limb([[x - 5, 61, 1.4], [x + 3, 61, 1.4]], { c: 'leg' }); f.limb([[x - 1, 60, 1.3], [x - 2, 61, 1.3]], { c: 'leg', line: false }); }
    const shorts = () => { f.blob([f.mPoly([[13, 45], [17, 42], [20, 46], [24, 42], [28, 47], [32, 42], [36, 47], [40, 42], [43, 46], [47, 43], [48, 48], [44, 55], [30, 56], [16, 55], [12, 49]]), f.mEll(22, 52, 8.5, 6.5), f.mEll(38, 52, 8.5, 6.5)], { c: 'shell', bevel: 7 }); for (const [x, y] of [[18, 51], [25, 54], [35, 50], [42, 53], [28, 49]]) f.px(x, y, ['ss', 's.'], { s: 'spot' }); f.line([[30, 56], [30, 53]], 'shell:1'); };
    const tuft = () => { f.limb([[29, 20, 3], [25, 14, 2.2], [20, 13 + p, 1]], { c: 'gold' }); f.limb([[31, 20, 3], [32, 12, 2.2], [37, 9 + p, 1]], { c: 'gold' }); };
    tuft();
    if (v === 'back') {
      f.mirror(30, () => f.poly([[42, 36], [54, 32 - p * 3], [53, 37 - p], [57, 39 - p], [51, 42], [44, 45]], { c: 'gold', tone: -1 }));
      f.blob([f.mEll(30, 34, 17, 15.5)], { c: 'gold', bevel: 13 }); f.poly([[21, 47], [23, 39], [27, 41], [30, 34 - p], [33, 41], [37, 39], [39, 47]], { c: 'gold', bevel: 4 }); shorts(); return;
    }
    f.poly([[44, 36], [55, 31 - p * 3], [54, 36 - p * 2], [58, 38 - p], [52, 42], [44, 45]], { c: 'gold', tone: -1 }); f.poly([[15, 37], [5, 33 - p * 3], [7, 38 - p * 2], [3, 40 - p], [9, 43], [15, 45]], { c: 'gold', tone: -1 });
    f.ell(30, 34, 17.5, 15.5, { c: 'gold', bevel: 13 }); tint(f, f.mEll(27, 41, 11, 8), 'gold', 'pale');
    shorts();
    gaze(f, 16, 28, 'baby', '#c05a28'); gaze(f, 32, 28, 'baby', '#c05a28');
    f.poly([[22, 35], [27, 32], [32, 35], [27, 38]], { c: 'beak', shine: true }); if (p) f.poly([[24, 37], [30, 37], [27, 41]], { c: 'beak', tone: -1 });
    f.px(14, 36, ['pp', 'pp'], { p: 'blush' }); f.px(38, 36, ['pp', 'pp'], { p: 'blush' });
  },
  gallo(f, v, p) {
    hen(f); f.mat('fire', '#f23a2e').mat('hot', '#ff9a2e').mat('rust', '#c4502e');
    const RB = ['#e8384a', '#ff8a2a', '#ffd23a', '#3fc46a', '#3f9af0', '#8a5ae0'];
    const FAN = [[-1, 24, 3, 10, 11, 5], [3, 27, 10, 15, 17, 14], [6, 31, 13, 22, 19, 23], [8, 35, 15, 30, 19, 33], [8, 40, 15, 38.5, 18.5, 43], [7, 45, 12, 46, 16, 53]];
    const tail = (s, X) => FAN.forEach(([a, b, c, d, e, g], i) => { const q = p * (i < 3 ? 1 : 2); f.limb([[X, 43 + i * .5, 2.6], [X + s * a, b, 3.8], [X + s * c, d + q * .5, 4.3], [X + s * e, g + q, 1.4]], { c: RB[i], bevel: 3, shine: true }); });
    const foot = (x, y, s = -1) => { for (const q of [-6, -2, 4]) f.limb([[x, y - 1, 1.5], [x - q * s, y, 1.4]], { c: 'leg', line: false }); };
    const leg = (x, k, y = 61, s = -1) => { f.limb([[x + k, 52, 1.9], [x, y - 1, 1.9]], { c: 'leg' }); foot(x, y, s); f.limb([[x + k + 1, 46, 5], [x + k, 53, 3]], { c: 'rust', bevel: 4 }); };
    // rockstar mohawk: flame tongues swept back, hot core
    const comb = (x, y, s) => {
      const X = a => a.map(([q, w]) => [x + q * s, y + w]);
      f.poly(X([[-9, 5], [-11, -3], [-7, -1], [-7, -10 + p], [-2, -5], [1, -15 + p], [5, -6], [11, -13 + p], [11, -4], [18, -7 + p], [14, 1], [19, 3], [11, 10], [0, 8]]), { c: 'fire', bevel: 4 });
      f.poly(X([[-6, 4], [-5, -3], [-1, 0], [2, -8], [5, 0], [9, -6], [9, 1], [13, 0], [9, 7]]), { c: 'hot', flat: 3, line: false });
    };
    if (v === 'back') {
      leg(28, 1, 60, 1); leg(40, 0, 61, 1);
      f.blob([f.mEll(34, 43, 13, 11), f.mEll(41, 38, 11, 11)], { c: 'rust', bevel: 10 });
      comb(43, 17, -1);
      f.poly([[52, 19], [59, 22], [52, 25]], { c: 'beak' });
      f.blob([f.mEll(44, 20, 10, 9), f.mPoly([[35, 22], [53, 22], [56, 34], [52, 33], [51, 41], [46, 36], [42, 44], [38, 37], [32, 43], [32, 37], [28, 38]])], { c: 'gold', bevel: 8 });
      for (const [a, b, c, d] of [[41, 31, 40, 35], [47, 30, 47, 34], [36, 31, 34, 34]]) f.line([[a, b], [c, d]], 'gold:1');
      tail(-1, 27); f.poly([[31, 40], [40, 41], [45, 49], [40, 49], [37, 54], [32, 51], [28, 51]], { c: 'hot', bevel: 4 }); f.line([[33, 45], [38, 46]], 'fire:3').line([[32, 48], [36, 49]], 'fire:3'); return;
    }
    tail(1, 41); leg(38, 0, 60); leg(24, 3, 61);
    // chest out
    f.blob([f.mEll(35, 43, 12, 9.5), f.mEll(24, 40, 13, 12.5)], { c: 'rust', bevel: 11 });
    comb(21, 17, 1);
    // head and hackles in one golden mane
    f.blob([f.mEll(20.5, 20, 11, 10), f.mPoly([[10, 22], [31, 20], [36, 35], [31, 34], [31, 42], [26, 38], [22, 46], [18, 39], [14, 43], [13, 36], [12, 30]])], { c: 'gold', bevel: 9 });
    for (const [a, b, c, d] of [[17, 34, 16, 38], [23, 34, 23, 39], [28, 32, 30, 36]]) f.line([[a, b], [c, d]], 'gold:1');
    f.poly([[33, 40], [43, 38], [50, 42], [46, 44], [48, 48], [42, 48], [40, 53], [34, 49]], { c: 'hot', bevel: 4 }); f.line([[37, 46], [42, 45]], 'fire:3').line([[36, 43], [44, 42]], 'fire:3');
    tint(f, f.mPoly(f.constructor.smooth([[8, 17], [16, 11], [26, 12], [28, 18], [24, 25], [16, 28], [9, 25]])), 'gold', 'fire');
    // wattles, beak (frame 1: ¡QUIQUIRIQUÍ!)
    f.ell(12, 32 + p, 3, 5, { c: 'fire' }); f.ell(17, 33 + p, 2.8, 4.6, { c: 'fire' });
    if (p) { f.poly([[17, 23], [16, 30], [7, 33], [6, 30]], { c: 'beak', tone: -1 }); f.poly([[16, 24], [14, 28], [8, 30], [8, 26]], { c: 'fire', flat: 1, line: false }); f.poly([[17, 19], [9, 17], [2, 17], [6, 23], [16, 26]], { c: 'beak', shine: true }); }
    else { f.poly([[16, 25], [15, 29], [8, 28]], { c: 'beak', tone: -1 }); f.poly([[17, 19], [9, 20], [2, 26], [9, 26.5], [17, 26]], { c: 'beak', shine: true }); }
    const E = { '#': '#2a1626:0', W: '#ffffff', i: 'fire:3', I: 'fire:4', s: '#ffffff' };
    f.px(19, 11, ['......##', '...####.', '#####ss.', '#WW##sss', '#WW##sss', 's####sss', '.s##sss.', '..ssss..'], E); f.px(9, 13, ['###..', '.###.', '#W##s', '#W##s', '.###s', '..#s.'], E);
  },
  // ───────────────────────── caterpillar → butterfly
  oruga(f, v, p) {
    bug(f);
    const S = [[54, 50 - p, 6.5], [47, 50, 7.8], [38, 48 - p, 9], [29, 49, 9.5]], G = ['pinkk', 'sun', 'teal', 'pinkk'];
    const seg = i => { const [x, y, r] = S[i]; sneaker(f, x - 2 + (i === 0 ? 2 : 0), 59); f.ell(x, y, r, r - .4, { c: 'leafy' }); const k = i ? 3 : 2; f.poly([[x + 1, y - k - 3], [x + 1 + k, y - 2], [x + 1, y + k - 1], [x + 1 - k, y - 2]], { c: G[i], flat: 3, line: false }); };
    if (v === 'back') {
      f.at(-2, 0, () => { f.mirror(36, () => { f.limb([[41, 18, 1.4], [45, 11, 1.2], [50, 9 + p, 1.2]], { c: 'deep' }); f.ell(50, 9 + p, 2.6, 2.6, { c: 'pinkk' }); }); f.ell(36, 28, 15, 13, { c: 'leafy' }); f.poly([[36, 20], [40, 26], [36, 32], [32, 26]], { c: 'sun', flat: 3, line: false }); });
      [[31, 42, 11, 'teal'], [28, 47, 11.5, 'pinkk'], [24, 53, 9, 'sun']].forEach(([x, y, r, c], i) => { sneaker(f, x - r + 1, 59 - (2 - i) * 3); sneaker(f, x + r - 1, 59 - (2 - i) * 3); f.ell(x, y, r, r - 2, { c: 'leafy' }); f.poly([[x, y - 5], [x + 4, y - 1], [x, y + 3], [x - 4, y - 1]], { c, flat: 3, line: false }); });
      return;
    }
    for (let i = 0; i < 4; i++) seg(i); sneaker(f, 19, 59);
    f.mirror(23, (g, s) => { const q = s > 0 ? p : 0; f.limb([[29, 18, 1.4], [33, 11, 1.2], [38, 10 + q, 1.2]], { c: 'deep' }); f.ell(38, 10 + q, 2.6, 2.6, { c: 'pinkk' }); });
    f.ell(23, 29, 16, 14, { c: 'leafy', bevel: 12 }); tint(f, f.mEll(20, 38, 10, 6), 'leafy', 'lime');
    if (p) for (const x of [10, 24]) f.px(x, 24, ['.######.', '##....##', '#......#'], { '#': 'deep:0' }); else { gaze(f, 10, 22, 'dozy', '#8a5ad8'); gaze(f, 24, 22, 'dozy', '#8a5ad8'); }
    f.px(9, 33, ['ppp', 'ppp'], { p: 'pinkk:4' }); f.px(33, 33, ['ppp', 'ppp'], { p: 'pinkk:4' });
    // the leaf she never stops eating
    // frame 1: ¡ñam! two bites gone, cheeks full, eyes blissfully shut
    f.poly(p ? [[19, 38], [16, 41], [13, 38], [9, 41], [5, 47], [4, 55], [11, 54], [18, 50], [20, 47], [16, 46], [16, 43], [20, 42]] : [[21, 35], [16, 36], [9, 40], [5, 47], [4, 54], [11, 53], [18, 49], [20, 45], [17, 44], [20, 41]], { c: 'leaf', bevel: 4 }); f.line([p ? [16, 43] : [20, 38], [13, 45], [6, 52 + p]], 'leaf:1', { smooth: true }); f.line([[13, 44], [9, 44]], 'leaf:1').line([[12, 46], [13, 50]], 'leaf:1');
    f.px(17, 34, p ? ['.####.', '#oooo#', '#oooo#', '.####.'] : ['#....#', '.####.'], { '#': 'deep:1', o: 'pinkk:2' });
  },
  mariposa(f, v, p) {
    bug(f); const ax = 31.5;
    // embroidered papel picado: k folds the wings toward the body
    const wings = () => f.mirror(ax, (g, s) => {
      const k = p ? .82 : 1, X = x => ax + (x - ax) * k, W = pts => pts.map(([x, y]) => [X(x), y + (p ? (x - ax) * -.04 : 0)]);
      const flat = (q, c) => f.poly(W(q), { c, flat: 3, line: false }), spot = (x, y, rx, ry, c) => f.ell(X(x), W([[x, y]])[0][1], rx * k, ry, { c, flat: 3, line: false });
      // hind wing: long swallowtail
      f.poly(W([[34, 36], [46, 36], [55, 40], [57, 45], [54, 48], [54, 51], [50, 52], [50, 56], [47, 57], [46, 62], [42, 61], [42, 55], [37, 49]]), { c: 'violet', smooth: true, bevel: 5 });
      f.poly(W([[35, 37], [46, 38.5], [52, 42], [50, 46], [46, 50], [42, 51], [37, 46]]), { c: 'teal', smooth: true, line: false, bevel: 5 });
      flat([[45, 39.5], [49, 44], [45, 48.5], [41, 44]], 'paper'); flat([[45, 42], [47, 44], [45, 46], [43, 44]], 'pinkk'); flat([[38, 39], [40, 42], [38, 45], [36.5, 42]], 'sun');
      for (const [x, y] of [[53, 45], [50, 49], [46, 54]]) spot(x, y, 1.1, 1.1, 'paper');
      // fore wing: round paper scallops all along the edge
      const edge = [[47, 8], [52, 5.5], [57.5, 5.5], [58.5, 10.5], [57.5, 15.5], [56, 20.5], [53.5, 25], [50.5, 29.5], [46, 33]];
      f.blob([f.mPoly(f.constructor.smooth(W([[34, 33], [38, 21], [45, 9], [52, 5], [58, 5], [58, 11], [56, 20], [51, 29], [46, 33], [38, 36]]))), ...edge.map(([x, y]) => f.mEll(X(x), W([[x, y]])[0][1], 2.6 * k, 2.6))], { c: 'sun', bevel: 5 });
      f.poly(W([[36, 32], [40, 21], [46, 11.5], [52, 8.5], [55.5, 8.5], [55, 13], [52.5, 21], [48.5, 27.5], [43, 32]]), { c: 'pinkk', smooth: true, line: false, bevel: 6 });
      for (const [x, y] of edge) f.dot(X(x + .5), W([[x, y]])[0][1], 'paper');
      // eight-point flower, sprig and leaves
      for (const [x, y] of [[0, -3.4], [0, 3.4], [-3.4, 0], [3.4, 0]]) spot(49 + x, 16.5 + y, 1.9, 1.9, 'paper');
      for (const [x, y] of [[-3, -3], [3, -3], [-3, 3], [3, 3]]) f.dot(X(49 + x), W([[49 + x, 16.5 + y]])[0][1], 'sun');
      spot(49, 16.5, 1.6, 1.6, 'violet');
      flat([[45, 23], [48, 26], [45, 29.5], [42, 26]], 'paper'); spot(45, 26, 1.2, 1.2, 'teal'); spot(52.5, 10.5, 1.4, 1.4, 'sun');
    });
    const feelers = (y) => f.mirror(ax, () => { f.limb([[34, y + 8, 1.3], [35, y + 3, 1.2], [38, y, 1.2], [41, y + 1 + p, 1.2]], { c: 'deep' }); f.ell(41, y + 2 + p, 2.2, 2.2, { c: 'pinkk' }); });
    if (v === 'back') {
      feelers(4); f.ell(ax, 20, 9, 8, { c: 'leafy' }); wings();
      f.limb([[ax, 31, 4.6], [ax, 42, 4], [ax, 54, 2]], { c: 'leafy' }); for (const y of [39, 43, 47, 51]) f.line([[29, y], [ax, y + 1], [34, y]], 'sun:3');
      f.blob([f.mEll(28, 30, 4, 3.6), f.mEll(35, 30, 4, 3.6), f.mEll(ax, 31, 4.4, 4.4)], { c: 'paper' }); return;
    }
    wings();
    f.limb([[ax, 36, 4.2], [ax, 45, 4], [ax, 52, 2.6]], { c: 'leafy' }); for (const y of [42, 46, 50]) f.line([[28, y], [ax, y + 1], [35, y]], 'sun:3');
    // same red sneakers, now with a dainty cross-ankled point
    f.limb([[33, 50, 1.5], [29, 56, 1.4]], { c: 'deep' }); sneaker(f, 27, 58 - p); f.limb([[30, 50, 1.5], [35, 56, 1.4]], { c: 'deep' }); sneaker(f, 36, 59 - p);
    f.blob([f.mEll(26.5, 33, 4, 3.6), f.mEll(36.5, 33, 4, 3.6), f.mEll(ax, 34.5, 5, 4.2)], { c: 'paper' });
    feelers(3);
    f.ell(ax, 21, 11.5, 10, { c: 'leafy', bevel: 8 }); tint(f, f.mEll(30, 27, 8, 4.5), 'leafy', 'lime');
    // long-lashed, half-lidded: the sleepy caterpillar grew up glamorous
    f.mat('iris', '#8a5ad8'); const E = { '#': 'ink:0', W: '#ffffff', s: '#ffffff', i: 'iris:3', I: 'iris:4', k: 'deep:3' }; f.mat('ink', '#4a2030');
    const L = ['#.kkkk.', '.######', '##WW###', '.#WW###', '.#####i', '.#iiII#', '..#II#.'], R = ['.kkkk.#', '######.', '#WW####', '#WW###.', '#####i.', '#iiII#.', '.#II#..'];
    f.px(21, 16, L, E); f.px(34, 16, R, E);
    f.px(29, 25, ['#....#', '.####.'], { '#': 'deep:1' }); f.px(22, 25, ['ppp', '.pp'], { p: 'pinkk:4' }); f.px(37, 25, ['ppp', 'pp.'], { p: 'pinkk:4' });
  },
  // ───────────────────────── dogs
  perrito(f, v, p) {
    dog(f);
    if (v === 'back') {
      f.mirror(30, () => f.limb([[22, 52, 4.6], [21, 59, 3.4]], { c: 'coat' }));
      f.blob([f.mEll(30, 48, 14, 11)], { c: 'coat' }); tint(f, f.mEll(35, 44, 11, 8), 'coat', 'brown');
      f.poly([[18, 35], [42, 35], [34, 45], [29, 40], [24, 43]], { c: 'red', bevel: 4 });
      f.poly([[39, 24], [40, 11], [46, 9], [50, 15], [45, 18], [47, 28]], { c: 'brown' });
      f.ell(30, 28, 16, 12, { c: 'coat', bevel: 9 }); tint(f, f.mEll(41, 23, 11, 13), 'coat', 'brown');
      f.poly([[20, 18], [11, 18], [7, 28], [8, 37 - p], [14, 35 - p], [18, 26]], { c: 'brown' });
      f.limb([[37, 50, 3.4], [46, 49, 3.6], [53, 42 + p * 2, 3.4], [53 + p * 4, 34 + p * 2, 2.4]], { c: 'brown' }); f.ell(53 + p * 4, 34 + p * 2, 3, 3, { c: 'coat', line: false }); return;
    }
    // play-bow: bottom up, elbows down, tail going like mad
    f.limb([[51, 36, 3.4], [55 + p * 2, 28, 3], [52 + p * 6, 21 + p, 2]], { c: 'brown' }); f.ell(52 + p * 6, 21 + p, 2.8, 2.8, { c: 'coat', line: false });
    f.limb([[45, 44, 5], [44, 60, 3]], { c: 'coat', tone: -1 }); f.limb([[30, 52, 4], [29, 59, 3]], { c: 'coat', tone: -1 });
    f.limb([[47, 39, 9], [38, 44, 8.5], [28, 49, 8]], { c: 'coat' }); tint(f, f.mEll(45, 34, 11, 9), 'coat', 'brown');
    f.limb([[50, 42, 6.5], [54, 50, 3.6], [51, 59, 3]], { c: 'coat' }); tint(f, f.mEll(52, 38, 8, 7), 'coat', 'brown'); f.ell(50, 60, 4, 2.4, { c: 'coat', line: false });
    f.limb([[24, 52, 4.2], [18, 59, 3.4]], { c: 'coat' }); f.ell(15, 60, 5, 2.6, { c: 'coat', line: false }); f.px(12, 60, ['#.#'], { '#': 'coat:1' });
    f.poly([[12, 44], [36, 42], [38, 47], [31, 49], [27, 57], [19, 50]], { c: 'red', bevel: 4 }); f.px(23, 50, ['w..w', '....', '.ww.'], { w: 'coat:4' });
    f.poly([[31, 26], [31, 12], [37, 9 - p], [43, 15 - p], [37, 18], [40, 30]], { c: 'brown' });
    f.ell(23, 34, 16.5, 12.5, { c: 'coat', bevel: 9 }); tint(f, f.mEll(34, 29, 10, 11), 'coat', 'brown');
    f.poly([[15, 24], [8, 22], [3, 29], [3, 39 + p], [9, 40 + p], [13, 31]], { c: 'brown' });
    f.ell(20, 39, 7.5, 5, { c: 'coat', tone: 1, line: false });
    gaze(f, 12, 28, 'baby', '#a8643a'); gaze(f, 26, 28, 'baby', '#a8643a');
    f.px(17, 35, ['.####.', '#hh###', '.####.', '..##..'], { '#': 'nose:1', h: 'nose:5' });
    f.px(14, 39, ['#....#....#', '.####.####.', '...tttt....', '...tTTt....', '....tt.....'].slice(0, p ? 5 : 4), { '#': 'nose:1', t: 'tongue:2', T: 'tongue' });
  },
  perro(f, v, p) {
    dog(f).mat('dark', '#6b4038');
    const plume = (pts, tip) => { f.poly(pts, { c: 'brown', smooth: true, bevel: 5 }); tint(f, f.mEll(...tip), 'brown', 'coat'); };
    if (v === 'back') {
      // scarf streams left over the shoulder, head up and away to the right
      f.mirror(41, (g, s) => { const q = s < 0 ? p : 0; f.poly([[28, 19], [27 - q, 3 + q], [39, 10]], { c: 'brown' }); });
      f.limb([[43, 42, 5], [46, 52, 3.4], [46, 60, 3]], { c: 'coat', tone: -1 });
      f.blob([f.mLimb([[40, 30, 8.5], [37, 39, 9.5], [30, 46, 11.5]])], { c: 'brown' });
      f.limb([[37, 48, 6.5], [40, 54, 4], [38, 59, 3]], { c: 'brown' }); f.limb([[22, 48, 6.5], [19, 54, 4], [20, 59, 3]], { c: 'brown' });
      f.ell(38.5, 59.8, 4.4, 2.1, { c: 'coat', line: false }); f.ell(19.5, 59.8, 4.4, 2.1, { c: 'coat', line: false });
      f.ell(41, 20, 13, 11, { c: 'brown', bevel: 9 }); tint(f, f.mLimb([[41, 8, 1.6], [41, 17, 1]]), 'brown', 'coat');
      f.limb([[33, 32, 3.4], [22, 30 - p, 4], [13, 24 + p, 3.8], [4, 27 - p * 2, 1]], { c: 'red', bevel: 3 }); f.limb([[32, 35, 3], [23, 37 + p, 3.2], [13, 34 - p, 1]], { c: 'red', bevel: 3, tone: -1 });
      f.limb([[30, 31, 3.4], [41, 33.5, 4], [52, 29, 3.4]], { c: 'red' });
      const q = p * 3; plume([[27, 47], [20, 45], [12, 46 - q], [7, 39 - q], [3, 45 - q], [5, 53 - q], [13, 57], [25, 54]], [5, 42 - q, 6, 7]);
      return;
    }
    const q = p * 2; plume([[46, 45], [51, 41], [54, 34 - q], [60, 28 - q], [62, 36 - q], [60, 46], [54, 52], [47, 52]], [61, 31 - q, 6, 7]);
    f.limb([[40, 46, 5], [42, 53, 3.2], [39, 60, 3]], { c: 'brown', tone: -1 }); f.limb([[28, 46, 4.4], [29, 60, 3.2]], { c: 'coat', tone: -1 });
    f.blob([f.mLimb([[24, 34, 9.5], [25, 42, 10], [35, 42, 7.5], [45, 42, 8]])], { c: 'brown', bevel: 9 });
    tint(f, f.mEll(42, 34, 13, 6), 'brown', 'dark');
    // haunch with a real hock
    f.blob([f.mEll(46, 45, 7.5, 7.5), f.mLimb([[47, 49, 4.6], [51, 54, 3.3], [48, 60, 3]])], { c: 'brown' }); f.ell(46.5, 59.8, 4.6, 2.1, { c: 'coat', line: false });
    f.limb([[18, 46, 5], [18, 58.5, 3.5]], { c: 'coat' }); f.ell(17, 59.8, 4.8, 2.1, { c: 'coat', line: false }); f.px(15, 60, ['#.#'], { '#': 'coat:1' });
    // proud shaggy bib
    f.poly([[13, 32], [32, 32], [34, 39], [31, 41], [30, 47], [26, 45], [22, 52], [18, 46], [14, 47], [13, 41], [10, 39]], { c: 'coat', bevel: 7 });
    f.limb([[33, 32, 3.6], [43, 29 + p, 4.4], [51, 23 - p, 4], [60, 23 + p * 2, 1.2]], { c: 'red', bevel: 3 }); f.limb([[33, 35, 3], [43, 36 - p, 3.4], [52, 33 + p, 1]], { c: 'red', bevel: 3, tone: -1 });
    f.limb([[12, 33, 3.2], [22, 36, 4.2], [34, 32, 3.6]], { c: 'red' });
    f.poly([[10, 18], [8 - p, 2 + p], [20, 9]], { c: 'brown' }); f.poly([[11.5, 14], [10.5 - p, 7 + p], [17, 10]], { c: 'tongue', flat: 2, line: false });
    f.poly([[25, 9], [37, 2], [36, 19]], { c: 'brown' }); f.poly([[28, 10], [34.5, 7], [34, 15]], { c: 'tongue', flat: 2, line: false });
    f.ell(22.5, 19.5, 14.5, 12, { c: 'brown', bevel: 9 });
    tint(f, f.mPoly([[17, 5], [22, 5], [23, 15], [31, 23], [34, 34], [8, 34], [9, 24], [16, 15]]), 'brown', 'coat');
    f.ell(17.5, 26.5, 9, 6, { c: 'coat', bevel: 5, line: false, tone: 1 });
    f.mat('amber', '#d07a34'); const E = { '#': '#2a1626:0', W: '#ffffff', s: '#ffffff', i: 'amber:3', I: 'amber:4', b: 'dark:1' };
    f.px(9, 14, ['.####.', '#WW###', '#WW###', '######', '#iiI#s', '.#II#s'], E); f.px(24, 14, ['.#####.', '#WW###s', '#WW###s', '######s', '#iiII#s', '.#II#s.'], E);
    f.px(26, 11, ['.ccc.', 'ccccc'], { c: 'coat:3' });
    f.px(12, 21, ['.######.', '#hh#####', '########', '.######.', '...##...'], { '#': 'nose:1', h: 'nose:5' });
    if (p) f.px(14, 28, ['.....', 'tttt.', 'tTTt.', '.tt..'], { t: 'tongue:2', T: 'tongue' });
    f.px(10, 26, ['.....#......', '#....#.....#', '.####.#####.'], { '#': 'nose:1' });
  },
  // ───────────────────────── the cheese thief
  raton(f, v, p) {
    f.mat('grey', '#a4a4bc').mat('pale', '#e8e4f0').mat('pink', '#f4a0ac').mat('mask', '#3a3154').mat('cheese', '#ffce3a').mat('shirt', '#f4f2fa');
    const jersey = (m) => { f.blob(m, { c: 'shirt' }); const M = f.last; for (let y = 38; y < 60; y += 5) tint(f, f.cut(M, f._mask((x, Y) => { const q = y + (x - 31) ** 2 / 90 * -1; return Y < q || Y > q + 1.9; })), 'shirt', 'mask'); };
    const ears = (cx, cy) => f.mirror(cx, (g, s) => { const q = s > 0 ? p : 0; f.ell(cx - 15, cy - q, 10, 10, { c: 'grey', bevel: 4 }); if (v === 'front') f.ell(cx - 14.5, cy + 1 - q, 6.4, 6.6, { c: 'pink', line: false }); });
    if (v === 'back') {
      f.limb([[34, 56, 2.2], [48, 60, 1.9], [57, 52, 1.7], [52, 42, 1.5], [58, 34 - p, 1]], { c: 'pink' });
      f.mirror(31, () => f.ell(23, 59, 5.5, 2.8, { c: 'pink' }));
      jersey([f.mEll(31, 48, 12, 11.5)]); ears(31, 17); f.ell(31, 28, 14.5, 12, { c: 'grey' });
      tint(f, f.mPoly([[14, 25], [48, 25], [48, 30], [14, 30]]), 'grey', 'mask'); f.poly([[31, 27], [36, 33], [34, 40 - p], [31, 34], [26, 39 + p], [27, 32]], { c: 'mask', bevel: 3 });
      f.limb([[19, 45, 3.4], [13, 40, 3]], { c: 'shirt' }); f.poly([[8, 33], [17, 30], [15, 43], [6, 41]], { c: 'cheese', bevel: 3 }); f.ell(13, 41, 3, 2.6, { c: 'grey' }); return;
    }
    f.limb([[38, 57, 2.2], [50, 60, 1.9], [58, 52, 1.7], [52, 43, 1.5], [57, 34 + p, 1]], { c: 'pink' });
    f.ell(39, 59, 6, 2.8, { c: 'pink' }); f.limb([[25, 54, 4], [21, 58 - p, 3]], { c: 'grey' }); f.ell(18, 59 - p, 6, 2.8, { c: 'pink' });
    jersey([f.mEll(33, 48, 11.5, 11)]);
    ears(27, 17);
    f.blob([f.mEll(27, 27, 15, 12), f.mEll(20, 32, 9, 7)], { c: 'grey', bevel: 10 }); tint(f, f.mEll(19, 35, 9, 5), 'grey', 'pale');
    tint(f, f.mPoly([[8, 22], [20, 21], [44, 20], [44, 28], [32, 32], [22, 28], [14, 31], [8, 28]]), 'grey', 'mask');
    f.poly([[40, 23], [49, 19 + p], [47, 24], [50, 28 - p], [40, 27]], { c: 'mask', bevel: 3 });
    // shifty eyes: checks the loot, then checks who is watching
    const E = { '#': '#2a1626:0', W: '#ffffff', w: '#ffffff', s: 'pale:2' };
    if (p) { f.px(11, 21, ['.wwwww.', 'www####', 'www#WW#', 'www#W##', 'sww####', '.sww##.'], E); f.px(25, 20, ['..wwwww.', '.wwww###', 'wwww#WW#', 'wwww#WW#', 'swww####', '.sww###.', '..swww..'], E); }
    else { f.px(11, 21, ['.wwwww.', '####www', '#WW#www', '#W##www', '####wws', '.##wws.'], E); f.px(25, 20, ['.wwwww..', '###wwww.', '#WW#wwww', '#WW#wwww', '####wwws', '.###wws.', '..wwws..'], E); }
    f.ell(11, 31, 3.6, 3, { c: 'pink', shine: true }); f.px(13, 35, ['........#', '#......#.', '.######..', '..wsw....', '..wsw....'], { '#': 'mask:1', w: 'pale:5', s: 'pale:1' });
    f.line([[24, 34], [31, 33]], 'mask:2').line([[24, 36], [31, 37]], 'mask:2');
    // the loot
    f.poly([[4, 49], [25, 41], [30, 46], [30, 55], [6, 57]], { c: 'cheese', bevel: 3 }); f.poly([[4, 49], [25, 41], [30, 46]], { c: 'cheese', flat: 5, line: false }); f.line([[5, 49], [30, 46]], 'cheese:1');
    f.ell(12, 53, 2, 2, { c: 'cheese', flat: 1, line: false }); f.ell(20, 51.5, 2.3, 2, { c: 'cheese', flat: 1, line: false }); f.px(25, 47, ['##', '##'], { '#': 'cheese:1' }); f.px(17, 45, ['##'], { '#': 'cheese:2' });
    f.limb([[40, 44, 3.6], [36, 52, 3.6], [29, 53, 3]], { c: 'shirt' }); tint(f, f.mLimb([[42, 49, 1.2], [34, 48, 1.2]]), 'shirt', 'mask'); f.ell(27, 53, 3.6, 2.8, { c: 'grey' }); f.ell(17, 57.5, 3.4, 2.5, { c: 'grey' });
  },
};

// everything is drawn standing one pixel low; lift it so the outer outline lands on y=62
export default Object.fromEntries(Object.entries(ART).map(([id, fn]) => [id, (f, v, p) => f.at(0, -1, () => fn(f, v, p))]));
