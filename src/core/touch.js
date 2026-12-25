// Phones and tablets, without buttons. Walking: put a thumb anywhere and drag (a stick appears under it), or tap where to go / who to talk to.
// Everything else: tap the answer itself, tap to go on, swipe instead of arrow keys. Small signs at the edge appear only while they do something.
// Writing: upright the phone's own keyboard, sideways (where it would hide the picture) a Spanish one in two halves.
import { canvas, W, H, area, fit, g } from './gfx.js'; import { I } from './input.js'; import { L, layer } from './loop.js';
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; }, buzz = n => { try { navigator.vibrate?.(n); } catch { } };
let WD = null; const root = el('div', 'tc'), left = el('div', 'chips l'), right = el('div', 'chips r'), kb = el('div', 'kb'), stick = el('div', 'stick', '<i></i>'), knob = stick.firstChild, hint = el('div', 'hint', 'Drag to walk, further to run.<br>Tap a place or a person to go there.'), pen = el('button', 'pen', '⌨ Toca para escribir'); pen.type = 'button'; root.append(left, right, kb, stick, hint, pen); root.hidden = true; stick.hidden = hint.hidden = pen.hidden = true;
const inp = el('input', 'ghost'); Object.assign(inp, { type: 'text', autocomplete: 'off', spellcheck: false, tabIndex: -1 }); for (const [k, v] of Object.entries({ autocorrect: 'off', autocapitalize: 'none', enterkeyhint: 'done', 'aria-label': 'Escribe', 'data-1p-ignore': '', 'data-lpignore': 'true' })) inp.setAttribute(k, v); root.append(inp);
// ---- signs at the edge
const walking = () => I.wants('walk') && !WD?.M.lock, chip = (box, label, name, act, when) => { const b = el('button', 'chip', label); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-label', name); b.addEventListener('pointerdown', e => { e.stopPropagation(); buzz(8); act(); }); box.append(b); return { b, when }; };
const chips = [chip(left, '☰', 'Menú', () => I.press('menu'), () => walking()), chip(left, '←<small>X</small>', 'Atrás', () => I.press('b'), () => !I.typing && I.wants('b') && !I.wants('menu') && !I.wants('log')), chip(left, '✕', 'Dejarlo', () => I.type(['\nEscape']), () => I.typing && !I.must), chip(right, 'C<small>ES/EN</small>', 'Español / inglés', () => I.press('flip'), () => !I.typing && I.wants('flip')), chip(right, 'R<small>♪</small>', 'Otra vez', () => I.press('replay'), () => !I.typing && I.wants('replay'))];
// ---- Spanish keyboard in two halves (sideways)
const KEYS = [['qwert', 'asdfg', 'zxcvb', 'áéíóú'], ['yuiop', 'hjklñ', ['n', 'm', 'ü', '⌫'], [' ', '⏎']]];
for (const half of KEYS) { const h = el('div', 'half'); for (const row of half) { const r = el('div', 'row'); for (const k of row) { const b = el('button', 'k' + (k === ' ' ? ' sp' : k === '⏎' ? ' go' : k === '⌫' ? ' fn' : /[áéíóúü]/.test(k) ? ' ac' : ''), k === ' ' ? 'espacio' : k === '⏎' ? 'Enter' : k); b.type = 'button'; b.tabIndex = -1; b.addEventListener('pointerdown', () => { if (!I.typing) return; b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 110); buzz(6); k === '⌫' ? I.back() : k === '⏎' ? I.enter() : I.type(k); }); r.append(b); } h.append(r); } kb.append(h); }
// ---- the phone's keyboard. A page may open it only during a touch, so a sign asks for one tap; until then the clock stands still.
let open = false, had = '', shut = 0; const land = () => innerWidth > innerHeight, native = () => I.touch && I.typing && !land();
const wipe = () => { inp.value = had = ''; }, openKb = () => { inp.focus({ preventScroll: true }); if (document.activeElement === inp) { open = true; scrollTo(0, 0); } };
inp.addEventListener('input', e => { const v = inp.value; let i = 0; while (i < had.length && i < v.length && had[i] === v[i]) i++; const del = had.length - i, add = v.slice(i); had = v; open = true; if (del && add.length > 1) return; /* the phone "corrected" the word: what the player wrote stays */ for (let k = 0; k < del; k++) I.back(); if (add) I.type(add); });
inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); I.enter(); wipe(); } else if (e.key === 'Backspace' && !inp.value) I.back(); }); inp.addEventListener('blur', () => { open = false; });
// ---- layout
const inset = () => { const s = getComputedStyle(root); return ['top', 'right', 'bottom', 'left'].map(k => parseFloat(s.getPropertyValue('padding-' + k)) || 0); };
function place(w, h) {
  const [t, r, b, l] = inset(), iw = w - l - r, ih = h - t - b, wide = w > h; root.classList.toggle('land', wide);
  if (wide) { const s = I.typing ? Math.max(150, Math.min(230, iw * .235)) : 54; root.style.setProperty('--side', s + 'px'); return { x: l + s, y: t, w: iw - 2 * s, h: ih }; }
  const ch = Math.min(iw * H / W, ih * .6), y = t + (native() ? 0 : Math.min(70, (ih - ch) * .14)); root.style.setProperty('--top', y + ch + 10 + 'px'); return { x: l, y, w: iw, h: ch };
}
const refit = () => { fit(); if (native()) scrollTo(0, 0); };
export function touchMode(on) { if (I.touch === on) return; I.touch = on; root.hidden = !on; document.body.classList.toggle('touch', on); area.f = on ? place : null; if (!on) { drop(); inp.blur(); I.hush = false; } refit(); }
// ---- walking: W0 is given by the world (no import: the core does not know the game)
const DIR = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }, Dk = Object.keys(DIR); let goal = null, used = 0; export const setWorld = w => { WD = w; };
let held = null; const go = d => { if (d === held) return; if (held) I.hold(held, false); held = d; if (d) I.hold(d, true); }, run = on => I.hold('run', on), drop = () => { go(null); run(false); goal = null; };
const free = (x, y) => !WD.solidAt(x, y, WD.M.P), warpAt = (x, y) => (WD.M.def.warps || []).find(w => x >= w.x && x < w.x + (w.w || 1) && y >= w.y && y < w.y + (w.h || 1));
// where to stand for a tapped place: [x, y, look, 'a' | 'go' | undefined]
function ends(wx, wy) {
  const M = WD.M, x = Math.floor(wx / 16), y = Math.floor(wy / 16), npc = M.npcs.filter(n => n.on).map(n => [Math.abs(n.x * 16 + 8 - wx) + Math.abs(n.y * 16 + 1 - wy) * .8, n]).filter(q => q[0] < 15).sort((a, b) => a[0] - b[0])[0]?.[1]; const out = [], round = (cx, cy, over) => { for (const d of Dk) { const [dx, dy] = DIR[d]; out.push([cx - dx, cy - dy, d, 'a']); if (over && /mostrador/.test(WD.objAt(cx - dx, cy - dy)?.id || '')) out.push([cx - 2 * dx, cy - 2 * dy, d, 'a']); } };
  if (npc) { round(npc.x, npc.y, true); return { out, npc }; }
  const it = M.items.find(i => i.x === x && (i.y === y)); if (it) { round(x, y); return { out }; }
  const b = (M.def.buildings || []).find(b => x >= b.x && x < b.x + b.w && y >= b.y - 1 && y < b.y + b.h); if (b && (b.door || b.locked)) return { out: [[b.dx, b.dy + 1, 'up', 'go']] };
  const w = warpAt(x, y); if (w) { for (let i = 0; i < (w.w || 1); i++) for (let j = 0; j < (w.h || 1); j++) { const X = w.x + i, Y = w.y + j; if (free(X, Y)) out.push([X, Y]); else for (const d of Dk) out.push([X - DIR[d][0], Y - DIR[d][1], d, 'go']); } return { out, warp: w }; }
  const o = WD.objAt(x, y); if (o && (!free(x, y) || o.opt?.script || o.opt?.text)) { for (let i = 0; i < o.D.w; i++) for (let j = 0; j < o.D.h; j++) round(o.x + i, o.y + j); return { out }; }
  if (free(x, y)) return { out: [[x, y]] }; round(x, y); return { out, near: [x, y] };
}
function route(t) { // breadth first over free cells; doors and exits on the way are avoided unless they are the target
  const M = WD.M, P = M.P, N = M.w * M.h, from = new Int32Array(N).fill(-1), dist = new Int32Array(N), s = P.y * M.w + P.x, qu = [s]; from[s] = s; for (let h = 0; h < qu.length; h++) { const c = qu[h], x = c % M.w, y = c / M.w | 0; if (c !== s && warpAt(x, y)) continue; for (const d of Dk) { const X = x + DIR[d][0], Y = y + DIR[d][1], k = Y * M.w + X; if (X < 0 || Y < 0 || X >= M.w || Y >= M.h || from[k] >= 0 || !free(X, Y)) continue; const wp = warpAt(X, Y); if (wp && wp !== t.warp) continue; from[k] = c; dist[k] = dist[c] + 1; qu.push(k); } }
  let best = null; for (const e of t.out) { const [x, y] = e; if (x < 0 || y < 0 || x >= M.w || y >= M.h) continue; const k = y * M.w + x; if (from[k] >= 0 && (!best || dist[k] < best.n)) best = { e, k, n: dist[k] }; }
  if (!best && t.near) { let b = null; for (const k of qu) { const q = Math.abs(k % M.w - t.near[0]) + Math.abs((k / M.w | 0) - t.near[1]); if (!b || q < b[0]) b = [q, k]; } best = { e: [b[1] % M.w, b[1] / M.w | 0], k: b[1], n: dist[b[1]] }; } if (!best) return null;
  let k = best.k; if (k === s) return { ...best, d: null }; while (from[k] !== s) k = from[k]; const dx = k % M.w - P.x, dy = (k / M.w | 0) - P.y; return { ...best, d: Dk.find(q => DIR[q][0] === dx && DIR[q][1] === dy) };
}
function follow() { // one decision per step of the player
  const M = WD.M, P = M.P; if (goal.id !== M.id || !walking() || ++goal.t > 1500) { drop(); return; } if (P.tx !== undefined) return;
  if (goal.last) { if (--goal.last === 0) drop(); return; } if (goal.t % 20 === 0 || goal.npc) { const e = ends(goal.wx, goal.wy); if (goal.npc) { goal.wx = goal.npc.x * 16 + 8; goal.wy = goal.npc.y * 16 + 1; } goal.to = e; }
  const r = route(goal.to); if (!r) { if (++goal.no > 40) drop(); return; } goal.no = 0; if (r.d) { run((r.n > 4) !== !!WD.S().opts.autorun); go(r.d); return; }
  const [, , look, act] = r.e; go(null); run(false); if (act === 'go') { P.dir = look; go(look); goal.last = 14; return; } if (look) P.dir = look; if (act === 'a') I.press('a'); goal = null;
}
function walkTo(px, py) { const M = WD.M, wx = px + M.camx, wy = py + M.camy, to = ends(wx, wy); if (!route(to)) { goal = null; return; } drop(); goal = { id: M.id, wx, wy, to, npc: to.npc, t: 0, no: 0 }; }
layer(t => { if (!goal || goal.last || !walking()) return; const M = WD.M, r = 5 + (t >> 3) % 3, x = Math.round(goal.wx - M.camx), y = Math.round(goal.wy - M.camy); g.globalAlpha = .85; g.strokeStyle = '#ffe27a'; g.lineWidth = 1.5; g.beginPath(); g.ellipse(x, y, r, r * .6, 0, 0, 7); g.stroke(); g.globalAlpha = 1; }, 12);
// ---- one finger, one gesture
const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; }, onPic = ([x, y]) => x >= 0 && y >= 0 && x < W && y < H, zoneAt = ([x, y]) => I.zones.findLast(q => x >= q.x - 1 && x <= q.x + q.w + 1 && y >= q.y - 1 && y <= q.y + q.h + 1);
const arrows = () => Dk.some(d => I.wants(d, 12)); let f = null; const R = 46;
const ui = e => e.target.closest?.('.chip,.k,.save,.pen');
addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch') { touchMode(true); awake(); } if (ui(e) || f || e.button > 0 || L.paused || L.fade > .5) return; f = { id: e.pointerId, x: e.clientX, y: e.clientY, cx: e.clientX, cy: e.clientY, t: performance.now(), mode: 'tap', touch: e.pointerType !== 'mouse' };
  if (I.typing) f.mode = 'type'; else if (WD && walking()) { f.mode = 'walk'; if (goal) drop(); } else if (!I.zones.length && !arrows()) { f.mode = 'press'; I.press('a'); I.hold('a', true); }
}, true);
addEventListener('pointermove', e => {
  if (!f || e.pointerId !== f.id) return; f.cx = e.clientX; f.cy = e.clientY; const dx = f.cx - f.x, dy = f.cy - f.y, q = Math.hypot(dx, dy);
  if (f.mode === 'walk') { if (q > 9 && f.touch) f.mode = 'stick'; } if (f.mode === 'stick' && q > R * 1.5) { const k = (q - R * 1.5) / q; f.x += dx * k; f.y += dy * k; } // the stick comes along
  if (f.mode === 'tap' && f.touch && q > 20 || f.mode === 'swipe' && q > 34) { const d = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 'left' : 'right' : dy < 0 ? 'up' : 'down'; f.mode = 'swipe'; I.press(d); go(d); buzz(5); f.x = f.cx; f.y = f.cy; }
}, true);
const end = (e, ok) => {
  if (!f || e.pointerId !== f.id) return; const q = f; f = null; stick.hidden = true; if (q.mode === 'press') I.hold('a', false); else if (q.mode === 'stick' || q.mode === 'swipe') { go(null); run(false); }
  if (!ok) return; const p = at(e); if (q.mode === 'type') { if (native()) openKb(); } else if (q.mode === 'walk') { if (performance.now() - q.t > 600 || !walking()) return; if (onPic(p)) walkTo(...p); else I.press('a'); } else if (q.mode === 'tap') { const z = zoneAt(p); if (z) { buzz(8); z.f(); } else if (!I.zones.length) I.press(!I.wants('a', 12) && I.wants('left', 12) && I.wants('right', 12) ? p[0] < W / 2 ? 'left' : 'right' : 'a'); /* two sides to choose from: touch the side */ }
};
addEventListener('pointerup', e => end(e, true), true); addEventListener('pointercancel', e => end(e, false), true); const lost = () => { f = null; held = null; goal = null; stick.hidden = true; }; addEventListener('blur', lost);
function steer() { // the stick: eight directions. The world has four: a slant walks in turns, and slides along walls
  if (!walking()) { go(null); run(false); stick.hidden = true; return; } const dx = f.cx - f.x, dy = f.cy - f.y, q = Math.hypot(dx, dy), k = Math.min(1, R / (q || 1)); stick.hidden = false; stick.style.transform = `translate(${f.x}px,${f.y}px)`; knob.style.transform = `translate(${dx * k}px,${dy * k}px)`;
  const fast = q > R * .8; stick.classList.toggle('fast', fast); if (q < 10) { go(null); run(false); return; } used++; run(fast !== !!WD.S().opts.autorun); const P = WD.M.P; if (P.tx !== undefined) return;
  const h = dx < 0 ? 'left' : 'right', v = dy < 0 ? 'up' : 'down', a = Math.abs(dx), b = Math.abs(dy), hit = d => !free(P.x + DIR[d][0], P.y + DIR[d][1]); if (Math.min(a, b) > Math.max(a, b) * .45) { let d = P.dir === h ? v : h; if (hit(d)) d = d === h ? v : h; go(d); } else go(a > b ? h : v);
}
let sig = '', was = false; L.up.push(() => {
  const ty = !!I.typing; if (ty !== was) { was = ty; root.classList.toggle('typing', ty); if (ty) { drop(); wipe(); clearTimeout(shut); if (native() && document.activeElement !== inp) { try { inp.focus({ preventScroll: true }); } catch { } open = false; } } else { I.must = false; shut = setTimeout(() => { if (!I.typing) inp.blur(); }, 700); } if (I.touch) refit(); }
  if (WD) { if (f?.mode === 'stick') steer(); else if (goal) follow(); } if (!I.touch) return; if (native() && !open && window.visualViewport && visualViewport.height < innerHeight * .8) open = true; I.hush = native() && !open; pen.hidden = !I.hush; hint.hidden = used > 60 || !walking() || land();
  const s = chips.map(c => +!!c.when()).join(''); if (s !== sig) { sig = s; chips.forEach((c, i) => c.b.hidden = s[i] === '0'); }
});
for (const t of ['pointerup', 'touchend']) pen.addEventListener(t, openKb);
// ---- phone manners
let lock = null; const awake = async () => { if (lock || document.hidden) return; try { lock = await navigator.wakeLock?.request('screen'); lock?.addEventListener('release', () => { lock = null; }); } catch { lock = null; } };
export function initTouch() {
  document.body.append(root); if (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) touchMode(true);
  addEventListener('keydown', e => { if (e.isTrusted && e.key !== 'Unidentified' && I.touch && !e.target.closest?.('.save,.ghost')) touchMode(false); }, true); addEventListener('touchend', e => { if (native() && !open && !ui(e)) openKb(); }); // (iPhones: only the end of a touch may open the keyboard)
  for (const t of ['touchstart', 'touchmove', 'gesturestart', 'dblclick']) addEventListener(t, e => { if (I.touch && !e.target.closest?.('.save') && e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener('orientationchange', () => { setTimeout(refit, 120); setTimeout(refit, 500); }); window.visualViewport?.addEventListener('resize', refit); refit();
}
