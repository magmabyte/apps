// PIX — crisp plane-based helpers on top of a Forge, for furniture & architecture (props own this file).
// Tones follow forge ramps: 0 outline 1 shadow 2 mid 3 base 4 light 5 highlight.  Light = top-left.
export const hash = (a, b = 0, c = 0) => { let h = Math.imul(a + 1, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 13, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); return (h ^ (h >>> 16)) >>> 0; };
// 3x5 capitals (accents drawn above). Each glyph: 5 rows of 3 (M,W,N wider)
const G = { A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111', F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '1111 1', J: '001001001101010', K: '101101110101101', L: '100100100100111', O: '010101101101010', P: '110101110100100', Q: '010101101110011', R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', V: '101101101101010', X: '101101010101101', Y: '101101010010010', Z: '111001010100111', '0': '111101101101111', '1': '010110010010111', '2': '110001010100111', '3': '110001010001110', '4': '101101111001001', '5': '111100110001110', '6': '011100111101111', '7': '111001010010010', '8': '111101111101111', '9': '111101111001110', '.': '000000000000010', ',': '000000000010100', '?': '110001010000010', '-': '000000111000000', '=': '000111000111000', '+': '000010111010000', ':': '000010000010000', "'": '010010000000000' };
const W5 = { M: ['10001', '11011', '10101', '10001', '10001'], W: ['10001', '10001', '10101', '11011', '10001'], N: ['1001', '1101', '1011', '1001', '1001'], I: ['1', '1', '1', '1', '1'], '!': ['1', '1', '1', '0', '1'], '¡': ['1', '0', '1', '1', '1'], '¿': ['010', '000', '010', '100', '011'], ' ': ['00', '00', '00', '00', '00'] };
const ACC = { Á: 'A', É: 'E', Í: 'I', Ó: 'O', Ú: 'U', Ñ: 'N', Ü: 'U' };
const glyph = ch => { const b = ACC[ch] || ch; return { rows: W5[b] || (G[b] ? [0, 3, 6, 9, 12].map(i => G[b].slice(i, i + 3)) : W5[' ']), acc: ACC[ch] ? ch : null }; };
export const textW = s => [...s.toUpperCase()].reduce((a, c) => a + glyph(c).rows[0].length + 1, -1);

export function pix(f) {
  const memo = {}, C = c => memo[c] || (memo[c] = c[0] === '#' && c[7] === ':' ? f._r(c.slice(0, 7))[+c[8]] : f.col(c));
  const p = {
    f,
    d(x, y, c) { f.set(x, y, c === null ? null : C(c)); return p; },
    r(x, y, w, h, c) { const k = c === null ? null : C(c); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) f.set(x + i, y + j, k); return p; },
    h(x, y, w, c) { return p.r(x, y, w, 1, c); },
    v(x, y, h, c) { return p.r(x, y, 1, h, c); },
    frame(x, y, w, h, c) { return p.h(x, y, w, c).h(x, y + h - 1, w, c).v(x, y, h, c).v(x + w - 1, y, h, c); },
    // knock off corners (k px) so boxes feel soft
    round(x, y, w, h, k = 1) { for (let j = 0; j < k; j++) for (let i = 0; i < k - j; i++) for (const [a, b] of [[x + i, y + j], [x + w - 1 - i, y + j], [x + i, y + h - 1 - j], [x + w - 1 - i, y + h - 1 - j]]) p.d(a, b, null); return p; },
    grain(x, y, w, h, c, n, s = 1) { for (let i = 0; i < n; i++) { const L = 2 + hash(i, s, 3) % 5; p.h(x + hash(i, s) % Math.max(1, w - L), y + hash(i, s, 1) % h, Math.min(L, w), c); } return p; },
    // furniture block: top surface + front face
    box(x, y, w, t, fr, m, o = {}) {
      p.r(x, y, w, t, m + ':4'); p.h(x, y + t - 1, w, m + ':5'); if (t > 3) p.v(x, y, t - 1, m + ':5').v(x + w - 1, y, t - 1, m + ':3');
      if (o.grain) p.grain(x + 1, y + 1, w - 2, t - 2, m + ':3', o.grain, x + w);
      p.r(x, y + t, w, fr, m + ':3'); p.h(x, y + t, w, m + ':1'); if (fr > 3) p.v(x + w - 1, y + t + 1, fr - 1, m + ':2').h(x, y + t + fr - 1, w, m + ':2'); return p;
    },
    // recessed (or raised) door/drawer panel
    panel(x, y, w, h, m, up) { p.r(x, y, w, h, m + ':3'); p.h(x, y, w, m + (up ? ':4' : ':1')).v(x, y, h, m + (up ? ':4' : ':1')).h(x, y + h - 1, w, m + (up ? ':1' : ':4')).v(x + w - 1, y, h, m + (up ? ':1' : ':4')); return p; },
    text(x, y, s, c, sh) { for (const ch of s.toUpperCase()) { const g = glyph(ch); g.rows.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') { if (sh) p.d(x + i + 1, y + j + 1, sh); } })); g.rows.forEach((row, j) => [...row].forEach((b, i) => { if (b === '1') p.d(x + i, y + j, c); })); if (g.acc) { if (g.acc === 'Ñ') p.h(x + 1, y - 2, 2, c); else p.d(x + (g.rows[0].length >> 1) + (g.acc === 'Í' ? 0 : 1), y - 2, c); } x += g.rows[0].length + 1; } return p; },
    ctext(cx, y, s, c, sh) { return p.text(Math.round(cx - textW(s) / 2), y, s, c, sh); },
    // small flame, base-centred at (x,y); k = frame
    flame(x, y, s, k = 0) { const w = [0, 1, -1][k % 3]; const t = (dx, dy, c) => p.d(x + dx, y - dy, c);
      for (let j = 0; j < s; j++) { const q = j / s, half = Math.max(0, Math.round((s * .42) * Math.sin(Math.PI * Math.min(1, .35 + q * .65)) - (j === s - 1 ? 9 : 0))), o = q > .55 ? w : 0; for (let i = -half; i <= half; i++) t(i + o, j, Math.abs(i) >= half && q > .1 ? '#f2622a' : q < .4 && Math.abs(i) < half - 1 ? '#fff3b0' : '#ffb52e'); }
      t(w, s - 1, '#f2622a'); return p; },
    // flowering plant tuft
    bush(x, y, w, h, g, fl, s = 1) { for (let j = 0; j < h; j++) { const e = j === 0 || j === h - 1 ? 1 : 0; for (let i = e; i < w - e; i++) { const n = hash(i, j, s) % 8; p.d(x + i, y + j, g + (j < h * .4 ? (n < 4 ? ':4' : ':3') : (n < 3 ? ':1' : n < 5 ? ':2' : ':3'))); } } if (fl) for (let k = 0; k < Math.max(2, w * h / 7); k++) p.d(x + hash(k, s, 5) % w, y + hash(k, s, 6) % h, fl); return p; },
  };
  return p;
}
