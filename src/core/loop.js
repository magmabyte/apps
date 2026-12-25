// Fixed-step loop + coroutine helpers. UI code is written as async functions that `await tick()`.
import { g, W, H, C, rect, drawParts } from './gfx.js'; import { I } from './input.js';
export const L = { layers: [], t: 0, turbo: 1, shake: 0, fade: 0, fadeCol: '#1c1530', flash: 0, flashCol: '#fff', up: [], idle: [], paused: false, onPause: null };
let waiters = []; export const tick = () => new Promise(r => waiters.push(r));
export async function wait(ms) { let n = Math.max(1, Math.round(ms * .06)); while (n--) await tick(); }
export async function tween(ms, fn, ease = t => t) { const n = Math.max(1, Math.round(ms * .06)); for (let i = 1; i <= n; i++) { fn(ease(i / n)); await tick(); } }
export const E = { out: t => 1 - (1 - t) ** 3, in: t => t ** 3, io: t => t < .5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2, back: t => 1 + 2.7 * (t - 1) ** 3 + 1.7 * (t - 1) ** 2, bounce: t => { const n = 7.56, d = 2.75; return t < 1 / d ? n * t * t : t < 2 / d ? n * (t -= 1.5 / d) * t + .75 : t < 2.5 / d ? n * (t -= 2.25 / d) * t + .9375 : n * (t -= 2.625 / d) * t + .984; } };
// layer: {draw(t)}; returns remover. over: also shown on top of a screen that is faded out
export function layer(draw, z = 0, over = false) { const l = { draw, z, over }; L.layers.push(l); L.layers.sort((a, b) => a.z - b.z); return () => { const i = L.layers.indexOf(l); if (i >= 0) L.layers.splice(i, 1); }; }
export async function fade(out = true, ms = 300, col = '#1c1530') { L.fadeCol = col; const a = L.fade, b = out ? 1 : 0; await tween(ms, t => L.fade = a + (b - a) * t); }
export async function flash(col = '#fff', ms = 250) { L.flashCol = col; await tween(ms, t => L.flash = 1 - t); L.flash = 0; }
export async function shake(ms = 300, p = 3) { await tween(ms, t => L.shake = p * (1 - t)); L.shake = 0; }
const broken = new WeakSet();
function draw() { I.zones.length = 0;
  g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1; rect(0, 0, W, H, '#1c1530'); if (L.shake) g.setTransform(1, 0, 0, 1, Math.round((Math.random() - .5) * 2 * L.shake), Math.round((Math.random() - .5) * 2 * L.shake));
  for (const l of L.layers.slice()) { g.globalAlpha = 1; try { l.draw(L.t); } catch (e) { if (!broken.has(l)) { broken.add(l); console.error('layer', e); } for (let i = 0; i < 12; i++) g.restore(); g.globalCompositeOperation = 'source-over'; g.imageSmoothingEnabled = false; g.setTransform(1, 0, 0, 1, 0, 0); } } // one broken layer never blanks the screen
  drawParts(!L.paused); g.setTransform(1, 0, 0, 1, 0, 0); if (L.flash) { g.globalAlpha = L.flash; rect(0, 0, W, H, L.flashCol); } if (L.fade) { g.globalAlpha = L.fade; rect(0, 0, W, H, L.fadeCol); if (L.fade > .9) for (const l of L.layers.slice()) if (l.over) { g.globalAlpha = 1; try { l.draw(L.t); } catch { } } } g.globalAlpha = 1; /* spoken lines stay readable on a black screen */ if (L.paused) L.onPause?.();
}
const mc = new MessageChannel(); let mr = null; mc.port1.onmessage = () => mr && mr(); const macro = () => new Promise(r => { mr = r; mc.port2.postMessage(0); });
let last = 0, acc = 0;
// Drawing happens only after a game step, so every animation has the same speed on 60, 120 and 144 Hz screens.
async function frame(now) {
  try {
    let dt = Math.min(100, now - last); last = now; if (Math.abs(dt - 16.667) < 2) dt = 16.6; // steady 60 Hz: exactly one step per frame
    if (L.paused && !L.bot) { acc = 0; draw(); return; } acc += dt * L.turbo; let n = 0;
    while (acc >= 16.6 && n < Math.max(4, L.turbo * 2)) {
      acc -= 16.6; n++; L.t++; I.step(); for (const u of L.up) try { u(L.t); } catch (e) { if (!broken.has(u)) { broken.add(u); console.error('update', e); } }
      if (!(I.typing && (I.pad && L.t % 3 || I.hush || I.touch && L.t % 10 < 3))) { const w = waiters; waiters = []; for (const r of w) r(); await macro(); } I.end(); // spelling with a gamepad: clocks run at a third of the speed; on a phone at 70 %, and they wait until the phone's keyboard is open
    }
    if (n >= 4 && L.turbo === 1) acc = 0; if (n) draw();
    if (L.turbo === 1) { const lim = L.fade > .98 ? 40 : 8; let k = 0; const quiet = L.fade > .98 || !L.calm || L.calm(); const job = () => { if (quiet) return L.idle.shift(); const i = L.idle.findIndex(j => !j.heavy); return i < 0 ? null : L.idle.splice(i, 1)[0]; }; let f; while (L.idle.length && (k++ === 0 && performance.now() - now < 11 || performance.now() - now < lim) && (f = job())) { try { f(); } catch (e) { console.warn('idle', e); } } } // bake future sprites in the time left over
  } catch (e) { console.error('frame', e); } finally { requestAnimationFrame(frame); }
}
export const start = () => requestAnimationFrame(t => { last = t; frame(t); });
