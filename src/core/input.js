// Keyboard + gamepad → actions: up down left right a b menu flip(run/translate) 1-4. Text capture for typing.
const MAP = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', KeyW: 'up', KeyS: 'down', KeyA: 'left', KeyD: 'right', Enter: 'a', Space: 'a', KeyZ: 'a', KeyE: 'a', KeyX: 'b', Escape: 'b', Backspace: 'b', KeyM: 'menu', KeyC: 'flip', Tab: 'flip', KeyT: 'flip', KeyR: 'replay', ShiftLeft: 'run', ShiftRight: 'run', Digit1: '1', Digit2: '2', Digit3: '3', Digit4: '4', Numpad1: '1', Numpad2: '2', Numpad3: '3', Numpad4: '4' };
const down = new Set(), q = new Set(), hits = new Set(); let rep = {}; const typed = [];
export const I = {
  typing: false, any: false, last: 0, onFirst: [],
  down: a => down.has(a), hit(a) { if (hits.has(a)) { hits.delete(a); return true; } return false; }, peek: a => hits.has(a),
  // hit with auto-repeat for menus
  rep(a) { if (I.hit(a)) { rep[a] = 18; return true; } if (down.has(a) && rep[a] !== undefined && --rep[a] <= 0) { rep[a] = 5; return true; } return false; },
  chars() { return typed.splice(0); }, clear() { hits.clear(); q.clear(); typed.length = 0; },
  press(a) { q.add(a); }, hold(a, on = true) { on ? down.add(a) : down.delete(a); }, type(s) { for (const c of s) typed.push(c); }, enter() { typed.push('\nEnter'); },
  step() { for (const a of q) hits.add(a); q.clear(); pad(); }, end() { hits.clear(); I.any = false; },
};
const first = () => { I.any = true; I.last = performance.now(); for (const f of I.onFirst.splice(0)) f(); };
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey && e.key.length > 1) return; first();
  if (I.typing) { if (e.key === 'Enter' || e.key === 'Escape' || e.key === 'Tab') { typed.push('\n' + e.key); e.preventDefault(); } else if (e.key === 'Backspace') { typed.push('\b'); e.preventDefault(); } else if (e.key.length === 1) { typed.push(e.key); e.preventDefault(); } else if (e.key === 'Dead') { typed.push('´'); e.preventDefault(); } return; }
  const a = MAP[e.code]; if (!a) return; e.preventDefault(); if (!e.repeat) { q.add(a); down.add(a); }
});
addEventListener('keyup', e => { const a = MAP[e.code]; if (a) down.delete(a); }); addEventListener('blur', () => down.clear()); addEventListener('pointerdown', () => { first(); });
const PB = { 0: 'a', 1: 'b', 2: 'flip', 3: 'replay', 4: 'run', 5: 'run', 9: 'menu', 12: 'up', 13: 'down', 14: 'left', 15: 'right' }; let pd = {};
function pad() { const ps = navigator.getGamepads?.() || []; for (const p of ps) { if (!p) continue; const s = {}; for (const k in PB) if (p.buttons[k]?.pressed) s[PB[k]] = 1; if (p.axes[0] < -.5) s.left = 1; if (p.axes[0] > .5) s.right = 1; if (p.axes[1] < -.5) s.up = 1; if (p.axes[1] > .5) s.down = 1; for (const a of Object.values(PB)) { if (s[a] && !pd[a]) { hits.add(a); down.add(a); first(); } if (!s[a] && pd[a]) down.delete(a); } pd = s; break; } }
