// Phones and tablets: a handheld console around the screen. Portrait: picture on top, controls below. Landscape: controls left and right of the picture.
// The buttons carry the names of the keys (Enter, X, C, R, M), so every hint in the game is right on a phone too.
// Spelling uses our own keyboard: the phone's one would hide the picture and correct the player's Spanish.
import { canvas, W, H, area, fit } from './gfx.js'; import { I } from './input.js'; import { L } from './loop.js';
const el = (tag, cls, html = '') => { const e = document.createElement(tag); e.className = cls; e.innerHTML = html; return e; }, buzz = n => { if (I.haptics !== false) try { navigator.vibrate?.(n); } catch { } };
const root = el('div', 'tc'), left = el('div', 'side l'), right = el('div', 'side r'), kb = el('div', 'kb'); root.append(left, right, kb); root.hidden = true;
// ---- d-pad: one surface, the thumb may slide. Close to the middle = walk, further out = run
const pad = el('div', 'dpad', '<i class="u"></i><i class="d"></i><i class="le"></i><i class="ri"></i><b></b>'); let pid = null, dir = null;
const turn = d => { if (d === dir) return; if (dir) I.hold(dir, false); dir = d; pad.dataset.d = d || ''; if (d) { I.press(d); I.hold(d, true); buzz(6); } };
const move = e => { const r = pad.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 2 - 1, y = (e.clientY - r.top) / r.height * 2 - 1, q = Math.hypot(x, y); if (q < .2) { turn(null); return; } const ax = Math.abs(x), ay = Math.abs(y), hor = dir && /left|right/.test(dir); const h = hor ? ax * 1.25 > ay : ax > ay * (dir ? 1.25 : 1); I.hold('run', q > .55); turn(h ? x < 0 ? 'left' : 'right' : y < 0 ? 'up' : 'down'); };
const lift = e => { if (e.pointerId !== pid) return; pid = null; turn(null); I.hold('run', false); };
pad.addEventListener('pointerdown', e => { if (pid !== null) return; pid = e.pointerId; try { pad.setPointerCapture(pid); } catch { } move(e); }); pad.addEventListener('pointermove', e => { if (e.pointerId === pid) move(e); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) pad.addEventListener(t, lift);
// ---- buttons
const btn = (a, cls, label, sub = '') => { const b = el('button', 'bt ' + cls, `<span>${label}</span>${sub ? `<small>${sub}</small>` : ''}`); b.type = 'button'; b.tabIndex = -1; let id = null; b.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; try { b.setPointerCapture(id); } catch { } b.classList.add('on'); I.press(a); I.hold(a, true); buzz(8); }); for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(t, e => { if (e.pointerId !== id) return; id = null; b.classList.remove('on'); I.hold(a, false); }); return b; };
const small = el('div', 'small'), main = el('div', 'main'); small.append(btn('flip', 's', 'C', 'ES / EN'), btn('replay', 's', 'R', '♪')); main.append(btn('b', 'b', 'X'), btn('a', 'a', 'Enter')); const menu = el('div', 'small m'); menu.append(btn('menu', 's', 'M', 'Menú')); left.append(menu, pad); right.append(small, main);
// ---- Spanish keyboard, in two halves (side by side in portrait, one per thumb in landscape)
const KEYS = [['qwert', 'asdfg', 'zxcvb', 'áéíóú'], ['yuiop', 'hjklñ', ['n', 'm', 'ü', '✕', '⌫'], [' ', '⏎']]];
for (const half of KEYS) { const h = el('div', 'half'); for (const row of half) { const r = el('div', 'row'); for (const k of row) { const b = el('button', 'k' + (k === ' ' ? ' sp' : k === '⏎' ? ' go' : /[✕⌫]/.test(k) ? ' fn' : /[áéíóúü]/.test(k) ? ' ac' : ''), k === ' ' ? 'espacio' : k === '⏎' ? 'Enter' : k); b.type = 'button'; b.tabIndex = -1; b.addEventListener('pointerdown', () => { if (!I.typing) return; b.classList.add('on'); setTimeout(() => b.classList.remove('on'), 110); buzz(6); k === '⌫' ? I.back() : k === '⏎' ? I.enter() : k === '✕' ? I.type(['\nEscape']) : I.type(k); }); r.append(b); } h.append(r); } kb.append(h); }
// ---- layout
const inset = () => { const s = getComputedStyle(root); return ['top', 'right', 'bottom', 'left'].map(k => parseFloat(s.getPropertyValue('padding-' + k)) || 0); };
function box(w, h) { const [t, r, b, l] = inset(), typing = root.classList.contains('typing'), iw = w - l - r, ih = h - t - b; root.classList.toggle('land', w > h); if (w > h) { const s = typing ? Math.max(150, Math.min(230, iw * .235)) : Math.max(104, Math.min(170, iw * .155)); root.style.setProperty('--side', s + 'px'); return { x: l + s, y: t, w: iw - 2 * s, h: ih }; } const ch = Math.min(iw * H / W, ih * .5), low = t + ch + 8; root.style.setProperty('--top', low + 'px'); root.style.setProperty('--u', Math.max(38, Math.min(64, (h - low - b) / 7, iw / 6.6)) + 'px'); return { x: l, y: t + 4, w: iw, h: ch, smooth: true }; }
const refit = () => { if (I.touch) root.classList.toggle('land', innerWidth > innerHeight); fit(); };
export function touchMode(on) { if (I.touch === on) return; I.touch = on; root.hidden = !on; document.body.classList.toggle('touch', on); area.f = on ? box : null; if (!on) { turn(null); I.hold('run', false); } refit(); }
let was = false; L.up.push(() => { const t = !!I.typing; if (t !== was) { was = t; if (t) { turn(null); I.hold('run', false); } root.classList.toggle('typing', t); if (I.touch) refit(); } });
// ---- taps on the picture: the answer under the finger, or simply "go on"
const at = e => { const r = canvas.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
canvas.addEventListener('pointerdown', e => { if (e.button > 0 || L.paused || L.fade > .5) return; const [x, y] = at(e), touch = e.pointerType !== 'mouse'; const z = I.zones.findLast(q => x >= q.x - 1 && x <= q.x + q.w + 1 && y >= q.y - 1 && y <= q.y + q.h + 1); if (z) { buzz(8); z.f(); } else if (touch && !I.zones.length && !I.typing) I.press('a'); }, true);
// ---- phone manners
let lock = null; const awake = async () => { if (lock || document.hidden) return; try { lock = await navigator.wakeLock?.request('screen'); lock?.addEventListener('release', () => { lock = null; }); } catch { lock = null; } };
export function initTouch() {
  document.body.append(root); if (matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches) touchMode(true);
  addEventListener('pointerdown', e => { if (e.pointerType === 'touch') { touchMode(true); awake(); } }, true); addEventListener('keydown', e => { if (e.isTrusted && e.key !== 'Unidentified' && I.touch && !e.target.closest?.('.save')) touchMode(false); }, true);
  const inUi = e => !e.target.closest?.('.save'); for (const t of ['touchstart', 'touchmove', 'gesturestart', 'dblclick']) addEventListener(t, e => { if (I.touch && inUi(e) && e.cancelable) e.preventDefault(); }, { passive: false });
  addEventListener('orientationchange', () => { setTimeout(refit, 120); setTimeout(refit, 500); }); window.visualViewport?.addEventListener('resize', refit); addEventListener('blur', () => { pid = null; dir = null; pad.dataset.d = ''; }); refit();
}
