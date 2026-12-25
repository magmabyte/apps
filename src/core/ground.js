// Paints the ground of a map cell by cell. Pure (no canvas): used by the game and by the background baker.
import { Forge } from './forge.js'; import { GROUND, drawGround } from '../data/art/tiles.js';
export const hash = (x, y, k = 0) => { let h = Math.imul(x + 101, 374761393) ^ Math.imul(y + 57, 668265263) ^ Math.imul(k + 7, 2246822519); h = Math.imul(h ^ h >>> 13, 1274126177); return (h ^ h >>> 16) >>> 0; };
export const sizeOf = gr => ({ w: Math.max(...gr.map(r => r.length)), h: gr.length, nf: gr.some(r => [...r].some(ch => GROUND[ch]?.frames > 1)) ? 3 : 1 });
// put(x, y, pixels) receives every 16×16 cell of animation frame f that differs from frame 0; yields after each row
export function* cells(gr, f, put) {
  const { w, h } = sizeOf(gr), at = (x, y) => gr[y]?.[x], F = new Forge(16, 16), bad = new Set();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const ch = at(x, y) ?? ' ', G = GROUND[ch]; if (ch === ' ' && !G) continue; if (f && !(G?.frames > 1)) { let near = false; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) if (GROUND[at(x + a, y + b)]?.frames > 1) near = true; if (!near) continue; }
      F.d.fill(0); F.last = null; F._clip = null; try { drawGround(F, ch, { x, y, rnd: n => hash(x, y, n) % n, same: (a, b) => { const q = at(x + a, y + b); return q === undefined || q === ch; }, ch: (a, b) => at(x + a, y + b), frame: f }); } catch (e) { if (!bad.has(ch)) { bad.add(ch); console.error('ground', ch, e); } } put(x, y, F.d);
    } yield;
  }
}
