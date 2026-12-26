// Keyboard + gamepad → actions: up down left right a b menu flip(run/translate) replay log help 1-4. Text capture for typing.
const MAP = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right', Enter: 'a', NumpadEnter: 'a', Space: 'a', KeyZ: 'a', KeyE: 'a', KeyX: 'b', Escape: 'b', Backspace: 'b', KeyM: 'menu', KeyC: 'flip', Tab: 'flip', KeyT: 'flip', KeyR: 'replay', KeyH: 'log', F1: 'help', ShiftLeft: 'run', ShiftRight: 'run', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Digit5: '5', Numpad1: '1', Numpad2: '2', Numpad3: '3', Numpad4: '4', Numpad5: '5' };
const BYKEY = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', Enter: 'a', ' ': 'a', Escape: 'b', Backspace: 'b', Tab: 'flip', Shift: 'run' }; // devices that send no physical key code
const down = new Set(), q = new Set(), hits = new Set(), raw = new Map(); let rep = {}; const typed = []; let n = 0; const ask = {};
const DIRS = ['up', 'down', 'left', 'right'];
export const I = {
  typing: false, blank: false, /* nothing written yet: Enter means «I don't know» */ pad: false, touch: false,
  zones: [], zone(x, y, w, h, f) { I.zones.push({ x, y, w, h, f }); }, // drawn this frame: places a finger (or the mouse) can press
  // which keys the screen of this moment listens to (asked in the last half second)
  wants: (a, k = 30) => n - (ask[a] ?? -999) < k,
  any: false, last: 0, onFirst: [],
  down: a => down.has(a), hit(a) { ask[a] = n; if (hits.has(a)) { hits.delete(a); return true; } return false; }, peek: a => hits.has(a),
  // the direction pressed last wins, so changing direction feels immediate
  dir() { let d = null; for (const a of down) if (DIRS.includes(a)) d = a; return d; },
  // hit with auto-repeat for menus
  rep(a) { if (I.hit(a)) { rep[a] = 18; return true; } if (down.has(a) && rep[a] !== undefined && --rep[a] <= 0) { rep[a] = 5; return true; } return false; },
  chars() { return typed.splice(0); }, clear() { hits.clear(); q.clear(); typed.length = 0; rep = {}; },
  press(a) { q.add(a); }, hold(a, on = true) { down.delete(a); if (on) down.add(a); }, type(s) { for (const c of s) typed.push(c); }, enter() { typed.push('\nEnter'); }, back() { typed.push('\b'); },
  step() { n++; for (const a of q) hits.add(a); q.clear(); pad(); }, end() { hits.clear(); I.any = false; },
  reset() { down.clear(); raw.clear(); hits.clear(); q.clear(); rep = {}; dead = null; }, // focus lost: no key may stay stuck
};
const first = () => { I.any = true; I.last = performance.now(); for (const f of I.onFirst.splice(0)) f(); };
// Accents while typing: real dead keys (Spanish, US-International, Mac option keys), AltGr combinations, and plain US keyboards ( ; = ñ   ` then a = á ).
let dead = null; const ACUTE = { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', n: 'ñ', A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú', N: 'Ñ' };
function typeKey(e) {
  const k = e.key; if (k === 'Enter' || k === 'Escape' || k === 'Tab') { dead = null; if (!e.repeat) typed.push('\n' + k); return true; }
  if (k === 'Backspace') { dead = null; typed.push('\b'); return true; }
  if (k === 'Dead' || k === '`' || k === '´') { dead = e.code === 'KeyU' || e.shiftKey && e.code === 'Quote' && k === 'Dead' ? 'ü' : '´'; return true; }
  let c = k.length === 1 ? k : k === 'Process' || k === 'Unidentified' ? /^Key([A-Z])$/.exec(e.code)?.[1].toLowerCase() : null; if (!c) return false; if (e.repeat) return true; // a held letter must not count as several wrong letters
  if (c === ';') c = 'ñ'; if (dead) { c = dead === 'ü' && /u/i.test(c) ? (c === 'u' ? 'ü' : 'Ü') : ACUTE[c] || c; dead = null; if (c === ' ') return true; } typed.push(c); return true;
}
const own = e => e.target?.closest?.('textarea,input,button,select,a'); // real form fields (save window) keep their keys
addEventListener('keydown', e => {
  if (own(e)) return; const altgr = e.getModifierState?.('AltGraph') || e.ctrlKey && e.altKey; if ((e.ctrlKey || e.metaKey) && !(I.typing && altgr && !e.metaKey && (e.key.length === 1 || e.key === 'Dead'))) return; if (e.altKey && !I.typing) return; first(); I.pad = false;
  if (I.typing) { if (typeKey(e)) e.preventDefault(); return; }
  const a = MAP[e.code] || !e.code && BYKEY[e.key]; if (!a) return; e.preventDefault(); if (!e.repeat) { q.add(a); down.delete(a); down.add(a); raw.set(e.code || e.key, a); }
});
addEventListener('keyup', e => { if (e.key === 'Meta') { I.reset(); return; } const k = e.code || e.key, a = raw.get(k) || MAP[e.code]; raw.delete(k); if (a && ![...raw.values()].includes(a)) { down.delete(a); delete rep[a]; } }); // (macOS sends no keyup while Command is held)
addEventListener('blur', () => I.reset()); addEventListener('contextmenu', e => { if (I.touch && !own(e)) e.preventDefault(); else I.reset(); }); addEventListener('pointerdown', () => { first(); });
const PB = { 0: 'a', 1: 'b', 2: 'flip', 3: 'replay', 4: 'log', 5: 'run', 6: 'run', 7: 'run', 8: 'flip', 9: 'menu', 12: 'up', 13: 'down', 14: 'left', 15: 'right' }, PA = [...new Set(Object.values(PB))]; let pd = {}, padOff = false;
function pad() {
  if (padOff || !navigator.getGamepads) return; let ps; try { ps = navigator.getGamepads(); } catch { padOff = true; return; } // embedded pages may forbid gamepads
  const s = {}; for (const p of ps) { if (!p || !p.connected) continue; for (const k in PB) if (p.buttons[k]?.pressed) s[PB[k]] = 1; const [x = 0, y = 0] = p.axes, t = d => pd[d] ? .35 : .55; if (Math.max(Math.abs(x), Math.abs(y)) < 1.01) { if (x < -t('left')) s.left = 1; if (x > t('right')) s.right = 1; if (y < -t('up')) s.up = 1; if (y > t('down')) s.down = 1; } }
  for (const a of PA) { if (s[a] && !pd[a]) { hits.add(a); down.delete(a); down.add(a); I.pad = true; first(); } if (!s[a] && pd[a]) { down.delete(a); delete rep[a]; } } pd = s;
}
