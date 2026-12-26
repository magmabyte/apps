// Phones and tablets, without buttons. Walking: put a thumb anywhere and drag (a stick appears under it), or tap where to go / who to talk to.
// Everything else: tap the answer itself, tap to go on, swipe instead of arrow keys. Small signs at the edge appear only while they do something.
// Writing: a Spanish keyboard in two halves beside the picture (sideways, the phone's own one would hide the game).
import { W, H, area, view, fit, g } from './gfx.js'; import { I } from './input.js'; import { L, layer } from './loop.js';
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; }, buzz = n => { try { navigator.vibrate?.(n); } catch { } };
let WD = null; const root = el('div', 'tc'), left = el('div', 'chips l'), right = el('div', 'chips r'), kb = el('div', 'kb'), stick = el('div', 'stick', '<i></i>'), knob = stick.firstChild, hint = el('div', 'hint', 'Drag to walk, further to run. Tap a place or a person to go there. A: talk, look.'); root.append(kb, left, right, stick, hint); root.hidden = true; stick.hidden = hint.hidden = true;
// ---- signs at the edge
const walking = () => I.wants('walk') && !WD?.M.lock, chip = (box, label, name, act, when) => { const b = el('button', 'chip', label); b.type = 'button'; b.tabIndex = -1; b.setAttribute('aria-label', name); b.addEventListener('pointerdown', e => { e.stopPropagation(); buzz(8); act(); }); box.append(b); return { b, when }; };
const chips = [chip(left, '☰', 'Menú', () => I.press('menu'), () => walking()), chip(left, '←<small>X</small>', 'Atrás', () => I.press('b'), () => !I.typing && I.wants('b') && !I.wants('menu') && !I.wants('log')), chip(left, '✕', 'Dejarlo', () => I.type(['\nEscape']), () => I.typing && !I.must), chip(right, 'A', 'Hablar o mirar', () => { drop(); I.press('a'); }, () => walking()), chip(right, 'C<small>ES/EN</small>', 'Español / inglés', () => I.press('flip'), () => !I.typing && I.wants('flip')), chip(right, 'R<small>♪</small>', 'Otra vez', () => I.press('replay'), () => !I.typing && I.wants('replay'))];
// ---- Spanish keyboard in two halves (sideways)
let okKey = null; const KEYS = [['qwert', 'asdfg', 'zxcvb', 'áéíóú'], ['yuiop', 'hjklñ', ['n', 'm', 'ü', '⌫'], [' ', '⏎']]];
for (const half of KEYS) { const h = el('div', 'half'); for (const row of half) { const r = el('div', 'row'); for (const k of row) { const b = el('button', 'k' + (k === ' ' ? ' sp' : k === '⏎' ? ' go' : k === '⌫' ? ' fn' : /[áéíóúü]/.test(k) ? ' ac' : ''), k === ' ' ? 'espacio' : k === '⏎' ? 'OK' : k); if (k === '⏎') okKey = b; b.type = 'button'; b.tabIndex = -1; b.addEventListener('pointerdown', () => { if (!I.typing) return; b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 110); buzz(6); k === '⌫' ? I.back() : k === '⏎' ? I.enter() : I.type(k); }); r.append(b); } h.append(r); } kb.append(h); }
// ---- layout
// Always sideways. Held upright (or with the rotation lock on) the whole page is turned by 90 degrees, so turning the phone is all it takes.
const turned = () => I.touch && innerHeight > innerWidth, size = () => turned() ? [innerHeight, innerWidth] : [innerWidth, innerHeight], local = e => turned() ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
const inset = () => { const s = getComputedStyle(root); return [parseFloat(s.paddingLeft) || 0, parseFloat(s.paddingRight) || 0]; };
function place() { const [w, h] = size(); if (!I.typing) return { x: 0, y: 0, w, h }; const [l, r] = inset(), s = Math.max(150, Math.min(240, (w - l - r) * .235)); root.style.setProperty('--side', s + 'px'); return { x: l + s, y: 0, w: w - l - r - 2 * s, h }; }
const refit = () => { const b = document.body, t = turned(), [w, h] = size(); b.classList.toggle('turned', t); b.style.width = I.touch ? w + 'px' : ''; b.style.height = I.touch ? h + 'px' : ''; root.style.setProperty('--h', h + 'px'); b.style.left = t ? innerWidth + 'px' : ''; fit(); };
export function touchMode(on) { if (I.touch === on) return; I.touch = on; root.hidden = !on; document.body.classList.toggle('touch', on); area.f = on ? place : null; if (!on) { drop(); } refit(); }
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
  const o = WD.objAt(x, y); if (o && (!free(x, y) || o.opt?.script || o.opt?.text || WD.noteAt(o) || o.D.word && Math.abs(x - M.P.x) + Math.abs(y - M.P.y) === 1)) { for (let i = 0; i < o.D.w; i++) for (let j = 0; j < o.D.h; j++) round(o.x + i, o.y + j); return { out }; }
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
const at = e => { const [x, y] = local(e); return [(x - view.x) / view.k - view.ox, (y - view.y) / view.k]; }, onPic = ([x, y]) => x >= -view.ox && y >= 0 && x < W + view.ox && y < H, zoneAt = ([x, y]) => I.zones.findLast(q => x >= q.x - 1 && x <= q.x + q.w + 1 && y >= q.y - 1 && y <= q.y + q.h + 1);
const arrows = () => Dk.some(d => I.wants(d, 12)); let f = null; const R = 46;
const ui = e => e.target.closest?.('.chip,.k,.save');
addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch') { touchMode(true); awake(); } if (f && e.isPrimary && f.id !== e.pointerId) end({ pointerId: f.id }, false); /* its end was lost (a system gesture, a screenshot) */ if (ui(e) || f || e.button > 0 || L.paused || L.fade > .5 && !I.wants('a', 6)) return; /* some stories speak on a black screen: those words must go on, too */ const [x, y] = local(e); f = { id: e.pointerId, x, y, cx: x, cy: y, t: performance.now(), mode: 'tap', touch: e.pointerType !== 'mouse' };
  if (I.typing) f.mode = 'type'; else if (WD && walking()) { f.mode = 'walk'; if (goal) drop(); } else if (!I.zones.length && !arrows()) { f.mode = 'press'; I.press('a'); I.hold('a', true); }
}, true);
addEventListener('pointermove', e => {
  if (!f || e.pointerId !== f.id) return; [f.cx, f.cy] = local(e); const dx = f.cx - f.x, dy = f.cy - f.y, q = Math.hypot(dx, dy);
  if (f.mode === 'walk') { if (q > 9 && f.touch) f.mode = 'stick'; } if (f.mode === 'stick' && q > R * 1.5) { const k = (q - R * 1.5) / q; f.x += dx * k; f.y += dy * k; } // the stick comes along
  if (f.mode === 'tap' && f.touch && q > 20 || f.mode === 'swipe' && q > 34) { const d = Math.abs(dx) > Math.abs(dy) ? dx < 0 ? 'left' : 'right' : dy < 0 ? 'up' : 'down'; f.mode = 'swipe'; I.press(d); go(d); buzz(5); f.x = f.cx; f.y = f.cy; }
}, true);
const end = (e, ok) => {
  if (!f || e.pointerId !== f.id) return; const q = f; f = null; stick.hidden = true; if (q.mode === 'press') I.hold('a', false); else if (q.mode === 'stick' || q.mode === 'swipe') { go(null); run(false); }
  if (!ok) return; const p = at(e); if (q.mode === 'walk') { if (performance.now() - q.t > 600 || !walking()) return; if (onPic(p)) walkTo(...p); else I.press('a'); } else if (q.mode === 'tap') { const z = zoneAt(p); if (z) { buzz(8); z.f(); } else if (!I.zones.length) I.press(!I.wants('a', 12) && I.wants('left', 12) && I.wants('right', 12) ? p[0] < W / 2 ? 'left' : 'right' : 'a'); /* two sides to choose from: touch the side */ }
};
addEventListener('pointerup', e => end(e, true), true); addEventListener('pointercancel', e => end(e, false), true); const lost = () => { f = null; held = null; goal = null; stick.hidden = true; }; addEventListener('blur', lost);
function steer() { // the stick: eight directions. The world has four: a slant walks in turns, and slides along walls
  if (!walking()) { go(null); run(false); stick.hidden = true; return; } const dx = f.cx - f.x, dy = f.cy - f.y, q = Math.hypot(dx, dy), k = Math.min(1, R / (q || 1)); stick.hidden = false; stick.style.transform = `translate(${f.x}px,${f.y}px)`; knob.style.transform = `translate(${dx * k}px,${dy * k}px)`;
  const fast = q > R * .8; stick.classList.toggle('fast', fast); if (q < 10) { go(null); run(false); return; } used++; run(fast !== !!WD.S().opts.autorun); const P = WD.M.P; if (P.tx !== undefined) return;
  const h = dx < 0 ? 'left' : 'right', v = dy < 0 ? 'up' : 'down', a = Math.abs(dx), b = Math.abs(dy), hit = d => !free(P.x + DIR[d][0], P.y + DIR[d][1]); if (Math.min(a, b) > Math.max(a, b) * .45) { let d = P.dir === h ? v : h; if (hit(d)) d = d === h ? v : h; go(d); } else go(a > b ? h : v);
}
let sig = '', was = false; L.up.push(() => {
  const ty = !!I.typing; if (ty !== was) { was = ty; root.classList.toggle('typing', ty); if (ty) drop(); else I.must = I.blank = false; if (I.touch) refit(); }
  if (WD) { if (f?.mode === 'stick') steer(); else if (goal) follow(); } if (!I.touch) return; hint.hidden = used > 60 || !walking();
  if (walking()) chips[3].b.classList.toggle('on', WD.ahead()); if (ty) { const w = I.must || !I.blank ? 'OK' : 'No sé'; if (okKey.textContent !== w) okKey.textContent = w; } const s = chips.map(c => +!!c.when()).join(''); if (s !== sig) { sig = s; chips.forEach((c, i) => c.b.hidden = s[i] === '0'); }
});
// ---- phone manners
let lock = null; const awake = async () => { if (lock || document.hidden) return; try { lock = await navigator.wakeLock?.request('screen'); lock?.addEventListener('release', () => { lock = null; }); } catch { lock = null; } };
// Android: real full screen, held sideways (asked once, at the end of the first touch). iPhones have no such thing for pages: there the Home Screen icon opens the game without bars.
let asked = false; const full = async () => { if (asked || !I.touch) return; asked = true; const d = document.documentElement; if (matchMedia('(display-mode: fullscreen), (display-mode: standalone)').matches || navigator.standalone) return; try { await d.requestFullscreen?.({ navigationUI: 'hide' }); await screen.orientation?.lock?.('landscape'); } catch { } setTimeout(refit, 200); };
export function initTouch() {
  document.body.append(root); if (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) touchMode(true);
  addEventListener('keydown', e => { if (e.isTrusted && e.key !== 'Unidentified' && I.touch && !e.target.closest?.('.save')) touchMode(false); }, true);
  addEventListener('touchend', full); document.addEventListener('fullscreenchange', refit);
  for (const t of ['touchstart', 'touchmove', 'gesturestart', 'dblclick']) addEventListener(t, e => { if (I.touch && !e.target.closest?.('.save') && e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener('orientationchange', () => { setTimeout(refit, 120); setTimeout(refit, 500); }); window.visualViewport?.addEventListener('resize', refit); refit();
}
