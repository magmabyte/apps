// Low-res canvas, bitmap text, windows, sprite baking.
import FONT from './fontdata.js'; import { Forge } from './forge.js';
export const W = 320, H = 180;
export const canvas = document.createElement('canvas'); canvas.width = W; canvas.height = H;
export const g = canvas.getContext('2d', { alpha: false }); g.imageSmoothingEnabled = false;
// Integer scaling in device pixels, placed on a whole device pixel (sharp on 125 % / 150 % / retina screens). Below 2x it fills the window.
export function fit() { const d = window.devicePixelRatio || 1, w = innerWidth, h = innerHeight; if (!w || !h) return; let s = Math.min(w * d / W, h * d / H); if (s >= 2) s = Math.floor(s + 1e-3); const cw = W * s / d, ch = H * s / d; canvas.style.width = cw + 'px'; canvas.style.height = ch + 'px'; const b = canvas.parentElement; if (b) { b.style.left = Math.round((w - cw) / 2 * d) / d + 'px'; b.style.top = Math.round((h - ch) / 2 * d) / d + 'px'; b.style.setProperty('--px', s / d + 'px'); } }
export const C = { ink: '#2a1e3c', paper: '#fbf6e6', paper2: '#efe4c8', line: '#b9a98a', soft: '#8d7f98', blue: '#2f6fd0', red: '#d8436a', gold: '#e8a21c', green: '#2f9e58', white: '#ffffff', night: '#1c1530' };
export const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d'); x.imageSmoothingEnabled = false; return [c, x]; };
// ---- text
const atl = {};
function glyphs(font, col) { const k = font + col; if (atl[k]) return atl[k]; const F = FONT[font], m = {}; let tw = 0, th = 0; for (const c in F.g) { const r = F.g[c]; m[c] = { x: tw, w: Math.max(...r.slice(1).map(s => s.length)), t: r[0], h: r.length - 1 }; tw += m[c].w + 1; th = Math.max(th, r.length); } const [cv, x] = mk(tw, th); x.fillStyle = col; for (const c in F.g) F.g[c].slice(1).forEach((s, j) => { for (let i = 0; i < s.length; i++) if (s[i] === '#') x.fillRect(m[c].x + i, j, 1, 1); }); return atl[k] = { cv, m, F }; }
const norm = s => String(s).replace(/[“”]/g, '"').replace(/‘/g, "'");
export function tw(s, font = 'main') { const F = FONT[font]; let w = 0; for (const c of norm(s)) { const r = F.g[c]; w += r ? (r._w ||= Math.max(...r.slice(1).map(q => q.length))) + 1 : F.sp; } return Math.max(0, w - 1); }
// text(): y is the cap-top. returns end x
export function text(s, x, y, o = {}) {
  s = norm(s); const font = o.font || 'main', A = glyphs(font, o.col || C.ink), sh = o.sh ? glyphs(font, o.sh) : null; if (o.al === 'c') x -= tw(s, font) / 2; else if (o.al === 'r') x -= tw(s, font); x = Math.round(x); y = Math.round(y); const c = o.ctx || g;
  let ol = o.ol ? glyphs(font, o.ol) : null; const X0 = x;
  if (ol) for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) { let X = X0; for (const ch of s) { const m = ol.m[ch]; if (!m) { X += ol.F.sp; continue; } c.drawImage(ol.cv, m.x, 0, m.w, m.h, X + a, y + m.t + b, m.w, m.h); X += m.w + 1; } }
  let i = 0; for (const ch of s) { const m = A.m[ch]; const dy = o.wave ? Math.round(Math.sin(o.wave + i * .6) * 1.5) : 0; i++; if (!m) { x += A.F.sp; continue; } if (sh) c.drawImage(sh.cv, m.x, 0, m.w, m.h, x + 1, y + m.t + 1 + dy, m.w, m.h); c.drawImage(A.cv, m.x, 0, m.w, m.h, x, y + m.t + dy, m.w, m.h); x += m.w + 1; } return x;
}
// runs: [{t, col, tag}] → lines of placed words [{t,x,col,tag}]
export function layout(runs, maxw, font = 'main') { const sp = FONT[font].sp + 1, lines = [[]]; let x = 0, glue = false; for (const r of runs) for (const part of r.t.split(/(\s+)/)) { if (!part) continue; if (/^\s+$/.test(part)) { if (part.includes('\n')) { lines.push([]); x = 0; } else if (x) x += sp - 1; glue = false; continue; } const w = tw(part, font); if (x + w > maxw && x > 0) { let L = lines[lines.length - 1]; const moved = []; if (glue) { while (L.length && L[L.length - 1].glued) moved.unshift(L.pop()); if (L.length > 1) moved.unshift(L.pop()); } lines.push([]); x = 0; for (const m of moved) { m.x = x; x += tw(m.t, font) + 1; lines[lines.length - 1].push(m); } } lines[lines.length - 1].push({ t: part, x, col: r.col, tag: r.tag, glued: glue }); x += w + 1; glue = true; } return lines; }
export const wrap = (s, w, font) => layout([{ t: s }], w, font).map(l => l.reduce((a, q) => a + (a && !q.glued ? ' ' : '') + q.t, ''));
export function para(s, x, y, w, o = {}) { const L = wrap(s, w, o.font); L.forEach((l, i) => text(l, o.al === 'c' ? x + w / 2 : x, y + i * (o.lh || 12), o)); return y + L.length * (o.lh || 12); }
export const rect = (x, y, w, h, c, ctx = g) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
export function rrect(x, y, w, h, c, ctx = g) { x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); ctx.fillStyle = c; ctx.fillRect(x + 2, y, w - 4, h); ctx.fillRect(x, y + 2, w, h - 4); ctx.fillRect(x + 1, y + 1, w - 2, h - 2); }
export function win(x, y, w, h, o = {}) { x = Math.round(x); y = Math.round(y); g.globalAlpha = .28; rrect(x + 2, y + 3, w, h, '#1c1030'); g.globalAlpha = 1; rrect(x, y, w, h, o.edge || C.ink); rrect(x + 1, y + 1, w - 2, h - 2, o.trim || C.white); rrect(x + 2, y + 2, w - 4, h - 4, o.bg || C.paper); if (o.tab) { const q = tw(o.tab) + 14; rrect(x + 6, y - 9, q, 13, o.edge || C.ink); rrect(x + 7, y - 8, q - 2, 11, o.tabc || C.blue); text(o.tab, x + 13, y - 6, { col: C.white }); } }
export function bar(x, y, w, v, col, back = '#4a3a5c') { rect(x - 1, y - 1, w + 2, 5, C.ink); rect(x, y, w, 3, back); const q = Math.max(v > 0 ? 1 : 0, Math.round(w * v)); rect(x, y, q, 3, col); g.globalAlpha = .35; rect(x, y, q, 1, '#fff'); g.globalAlpha = 1; }
// ---- sprites from forge
const cache = new Map();
export function bake(key, w, h, fn, ol = true) { let s = cache.get(key); if (s) return s; const f = new Forge(w, h); try { fn(f); } catch (e) { console.error('bake', key, e); } if (ol) f.outline(); const [c, x] = mk(w, h); x.putImageData(new ImageData(f.d, w, h), 0, 0); cache.set(key, c); return c; }
export const baked = key => cache.has(key); export const inject = (key, w, h, buf) => { if (!cache.has(key)) cache.set(key, sheet(w, h, buf)); }; export const sheet = (w, h, buf) => { const [c, x] = mk(w, h); x.putImageData(new ImageData(new Uint8ClampedArray(buf), w, h), 0, 0); return c; };
export function tint(cv, col, key) { const k = 'tint:' + key + col; let s = cache.get(k); if (s) return s; const [c, x] = mk(cv.width, cv.height); x.drawImage(cv, 0, 0); x.globalCompositeOperation = 'source-in'; x.fillStyle = col; x.fillRect(0, 0, c.width, c.height); cache.set(k, c); return c; }
// remove colour from everything drawn so far (optionally only outside a circle)
export function desaturate(amount = 1, hole = null, ctx = g, w = W, h = H) { ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = amount; ctx.fillStyle = '#808080'; ctx.beginPath(); ctx.rect(0, 0, w, h); if (hole) ctx.moveTo(hole.x + Math.max(0, hole.r), hole.y), ctx.arc(hole.x, hole.y, Math.max(0, hole.r), 0, 7, true); ctx.fill('evenodd'); ctx.restore(); }
// ---- particles (screen space)
export const parts = []; export function burst(x, y, n, o = {}) { for (let i = 0; i < n; i++) { const a = Math.random() * 6.28, v = (o.v || 1.5) * (.4 + Math.random()); parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - (o.up || 0), g: o.g ?? .05, l: (o.l || 40) * (.5 + Math.random() * .7), c: Array.isArray(o.c) ? o.c[i % o.c.length] : o.c || '#ffd84a', s: o.s || (Math.random() < .4 ? 2 : 1), ch: o.ch }); } }
export function drawParts(step = true) { for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; if (step) { p.x += p.vx; p.y += p.vy; p.vy += p.g; p.vx *= .98; if (--p.l < 0) { parts.splice(i, 1); continue; } } if (p.ch) text(p.ch, p.x, p.y, { col: p.c, font: 'tiny' }); else rect(p.x, p.y, p.s, p.s, p.c); } }
