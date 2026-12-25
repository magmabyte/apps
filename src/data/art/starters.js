import { eye } from '../../core/forge.js';
// ---- local helpers
// painted eyes: K lash, D dark iris, C coloured glow, W white, L eyelid
const EYES = {
  s: ['.KKK.', 'KWDDK', 'WWDDW', 'WDDCW', 'WDCCW', '.WWW.'],
  m: ['.KKKK.', 'KDWWDK', 'WDWWDW', 'WDDDDW', 'WDCCDW', 'WWCCWW', '.WWWW.'],
  l: ['..KKKK..', '.KDDDDK.', 'KDWWDDDK', 'WDWWDDDW', 'WDWWDDDW', 'WDDDDDDW', 'WDDCCWDW', 'WWDCCCWW', '.WWCCWW.'],
};
function orb(f, x, y, size, glow, o = {}) {
  const m = { K: o.lash || '#2a1630', D: o.dark || '#33203f', C: glow, W: '#ffffff' }; let r = EYES[size];
  if (o.flip) r = r.map(q => [...q].reverse().join('')); f.px(x, y, r, m);
  // heavy lid: covers the top rows; lid = colour, cut = [inner, outer] rows
  if (o.lid) { const w = r[0].length, [a, b] = o.cut || [2, 2]; for (let i = 0; i < w; i++) { const h = Math.round(a + (b - a) * i / (w - 1)); for (let j = 0; j < h; j++) f.dot(x + i, y + j, o.lid); f.dot(x + i, y + h, m.K); } }
}
// tiny 3x5 alphabet for the letter-creatures
const LETTERS = { L: ['#..', '#..', '#..', '#..', '###'], U: ['#.#', '#.#', '#.#', '#.#', '###'], Z: ['###', '..#', '.#.', '#..', '###'], A: ['.#.', '#.#', '###', '#.#', '#.#'], M: ['#.#', '###', '###', '#.#', '#.#'], S: ['.##', '#..', '.#.', '..#', '##.'], O: ['###', '#.#', '#.#', '#.#', '###'], E: ['###', '#..', '##.', '#..', '###'], N: ['##.', '#.#', '#.#', '#.#', '#.#'], 'Ñ': ['###', '...', '##.', '#.#', '#.#'] };
// closed eye for blinks
const blink = (f, x, y, w, c = '#2a1630') => { for (let i = 0; i < w; i++) f.dot(x + i, y + (i === 0 || i === w - 1 ? 0 : 1), c); };
// pointed leaf / flame tongue from base a to tip b, fat = half width, bend = sideways curl
function tongue(a, b, fat, bend = 0, n = 10) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, l = [], r = [];
  for (let i = 0; i <= n; i++) { const t = i / n, w = fat * Math.sin(Math.PI * Math.pow(.18 + t * .82, .85)) * (t < 1 ? 1 : 0), c = bend * Math.sin(Math.PI * t * .5) * t; const x = a[0] + dx * t + nx * (Math.sin(Math.PI * t) * bend), y = a[1] + dy * t + ny * (Math.sin(Math.PI * t) * bend); l.push([x + nx * w, y + ny * w]); r.unshift([x - nx * w, y - ny * w]); }
  return [...l, ...r];
}

// Each creature: fn(f, view, pose)  view: 'front' | 'back'   pose: 0 idle, 1 second animation frame
export default {
  llamita(f, v, p) {
    f.mat('wool', '#fff0d4').mat('skin', '#e8a868').mat('fire', '#ff7a2a').mat('hot', '#ffd23c').mat('hoof', '#6a4030').mat('blush', '#ff9a8a');
    if (v === 'back') {
      // tail flame
      f.limb([[46, 46, 5], [53, 40, 4], [54, 31, 1.5]], { c: 'fire' }); f.limb([[47, 45, 2.5], [51, 40, 2], [52, 36, .8]], { c: 'hot', line: false, flat: 4 });
      f.mirror(30, () => { f.limb([[20, 52, 4.4], [20, 58, 3.6]], { c: 'skin' }); f.ell(20, 60, 3.8, 2, { c: 'hoof' }); });
      f.blob([f.mEll(30, 47, 17, 12), f.mEll(18, 43, 7, 7), f.mEll(42, 43, 7, 7), f.mEll(30, 40, 10, 8)], { c: 'wool', bevel: 9 });
      f.line([[20, 50], [23, 52], [26, 50]], 'wool:2').line([[35, 51], [38, 53], [41, 51]], 'wool:2').line([[13, 44], [15, 46], [18, 45]], 'wool:2');
      f.limb([[29, 40, 8], [28, 34, 7.5]], { c: 'wool', bevel: 7 }); f.line([[27, 45], [29, 46], [31, 44]], 'wool:2'); f.oy += 10;
      f.mirror(28, () => f.limb([[21, 16, 3], [17, 7, 1.6]], { c: 'skin' }));
      f.blob([f.mEll(28, 21, 11, 9), f.mEll(20, 17, 4, 4), f.mEll(36, 17, 4, 4)], { c: 'wool', bevel: 7 });
      f.poly([[20, 16], [22, 7 - p], [26, 11], [29, 2 + p], [32, 10], [36, 6 - p], [36, 16], [28, 19]], { c: 'fire', smooth: true });
      f.poly([[24, 15], [26, 11], [29, 7 + p], [31, 12], [33, 15], [28, 17]], { c: 'hot', smooth: true, line: false, flat: 4 });
      f.oy -= 10; return;
    }
    f.limb([[48, 45, 5], [55, 38, 4], [55, 28 + p, 1.5]], { c: 'fire' }); f.limb([[49, 44, 2.5], [53, 38, 2], [54, 33 + p, .8]], { c: 'hot', line: false, flat: 4 });
    for (const [x, y] of [[42, 54], [29, 54]]) { f.limb([[x, y - 6, 4], [x, y + 3, 3.4]], { c: 'skin', tone: -1 }); f.ell(x, y + 5, 3.6, 2, { c: 'hoof' }); }
    f.blob([f.mEll(37, 45, 14, 10), f.mEll(48, 42, 6, 6), f.mEll(28, 42, 6, 6), f.mEll(37, 38, 9, 6)], { c: 'wool', bevel: 8 });
    f.line([[36, 47], [38, 49], [41, 48]], 'wool:2').line([[44, 42], [46, 44], [49, 43]], 'wool:2');
    for (const [x, y] of [[47, 55], [25, 55]]) { f.limb([[x, y - 6, 4.4], [x, y + 3, 3.6]], { c: 'skin' }); f.ell(x, y + 5, 3.8, 2.2, { c: 'hoof' }); }
    f.limb([[27, 41, 8], [25, 36, 7.5]], { c: 'wool', bevel: 7 });
    f.line([[25, 46], [27, 47], [30, 45]], 'wool:2'); f.oy += 10;
    f.mirror(24, (g, s) => { f.limb([[34, 16, 3], [39, 6 + (s > 0 ? p : 0), 1.6]], { c: 'skin' }); f.line([[35, 14], [38, 8]], 'blush:3'); });
    f.blob([f.mEll(24, 22, 13, 11), f.mEll(14, 17, 4, 4), f.mEll(34, 17, 4, 4)], { c: 'wool', bevel: 9 });
    f.ell(22, 25, 10, 8.5, { c: 'skin', line: false }); f.ell(20, 29, 5.5, 4, { c: 'skin', tone: 1, line: false, shine: true });
    f.px(18, 27, ['#..#'], { '#': 'hoof:1' }); f.line(p ? [[18, 30], [20, 32], [22, 30]] : [[18, 30], [19, 31], [21, 31], [22, 30]], 'hoof:1');
    eye(f, 16, 22, { r: 2, iris: '#3a1c30', look: 0 }); eye(f, 28, 22, { r: 2, iris: '#3a1c30', look: 0 });
    f.px(12, 26, ['##'], { '#': 'blush' }); f.px(29, 26, ['##'], { '#': 'blush' });
    f.poly([[15, 14], [16, 6 + p], [21, 9], [25, 1 - p + 1], [29, 8], [34, 4 + p], [33, 14], [24, 18]], { c: 'fire', smooth: true });
    f.poly([[19, 13], [21, 10], [25, 6], [28, 11], [30, 13], [24, 16]], { c: 'hot', smooth: true, line: false, flat: 4 }); f.oy -= 10;
  },
  llama(f, v, p) {
    f.mat('wool', '#fff0d4').mat('skin', '#e8a868').mat('fire', '#ff7a2a').mat('hot', '#ffd23c').mat('hoof', '#6a4030').mat('blush', '#ff9a8a').mat('red', '#d8344a').mat('teal', '#1fa89a');
    const cloth = (x, y, w, h) => { f.poly([[x, y], [x + w, y - 1], [x + w + 1, y + h], [x - 1, y + h]], { c: 'red', bevel: 4 }); f.inside(() => { f.line([[x - 2, y + h - 2], [x + w + 2, y + h - 2]], 'hot'); for (let i = -1; i <= w + 1; i++) { const z = Math.abs(((i + 40) % 6) - 3); f.dot(x + i, y + h - 5 - z, 'hot'); f.dot(x + i, y + h - 4 - z, 'teal:4'); } }); for (let i = 0; i <= w; i += 2) f.dot(x + i, y + h + 1, 'hot:3'); };
    if (v === 'back') {
      f.poly(tongue([45, 44], [59, 24 + p], 5, 5), { c: 'fire' }); f.poly(tongue([48, 41], [57, 29 + p], 2.4, 3), { c: 'hot', line: false, flat: 4 });
      for (const x of [18, 42]) { f.limb([[x, 48, 4], [x + 1, 57, 3]], { c: 'skin' }); f.ell(x + 1, 60, 3.8, 2.2, { c: 'hoof' }); }
      f.blob([f.mEll(30, 45, 16, 9.5), f.mEll(17, 43, 6, 6), f.mEll(43, 43, 6, 6)], { c: 'wool', bevel: 8 });
      cloth(18, 37, 22, 14);
      f.limb([[32, 38, 9.5], [33, 30, 8.5], [33, 22, 8]], { c: 'wool' });
      f.oy += 6; f.poly(tongue([25, 13], [18, 3], 3, -1), { c: 'skin' }); f.poly(tongue([41, 13], [48, 3], 3, 1), { c: 'skin' });
      f.blob([f.mEll(33, 17, 11, 7.5), f.mEll(24, 17, 4, 4), f.mEll(42, 17, 4, 4)], { c: 'wool', bevel: 7 });
      f.poly([[26, 14], [24, 5], [29, 8], [33, 1 + p], [37, 8], [42, 5], [40, 14], [44, 21], [39, 22], [41, 30], [37, 31], [36, 38], [33, 44], [30, 38], [29, 31], [25, 30], [27, 22], [22, 21]], { c: 'fire' });
      f.poly([[29, 14], [33, 6], [37, 14], [38, 20], [36, 28], [33, 38], [30, 28], [28, 20]], { c: 'hot', line: false, flat: 3 }); f.poly([[31, 15], [33, 10], [35, 15], [35, 21], [33, 30], [31, 21]], { c: 'hot', line: false, flat: 5 }); f.oy -= 6;
      return;
    }
    // tail
    f.poly(tongue([47, 40], [58, 24 + p], 5, 5), { c: 'fire' }); f.poly(tongue([50, 37], [56, 29 + p], 2.4, 3), { c: 'hot', line: false, flat: 4 });
    // far legs
    f.limb([[44, 45, 4], [43, 52, 2.8], [44, 58, 2.6]], { c: 'skin', tone: -1 }); f.ell(43, 60, 3.4, 2, { c: 'hoof' });
    f.limb([[27, 45, 4], [21, 50, 2.8], [23, 56, 2.4]], { c: 'skin', tone: -1 }); f.ell(22.5, 58, 3.2, 2, { c: 'hoof' });
    // near legs
    f.limb([[50, 45, 5], [51, 52, 3.2], [50, 58, 2.8]], { c: 'skin' }); f.ell(49.5, 60, 3.8, 2.2, { c: 'hoof' });
    f.limb([[33, 46, 4.6], [33, 53, 3.2], [33, 58, 2.8]], { c: 'skin' }); f.ell(32.5, 60, 3.8, 2.2, { c: 'hoof' });
    // mane behind the neck
    f.oy += 6; f.poly([[24, 12], [30, 1 + p], [32, 8], [39, 6 - p], [36, 14], [43, 15 + p], [38, 21], [44, 25], [38, 28], [42, 34], [34, 40], [26, 34]], { c: 'fire', smooth: true });
    f.poly([[27, 13], [30, 7], [33, 14], [36, 17], [34, 22], [38, 26], [34, 30], [35, 35], [28, 34]], { c: 'hot', smooth: true, line: false, flat: 4 }); f.oy -= 6;
    f.blob([f.mEll(40, 42, 13, 8), f.mEll(51, 41, 5.5, 6.5), f.mEll(30, 42, 7.5, 8)], { c: 'wool', bevel: 8 });
    cloth(36, 34, 12, 13);
    f.limb([[29, 41, 7.4], [26, 33, 5.4], [23, 23, 5]], { c: 'wool', bevel: 6 });
    f.blob([f.mEll(28, 42, 8, 6.5), f.mEll(23, 40, 3.5, 3.5), f.mEll(33, 41, 3.5, 3.5)], { c: 'wool', bevel: 6 });
    f.line([[24, 43], [26, 45], [29, 44]], 'wool:2').line([[29, 39], [31, 40], [33, 38]], 'wool:2');
    // ears, head
    f.oy += 6;
    f.poly(tongue([27, 12], [34, 1], 2.8, 1.5), { c: 'skin' }); f.line([[29, 9], [32, 4]], 'blush:3');
    f.poly(tongue([17, 11], [13, 1 + p], 2.8, -1.5), { c: 'skin' }); f.line([[16, 8], [14, 4]], 'blush:3');
    f.blob([f.mEll(22, 15, 9, 8), f.mEll(29, 15, 4, 4), f.mEll(28, 20, 3.5, 3.5)], { c: 'wool', bevel: 7 });
    f.blob([f.mEll(19, 17, 8.5, 6.8), f.mEll(13, 20, 6, 4.6)], { c: 'skin', line: false }); f.ell(12.5, 20.5, 5, 3.6, { c: 'skin', tone: 1, line: false, shine: true });
    f.dot(9, 19, 'hoof:1').dot(13, 19, 'hoof:1'); f.line([[9, 22], [12, 23], [16, 22], [18, 20]], 'hoof:1');
    if (p) { blink(f, 11, 15, 5); blink(f, 18, 15, 6); } else { orb(f, 11, 12, 's', '#ff8a2a', { lid: 'skin:4', cut: [0, 1] }); orb(f, 18, 11, 'm', '#ff8a2a', { lid: 'skin:3', cut: [2, 1] }); }
    f.px(22, 18, ['##'], { '#': 'blush' });
    f.poly([[15, 9], [12, 5], [17, 6], [20, 1 + p], [24, 5], [29, 2], [28, 9], [22, 10]], { c: 'fire', smooth: true });
    f.poly([[18, 8], [20, 5], [23, 7], [26, 6], [25, 9]], { c: 'hot', smooth: true, line: false, flat: 4 }); f.oy -= 6;
  },
  llamarada(f, v, p) {
    f.mat('wool', '#fff0d4').mat('skin', '#d98a4e').mat('fire', '#ff6a22').mat('hot', '#ffcf3a').mat('hoof', '#5a3030').mat('blush', '#ff9a8a').mat('red', '#d8344a').mat('gold', '#ffc23a');
    // a wildfire = tongues [base, tip, fat, bend]; red-orange body, gold inside, white heart
    const fire = T => { f.blob(T.map(([a, b, w, k]) => f.mPoly(tongue(a, b, w, k))), { c: 'fire', bevel: 6 }); const m = f.last; f.inside(() => { f.blob(T.map(([a, b, w, k]) => f.mPoly(tongue(a, [a[0] + (b[0] - a[0]) * .72, a[1] + (b[1] - a[1]) * .72], w * .66, k * .6))), { c: 'hot', flat: 3, line: false }); f.blob(T.map(([a, b, w, k]) => f.mPoly(tongue(a, [a[0] + (b[0] - a[0]) * .44, a[1] + (b[1] - a[1]) * .44], w * .4, k * .3))), { c: 'hot', flat: 5, line: false }); }, m); };
    const cuff = (x, y) => f.limb([[x - 3.6, y, 1.6], [x + 3.6, y, 1.6]], { c: 'gold' });
    if (v === 'back') {
      fire([[[42, 47], [61, 38 - p], 6, 3], [[42, 46], [60, 22 + p], 7, 5], [[40, 44], [53, 9 + p], 7, 4]]);
      for (const x of [17, 41]) { f.limb([[x, 48, 6], [x, 57, 3.8]], { c: 'skin' }); f.ell(x, 59.6, 4.8, 2.2, { c: 'hoof' }); cuff(x, 56); }
      f.blob([f.mEll(29, 46, 16, 10.5), f.mEll(16, 45, 6.5, 7), f.mEll(42, 45, 6.5, 7)], { c: 'wool', bevel: 9 });
      f.line([[11, 46], [13, 48], [16, 47]], 'wool:2').line([[43, 47], [45, 49], [48, 48]], 'wool:2').line([[17, 52], [19, 54], [22, 53]], 'wool:2');
      f.limb([[29, 42, 10], [29, 30, 8.5], [29, 18, 8]], { c: 'wool', bevel: 8 });
      f.poly(tongue([20, 16], [9, 5], 3.6, -1), { c: 'skin' }); f.poly(tongue([38, 16], [49, 5], 3.6, 1), { c: 'skin' });
      f.blob([f.mEll(29, 19, 13, 8.5), f.mEll(18, 19, 4.5, 4.5), f.mEll(40, 19, 4.5, 4.5)], { c: 'wool', bevel: 7 });
      // mane pours from the crown down the whole neck
      fire([[[29, 20], [15, 9 + p], 4.4, 2], [[29, 20], [43, 9 + p], 4.4, -2], [[29, 24], [22, 2 + p], 5, 0], [[29, 24], [37, 2 + p], 5, 0], [[29, 26], [29, 2], 6, 0], [[29, 22], [17, 34], 5, -3], [[29, 22], [41, 34], 5, 3], [[29, 28], [20, 45], 5, -2], [[29, 28], [38, 45], 5, 2], [[29, 16], [29, 55], 7, 0]]);
      return;
    }
    // tail, then the mane streaming off the neck
    fire([[[46, 48], [58, 43 - p], 5, 4], [[46, 47], [59, 29 + p], 6, 6]]);
    fire([[[28, 32], [58, 24 - p], 7, 3], [[27, 28], [58, 12 + p], 8, 4], [[26, 22], [50, 2 + p], 7, 4], [[26, 20], [38, 1 + p], 6, 2]]);
    f.limb([[42, 48, 5], [38, 54, 3.4], [40, 58, 3]], { c: 'skin', tone: -1 }); f.ell(39, 60, 4, 2.2, { c: 'hoof' });
    f.limb([[48, 46, 7], [51, 53, 4], [49, 58, 3.4]], { c: 'skin' }); f.ell(48.5, 59.6, 4.6, 2.2, { c: 'hoof' });
    f.limb([[26, 36, 4], [15, 35, 3.4], [11, 42 - p, 2.8]], { c: 'skin', tone: -1 }); f.ell(10.5, 45 - p, 3.4, 2.6, { c: 'hoof' });
    f.blob([f.mLimb([[46, 45, 9], [38, 40, 9.5], [30, 33, 9.5]]), f.mEll(50, 43, 6, 7), f.mEll(26, 38, 6, 5)], { c: 'wool', bevel: 9 });
    f.line([[40, 41], [42, 43], [45, 42]], 'wool:2').line([[47, 46], [49, 48], [52, 46]], 'wool:2').line([[36, 47], [38, 49], [41, 48]], 'wool:2');
    f.limb([[33, 42, 5.4], [23, 46, 4], [22, 53, 3.2]], { c: 'skin' }); f.ell(21, 55.5, 4, 2.8, { c: 'hoof' });
    cuff(22.5, 52); cuff(49.5, 56); f.limb([[8.5, 41 - p, 1.5], [14, 42.5 - p, 1.5]], { c: 'gold' });
    f.limb([[30, 34, 8], [25, 25, 6.4], [22, 17, 6]], { c: 'wool', bevel: 6 });
    // sun medallion
    f.line([[18, 28], [22, 32], [29, 32], [34, 28]], 'red:3', { smooth: true }).line([[18, 29], [22, 33], [29, 33], [34, 29]], 'red:2', { smooth: true });
    { const P = []; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, r = i % 2 ? 4.4 : 7; P.push([25 + Math.cos(a) * r, 36 + Math.sin(a) * r]); } f.poly(P, { c: 'gold' }); f.ell(25, 36, 2.4, 2.4, { c: 'red', line: false, flat: 3 }); f.dot(24, 35, 'red:5'); }
    f.poly(tongue([29, 13], [42, 6 + p], 3.4, 1.5), { c: 'skin' }); f.line([[32, 11], [38, 8 + p]], 'blush:3');
    f.poly(tongue([14, 12], [4, 6 + p], 3.2, -1.5), { c: 'skin' }); f.line([[11, 10], [7, 8 + p]], 'blush:3');
    f.blob([f.mEll(21, 17, 11, 9), f.mEll(29, 18, 5, 5), f.mEll(27, 23, 4.5, 4.5)], { c: 'wool', bevel: 7 });
    f.blob([f.mEll(18, 19, 9.6, 7.6), f.mEll(11, 23, 7, 5.2)], { c: 'skin', line: false }); f.ell(10.5, 23.5, 5.8, 4, { c: 'skin', tone: 1, line: false, shine: true });
    f.dot(7, 22, 'hoof:1').dot(11, 22, 'hoof:1'); f.line([[7, 25], [11, 26], [15, 25], [18, 22]], 'hoof:1');
    orb(f, 9, 14, 'm', '#ff8a1e', { lid: 'skin:4', cut: [0, 2] }); orb(f, 18, 13, 'l', '#ff8a1e', { lid: 'skin:3', cut: [3, 1] });
    fire([[[21, 14], [9, 3 + p], 3.6, 1], [[22, 14], [32, 2 + p], 3.8, -1], [[21, 15], [20, 2], 5, 0]]);
  },
  gotita(f, v, p) {
    f.mat('water', '#4ab4f2').mat('pad', '#5cc04a').mat('pink', '#ff8ab0').mat('yolk', '#ffd84a').mat('blush', '#ff9ac0').mat('face', '#8fdcff');
    const b = p, front = v === 'front', T = (x, y) => [x, y + b];
    // the lily pad it rides on, notch towards the viewer
    f.ell(31, 56.6, 23, 5.4, { c: 'pad', bevel: 3 });
    f.inside(() => { for (const x of [2, 14, 24, 38, 60]) f.line([[31, 53], [x, 62]], 'pad:2'); f.poly(front ? [[36, 53], [55, 58], [47, 64]] : [[26, 53], [7, 58], [15, 64]], { c: 'pad', flat: 1, line: false }); });
    const body = () => {
      f.limb([[44, 43 + b, 3.4], [51, 38 - b * 2, 3.2]], { c: 'water' }); if (!front) f.limb([[18, 43 + b, 3.4], [11, 38 - b * 2, 3.2]], { c: 'water' });
      // one clean falling drop, tip curling over
      f.poly([T(39, 17), T(37, 22), T(39, 28), T(44, 35), T(48, 44), [46, 53], [38, 58.5], [24, 58.5], [16, 53], T(14, 44), T(18, 35), T(24, 28), T(29, 20), T(34, 17)], { c: 'water', smooth: true, shine: true, bevel: 12 });
    };
    body();
    f.inside(() => { f.poly([[17, 53], [24, 56.5], [31, 57.5], [39, 56], [46, 51], [49, 62], [13, 62]], { c: 'face', flat: 3, line: false, smooth: true }); });
    if (front) {
      if (p) { blink(f, 19, 45, 7); blink(f, 33, 45, 7); } else { orb(f, 18, 38, 'l', '#2f8af0', { dark: '#14265e', lash: '#16265a' }); orb(f, 32, 38, 'l', '#2f8af0', { dark: '#14265e', lash: '#16265a' }); }
      f.px(16, 48 + b, ['###', '###'], { '#': 'blush' }); f.px(38, 48 + b, ['####', '###.'], { '#': 'blush' });
      f.px(25, 47 + b, ['######', '#rrrr#', '.#rr#.', '..##..'], { '#': '#16265a', r: '#ff7a94' });
      f.limb([[14, 49 + b, 3.2], [7, 46 + b * 2, 3.2]], { c: 'water' });
    } else f.px(38, 49, ['..#', '.##', '##.'], { '#': 'water:4' });
    f.px(24, 30 + b, ['..##', '.##.', '##..', '#...'], { '#': '#ffffff' });
    // blossom tucked behind the ear it does not have
    const fx = front ? 42 : 20, fy = 29 + b; f.poly(front ? tongue([42, 30 + b], [53, 25 + b], 2.8, 0) : tongue([20, 30 + b], [9, 25 + b], 2.8, 0), { c: 'pad' });
    for (const [x, y] of [[-3, .2], [3, .2], [-1.8, -3], [1.8, -3], [0, 2.8]]) f.ell(fx + x, fy + y, 2.6, 2.5, { c: 'pink' }); f.px(fx - 1, fy - 1, ['##', '##'], { '#': 'yolk:4' });
  },
  gota(f, v, p) {
    f.mat('water', '#4ab4f2').mat('deep', '#2f6fd8').mat('pad', '#5cc04a').mat('pink', '#ff8ab0').mat('yolk', '#ffd84a').mat('wood', '#c07a40').mat('blush', '#ff9ac0').mat('foam', '#e6f6ff').mat('face', '#8fdcff');
    // folded lily umbrella carried like a lance: hook (hx,hy) -> point (tx,ty), side = way the hook curls
    const lance = (hx, hy, tx, ty, side) => {
      const dx = tx - hx, dy = ty - hy, L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; const q = (t, w) => [hx + dx * t + nx * w, hy + dy * t + ny * w];
      f.blob([f.mLimb([[hx, hy, 1.7], [tx, ty, 1.4]]), f.mLimb([[hx, hy, 1.7], [hx + side * 1.5, hy + 3, 1.6], [hx + side * 5, hy + 3, 1.6], [hx + side * 6, hy, 1.5]])], { c: 'wood' });
      f.poly([q(.34, 5), q(.42, 5.4), q(.68, 3.6), q(.96, .9), q(.96, -.9), q(.68, -3.6), q(.42, -5.4), q(.34, -5), q(.39, -2.6), q(.33, 0), q(.39, 2.6)], { c: 'pad' }); f.line([q(.42, 1.6), q(.9, .3)], 'pad:1').line([q(.42, -2.4), q(.85, -.9)], 'pad:4');
      const [cx, cy] = q(.56, 0).map(Math.round); for (let i = 0; i < 5; i++) { const a = i * Math.PI * .4 - Math.PI / 2; f.ell(cx + Math.cos(a) * 2.9, cy + Math.sin(a) * 2.9, 2.2, 2.2, { c: 'pink' }); } f.px(cx - 1, cy - 1, ['##', '##'], { '#': 'yolk:4' });
    };
    const boot = (x, s) => f.blob([f.mEll(x, 59.6, 5.4, 2.6), f.mEll(x + s, 56, 3.8, 3.4)], { c: 'pad' });
    if (v === 'back') {
      f.limb([[27, 49, 4], [25, 56, 3.4]], { c: 'water' }); f.limb([[37, 49, 4], [39, 56, 3.4]], { c: 'water' }); boot(24, 0); boot(40, 0);
      f.poly([[31, 33], [40, 40], [42, 48], [38, 54], [25, 54], [21, 48], [23, 40]], { c: 'deep', smooth: true });
      f.limb([[23, 42, 3.4], [16, 46, 3.2]], { c: 'water' });
      lance(50, 56, 57, 11, 1); f.limb([[40, 42, 3.4], [50, 45, 3.2]], { c: 'water' }); f.ell(51, 44, 3.6, 3.4, { c: 'water', tone: .4 });
      f.poly([[23, 6 + p], [28, 10], [36, 14], [44, 22], [44, 32], [37, 38.5], [25, 38.5], [18, 32], [17, 23], [21, 15], [23.5, 10]], { c: 'water', smooth: true, shine: true });
      f.px(23, 19, ['..##', '.##.', '##..', '##..', '#...'], { '#': '#ffffff' }); f.px(37, 31, ['..#', '.##', '##.'], { '#': 'water:4' });
      // cape-scarf falls towards us
      f.poly(tongue([30, 39], [10, 56 - p * 2], 5, 4), { c: 'foam' }); f.poly(tongue([31, 40], [22, 60 - p], 4.4, 3), { c: 'foam' });
      f.limb([[20, 37, 2.8], [31, 41, 3.4], [42, 37, 2.8]], { c: 'foam' });
      return;
    }
    // scarf snapping in the wind
    f.poly(tongue([40, 38], [61, 26 + p * 3], 5, 5), { c: 'foam' }); f.poly(tongue([41, 41], [60, 45 - p * 3], 4.4, -4), { c: 'foam', tone: -.8 });
    f.limb([[43, 42, 3.4], [51, 48, 3.2], [45, 51, 3]], { c: 'water', tone: -.5 });
    f.limb([[40, 49, 4], [44, 56, 3.4]], { c: 'water', tone: -.4 }); f.limb([[29, 49, 4], [26, 56, 3.4]], { c: 'water' }); boot(45, 1); boot(25, 1);
    f.poly([[35, 33], [43, 40], [45, 48], [41, 54], [28, 54], [24, 48], [26, 40]], { c: 'deep', smooth: true });
    f.line([[34, 43], [34, 53]], 'deep:1'); f.px(30, 45, ['##', '##', '..', '##', '##'], { '#': 'yolk:4' });
    f.poly([[45, 6 + p], [44.5, 11], [48, 16], [52, 25], [49, 33], [41, 38.5], [30, 38.5], [22, 33], [19, 25], [25, 17], [37, 11]], { c: 'water', smooth: true, shine: true });
    f.px(28, 15, ['...##', '..##.', '.##..', '.#...'], { '#': '#ffffff' });
    if (p) { blink(f, 22, 26, 7); blink(f, 35, 26, 7); } else { orb(f, 21, 20, 'l', '#2f8af0', { dark: '#14265e', lash: '#16265a', lid: 'water:3', cut: [0, 2] }); orb(f, 35, 20, 'l', '#2f8af0', { dark: '#14265e', lash: '#16265a', lid: 'water:3', cut: [2, 0] }); }
    f.px(20, 30, ['###', '.##'], { '#': 'blush' }); f.px(42, 30, ['####', '###.'], { '#': 'blush' });
    f.px(27, 30, ['.......#', '#.....#.', '.#####..'], { '#': '#16265a' });
    f.limb([[25, 37, 2.8], [35, 41, 3.6], [46, 37, 2.8]], { c: 'foam' });
    lance(14, 56, 7, 11, -1); f.limb([[27, 42, 3.4], [15, 45, 3.2]], { c: 'water' }); f.ell(13, 44.5, 3.7, 3.5, { c: 'water', tone: .4 });
  },
  aguacero(f, v, p) {
    f.mat('water', '#4ab4f2').mat('deep', '#2f6fd8').mat('cloud', '#dfe6f6').mat('pad', '#5cc04a').mat('pink', '#ff8ab0').mat('yolk', '#ffd84a').mat('wood', '#b8743c').mat('foam', '#dff4ff');
    const feet = xs => { for (const x of xs) { f.limb([[x, 50, 6], [x, 57, 5]], { c: 'deep' }); f.blob([f.mEll(x, 60, 6.5, 2.8), f.mEll(x - 3, 58.5, 3, 2.5), f.mEll(x + 3, 58.5, 3, 2.5)], { c: 'foam' }); } };
    const shield = (cx, cy, r) => {
      const P = []; for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4, b = (i + 1) * Math.PI / 4; P.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r], [cx + Math.cos(b) * r * .86, cy + Math.sin(b) * r * .86]); }
      f.poly(P, { c: 'pad', bevel: 9 }); f.inside(() => { for (let i = 0; i < 8; i++) { const a = (i + .5) * Math.PI / 4; f.line([[cx, cy], [cx + Math.cos(a) * r, cy + Math.sin(a) * r]], 'pad:1'); } });
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3 + .5; f.ell(cx + Math.cos(a) * 4.2, cy + Math.sin(a) * 4.2, 3.2, 3.2, { c: 'pink' }); } f.ell(cx, cy, 2.4, 2.4, { c: 'yolk', line: false, flat: 4 });
    };
    const shoulders = () => f.blob([f.mEll(32, 31, 17, 8), f.mEll(12, 31, 8, 8), f.mEll(20, 26, 8, 7), f.mEll(44, 26, 8, 7), f.mEll(52, 31, 8.5, 8), f.mEll(6, 35, 4.5, 4.5), f.mEll(57, 36, 4.5, 4.5)], { c: 'cloud', bevel: 6 });
    if (v === 'back') {
      f.limb([[52, 36, 6], [56, 48, 5]], { c: 'water' }); shield(52, 47, 11); feet([21, 41]);
      f.poly([[20, 32], [44, 32], [50, 46], [44, 55], [31, 57], [18, 55], [13, 46]], { c: 'water', smooth: true, shine: true });
      f.limb([[11, 36, 6], [7, 47, 5]], { c: 'water' }); f.ell(7, 50, 5.4, 5, { c: 'water', tone: .4 });
      f.poly([[36, 1 + p], [38, 7], [43, 14], [45, 22], [41, 30], [32, 33], [23, 30], [19, 22], [22, 14], [29, 7]], { c: 'water', smooth: true, shine: true }); f.px(25, 14, ['..##', '.##.', '##..', '#...'], { '#': '#ffffff' });
      shoulders(); f.line([[16, 32], [20, 34], [25, 32]], 'cloud:2').line([[36, 33], [40, 35], [45, 32]], 'cloud:2').line([[26, 29], [29, 30], [32, 28]], 'cloud:2');
      return;
    }
    feet([23, 43]);
    f.limb([[53, 34, 6], [57, 44, 5]], { c: 'water' });
    f.poly([[20, 32], [45, 32], [52, 46], [46, 55], [33, 57], [20, 55], [14, 46]], { c: 'water', smooth: true });
    f.ell(56, 48, 5.4, 5, { c: 'water', tone: .4 }); f.line([[54, 49], [54, 51]], 'water:1').line([[57, 49], [57, 51]], 'water:1');
    f.poly([[37, 1 + p], [39, 7], [45, 14], [47, 22], [42, 31], [33, 33], [24, 31], [19, 22], [22, 14], [30, 7]], { c: 'water', smooth: true, shine: true }); f.px(27, 9, ['...##', '..##.', '.##..'], { '#': '#ffffff' });
    shoulders(); f.line([[46, 30], [49, 32], [53, 30]], 'cloud:2').line([[9, 31], [12, 33], [15, 31]], 'cloud:2');
    // face in front of the cloud collar
    f.ell(32, 22, 12, 10, { c: 'water', line: false, tone: .3 });
    // rain beard
    f.poly([[20, 24], [26, 27], [32, 26], [38, 27], [45, 24], [45, 34], [42, 40 + p], [40, 38], [38, 47 - p], [35, 43], [32, 52 + p], [29, 43], [26, 46 - p], [24, 38], [21, 39 + p], [19, 32]], { c: 'foam', bevel: 5 });
    f.inside(() => { for (const [x, a, b] of [[22, 28, 36], [25, 30, 42], [28, 31, 41], [31, 33, 48], [34, 31, 42], [37, 30, 43], [40, 29, 37], [43, 27, 34]]) f.line([[x, a], [x, b]], x % 2 ? 'water:4' : 'water:3'); });
    f.poly([[24, 27], [28, 25], [32, 26.5], [36, 25], [41, 27], [37, 30], [32, 28.5], [27, 30]], { c: 'foam', smooth: true });
    if (p) { blink(f, 23, 22, 6); blink(f, 35, 22, 6); } else { orb(f, 23, 17, 'm', '#2f8af0', { dark: '#14265e', lash: '#16265a' }); orb(f, 35, 17, 'm', '#2f8af0', { dark: '#14265e', lash: '#16265a' }); }
    f.poly([[20, 14], [25, 12], [30, 16], [29, 18], [24, 17], [20, 18]], { c: 'cloud', smooth: true }); f.poly([[44, 14], [39, 12], [34, 16], [35, 18], [40, 17], [44, 18]], { c: 'cloud', smooth: true });
    f.limb([[9, 37, 5.5], [12, 46, 5]], { c: 'water' }); shield(14, 47, 13);
  },
  hojita(f, v, p) {
    f.mat('fur', '#8fd454').mat('cream', '#fff2c8').mat('leaf', '#3fa548').mat('vein', '#c8f08a').mat('paw', '#8a5a34').mat('blush', '#ff9a8a');
    const leaf = (a, b, w, bend) => { f.poly(tongue(a, b, w, bend), { c: 'leaf', bevel: 5 }); f.inside(() => { const n = 8, P = []; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; for (let i = 0; i <= n; i++) { const t = i / n; P.push([a[0] + dx * t + nx * Math.sin(Math.PI * t) * bend, a[1] + dy * t + ny * Math.sin(Math.PI * t) * bend]); } f.line(P, 'vein'); if (w > 5) for (const i of [2, 4, 6]) for (const s of [1, -1]) f.line([P[i], [P[i][0] + dx / L * w * .7 + nx * s * w * .8, P[i][1] + dy / L * w * .7 + ny * s * w * .8]], 'leaf:4'); }); };
    if (v === 'back') {
      f.ell(21, 59, 4.6, 2.8, { c: 'paw' }); f.ell(37, 59, 4.6, 2.8, { c: 'paw' });
      f.ell(29, 50, 12.5, 10, { c: 'fur' });
      leaf([21, 27], [10, 13 + p], 5, -2); leaf([39, 27], [50, 13 + p], 5, 2);
      f.ell(30, 34, 15, 12.5, { c: 'fur' }); f.px(27, 25, ['#..#', '.##.'], { '#': 'fur:4' });
      leaf([33, 57], [54 - p, 25], 10.5, 6);
      return;
    }
    leaf([39, 55], [57 - p, 20], 11, 5);
    f.ell(39, 59, 4.6, 2.8, { c: 'paw' }); f.ell(35, 51, 11.5, 9.5, { c: 'fur' });
    f.ell(28, 53, 7, 6.5, { c: 'cream', line: false }); f.limb([[24, 51, 2.8], [24, 58, 2.6]], { c: 'fur' }); f.limb([[32, 52, 2.8], [32, 58, 2.6]], { c: 'fur' });
    f.ell(23, 60, 3.4, 2, { c: 'paw' }); f.ell(31.5, 60, 3.4, 2, { c: 'paw' });
    leaf([35, 27], [47, 12 + p], 5.4, 2); leaf([18, 27], [8, 13 + p], 5, -2);
    f.poly([[27, 23], [37, 26], [42, 35], [38, 44], [27, 48], [16, 45], [11, 37], [16, 27]], { c: 'fur', smooth: true });
    f.ell(20, 43, 7, 4.4, { c: 'cream', line: false }); f.ell(29, 43, 7, 4.4, { c: 'cream', line: false }); f.ell(24, 41, 4, 4, { c: 'cream', line: false });
    if (p) { blink(f, 15, 37, 6); blink(f, 29, 37, 6); } else { orb(f, 15, 33, 'm', '#e08a2a', { dark: '#3a2030' }); orb(f, 29, 33, 'm', '#e08a2a', { dark: '#3a2030' }); }
    f.px(22, 40, ['###', '.#.'], { '#': 'paw:1' }); f.px(21, 43, ['#...#', '.###.'], { '#': 'paw:1' });
    f.px(14, 41, ['###', '###'], { '#': 'blush' }); f.px(33, 41, ['###', '###'], { '#': 'blush' });
    // sprout
    f.line([[26, 24], [25, 20]], 'leaf:1'); f.poly(tongue([25, 21], [19, 17 + p], 2, 0), { c: 'leaf', tone: 1 }); f.poly(tongue([26, 21], [31, 16 + p], 2, 0), { c: 'leaf', tone: 1 });
  },
  hoja(f, v, p) {
    f.mat('fur', '#8fd454').mat('cream', '#fff2c8').mat('leaf', '#3fa548').mat('vein', '#c8f08a').mat('paw', '#8a5a34').mat('fall', '#f07a2a').mat('gold', '#ffc83a').mat('blush', '#ff9a8a');
    // leaf with midrib; tip = fraction from which it turns autumn-coloured
    const leaf = (a, b, w, bend, o = {}) => { f.poly(tongue(a, b, w, bend), { c: o.c || 'leaf', bevel: 5 }); const m = f.last; f.inside(() => { const n = 10, P = []; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L; if (o.tip) { const q = a.map((_, i) => a[i] + (b[i] - a[i]) * (o.tip + .5)); f.ell(q[0], q[1], L * .5, L * .5, { c: 'fall', line: false, bevel: 4 }); } for (let i = 0; i <= n; i++) { const t = i / n; P.push([a[0] + dx * t + nx * Math.sin(Math.PI * t) * bend, a[1] + dy * t + ny * Math.sin(Math.PI * t) * bend]); } f.line(P, o.rib || 'vein'); if (w > 7) for (const i of [2, 4, 6]) for (const s of [1, -1]) f.line([P[i], [P[i][0] + dx / L * w * .7 + nx * s * w * .8, P[i][1] + dy / L * w * .7 + ny * s * w * .8]], 'leaf:4'); }, m); };
    const leg = (x, y, kx, x2, y2, tone = 0) => { f.limb([[x, y, 4], [kx, (y + y2) / 2, 2.8], [x2, y2, 2.4]], { c: 'fur', tone }); f.blob([f.mEll(x2 - (v === 'back' ? 0 : 1), y2 + 1.8, 3.6, 2.2), f.mLimb([[x2, y2 - 3, 2.9], [x2, y2 + 1, 2.9]])], { c: 'paw', tone }); };
    if (v === 'back') {
      leg(21, 48, 19, 20, 58); leg(39, 48, 41, 40, 58);
      f.blob([f.mEll(30, 46, 12.5, 9), f.mEll(33, 36, 9, 9)], { c: 'fur', bevel: 7 });
      f.oy += 6; leaf([26, 17], [15, 3 + p], 5.4, -1, { tip: .5 }); leaf([42, 17], [53, 3 + p], 5.4, 1, { tip: .5 });
      f.ell(34, 21, 12.5, 10, { c: 'fur' });
      // a cape of five broad leaves
      for (const [x, y] of [[20, 37], [48, 37], [26, 42], [42, 42], [34, 45]]) leaf([34, 25], [x, y], 5, 0, { rib: 'leaf:4' });
      f.poly(tongue([34, 13], [30, 4 + p], 2.6, 0), { c: 'gold' }); f.poly(tongue([35, 13], [39, 5 + p], 2.6, 0), { c: 'fall' }); f.oy -= 6;
      leaf([27, 54], [6 + p, 20], 10, -6, { tip: .7 });
      return;
    }
    leaf([44, 48], [54 - p, 12], 10, 4, { tip: .68 });
    leg(47, 45, 51, 50, 57, -.7); leg(30, 45, 28, 30, 56, -.7);
    f.blob([f.mLimb([[46, 43, 7.5], [36, 42, 7], [27, 39, 7.5]]), f.mEll(46, 44, 7, 7)], { c: 'fur', bevel: 7 });
    leg(43, 47, 46, 43, 58); leg(23, 45, 21, 20, 58);
    // ruff of five broad leaves, one clean row
    f.oy += 6;
    for (const [x, y] of [[41, 35], [10, 38], [35, 41], [16, 43], [26, 45]]) leaf([25, 25], [x, y], 5.2, 0, { rib: 'leaf:4' });
    leaf([32, 15], [47, 2 + p], 5.4, 2, { tip: .5 }); leaf([15, 15], [6, 2 + p], 5, -1.5, { tip: .5 });
    // head: broad brow, tapering fox cheeks
    f.poly([[23, 9], [32, 11], [38, 18], [39, 25], [33, 30], [23, 34], [13, 32], [7, 27], [8, 18], [14, 11]], { c: 'fur', smooth: true });
    f.inside(() => { f.poly([[4, 26], [11, 27], [18, 25.5], [25, 27.5], [33, 26], [41, 23], [41, 38], [4, 38]], { c: 'cream', smooth: true, line: false, bevel: 5 }); });
    f.ell(16, 28.5, 5.6, 3.8, { c: 'cream', tone: 1, line: false });
    f.px(12, 25, ['.###.', '.###.', '..#..'], { '#': 'paw:0' }); f.px(13, 29, ['#.#...#', '.#.###.'], { '#': 'paw:1' });
    if (p) { blink(f, 9, 22, 6); blink(f, 23, 22, 7); } else { orb(f, 9, 17, 'm', '#f08a2a', { dark: '#3a2030', lid: 'fur:4', cut: [0, 1] }); orb(f, 23, 16, 'l', '#f08a2a', { dark: '#3a2030', lid: 'fur:3', cut: [2, 0] }); }
    f.px(30, 27, ['###', '##.'], { '#': 'blush' });
    // autumn crest
    f.poly(tongue([22, 12], [15, 3 + p], 2.8, 1), { c: 'fall' }); f.poly(tongue([25, 12], [31, 4 + p], 2.8, -1), { c: 'fall' }); f.poly(tongue([23.5, 13], [23, 1 + p], 3, 0), { c: 'gold' }); f.oy -= 6;
  },
  hojarasca(f, v, p) {
    f.mat('fur', '#e8782e').mat('cream', '#fff2c8').mat('red', '#d63a34').mat('gold', '#ffc83a').mat('green', '#6fb84a').mat('paw', '#6e4030').mat('horn', '#9a643a').mat('blush', '#ff9a8a');
    const back = v === 'back';
    const leaf = (x, y, ang, len, w, c) => { const a = ang * Math.PI / 180, b = [x + Math.cos(a) * len, y + Math.sin(a) * len]; f.poly(tongue([x, y], b, w, 0), { c, bevel: 5 }); f.inside(() => f.line([[x, y], [x + Math.cos(a) * len * .8, y + Math.sin(a) * len * .8]], c + (c === 'gold' ? ':2' : ':4'))); };
    const leg = (x, y, kx, x2, y2, tone = 0) => { f.limb([[x, y, 5.4], [kx, (y + y2) / 2, 3.4], [x2, y2, 2.6]], { c: 'fur', tone }); f.blob([f.mLimb([[x2, y2 - 4, 2.7], [x2, y2, 2.7]]), f.mEll(x2 - (back ? 0 : 1), y2 + 1.4, 3.8, 2.2)], { c: 'paw', tone }); };
    // branch antlers, each carrying two last leaves
    const antler = (x, y, s) => { f.limb([[x, y, 2.3], [x + 5 * s, y - 5, 2], [x + 6 * s, y - 13, 1.4]], { c: 'horn' }); f.limb([[x + 5 * s, y - 5, 1.7], [x + 12 * s, y - 9, 1.3]], { c: 'horn' }); leaf(x + 6 * s, y - 9 + p, s > 0 ? -140 : -40, 7, 2.8, 'gold'); leaf(x + 9 * s, y - 7 + p, s > 0 ? 35 : 145, 6.5, 3, 'red'); };
    // the whirl: one curling plume, leaves lying along the wind like scales, ember red -> gold
    const plume = (pts, n, w) => { const L = []; for (let i = 0; i < n; i++) { const t = i / (n - 1) * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(t)), u = t - k, a = pts[k], b = pts[k + 1]; L.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI, i / (n - 1)]); } 
      for (const [x, y, d, t] of L.reverse()) { const c = t > .8 ? 'gold' : t > .5 ? 'gold' : t > .2 ? 'fur' : 'red', z = w * (1.05 - t * .25); leaf(x, y, d - 42 + p * 4, z, z * .36, c); leaf(x, y, d + 42 + p * 4, z, z * .36, c); leaf(x, y, d, z * 1.05, z * .36, c); } };
    if (back) {
      plume([[39, 52], [47, 45], [50, 34], [48, 22]], 4, 16);
      antler(26, 15, -1); antler(36, 15, 1);
      leg(17, 47, 15, 16, 58); leg(40, 47, 42, 41, 58);
      f.blob([f.mEll(28, 45, 15, 10.5), f.mEll(30, 34, 11, 10)], { c: 'fur', bevel: 9 });
      f.poly(tongue([23, 20], [10, 17 + p], 3.6, 0), { c: 'fur' }); f.poly(tongue([39, 20], [52, 17 + p], 3.6, 0), { c: 'fur' });
      f.ell(31, 20, 11, 9, { c: 'fur' });
      for (const [a, l, c] of [[150, 18, 'red'], [30, 18, 'red'], [122, 21, 'red'], [58, 21, 'red'], [90, 24, 'red'], [135, 13, 'gold'], [45, 13, 'gold'], [105, 15, 'gold'], [75, 15, 'gold']]) leaf(31, 25, a, l, 5, c);
      return;
    }
    plume([[42, 46], [49, 41], [51, 30], [47, 18]], 4, 16);
    leg(47, 45, 51, 50, 57, -.7); leg(31, 45, 29, 32, 56, -.7);
    f.blob([f.mLimb([[44, 42, 9.4], [36, 42, 8.8], [27, 38, 9.5]]), f.mEll(44, 44, 8, 8)], { c: 'fur', bevel: 9 });
    leg(41, 48, 45, 41, 58); leg(24, 45, 21, 21, 58);
    // mane: ember row under a golden row
    for (const [a, l] of [[12, 19], [158, 15], [42, 21], [128, 19], [98, 22], [70, 22]]) leaf(25, 27, a, l, 5.2, 'red');
    for (const [a, l] of [[25, 14], [140, 13], [55, 16], [112, 16], [84, 17]]) leaf(25, 27, a, l, 4.6, 'gold');
    antler(30, 15, 1); antler(16, 15, -1);
    f.poly(tongue([32, 19], [46, 17 + p], 3.8, 1), { c: 'fur' }); f.line([[35, 18], [42, 17 + p]], 'blush:3');
    f.poly(tongue([14, 19], [3, 18 + p], 3.2, -1), { c: 'fur' });
    f.poly([[22, 9], [30, 12], [36, 19], [36, 26], [31, 31], [23, 36], [14, 34], [8, 28], [9, 19], [15, 13]], { c: 'fur', smooth: true });
    f.inside(() => f.poly([[4, 28], [11, 28.5], [17, 27], [24, 29], [31, 27.5], [39, 24], [41, 40], [4, 40]], { c: 'cream', smooth: true, line: false, bevel: 5 }));
    f.inside(() => f.poly(tongue([21.5, 33], [22, 8], 3.4, 0), { c: 'cream', line: false, tone: .5 }));
    f.ell(16, 31, 5.6, 3.8, { c: 'cream', tone: 1, line: false });
    f.px(12, 27, ['.####', '.####', '..##.'], { '#': 'paw:0' }); f.px(12, 32, ['..#...#', '...###.'], { '#': 'paw:1' });
    if (p) { blink(f, 10, 24, 6); blink(f, 24, 24, 7); } else { orb(f, 10, 19, 'm', '#58b83a', { dark: '#3a2030', lid: 'fur:4', cut: [0, 1] }); orb(f, 24, 18, 'l', '#58b83a', { dark: '#3a2030', lid: 'fur:3', cut: [2, 1] }); }
  },
  silencio(f, v, p) {
    f.mat('shroud', '#d3d5e2').mat('wing', '#9da1b8').mat('dusk', '#767a96').mat('void', '#2b2942').mat('lamp', '#eef1ff').mat('fog', '#c3c7d8');
    const back = v === 'back', d = p; const G = LETTERS;
    // trailing fog, half-rubbed letters dissolving in it
    f.blob([f.mEll(31, 57, 14, 4.5), f.mEll(13, 58 - d, 6, 2.6), f.mEll(20, 55, 6, 4.5), f.mEll(49, 58 - d, 7, 2.6), f.mEll(42, 55, 6, 4.5), f.mEll(6, 60, 4, 1.4), f.mEll(56, 60, 4, 1.4)], { c: 'fog', bevel: 4 });
    f.mirror(31, (g, s) => {
      // antennae: long drooping feathers
      f.limb([[34, 10, 1.3], [41, 3.5, 1.3], [50, 3.5 + d, 1.2], [56, 9 + d, 1]], { c: 'dusk' });
      for (const [x, y] of [[41, 5], [44, 4], [47, 4], [50, 5 + d], [53, 7 + d]]) f.line([[x, y], [x + 1, y + 4]], 'dusk:2');
      // wings hang like a heavy cloak
      f.poly([[37, 44], [46, 46], [51, 57 - d], [47, 55], [44, 60 - d], [40, 55], [35, 58]], { c: 'dusk', bevel: 6 });
      f.poly([[34, 24], [39, 18], [45, 14 + d], [52, 12 + d], [57, 14 + d], [60, 19 + d], [60, 27], [58, 33], [60, 40 + d], [59, 47 + d], [55, 42], [54, 52 + d], [50, 46], [47, 55], [43, 47], [37, 50]], { c: 'wing', bevel: 7, tone: .35 });
      f.inside(() => { f.line([[39, 25], [46, 18], [55, 15 + d]], 'wing:2', { smooth: true }); f.line([[37, 36], [44, 40], [47, 52]], 'wing:2', { smooth: true }); f.line([[37, 32], [50, 37], [57, 43]], 'wing:2', { smooth: true }); });
      // dead-lamp eyespot
      f.ell(51, 25 + d, 5.6, 5.6, { c: 'shroud', flat: 4, line: false }); f.ell(51, 25 + d, 4.4, 4.4, { c: 'void', flat: 1, line: false }); f.ell(51.5, 26 + d, 2.6, 2.6, { c: 'dusk', flat: 2, line: false });
    });
    // letters being erased from the wings
    for (const [ch, x, y] of [['A', 4, 35], ['S', 9, 40], ['O', 14, 37], ['E', 55, 35], ['L', 51, 40], ['U', 46, 37]]) f.px(x, y, G[ch].map((r, j) => [...r].map((c, i) => (i === 0 && j > 3) || (i === 2 && j === 0) ? '.' : c).join('')), { '#': 'lamp:3' });
    for (const [ch, x, y] of [['L', 13, 54], ['N', 44, 55], ['U', 36, 56]]) f.px(x, y, G[ch].map((r, j) => [...r].map((c, i) => (i * 2 + j + x) % 3 === 0 ? '.' : c).join('')), { '#': 'fog:1' });
    // shroud body with long folds
    f.poly([[31, 18], [38, 26], [40, 38], [43, 51], [40, 56], [37, 52], [34, 59], [31, 54], [28, 59], [25, 52], [22, 56], [19, 51], [22, 38], [24, 26]], { c: 'shroud', bevel: 9 });
    f.line([[27, 34], [26, 44], [24, 51]], 'shroud:2', { smooth: true }).line([[35, 34], [36, 44], [38, 51]], 'shroud:2', { smooth: true }).line([[31, 38], [31, 52]], 'shroud:2');
    // moth ruff
    f.blob([f.mEll(31, 32, 11, 4.6), f.mEll(22, 30, 4, 4), f.mEll(40, 30, 4, 4), f.mEll(27, 35, 4, 3.5), f.mEll(35, 35, 4, 3.5)], { c: 'shroud', tone: .5, bevel: 4 });
    // hood
    f.poly([[31, 1 + d], [36, 6 + d], [43, 14], [45, 24], [41, 31], [31, 33], [21, 31], [17, 24], [19, 14], [26, 6 + d]], { c: 'shroud', smooth: true, bevel: 9 });
    if (back) { f.line([[31, 5], [31, 30]], 'shroud:2').line([[26, 12], [23, 27]], 'shroud:2').line([[36, 12], [39, 27]], 'shroud:2'); return; }
    f.poly([[31, 9], [38, 13], [41, 21], [38, 28], [31, 31], [24, 28], [21, 21], [24, 13]], { c: 'void', smooth: true, bevel: 5, tone: -.4 });
    f.mirror(31, () => { f.px(33, 16, ['..WW....', '.WKKWW..', 'WKKKKKW.', 'WKKKKKKW', 'WKKKKKKW', 'WKKDDKKW', 'WKDDDDKW', '.WKDDKW.', '..WWWW..'], { W: 'lamp:4', K: '#100e1c', D: p ? 'void:2' : 'dusk:2' }); });
    // a single pale tear
    f.px(37, 25 + d, ['#', '#', '#'], { '#': 'lamp:4' });
  },
  luz(f, v, p) {
    f.mat('silk', '#fff6dc').mat('gold', '#ffc93c').mat('amber', '#ff9d2e').mat('ink', '#b8642a').mat('glow', '#fff3a0').mat('blush', '#ff9a86').mat('brass', '#d8903a');
    const back = v === 'back', d = p, G = { ...LETTERS, V: ['#.#', '#.#', '#.#', '#.#', '.#.'] };
    f.mirror(31, () => {
      // lower wings: two long flame-tails, then the great written wings lifted high
      f.poly([[34, 38], [44, 38], [55, 44 - d], [57, 52 - d], [51, 52], [50, 60 - d], [43, 56], [35, 47]], { c: 'amber', smooth: true, bevel: 7 }); f.inside(() => f.poly([[35, 39], [44, 41], [51, 46], [49, 51], [43, 51], [35, 46]], { c: 'gold', flat: 4, smooth: true, line: false }));
      f.poly([[33, 32], [40, 19], [47, 9 + d], [56, 4 + d], [60.5, 10 + d], [59, 21], [60.5, 31], [54, 40], [43, 43], [35, 39]], { c: 'gold', smooth: true, bevel: 5 });
      f.inside(() => { f.poly([[34, 33], [41, 21], [48, 12 + d], [55, 7.5 + d], [57.5, 12 + d], [56, 21], [57.5, 30], [52, 37], [43, 40], [35, 37]], { c: 'silk', smooth: true, line: false, flat: 4 }); });
    });
    // written wings: LUZ on one, VOZ on the other
    for (const [ch, x, y] of [['L', 7, 12 + d], ['U', 9, 21], ['Z', 11, 30], ['V', 53, 12 + d], ['O', 51, 21], ['Z', 49, 30]]) f.px(x, y, G[ch], { '#': 'ink:3' });
    // tail of light
    f.poly([[24, 40], [38, 40], [40, 51], [36, 54], [34, 61 - d], [31, 57], [28, 61 - d], [26, 54], [22, 51]], { c: 'silk', bevel: 7 });
    // moth plumes, then rays crown the head
    f.mirror(31, () => f.limb([[36, 10, 1.3], [40, 5, 1.3], [45, 4 + d, 1.8]], { c: 'amber' }));
    { const P = []; for (let i = 0; i < 24; i++) { const a = -Math.PI / 2 + i * Math.PI / 12, r = i % 2 ? 14.5 : i % 4 ? 17.5 : 20.5; P.push([31 + Math.cos(a) * r, 22.5 + Math.sin(a) * r]); } f.poly(P, { c: 'gold', bevel: 4 }); }
    // lantern heart
    f.poly([[24, 38], [38, 38], [40, 44], [37, 52], [25, 52], [22, 44]], { c: 'brass', bevel: 3 }); f.poly([[25.5, 40], [36.5, 40], [38, 44], [35.5, 50], [26.5, 50], [24, 44]], { c: 'glow', flat: back ? 3 : 4, line: false });
    f.px(27, 41, ['...a....', '...aa...', '..aaa...', '.aaghaa.', '.aghhga.', '.aghhga.', '..aggaa.', '...aa...'], { a: 'amber:3', g: 'gold:3', h: '#ffffff' });
    f.blob([f.mEll(31, 35, 12, 4), f.mEll(21, 33, 4, 4), f.mEll(41, 33, 4, 4), f.mEll(27, 37, 4, 3), f.mEll(35, 37, 4, 3)], { c: 'silk', bevel: 4 });
    // open hood = halo of silk
    f.ell(31, 23, 15, 12.6, { c: 'silk', bevel: 9 });
    if (back) { f.line([[31, 12], [31, 33]], 'silk:2').line([[25, 14], [22, 30]], 'silk:2').line([[37, 14], [40, 30]], 'silk:2'); return; }
    f.ell(31, 24, 12.4, 9.8, { c: 'glow', flat: 3, line: false }); f.inside(() => f.ell(30, 21, 10, 8, { c: 'glow', flat: 4, line: false }));
    if (p) f.mirror(31, () => { for (const [x, y] of [[33, 24], [34, 23], [35, 22], [36, 22], [37, 22], [38, 23], [39, 24]]) f.dot(x, y, 'ink:0'); }); else { orb(f, 21, 18, 'l', '#ff9d2e', { dark: '#6a3018', lash: '#6a3018' }); orb(f, 34, 18, 'l', '#ff9d2e', { dark: '#6a3018', lash: '#6a3018' }); }
    f.px(20, 28, ['###'], { '#': 'blush' }); f.px(40, 28, ['###'], { '#': 'blush' }); f.px(28, 28, ['#######', '.#rrr#.', '..###..'], { '#': 'ink:0', r: '#ff7a6a' });
  },
  ene(f, v, p) {
    f.mat('body', '#f0467e').mat('side', '#a02a86').mat('gold', '#ffc62e').mat('beak', '#ff8a2a').mat('shoe', '#3f58c8').mat('blush', '#ffb0b8').mat('note', '#ffe9a0');
    const back = v === 'back';
    // the letter n itself
    const N = (dx, dy) => { const L = [[13, 21], [27, 21], [27, 24], [34, 20.5], [42, 20.5], [48, 24], [51, 31], [51, 57], [39, 57], [39, 41], [37, 38], [33, 38], [28, 41], [28, 57], [15, 57], [15, 29], [12, 29]]; return L.map(([x, y]) => [x + dx, y + dy]); };
    const bird = () => {
      const w = p ? 2 : 0;
      // the tilde: one thick golden wave
      f.poly(tongue([46, 11], [59, 3 + w], 3.4, 1), { c: 'gold', tone: -.6 }); f.poly(tongue([46, 12], [60, 9 + w], 3, 1), { c: 'gold', tone: -.3 });
      f.limb([[13, 12 - w / 2, 4.6], [21, 7 - w / 2, 5], [31, 11 - w / 2, 5], [41, 14 - w / 2, 4.2], [49, 9, 3]], { c: 'gold', shine: true });
      f.poly(p ? [[25, 11], [35, 12], [40, 19], [32, 18]] : [[25, 8], [31, 3], [40, 1.8], [37, 8], [32, 12]], { c: 'gold', smooth: true, tone: .5 });
    };
    const shoes = () => { for (const x of [21, 45]) f.blob([f.mEll(x, 59, 6.8, 3), f.mEll(x + 1.5, 57, 5, 3)], { c: 'shoe' }); };
    if (back) {
      f.flipped(31.5, () => { shoes(); f.poly(N(3, 1), { c: 'side', flat: 2 }); f.poly(N(0, 0), { c: 'body', bevel: 6 }); });
      f.limb([[13, 40, 2.4], [8, 36 + p, 2.2]], { c: 'body' }); f.ell(6, 34 + p, 4, 4, { c: 'body' }); f.limb([[50, 40, 2.4], [55, 34 - p, 2.2]], { c: 'body' }); f.ell(57, 32 - p, 4, 4, { c: 'body' });
      f.flipped(31.5, bird); return;
    }
    f.limb([[51, 38, 2.4], [56, 33 + p * 2, 2.2]], { c: 'body', tone: -.4 }); f.ell(57, 31 + p * 2, 4, 4, { c: 'body' });
    shoes(); f.poly(N(3, 1), { c: 'side', flat: 2 }); f.poly(N(0, 0), { c: 'body', bevel: 6 });
    f.limb([[14, 41, 2.4], [8, 44 - p, 2.2]], { c: 'body' }); f.ell(6, 45 - p, 4, 4, { c: 'body' });
    if (p) { blink(f, 20, 29, 7); orb(f, 34, 24, 'l', '#ffb02a', { dark: '#4a1850' }); } else { orb(f, 19, 24, 'l', '#ffb02a', { dark: '#4a1850' }); orb(f, 34, 24, 'l', '#ffb02a', { dark: '#4a1850' }); }
    f.px(16, 33, ['###', '###'], { '#': 'blush' }); f.px(43, 33, ['###', '###'], { '#': 'blush' });
    f.px(26, 33, ['########', '#wwwwww#', '.#rrrr#.', '..####..'], { '#': '#4a1850', w: '#ffffff', r: '#ff8aa0' });
    bird();
    f.poly([[10, 10], [3, 12], [10, 15]], { c: 'beak' }); f.px(12, 9, ['ww', 'k#', '##'], { '#': '#4a1850', k: '#ffffff', w: '#4a1850' }); 
  },
};
