// The shops: food for the journey, clothes (la ropa) and souvenirs for the player's room, plus the wardrobe.
// Every purchase is said in Spanish: prices are heard and paid, clothes are ordered in a sentence that agrees (una camisa roja).
import { g, W, H, C, text, tw, win, rect, rrect, para, burst } from '../core/gfx.js'; import { I } from '../core/input.js'; import { L, tick, layer, E } from '../core/loop.js'; import { snd } from '../core/audio.js'; import { S, save } from '../core/state.js'; import * as R from '../core/srs.js';
import { ITEMS } from '../data/items.js'; import { WORD } from '../data/vocab/index.js'; import { ROPA, COLORES, SLOTS, RECUERDOS, UN, forma, isPl, isFem, split, nombre, nombreEn, lookOf } from '../data/ropa.js'; import { dress } from '../data/art/people.js';
import { choose, say, ask, toast, card, COL } from './ui.js'; import { person } from './mapx.js'; import { M, OBJ, objSprite } from './world.js'; import { numEs, plural } from './menus.js';
const COLA = { el: COL.el, los: COL.el, la: COL.la, las: COL.la }, cap = s => s[0].toUpperCase() + s.slice(1);
// ---- wearing things
export function wear(k) { const q = split(k); if (!q) return; const s = ROPA[q[0]].slot; if (S.wear[s] === k) delete S.wear[s]; else { S.wear[s] = k; if (!S.closet.includes(k)) S.closet.push(k); } relook(); }
export function relook() { S.look = lookOf(S.look, S.wear); dress(S.look); if (M.P) M.P.look = S.look; }
export const gift = k => { if (!S.closet.includes(k)) S.closet.push(k); };
const tryOn = k => { const q = split(k), l = lookOf(S.look, q ? { ...S.wear, [ROPA[q[0]].slot]: k } : S.wear); dress(l); return l; };
// ---- backdrop and mirror
const DIRS = ['down', 'down', 'right', 'up', 'left'];
function scene(title, sub) { rect(0, 0, W, H, '#6b3a5c'); for (let x = 0 - 240; x < W + 60; x += 16) { rect(x, 0, 8, H, '#74406a'); rect(x, 0, 1, H, '#5c3050'); } rect(0, 0, W, 19, '#4a2542'); rect(0, 18, W, 1, '#e8b85a'); text(title, 10, 4, { font: 'big', col: '#ffe9c0' }); text(sub, W - 10, 6, { al: 'r', col: '#ffd84a' }); }
let mt = 0, mlast = 0; function mirror(look, t) { if (t - mlast > 5) mt = t; mlast = t; t -= mt; rrect(10, 27, 104, 146, '#8a5a2c'); rrect(12, 29, 100, 142, '#d8a24e'); rrect(15, 32, 94, 136, '#8a5a2c'); rect(16, 33, 92, 134, '#cfe6f0'); for (let i = 0; i < 8; i++) rect(16, 33 + i * 17, 92, 17, ['#dff0f6', '#d8ecf4', '#d0e8f2', '#c8e2ee', '#bedbe9', '#b4d3e4', '#a9cadd', '#9dc0d6'][i]); g.globalAlpha = .35; for (let i = 0; i < 40; i++) rect(24 + i, 33 + 60 - i, 12, 1, '#fff'); g.globalAlpha = 1; rrect(26, 138, 72, 12, '#7a92ac'); rrect(28, 136, 68, 11, '#8fa8c0'); const p = person(look, DIRS[(t >> 5) % 5], [0, 1, 0, 2][(t >> 3) & 3] * ((t >> 7) & 1)); g.drawImage(p, 0, 0, 16, 24, 30, 38, 64, 96); }
const swatch = (x, y, c, s = 12) => { rrect(x, y, s, s, C.ink); rect(x + 1, y + 1, s - 2, s - 2, COLORES[c].hex); if (c === 'dorado') { rect(x + 2, y + 2, 3, 1, '#fff'); rect(x + 2, y + 2, 1, 3, '#fff'); } };
const word = (r, x, y, o = {}) => { const f = o.font || 'main'; if (o.al === 'c') x -= (tw(r.art + ' ' + r.es, f) + 2) / 2; text(r.art, x, y, { font: f, col: COLA[r.art] }); return text(r.es, x + tw(r.art, f) + (f === 'big' ? 7 : 5), y, { font: f, col: o.col }); };
// ---- buying
export const priceOf = k => { const [q, c] = split(k); const p = ROPA[q].price * (COLORES[c].x || 1); return S.closet.some(z => z.startsWith(q + '.')) ? Math.round(p / 20) * 10 : p; };
const stock = z => Object.keys(ROPA).filter(k => ROPA[k].price && (S.flags.fin ? ROPA[k].z.length : ROPA[k].z.includes(z))), colores = z => Object.keys(COLORES).filter(c => (COLORES[c].z || 0) <= Math.max(z, S.gzone || 1));
// hear a price, find it, pay it. A wrong guess costs nothing: the seller explains and the deal is done.
export async function pay(who, total, o = {}) {
  if (total > S.coins) { await say(who, '{No tienes suficientes monedas.|You don\'t have enough coins.|3}', 'sad', o); return false; }
  const es = numEs(total), opts = new Set([total]); const D = total >= 1000 ? [100, -100, 1000, -1000, 200, 50, -500] : [10, -10, 20, 100, -100, 50, 5]; while (opts.size < 3) { const q = total + D[Math.random() * 7 | 0]; if (q > 0) opts.add(q); }
  const k = await ask(who, `{Son ${es} monedas.|That is ${es} coins.|0}`, [...opts].sort((a, b) => a - b).map(q => [`${q}`, q]), { cancel: null, ...o }); if (k === null) return false; S.coins -= total; snd('coin');
  if (k === total) await say(who, '{¡Perfecto! Aquí tienes.|Perfect! Here you go.|1}', 'happy', o); else await say(who, `{No, no… «${es}» es ${total}. ¡Los números son difíciles!|No, no… "${es}" is ${total}. Numbers are hard!|2}`, 'surprised', o); return true;
}
async function goods(who, stock, o) {
  for (; ;) { const r = await choose([...stock.map(id => ({ t: cap(ITEMS[id].es), sub: `${ITEMS[id].en} · ${ITEMS[id].price}` })), { t: 'Nada más', sub: 'nothing else' }], { title: `${S.coins} monedas`, x: 150, y: 20, minw: 110, vis: 9 }); if (r < 0 || r >= stock.length) return; const id = stock[r]; const n = await choose(['1', '2', '3', '5'].map(k => ({ t: k, sub: plural(id, +k) })), { title: '¿Cuántos?', x: 180, y: 50, z: 72 }); if (n < 0) continue; const m = [1, 2, 3, 5][n]; if (await pay(who, ITEMS[id].price * m, o)) S.items[id] = (S.items[id] || 0) + m; }
}
export async function shop(who, stock, o = {}) {
  const z = S.zone, more = !L.bot && M.def?.indoor && z > 1; // (the autoplayer only buys food)
  if (!more) { await say(who, '{¡Bienvenid<o|a>! ¿Qué quieres comprar?|Welcome! What do you want to buy?|2}', 'happy', o); await goods(who, stock, o); }
  else for (let first = true; ; first = false) {
    const a = await ask(who, first ? '{¡Bienvenid<o|a>! ¿Qué quieres comprar?|Welcome! What do you want to buy?|2}' : '{¿Algo más?|Anything else?|3}', [['{Cosas para el viaje|Things for the journey|3}', 'food'], ['{Ropa|Clothes|2}', 'ropa'], ['{Un recuerdo para mi cuarto|A souvenir for my room|4}', 'rec'], ['{Nada más, gracias|Nothing else, thanks|1}', null]], { cancel: null, mood: 'happy', ...o }); if (!a) break;
    if (a === 'food') await goods(who, stock, o); if (a === 'ropa') await ropa(who, o); if (a === 'rec') await recuerdos(who, o);
  }
  await say(who, '{¡Gracias! ¡Hasta luego!|Thank you! See you later!|1}', 'happy', o);
}
// ---- la ropa: choose a piece, choose a colour in front of the mirror, then order it in Spanish
export async function ropa(who = 'tendera', o = {}) {
  const z = Math.max(2, S.zone), list = stock(z), cs = colores(z); let i = 0, top = 0, ci = 0, mode = 0; const V = 7; const cur = () => ROPA[list[i]], key = () => `${list[i]}.${cs[ci]}`;
  const pre = () => mode ? key() : S.closet.find(k => k.startsWith(list[i] + '.')) || `${list[i]}.${cs[(i * 3 + 1) % Math.min(cs.length, 9)]}`;
  const off = layer(t => {
    scene('LA ROPA', `${S.coins} monedas`); mirror(tryOn(pre()), t); win(122, 27, 188, 112, {});
    if (!mode) { list.slice(top, top + V).forEach((k, q) => { const y = 35 + q * 14, r = ROPA[k]; if (top + q === i) rrect(127, y - 3, 178, 14, '#ffe7a3'); word(r, 133, y); const own = S.closet.filter(c => c.startsWith(k + '.')); own.slice(0, 4).forEach((c, j) => rect(262 - j * 6, y + 2, 5, 5, COLORES[c.split('.')[1]].hex)); text(own.length ? Math.round(r.price / 20) * 10 : r.price, 300, y, { al: 'r', col: C.gold }); }); if (top) text('↑', 299, 28, { col: C.blue }); if (top + V < list.length) text('↓', 299, 130, { col: C.blue }); }
    else { const r = cur(); word(r, 216, 34, { al: 'c', font: 'big' }); cs.forEach((c, q) => { const x = 141 + (q % 6) * 26, y = 56 + (q / 6 | 0) * 24; if (q === ci) rrect(x - 3, y - 3, 22, 22, C.red); swatch(x, y, c, 16); if (S.closet.includes(`${list[i]}.${c}`)) text('✓', x + 5, y + 4, { col: '#fff', ol: C.ink }); }); const c = cs[ci]; text(c, 216, 106, { al: 'c', font: 'big' }); text(COLORES[c].en, 216, 123, { al: 'c', col: COL.en }); }
    win(122, 146, 188, 27, {}); const k = key(), own = mode && S.closet.includes(k); if (!mode) { text(cur().en, 131, 152, { col: COL.en }); text(S.closet.some(c => c.startsWith(list[i] + '.')) ? 'otro color: mitad de precio' : '', 301, 152, { al: 'r', font: 'tiny', col: C.green }); text('Enter: color · X: volver', 131, 163, { font: 'tiny', col: C.soft }); } else { text(own ? (S.wear[cur().slot] === k ? 'La llevas ahora.' : 'Ya está en tu armario.').replace('La', { el: 'Lo', la: 'La', los: 'Los', las: 'Las' }[cur().art]) : `${priceOf(k)} monedas`, 131, 152, { col: own ? C.green : priceOf(k) > S.coins ? C.red : C.ink }); text(own ? 'Enter: poner / quitar · X: volver' : 'Enter: pedir · X: volver', 131, 163, { font: 'tiny', col: C.soft }); }
  }, 58); I.clear(); snd('open');
  for (; ;) {
    await tick(); if (!mode) { if (I.rep('up')) { i = (i + list.length - 1) % list.length; snd('move'); } if (I.rep('down')) { i = (i + 1) % list.length; snd('move'); } top = Math.max(Math.min(top, i), i - V + 1); if (I.hit('a')) { mode = 1; snd('ok'); I.clear(); } if (I.hit('b')) break; continue; }
    for (const [k, d] of [['left', -1], ['right', 1], ['up', -6], ['down', 6]]) if (I.rep(k)) { const n = ci + d; if (n >= 0 && n < cs.length) { ci = n; snd('move'); } } if (I.hit('b')) { mode = 0; snd('back'); I.clear(); continue; }
    if (I.hit('a')) { const k = key(); if (S.closet.includes(k)) { wear(k); snd('stick'); continue; } if (await order(who, k, o)) mode = 0; I.clear(); }
  } off(); snd('back'); save();
}
const swap = a => ({ el: 'la', la: 'el', los: 'las', las: 'los' })[a];
async function order(who, k, o) {
  const [q, c] = split(k), r = ROPA[q], fem = isFem(r), pl = isPl(r), full = priceOf(k); if (full > S.coins) { await say(who, '{No tienes suficientes monedas.|You don\'t have enough coins.|3}', 'sad', o); return false; }
  const f = (art, ad) => `Quiero ${UN[art]} ${r.es} ${ad}.`, right = f(r.art, forma(c, fem, pl)); const bad = [f(r.art, forma(c, !fem, pl)), f(swap(r.art), forma(c, fem, pl)), f(r.art, forma(c, fem, !pl))].filter((s, i, a) => s !== right && a.indexOf(s) === i).slice(0, 2); const all = [right, ...bad].sort(() => Math.random() - .5);
  const a = await ask(who, '{¿Qué quieres?|What would you like?|1}', all.map(s => [`{${s}|${s}|0}`, s]), { cancel: null, ...o }); if (!a) return false; const ok = a === right; S.stats.asked++; if (ok) S.stats.right++; for (const id of [r.w, c]) if (WORD[id]) { if (!R.seen(id)) R.learn(id); R.grade(id, ok); }
  let p = full; snd(ok ? 'good' : 'wrong'); if (ok) { p = full - Math.max(10, Math.round(full / 100) * 10); await say(who, `{¡Qué bien lo dices!|How well you say it!|3} {${cap(nombre(k, 1))}, con descuento.|${cap(nombreEn(k, 1))}, with a discount.|4}`, 'happy', o); }
  else { await say(who, `{Casi: «${nombre(k, 1)}».|Almost: "${nombre(k, 1)}".|2} {La ropa y su color van juntos.|Clothes and their colour go together.|5}`, 'happy', o); toast(`${r.art} ${r.es} → ${UN[r.art]}, ${forma(c, fem, pl)}`, `${pl ? 'plural, ' : ''}${fem ? 'feminine' : 'masculine'}${pl ? '' : ', just one'}`, COLA[r.art]); }
  if (!await ask(who, `{Son ${numEs(p)} monedas.|That is ${p} coins.|0}`, [['{Sí, aquí tienes.|Yes, here you are.|2}', true], ['{Ahora no, gracias.|Not now, thanks.|2}', false]], { cancel: false, ...o })) return false;
  S.coins -= p; snd('coin'); wear(k); snd('perfect'); burst(62, 90, 40, { c: [COLORES[c].hex, '#fff', '#ffd84a'], v: 2.4 }); const V = pl ? 'quedan' : 'queda'; const L2 = [`{¡Te ${V} muy bien!|It suits you very well!|3}`, `{¡Mírate en el espejo!|Look at yourself in the mirror!|3}`, `{¡Qué elegante!|How elegant!|1}`]; await say(who, L2[S.closet.length % 3], 'happy', o); if (S.closet.length === 1) toast('Tu ropa está en el menú', 'Menu, Ropa: change your clothes at any time', C.green); return true;
}
// ---- the wardrobe (pause menu)
export async function armario() {
  let i = 0, top = 0; const V = 9; const rows = [null, ...[...S.closet].sort((a, b) => SLOTS.indexOf(ROPA[split(a)[0]].slot) - SLOTS.indexOf(ROPA[split(b)[0]].slot) || a.localeCompare(b))]; const on = k => k ? Object.values(S.wear).includes(k) : !Object.keys(S.wear).length;
  const off = layer(t => { scene('MI ROPA', `${S.closet.length} cosas`); const k = rows[i], s = k && ROPA[split(k)[0]].slot; mirror(k ? tryOn(k) : on(null) ? S.look : lookOf(S.look, {}), t); win(122, 27, 188, 146, {}); rows.slice(top, top + V).forEach((k, q) => { const y = 35 + q * 13; if (top + q === i) rrect(127, y - 3, 178, 13, '#ffe7a3'); if (!k) text('Mi ropa de siempre', 133, y); else { const [g2, c] = split(k), r = ROPA[g2]; swatch(132, y - 1, c, 10); word({ art: r.art, es: `${r.es} ${forma(c, isFem(r), isPl(r))}` }, 147, y); } if (on(k)) text('✓', 298, y, { al: 'r', col: C.green }); }); if (top) text('↑', 299, 27, { col: C.blue }); if (top + V < rows.length) text('↓', 299, 145, { col: C.blue }); rect(128, 155, 176, 1, C.line); text(k ? nombreEn(k) : 'my usual clothes', 132, 161, { font: 'tiny', col: COL.en }); text('Enter: poner / quitar', 300, 161, { al: 'r', font: 'tiny', col: C.soft }); }, 80); I.clear(); snd('open');
  for (; ;) { await tick(); if (I.rep('up')) { i = (i + rows.length - 1) % rows.length; snd('move'); } if (I.rep('down')) { i = (i + 1) % rows.length; snd('move'); } top = Math.max(Math.min(top, i), i - V + 1); if (I.hit('a')) { if (rows[i]) wear(rows[i]); else { S.wear = {}; relook(); } snd('stick'); } if (I.hit('b')) break; } off(); snd('back');
}
// ---- souvenirs: real objects that appear in the player's room
export async function recuerdos(who, o = {}) {
  const z = Math.max(2, S.zone); let i = 0; const list = Object.keys(RECUERDOS).filter(k => S.flags.fin || RECUERDOS[k].z === z); const w = k => WORD[OBJ[RECUERDOS[k].o].word]; let top = 0; const V = 7;
  const off = layer(t => { scene('RECUERDOS', `${S.coins} monedas`); rrect(10, 27, 104, 146, C.ink); rrect(11, 28, 102, 144, '#f3dfb0'); rect(11, 118, 102, 52, '#b87a48'); for (let y = 118; y < 170; y += 10) rect(11, y, 102, 1, '#a0683c'); rect(11, 112, 102, 6, '#8a5530'); const d = RECUERDOS[list[i]], D = OBJ[d.o], s = objSprite(d.o, null, D.frames > 1 ? (t >> 3) % D.frames : 0), wall = d.y === 1, y0 = wall ? 88 : 152; g.drawImage(s, 0, 0, s.width, s.height, Math.round(62 - s.width), y0 - s.height * 2, s.width * 2, s.height * 2); text('para tu cuarto', 62, 36, { al: 'c', font: 'tiny', col: '#8a5530' }); win(122, 27, 188, 112, {}); list.slice(top, top + V).forEach((k, q) => { const y = 35 + q * 14; if (top + q === i) rrect(127, y - 3, 178, 14, '#ffe7a3'); word(w(k), 133, y); const own = S.room.includes(k); text(own ? '✓' : RECUERDOS[k].price, 300, y, { al: 'r', col: own ? C.green : C.gold }); }); win(122, 146, 188, 27, {}); text(w(list[i]).en, 131, 152, { col: COL.en }); text(S.room.includes(list[i]) ? 'Está en tu cuarto, en casa de Rosa.' : 'Enter: comprar · X: volver', 131, 163, { font: 'tiny', col: C.soft }); }, 58); I.clear(); snd('open');
  for (; ;) { await tick(); if (I.rep('up')) { i = (i + list.length - 1) % list.length; snd('move'); } if (I.rep('down')) { i = (i + 1) % list.length; snd('move'); } top = Math.max(Math.min(top, i), i - V + 1); if (I.hit('b')) break; if (I.hit('a')) { const k = list[i]; if (S.room.includes(k)) { snd('bump'); continue; } if (await pay(who, RECUERDOS[k].price, o)) { S.room.push(k); const v = w(k); if (!R.seen(v.id)) { R.learn(v.id); await card(v.id); } snd('perfect'); await say(who, '{Lo mandamos a casa de Rosa.|We will send it to Rosa\'s house.|4} {Mira en tu cuarto.|Look in your room.|3}', 'happy', o); } I.clear(); } } off(); snd('back'); save();
}
// put the souvenirs into the room every time the map is entered (a new list of objects)
let last = null; L.up.push(() => { if (!M.objs || M.objs === last) return; last = M.objs; if (M.id !== 'casa_rosa_2') return; for (const k of S.room) { const d = RECUERDOS[k]; if (d) M.add(d.o, d.x, d.y); } });
