// Web Worker: bakes sprites in the background so the game never drops a frame. Built into the page as text by tools/build.mjs;
// where workers are not allowed the game bakes the same things itself (see warm() in world.js).
import { Forge } from './forge.js'; import { cells, sizeOf } from './ground.js'; import { PORTRAITS } from '../data/art/portraits.js'; import { drawBuilding } from '../data/art/buildings.js'; import { LOOKS, drawPerson, dress } from '../data/art/people.js'; import { OBJECTS_OUT } from '../data/art/objects_out.js'; import { OBJECTS_IN } from '../data/art/objects_in.js';
const OBJ = { ...OBJECTS_OUT, ...OBJECTS_IN }; const spr = (w, h, fn, ol = true) => { const f = new Forge(w, h); fn(f); if (ol) f.outline(); return { w, h, d: [f.d.buffer] }; };
const KIND = {
  por: ([id, mood]) => PORTRAITS[id] && spr(64, 64, f => PORTRAITS[id](f, mood)), house: ([b]) => spr(b.w * 16, b.h * 16 + 24, f => drawBuilding(f, b)), person: ([l, dir, fr]) => dress(l) && spr(16, 24, f => drawPerson(f, LOOKS[l], dir, fr)),
  obj: ([id, opt, fr]) => { const D = OBJ[id]; return D && spr(D.sw, D.sh, f => D.draw(f, opt || {}, fr), D.outline !== false && !D.noOutline); },
  ground: ([gr]) => { const { w, h, nf } = sizeOf(gr), W = w * 16, out = []; for (let f = 0; f < nf; f++) { const b = f ? out[0].slice() : new Uint8ClampedArray(W * h * 64); const it = cells(gr, f, (x, y, p) => { for (let r = 0; r < 16; r++) b.set(p.subarray(r * 64, r * 64 + 64), ((y * 16 + r) * W + x * 16) * 4); }); while (!it.next().done); out.push(b); } return { w: W, h: h * 16, d: out.map(b => b.buffer) }; },
};
onmessage = e => { const { n, kind, args } = e.data; let r = null; try { r = KIND[kind](args) || null; } catch { } postMessage({ n, r }, r ? r.d : []); };
