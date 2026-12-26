// Fingers in menus and minigames. zonas(): tappable places that exist only while the loop of their own screen is running (call on() after every tick), so nothing under a message,
// a question or an animation can be pressed. In its first moments the screen swallows taps: one that was meant for the screen before answers nothing.
import { I } from '../core/input.js'; import { L } from '../core/loop.js'; import { C, text, tw, rrect } from '../core/gfx.js'; import { snd } from '../core/audio.js';
export const dedo = () => I.touch && !I.pad;
export function zonas(grace = 8) { let at = -99, n = 0; const vive = () => L.t - at < 2; return { vive, otra() { at = -99; }, /* new things in the same place: the short pause again */ on() { n = vive() ? n + 1 : 0; at = L.t; }, zone(x, y, w, h, f) { if (!vive()) return; if (n < grace) I.zone(-400, -200, 1200, 600, () => { }); else I.zone(x, y, w, h, f); }, todo(f = () => I.press('a')) { this.zone(-400, -200, 1200, 600, f); } }; }
// a button that only fingers need (keyboards have their hint line instead)
export function boton(z, t, x, y, w, h, f = () => I.press('a'), col = C.red) { z.zone(x - 2, y - 3, w + 4, h + 6, f); rrect(x, y, w, h, C.ink); rrect(x + 1, y + 1, w - 2, h - 2, col); text(t, x + w / 2, y + (h - 8 >> 1), { al: 'c', col: '#fff', font: tw(t) > w - 6 ? 'tiny' : 'main' }); }
// Scrolling: keys move the choice (and go round); a finger pulls the list along with it. → [choice, first visible line]
export function lista(i, top, n, vis, paso = 2) {
  const k = I.peek('up') || I.peek('down') ? paso : paso * 1.5 | 0, v = I.rep('up') ? 1 : I.rep('down') ? -1 : 0, ver = () => [i, Math.max(Math.min(top, i), i - vis + 1)]; if (!v || !n) return ver();
  if (dedo() && n > vis) { const t = Math.max(0, Math.min(n - vis, top + v * k)); if (t !== top) snd('move'); return [Math.max(t, Math.min(t + vis - 1, i)), t]; }
  i = (i + (v > 0 ? n - 1 : 1)) % n; snd('move'); return ver();
}
// Turning pages: → key = next; a finger pushes the page away to the left = next
export const hoja = () => ((I.rep('right') ? 1 : 0) - (I.rep('left') ? 1 : 0)) * (dedo() ? -1 : 1);
