// Map builder: avoids hand-counting ASCII rows.  const G = grid(w,h,'.'); G.rect(x,y,w,h,'=').path([[x,y],[x,y]],2,'-').put(x,y,'T').scatter('o',20,seed,'.').rows
export function grid(w, h, fill = '.') {
  const a = Array.from({ length: h }, () => Array(w).fill(fill)); const G = { w, h, a,
    put(x, y, c) { if (a[y] && x >= 0 && x < w) a[y][x] = c; return G; }, get: (x, y) => a[y]?.[x], rect(x, y, W, H, c) { for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) G.put(x + i, y + j, c); return G; },
    frame(x, y, W, H, c) { return G.rect(x, y, W, 1, c).rect(x, y + H - 1, W, 1, c).rect(x, y, 1, H, c).rect(x + W - 1, y, 1, H, c); },
    // organic blob (ellipse with wobble)
    blob(cx, cy, rx, ry, c, seed = 1) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const t = Math.atan2(y - cy, x - cx), k = 1 + .16 * Math.sin(t * 3 + seed) + .1 * Math.sin(t * 5 + seed * 2); if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= k * k) G.put(x, y, c); } return G; },
    // axis-aligned polyline of given width
    path(pts, W = 2, c = '-') { for (let i = 0; i < pts.length - 1; i++) { const [x, y] = pts[i], [X, Y] = pts[i + 1]; const x0 = Math.min(x, X), y0 = Math.min(y, Y); G.rect(x0, y0, Math.abs(X - x) + W, Math.abs(Y - y) + W, c); } return G; },
    // put c on n random cells whose current char is in `on` ; optional second grid `also` must be empty ('.') there
    scatter(c, n, seed = 1, on = '.', also = null) { let s = seed * 7919 + 13; const r = () => (s = (s * 16807) % 2147483647) / 2147483647; let g = 0; while (n > 0 && g++ < 9999) { const x = r() * w | 0, y = r() * h | 0; if (on.includes(a[y][x]) && (!also || also.a[y][x] === '.')) { a[y][x] = c; n--; } } return G; },
    // draw rows of ASCII at x,y ('·' or '`' = leave as is)
    stamp(x, y, rows) { rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '`' && c !== '·') G.put(x + i, y + j, c); })); return G; }, get rows() { return a.map(r => r.join('')); } }; return G;
}
// standard interior: walls on top 2 rows, floor, exit mat bottom centre. returns {ground, exit:[x,y]}
export function room(w, h, floor = 'f') { const G = grid(w, h, floor); G.rect(0, 0, w, 2, 'W'); const ex = w >> 1; G.put(ex, h - 1, 'D'); for (let x = 0; x < w; x++) if (x !== ex) G.put(x, h - 1, 'W'); for (let y = 0; y < h; y++) { G.put(0, y, 'W'); G.put(w - 1, y, 'W'); } G.exit = [ex, h - 1]; return G; }
