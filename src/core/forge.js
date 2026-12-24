// FORGE — a tiny pixel-art rasteriser. Shapes are "inflated" into soft volumes, lit from the
// top-left, quantised to a hue-shifted 5-tone ramp and outlined, so everything drawn with it
// shares one consistent look (think late-GBC / early-GBA battle sprites).
// Pure JS (no canvas) so it runs in node for previews and in the browser.

export const hex = h => { h = h.replace('#', ''); if (h.length === 3) h = [...h].map(c => c + c).join(''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; };
export const toHex = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
function rgb2hsl([r, g, b]) { r /= 255; g /= 255; b /= 255; const M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, l = (M + m) / 2; let h = 0, s = 0; if (d) { s = d / (1 - Math.abs(2 * l - 1)); h = M === r ? ((g - b) / d) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4; h *= 60; if (h < 0) h += 360; } return [h, s, l]; }
function hsl2rgb([h, s, l]) { h = ((h % 360) + 360) % 360; const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2; const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x]; return [(r + m) * 255, (g + m) * 255, (b + m) * 255]; }
const hueTo = (h, t, a) => { let d = ((t - h + 540) % 360) - 180; return h + d * a; };
// 5 tones: 0 outline, 1 shadow, 2 mid-shadow, 3 base, 4 light (+5 highlight)
export function ramp(base) {
  let [h, s, l] = rgb2hsl(hex(base)); const S = v => Math.max(0, Math.min(1, v));
  if (l > .72) { const k = Math.min(1, (l - .72) / .2); return [hsl2rgb([hueTo(h, 260, .4), S(s * .3 + .1), .24]), hsl2rgb([hueTo(h, 265, .3), S(s * (.55 - .2 * k) + .04), S(l * .68)]), hsl2rgb([hueTo(h, 265, .14), S(s * (.8 - .2 * k)), S(l * .86)]), hsl2rgb([h, s, l]), hsl2rgb([h, s, S(l + (1 - l) * .5)]), hsl2rgb([h, s, S(l + (1 - l) * .85)])].map(c => c.map(Math.round)); }
  return [
    hsl2rgb([hueTo(h, 260, .28), S(s * .75 + .05), S(l * .26)]),
    hsl2rgb([hueTo(h, 260, .16), S(s * .9), S(l * .58)]),
    hsl2rgb([hueTo(h, 260, .08), S(s * .97), S(l * .8)]),
    hsl2rgb([h, s, l]),
    hsl2rgb([hueTo(h, 55, .12), S(s * 1.02), S(l + (1 - l) * .32)]),
    hsl2rgb([hueTo(h, 55, .2), S(s), S(l + (1 - l) * .66)]),
  ].map(c => c.map(Math.round));
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + .5) / 16 - .5);

export class Forge {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint8ClampedArray(w * h * 4); this.mats = {}; this.last = null; this.L = [-.5, -.68, .54]; this.ox = 0; this.oy = 0; this._clip = null; this._flip = null; }
  // mat('body','#e84')   or mat('body',['#outline','#shadow','#mid','#base','#light','#highlight'])
  mat(name, base) { this.mats[name] = Array.isArray(base) ? base.map(hex) : ramp(base); return this; }
  _r(c) { if (this.mats[c]) return this.mats[c]; if (c[0] === '#') return this.mats[c] = ramp(c); throw new Error('forge: unknown material ' + c); }
  // colour: '#rrggbb' or 'mat' or 'mat:tone' (tone 0-5)
  col(c) { if (c[0] === '#') return hex(c); const [m, t] = c.split(':'); return this._r(m)[t === undefined ? 3 : +t]; }
  set(x, y, c) { x = Math.round(x + this.ox); y = Math.round(y + this.oy); if (this._flip != null) x = Math.round(2 * this._flip - x); if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; if (this._clip && !this._clip[i]) return; if (c === null) { this.d[i * 4 + 3] = 0; return; } const k = i * 4; this.d[k] = c[0]; this.d[k + 1] = c[1]; this.d[k + 2] = c[2]; this.d[k + 3] = 255; }
  dot(x, y, c) { this.set(x, y, c === null ? null : this.col(c)); return this; }
  // ---- masks
  _mask(fn) { const m = new Uint8Array(this.w * this.h); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { let X = x; if (this._flip != null) X = 2 * this._flip - x; if (fn(X - this.ox, y - this.oy)) m[y * this.w + x] = 1; } return m; }
  mEll(cx, cy, rx, ry, rot = 0) { if (rx > 1.6) rx -= .3; if (ry > 1.6) ry -= .3; const c = Math.cos(rot * Math.PI / 180), s = Math.sin(rot * Math.PI / 180); return this._mask((x, y) => { const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry; return u * u + v * v <= 1.0; }); }
  mPoly(pts) { return this._mask((x, y) => { let r = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) r = !r; } return r; }); }
  static smooth(pts, closed = true, n = 8) { const P = [], N = pts.length, g = i => closed ? pts[(i + N) % N] : pts[Math.max(0, Math.min(N - 1, i))]; for (let i = 0; i < (closed ? N : N - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; P.push(b.map((_, q) => .5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3))); } } if (!closed) P.push(pts[N - 1].slice()); return P; }
  mLimb(pts) { const P = pts.length > 2 ? Forge.smooth(pts, false, 10) : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(k => pts[0].map((v, q) => v + (pts[1][q] - v) * k / 10)); return this._mask((x, y) => { for (const [px, py, r] of P) { const q = r > 1.6 ? r - .25 : r; if ((x - px) ** 2 + (y - py) ** 2 <= q * q) return true; } return false; }); }
  // ---- volume shading of a mask. opts: c material, bevel (roundness radius px, default big = fully round),
  // line (inner outline, default true), tone (+/- shift), flat (no shading: true or tone number), dither (0..1), noOutline
  fill(mask, o = {}) {
    const { w, h } = this, R = this._r(o.c), n = w * h; const old = new Uint8Array(n); for (let i = 0; i < n; i++) old[i] = this.d[i * 4 + 3]; if (this._clip) for (let i = 0; i < n; i++) if (!this._clip[i]) mask[i] = 0;
    // distance transform (exact enough for sprite sizes)
    const D = new Float32Array(n); let max = 0; const INF = 1e6;
    for (let i = 0; i < n; i++) D[i] = mask[i] ? INF : 0;
    const at = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : D[y * w + x];
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (mask[i]) D[i] = Math.min(D[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.414, at(x + 1, y - 1) + 1.414); }
    for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) { const i = y * w + x; if (mask[i]) { D[i] = Math.min(D[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.414, at(x - 1, y + 1) + 1.414); if (D[i] > max) max = D[i]; } }
    const B = Math.min(o.bevel ?? 99, max) || 1;
    let H = new Float32Array(n); for (let i = 0; i < n; i++) if (mask[i]) { const t = Math.min(1, D[i] / B); H[i] = B * Math.sqrt(1 - (1 - t) * (1 - t)); }
    for (let pass = 0; pass < (o.soft ?? 2); pass++) { const G = new Float32Array(n); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (!mask[i]) continue; let s = 0, c = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) { c++; continue; } s += H[Y * w + X]; c++; } G[i] = s / c; } H = G; }
    const hh = (x, y) => x < 0 || y < 0 || x >= w || y >= h ? 0 : H[y * w + x]; const [lx, ly, lz] = this.L; const dz = o.dither ?? .35;
    const lxx = this._flip != null && this._flipLight ? -lx : lx;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x; if (!mask[i]) continue; let t;
      // a pixel is an inner outline where the shape's border lies over something already drawn
      const under = j => !mask[j] && old[j]; const edge = (x > 0 && under(i - 1)) || (x < w - 1 && under(i + 1)) || (y > 0 && under(i - w)) || (y < h - 1 && under(i + w));
      if (o.flat !== undefined && o.flat !== false) t = o.flat === true ? 3 : o.flat;
      else { const nx = (hh(x - 1, y) - hh(x + 1, y)) / 2, ny = (hh(x, y - 1) - hh(x, y + 1)) / 2, m = Math.hypot(nx, ny, 1); const v = (nx * lxx + ny * ly + lz) / m + BAYER[(y & 3) * 4 + (x & 3)] * dz * .3 + (o.tone || 0) * .25; t = v < -.02 ? 1 : v < .34 ? 2 : v < .80 ? 3 : v < .955 ? 4 : (o.shine === false ? 4 : o.shine ? 5 : 4); }
      if (edge && o.line !== false && o.flat === undefined) { // inner outline only where it overlaps something already drawn
        t = 0;
      }
      const k = i * 4, c = R[t]; this.d[k] = c[0]; this.d[k + 1] = c[1]; this.d[k + 2] = c[2]; this.d[k + 3] = 255;
    }
    this.last = mask; return this;
  }
  ell(cx, cy, rx, ry, o) { return this.fill(this.mEll(cx, cy, rx, ry, o.rot || 0), o); }
  poly(pts, o) { return this.fill(this.mPoly(o.smooth ? Forge.smooth(pts) : pts), o); }
  limb(pts, o) { return this.fill(this.mLimb(pts), o); }
  // merge several masks into one seamless volume:  f.blob([f.mEll(..), f.mLimb(..)], {c})
  blob(masks, o) { const m = new Uint8Array(this.w * this.h); for (const q of masks) for (let i = 0; i < m.length; i++) if (q[i]) m[i] = 1; return this.fill(m, o); }
  cut(a, b) { const m = a.slice(); for (let i = 0; i < m.length; i++) if (b[i]) m[i] = 0; return m; }
  // draw only inside a mask (default: last filled shape) — for bellies, stripes, spots
  inside(fn, mask = this.last) { const p = this._clip; const m = mask.slice(); if (p) for (let i = 0; i < m.length; i++) if (!p[i]) m[i] = 0; this._clip = m; fn(this); this._clip = p; this.last = mask; return this; }
  // 1px stroke through points
  line(pts, c, o = {}) { const P = o.smooth ? Forge.smooth(pts, false, 12) : pts, k = this.col(c); for (let i = 0; i < P.length - 1; i++) { const [a, b] = P[i], [x, y] = P[i + 1], n = Math.max(1, Math.ceil(Math.max(Math.abs(x - a), Math.abs(y - b)))); for (let q = 0; q <= n; q++) this.set(a + (x - a) * q / n, b + (y - b) * q / n, k); } return this; }
  // stamp: rows of chars, map char->colour. ' ' and '.' are transparent
  px(x, y, rows, map) { rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ' ' && ch !== '.') this.dot(x + i, y + j, map[ch]); })); return this; }
  // run fn twice, second time mirrored around x=axis (axis may be .5)
  mirror(axis, fn) { fn(this, 1); const p = this._flip; this._flip = axis + this.ox; fn(this, -1); this._flip = p; return this; }
  // draw fn mirrored only
  flipped(axis, fn) { const p = this._flip; this._flip = axis + this.ox; fn(this); this._flip = p; return this; }
  at(x, y, fn) { const a = this.ox, b = this.oy; this.ox += x; this.oy += y; fn(this); this.ox = a; this.oy = b; return this; }
  // recolour outline pixels: softens fully-dark outlines on the lit side
  // outer outline: 1px around silhouette, tinted by neighbouring colour
  outline(o = {}) { const { w, h, d } = this, add = []; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (d[i * 4 + 3]) continue; let c = null; for (const [a, b] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) { const X = x + a, Y = y + b; if (X < 0 || Y < 0 || X >= w || Y >= h) continue; const k = (Y * w + X) * 4; if (d[k + 3]) { c = [d[k], d[k + 1], d[k + 2]]; break; } } if (c) add.push([i, c]); } const fixed = o.c ? hex(o.c) : null; for (const [i, c] of add) { const q = fixed || c.map((v, j) => v * [.2, .16, .26][j]); d[i * 4] = q[0]; d[i * 4 + 1] = q[1]; d[i * 4 + 2] = q[2]; d[i * 4 + 3] = 255; } return this; }
}

// Standard expressive eye. style: 'round' | 'happy' | 'angry' | 'sleepy' | 'dot' ; dir: look -1 left..1 right
export function eye(f, x, y, { r = 3, iris = '#2a1a3a', style = 'round', look = -1, white = '#ffffff', lid = null } = {}) {
  if (style === 'dot') { f.px(x, y, ['##', '##', '##'], { '#': iris }); f.dot(x, y, white); return; }
  if (style === 'happy') { for (let i = -r; i <= r; i++) { const yy = y - Math.round(Math.sqrt(Math.max(0, r * r - i * i)) * .7); f.dot(x + i, yy, iris); f.dot(x + i, yy + 1, iris); } return; }
  if (style === 'sleepy') { for (let i = -r; i <= r; i++) f.dot(x + i, y + (Math.abs(i) === r ? 0 : 1), iris); return; }
  const H = r + 1; for (let j = -H; j <= H; j++) for (let i = -r; i <= r; i++) { const v = (i / (r + .3)) ** 2 + (j / (H + .3)) ** 2; if (v <= 1) f.dot(x + i, y + j, white); }
  const px = x + look * Math.max(0, r - 2), pr = Math.max(1, r - 1); for (let j = -H + 1; j <= H - 1; j++) for (let i = -pr; i <= pr; i++) { if ((i / (pr + .3)) ** 2 + (j / (H - .4)) ** 2 <= 1 && Math.abs(px + i - x) <= r) f.dot(px + i, y + j, iris); }
  f.dot(px - Math.sign(pr - .5) * (pr > 1 ? 1 : 0), y - H + 2, white); if (r > 2) f.dot(px - 1, y - H + 3, white);
  if (style === 'angry') for (let i = -r - 1; i <= r + 1; i++) { const s = look <= 0 ? i : -i; const cut = Math.round((s + r) / (2 * r) * (H * .9)); for (let j = -H - 1; j < -H + cut; j++) f.dot(x + i, y + j, lid || iris); }
}
