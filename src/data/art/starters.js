import { eye } from '../../core/forge.js';
// Each creature: fn(f, view, pose)  view: 'front' | 'back'   pose: 0 idle, 1 second animation frame
export default {
  llamita(f, v, p) {
    f.mat('wool', '#fff0d4').mat('skin', '#e8a868').mat('fire', '#ff7a2a').mat('hot', '#ffd23c').mat('hoof', '#6a4030').mat('blush', '#ff9a8a');
    if (v === 'back') {
      // tail flame
      f.limb([[46, 46, 5], [53, 40, 4], [54, 31, 1.5]], { c: 'fire' }); f.limb([[47, 45, 2.5], [51, 40, 2], [52, 36, .8]], { c: 'hot', line: false, flat: 4 });
      f.mirror(30, () => f.limb([[21, 52, 4], [20, 61, 3.6]], { c: 'wool' }));
      f.blob([f.mEll(30, 47, 17, 12), f.mEll(18, 43, 7, 7), f.mEll(42, 43, 7, 7), f.mEll(30, 40, 10, 8)], { c: 'wool', bevel: 9 });
      f.limb([[29, 40, 8], [28, 26, 7.5]], { c: 'wool', bevel: 7 });
      f.mirror(28, () => f.limb([[21, 16, 3], [17, 7, 1.6]], { c: 'skin' }));
      f.blob([f.mEll(28, 21, 11, 9), f.mEll(20, 17, 4, 4), f.mEll(36, 17, 4, 4)], { c: 'wool', bevel: 7 });
      f.poly([[20, 16], [22, 7 - p], [26, 11], [29, 2 + p], [32, 10], [36, 6 - p], [36, 16], [28, 19]], { c: 'fire', smooth: true });
      f.poly([[24, 15], [26, 11], [29, 7 + p], [31, 12], [33, 15], [28, 17]], { c: 'hot', smooth: true, line: false, flat: 4 });
      return;
    }
    f.limb([[48, 45, 5], [55, 38, 4], [55, 28 + p, 1.5]], { c: 'fire' }); f.limb([[49, 44, 2.5], [53, 38, 2], [54, 33 + p, .8]], { c: 'hot', line: false, flat: 4 });
    for (const [x, y] of [[42, 54], [29, 54]]) { f.limb([[x, y - 6, 4], [x, y + 3, 3.4]], { c: 'skin', tone: -1 }); f.ell(x, y + 5, 3.6, 2, { c: 'hoof' }); }
    f.blob([f.mEll(37, 45, 14, 10), f.mEll(48, 42, 6, 6), f.mEll(28, 42, 6, 6), f.mEll(37, 38, 9, 6)], { c: 'wool', bevel: 8 });
    f.line([[36, 47], [38, 49], [41, 48]], 'wool:2').line([[44, 42], [46, 44], [49, 43]], 'wool:2');
    for (const [x, y] of [[47, 55], [25, 55]]) { f.limb([[x, y - 6, 4.4], [x, y + 3, 3.6]], { c: 'skin' }); f.ell(x, y + 5, 3.8, 2.2, { c: 'hoof' }); }
    f.limb([[27, 41, 8], [25, 28, 7.5]], { c: 'wool', bevel: 7 });
    f.line([[24, 40], [27, 42], [30, 40]], 'wool:2');
    f.mirror(24, (g, s) => { f.limb([[34, 16, 3], [39, 6 + (s > 0 ? p : 0), 1.6]], { c: 'skin' }); f.line([[35, 14], [38, 8]], 'blush:3'); });
    f.blob([f.mEll(24, 22, 13, 11), f.mEll(14, 17, 4, 4), f.mEll(34, 17, 4, 4)], { c: 'wool', bevel: 9 });
    f.ell(22, 25, 10, 8.5, { c: 'skin', line: false }); f.ell(20, 29, 5.5, 4, { c: 'skin', tone: 1, line: false, shine: true });
    f.px(18, 27, ['#..#'], { '#': 'hoof:1' }); f.line(p ? [[18, 30], [20, 32], [22, 30]] : [[18, 30], [19, 31], [21, 31], [22, 30]], 'hoof:1');
    eye(f, 16, 22, { r: 2, iris: '#3a1c30', look: 0 }); eye(f, 28, 22, { r: 2, iris: '#3a1c30', look: 0 });
    f.px(12, 26, ['##'], { '#': 'blush' }); f.px(29, 26, ['##'], { '#': 'blush' });
    f.poly([[15, 14], [16, 6 + p], [21, 9], [25, 1 - p + 1], [29, 8], [34, 4 + p], [33, 14], [24, 18]], { c: 'fire', smooth: true });
    f.poly([[19, 13], [21, 10], [25, 6], [28, 11], [30, 13], [24, 16]], { c: 'hot', smooth: true, line: false, flat: 4 });
  },
};
