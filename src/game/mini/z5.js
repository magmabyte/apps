// Zone 5 minigames: neon signs, the taxi, whispering, tango, the sphinx's tablets. All reusable: see the comment over each export.
// Every game has an `if (L.bot)` shortcut for the autoplayer and speaks its lines through voice(vkey(who, es)).
import { g, W, H, C, text, tw, win, rect, rrect, wrap, burst, mk } from '../../core/gfx.js';
import { I } from '../../core/input.js';
import { L, tick, wait, layer, tween, E, shake } from '../../core/loop.js';
import { snd, voice, vkey, A, music, jingle } from '../../core/audio.js';
import { S } from '../../core/state.js';
import * as R from '../../core/srs.js';
import { WORD } from '../../data/vocab/index.js';
import { M, OBJ, objSprite, person } from '../world.js';
import { ask, drawPortrait, NAMES, plain, sayWord, COL } from '../ui.js';

const shuf = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
const fit = (s, w) => tw(s) > w ? 'tiny' : 'main';
const DV = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // up right down left

// Lines spoken by the minigames that do not appear in the map scripts (for the voice extractor): [speaker, español]
export const VOCES = [];
const line = (who, es) => { VOCES.push([who, es]); return es; };
export const PASOS = {
  adelante: { es: line('astor', '¡Adelante!'), en: 'forward', k: 'up' }, atras: { es: line('astor', '¡Atrás!'), en: 'back', k: 'down' },
  izquierda: { es: line('astor', '¡Izquierda!'), en: 'left', k: 'left' }, derecha: { es: line('astor', '¡Derecha!'), en: 'right', k: 'right' },
  gira: { es: line('astor', '¡Gira!'), en: 'spin', k: 'a' }, para: { es: line('astor', '¡Para!'), en: 'stop!', k: null },
};
const ORD = ['primera', 'segunda', 'tercera', 'cuarta', 'quinta'], ORDEN = ['1st', '2nd', '3rd', '4th', '5th'];
const giro = (d, n) => n === 0 ? `Gira a la ${d} en la primera calle.` : `Sigue recto y gira a la ${d} en la ${ORD[n]} calle.`;
const giroEn = (d, n) => `Turn ${d === 'izquierda' ? 'left' : 'right'} at the ${ORDEN[n]} street.`;
for (const d of ['izquierda', 'derecha']) for (let n = 0; n < 5; n++) line('hombre', giro(d, n));
const RECTO = line('hombre', 'Sigue recto. ¡Ya casi llegamos!'), MAL = [line('hombre', '¡Ay! Por ahí no.'), line('hombre', '¡La otra izquierda!'), line('hombre', '¡La otra derecha!')];

// give a speaker id that is not a person (a stone, a sphinx) a name plate
export const nombra = (id, name) => { NAMES[id] ||= name; };

// ---------------------------------------------------------------------------------------------- multiple choice inside a conversation
// elige(s, who, '{pregunta}', [['{label}', value], …], correctValue, {word}) → chosen value. Shuffles, grades `word`, and lets the autoplayer pass.
export async function elige(s, who, q, opts, right, o = {}) {
  let v; if (L.bot) { v = o.sure || L.bot.roll() ? right : opts.find(x => x[1] !== right)[1]; await tick(); } else v = await s.ask(who, q, o.keep ? opts : shuf(opts), o.ask || {});
  if (o.word) R.grade(o.word, v === right); if (v === right) { snd('good'); burst(W / 2, H - 70, 12, { c: ['#ffd84a', '#fff', '#6fe08a'], up: 1 }); } else snd('bump'); return v;
}

// ---------------------------------------------------------------------------------------------- neon
// LETREROS: glowing names over the city's buildings. {mapId: [{flag, t, x, y (px, centre), col}]}; dark dots until the flag is set.
export const LETREROS = {}; let mapa = '', desde = 0;
const glowText = (t, x, y, col, a = 1, font = 'main') => { g.globalAlpha = .22 * a; for (const [i, j] of [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, 1], [1, -1], [-1, 1]]) text(t, x + i, y + j, { al: 'c', col, font }); g.globalAlpha = a; text(t, x, y, { al: 'c', col: '#fffdf4', font }); g.globalAlpha = 1; };
layer(t => {
  if (mapa !== M.id) { mapa = M.id; desde = t; } const Ls = LETREROS[M.id]; if (!Ls || !M.visible) return;
  Ls.forEach((q, i) => { const w = tw(q.t) + 14, x = q.x - M.camx, y = q.y - M.camy; if (x < -60 || x > W + 60 || y < -20 || y > H + 20 || y < 40 && x < 175 && t - desde < 170) return; // leave the banner with the town's name alone
    rrect(x - w / 2, y - 4, w, 16, '#15102a'); rrect(x - w / 2 + 1, y - 3, w - 2, 14, '#2a2148');
    const on = S.flags[q.flag]; if (on) { const f = (t + i * 77) % 260 < 4 ? .45 : 1; g.globalAlpha = .16 * f; rrect(x - w / 2 - 5, y - 8, w + 10, 24, q.col); g.globalAlpha = 1; g.strokeStyle = q.col; g.globalAlpha = f; g.strokeRect(Math.round(x - w / 2) + 1.5, Math.round(y) - 2.5, Math.round(w) - 4, 12); g.globalAlpha = 1; glowText(q.t, x, y + 1, q.col, f); }
    else { g.globalAlpha = .5; for (let k = 0; k < Math.floor((w - 12) / 5); k++) rect(x - w / 2 + 8 + k * 5, y + 4, 2, 2, (t + k * 9 + i * 31) % 170 < 6 ? '#a9c4e8' : '#54487a'); g.globalAlpha = 1; } });
}, .5); // above the world, under banners and boxes

// harbour: the lights of the city tremble on the water. rooftop: stars, a skyline and, far away, a lighthouse without a light
const SKY = [[0, 26, 22], [24, 18, 34], [40, 24, 27], [62, 16, 18], [76, 28, 24], [102, 14, 32], [114, 22, 20], [134, 30, 26], [162, 18, 19], [178, 26, 30], [202, 20, 22], [220, 24, 16]];
layer(t => {
  if (!M.visible || !M.def) return;
  if (M.id === 'ciudad_plata' && M.camy + H > 41 * 16) { const D = M.def.ground, y0 = Math.max(41 * 16, M.camy) - M.camy; g.globalCompositeOperation = 'lighter';
    for (const [lx, col] of [[5, '#6ac4ff'], [9, '#ffcf8a'], [17, '#ff9a6a'], [20, '#ffcf8a'], [31, '#ffcf8a'], [34, '#c58aff'], [47, '#ffcf8a']]) for (let y = y0; y < H; y += 3) { const wy = y + M.camy, k = 1 - (wy - 656) / 100; if (k <= 0) break; const wob = Math.sin(wy * .5 + t * .06 + lx) * 3, w = 5 + 4 * Math.sin(wy * .9 - t * .04 + lx * 3), x = lx * 16 + 8 + wob - w; const a = D[wy >> 4]?.[(x >> 4)], b = D[wy >> 4]?.[(x + 2 * w) >> 4]; if (!'~v'.includes(a) || !'~v'.includes(b)) continue; g.globalAlpha = .34 * k; rect(x - M.camx, y, 2 * w, 1, col); }
    g.globalAlpha = 1; g.globalCompositeOperation = 'source-over'; }
  if (M.id === 'azotea_plata') { const X0 = 32, X1 = 256, ban = t - desde < 175; rect(0, ban ? 34 : 0, 32, H, '#04030c'); rect(288, 0, 32, H, '#04030c'); rect(0, 174, W, 6, '#04030c'); [[62, '#0a0c26'], [78, '#10133a'], [96, '#181d4c']].forEach(([y, c]) => rect(X1 + 8, y, W, 120 - y, c)); for (let q = 0; q < 60; q++) { const x = q * 97 % W, y = q * 53 % 132; if (x > X0 - 4 && x < X1 + 4 && y > 14) continue; if (ban && y < 34 && x < 120) continue; rect(x, y, 1, 1, (t + q * 23) % 150 < 12 ? '#fff' : '#8a90c8'); }
    rect(X1 + 8, 118, W - X1 - 8, H - 118, '#141a3c'); for (let q = 0; q < 7; q++) rect(X1 + 12 + q * 29 % 48, 124 + q * 7, 7, 1, (t + q * 40) % 160 < 80 ? '#2c3870' : '#222c5c'); // the sea
    rect(287, 84, 9, 34, '#05040c'); rect(285, 80, 13, 4, '#05040c'); rect(288, 72, 7, 8, '#05040c'); rect(289, 69, 5, 3, '#05040c'); rect(280, 115, 24, 5, '#05040c'); // the dead lighthouse
    SKY.forEach(([x, w, h], n) => { rect(x, H - h, w, h, n % 2 ? '#1f1840' : '#2a2150'); for (let a = 3; a < w - 3; a += 5) for (let b = 4; b < h - 2; b += 6) if ((a * 7 + b * 5 + n * 3) % 5 < 3 && (t + a * 31 + b * 17 + n * 50) % 900 > 40) rect(x + a, H - h + b, 2, 3, '#ffcf6a'); }); }
}, .4);

// neon(s, 'farmacia', '#5cf08a') : mend a neon sign by putting back its missing letters. → mistakes
export async function neon(s, id, col = '#ff5fa8') {
  const v = WORD[id], w = v.es.toUpperCase(), n = w.length; if (L.bot) { R.grade(id, L.bot.roll()); return 0; }
  const idx = shuf([...w].map((c, i) => i).filter(i => /\p{L}/u.test(w[i]))).slice(0, Math.min(4, Math.max(2, n >> 1))).sort((a, b) => a - b); const got = new Set([...Array(n).keys()].filter(i => !idx.includes(i)));
  const sib = 'AEIOURSTLNMCDPBVHFGJ'; let k = 0, sel = 0, miss = 0, lit = 0, ops = [], bad = 0, dead = []; const mkOps = () => { const r = w[idx[k]], o = [r]; const pool = shuf([...('AEIOU'.includes(r) ? 'AEIOU' : { C: 'SQZK', S: 'CZX', H: 'JFG', B: 'VDP', F: 'PHV', R: 'LNR' }[r] || sib)]); for (const c of pool) if (o.length < 4 && !o.includes(c)) o.push(c); for (const c of sib) if (o.length < 4 && !o.includes(c)) o.push(c); ops = shuf(o); sel = 0; dead = []; }; mkOps(); const go = d => { do sel = (sel + d + 4) % 4; while (dead.includes(sel)); snd('move'); };
  const cw = Math.min(26, Math.floor(270 / n));
  const off = layer(t => { g.globalAlpha = .82; rect(0, 0, W, H, '#0e0a20'); g.globalAlpha = 1; const x0 = W / 2 - n * cw / 2; for (let i = 0; i < 9; i++) for (let j = 0; j < 3; j++) { rrect(18 + i * 32, 10 + j * 13 + (i % 2) * 6, 30, 11, '#241c40'); } rrect(x0 - 12, 30, n * cw + 24, 52, '#0a0716'); rrect(x0 - 10, 32, n * cw + 20, 48, '#1d1636'); g.strokeStyle = lit ? col : '#4a3f70'; g.lineWidth = 2; g.strokeRect(Math.round(x0) - 7, 35, n * cw + 14, 42); g.lineWidth = 1; if (lit) { g.globalAlpha = .18 + .06 * Math.sin(t * .3); rrect(x0 - 20, 22, n * cw + 40, 68, col); g.globalAlpha = 1; }
    [...w].forEach((c, i) => { const x = x0 + i * cw + cw / 2; if (got.has(i)) glowText(c, x, 48, col, lit || (t + i * 13) % 90 > 3 ? 1 : .5, 'big'); else { const cur = i === idx[k]; rect(x - cw / 2 + 4, 66, cw - 8, 2, cur && (t >> 4) & 1 ? '#fff' : '#6a5c94'); if (cur) text('▼', x, 24 + ((t >> 4) & 1), { al: 'c', col: '#ffe27a' }); if ((t + i * 23) % 70 < 5) burst(x, 56, 1, { c: '#9ad0ff', v: .8, l: 14 }); } });
    if (!lit) { ops.forEach((c, i) => { const x = W / 2 - 78 + i * 40, on = i === sel; rrect(x, 100 + (on ? -2 : 0), 34, 30, on ? '#ffe27a' : '#6a5c94'); rrect(x + 1, 101 + (on ? -2 : 0), 32, 28, on && bad ? '#8a2f3e' : '#2a2148'); text(c, x + 17, 108 + (on ? -2 : 0), { font: 'big', al: 'c', col: dead.includes(i) ? '#453a68' : on ? '#fff' : '#b8a8e0' }); }); }
    text(v.en, W / 2, 140, { al: 'c', col: '#b8a8e0' }); text(lit ? '' : 'Put the missing letters back:  ← →  Enter', W / 2, 158, { al: 'c', font: 'tiny', col: '#7a6ca6' }); }, 78);
  I.clear(); sayWord(v); for (; k < idx.length;) { await tick(); if (I.rep('left')) go(3); if (I.rep('right')) go(1); for (let q = 0; q < 4; q++) if (I.hit(String(q + 1)) && !dead.includes(q)) sel = q; if (I.hit('replay')) sayWord(v); if (I.hit('a')) { if (ops[sel] === w[idx[k]]) { got.add(idx[k]); snd('letter', k * 2 + 2); burst(W / 2 - n * cw / 2 + idx[k] * cw + cw / 2, 56, 14, { c: [col, '#fff'], v: 1.6 }); k++; if (k < idx.length) mkOps(); } else { miss++; bad = 1; snd('wrong'); await shake(160, 2); bad = 0; dead.push(sel); go(1); } } }
  R.grade(id, miss === 0); await wait(200); for (const q of [1, 0, 1, 0, 1]) { lit = q; snd(q ? 'voz' : 'tickk'); await wait(70); } snd('perfect'); sayWord(v); for (let q = 0; q < 4; q++) { burst(60 + Math.random() * 200, 56, 14, { c: [col, '#fff', '#ffe27a'], v: 2 }); await wait(140); } await wait(500); off(); return miss;
}

// ---------------------------------------------------------------------------------------------- taxi
// taxi(s, {to:'museo', name, look, ride: 0|1|2, start:[i,j,heading]}) : drive by spoken directions. ← → choose the next turn *from the driver's point of view*.
// ride 0 shows a hint arrow, 1 text only, 2 the text fades (listen!). → {wrong, stars}
const TX = [22, 77, 132, 187, 242, 297], TY = [14, 50, 86, 122]; // crossings
export const LUGARES = { farmacia: [0, 0, 'FARMACIA', '#5cf08a'], museo: [2, 0, 'MUSEO', '#ffd84a'], hospital: [4, 0, 'HOSPITAL', '#ff6a7a'], parque: [1, 1, 'PARQUE', '#4fd07a'], restaurante: [3, 1, 'CAFÉ', '#ff9a4a'], hotel: [0, 2, 'HOTEL', '#6ac4ff'], banco: [2, 2, 'BANCO', '#d8b0ff'], edificio: [4, 2, '. . .', '#9a9ab0'] };
const okN = (i, j) => i >= 0 && j >= 0 && i < TX.length && j < TY.length;
let town = null; function buildTown() { if (town) return town; const [c, x] = mk(W, 138); const r = (a, b, w, h, k) => { x.fillStyle = k; x.fillRect(a, b, w, h); }; r(0, 0, W, 138, '#1b1838'); for (const X of TX) r(X - 8, 0, 16, 138, '#4a4c66'); for (const Y of TY) r(0, Y - 7, W, 14, '#4a4c66'); for (const X of TX) for (let y = 0; y < 138; y += 8) if (!TY.some(Y => Math.abs(y + 2 - Y) < 9)) r(X, y, 1, 4, '#d8c878'); for (const Y of TY) for (let a = 0; a < W; a += 8) if (!TX.some(X => Math.abs(a + 2 - X) < 10)) r(a, Y, 4, 1, '#d8c878');
  let q = 5; const rnd = n => (q = q * 16807 % 2147483647) % n; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const a = TX[i] + 9, b = TY[j] + 8, w = 37, h = 20; r(a, b, w, h, '#8a88a0'); r(a + 1, b + 1, w - 2, h - 2, ['#5a4a7c', '#4a5a80', '#6a4a68', '#46607a'][rnd(4)]); if (i === 1 && j === 1) { r(a + 1, b + 1, w - 2, h - 2, '#2f6a4a'); for (let k = 0; k < 9; k++) { const u = a + 3 + rnd(30), y = b + 2 + rnd(13); r(u, y, 4, 3, '#4fa86a'); r(u + 1, y, 2, 1, '#8ad890'); } } else for (let u = 3; u < w - 4; u += 5) for (let y = 3; y < h - 4; y += 6) r(a + u, b + y, 3, 3, rnd(3) ? '#ffd97a' : '#2c2848'); } return town = c; }
// cheapest route from node (i,j) with heading d: list of actions 0 straight, -1 left, 1 right
export function ruta(i, j, d, to) { const key = (a, b, c) => a + ',' + b + ',' + c, seen = new Map([[key(i, j, d), 0]]), Q = [[0, i, j, d, []]]; while (Q.length) { Q.sort((a, b) => a[0] - b[0]); const [c, a, b, h, p] = Q.shift(); if (a === to[0] && b === to[1]) return p; for (const m of [0, -1, 1]) { const q = (h + m + 4) % 4, x = a + DV[q][0], y = b + DV[q][1]; if (!okN(x, y)) continue; const nc = c + 1 + (m ? .4 : 0), k = key(x, y, q); if ((seen.get(k) ?? 1e9) <= nc) continue; seen.set(k, nc); Q.push([nc, x, y, q, [...p, m]]); } } return []; }
const indic = p => { const n = p.findIndex(m => m); return n < 0 || n > 4 ? { es: RECTO, en: 'Straight on. Nearly there!', m: 0 } : { es: giro(p[n] < 0 ? 'izquierda' : 'derecha', n), en: giroEn(p[n] < 0 ? 'izquierda' : 'derecha', n), m: p[n], n }; };
export async function taxi(s, { to = 'museo', name = '', look = 'hombre', ride = 0, start = [0, 3, 1] } = {}) {
  const T = LUGARES[to], dest = [T[0], T[1] + 1]; if (L.bot) { const wrong = [0, 1, 2].filter(() => !L.bot.roll()).length; for (const id of ['izquierda', 'derecha', 'recto']) R.grade(id, wrong === 0); return { wrong, stars: 3 - Math.min(2, wrong) }; }
  const base = buildTown(); let [i, j, d] = start, x = TX[i], y = TY[j], q = 0, wrong = 0, ins = null, talk = 0, age = 0, msg = '', msgT = 0, stop = false, done = false, honk = 0, flip = false; const who = 'hombre';
  const speak = () => { ins = indic(ruta(i, j, d, dest)); voice(vkey(who, ins.es)); age = 0; talk = 70; flip = false; }; const pin = () => wrong >= 2 || ride === 0;
  const off = layer(t => { rect(0, 0, W, H, '#1b1838'); g.drawImage(base, 0, 0); for (const k in LUGARES) { const [a, b, n, c] = LUGARES[k], X = TX[a] + 27.5, Y = TY[b] + 14, w = tw(n, 'tiny') + 4; rect(X - w / 2, Y, w, 9, '#15102a'); text(n, X, Y + 2, { font: 'tiny', al: 'c', col: k === to && (t >> 4) & 1 ? '#fff' : c }); }
    if (pin()) { const X = TX[dest[0]], Y = TY[dest[1]] - 3 - Math.abs(Math.sin(t * .1)) * 3; rrect(X - 4, Y - 6, 9, 9, C.ink); rrect(X - 3, Y - 5, 7, 7, '#ff5f8a'); rect(X - 1, Y - 3, 3, 3, '#fff'); }
    // first ride: the next streets are numbered, so that «la tercera calle» can be counted
    if (ride === 0 && ins?.m && !msgT && !done) for (let k = 0; k <= ins.n; k++) { const X = TX[i + DV[d][0] * k], Y = TY[j + DV[d][1] * k], on = k === ins.n; if (X === undefined || Y === undefined) break; const bx = X - (DV[d][0] ? 0 : 14), by = Y - (DV[d][0] ? 13 : 0); rrect(bx - 5, by - 5, 11, 11, on ? '#ffe27a' : '#15102a'); text(String(k + 1), bx + 1, by - 3, { al: 'c', col: on ? C.ink : '#ffe27a' }); }
    // headlights + car
    const [dx, dy] = DV[d]; g.globalAlpha = .2; g.fillStyle = '#fff3b0'; g.beginPath(); g.moveTo(x + dx * 5, y + dy * 5); g.lineTo(x + dx * 26 - dy * 11, y + dy * 26 - dx * 11); g.lineTo(x + dx * 26 + dy * 11, y + dy * 26 + dx * 11); g.fill(); g.globalAlpha = 1;
    const cw = dx ? 14 : 9, ch = dx ? 9 : 14, X = Math.round(x - cw / 2), Y = Math.round(y - ch / 2); rrect(X - 1, Y - 1, cw + 2, ch + 2, C.ink); rrect(X, Y, cw, ch, '#ffcf3a'); rect(X + (dx ? 4 : 1), Y + (dx ? 1 : 4), dx ? 6 : ch < 10 ? 4 : 7, dx ? 7 : 6, '#2a2148'); rect(X + (dx ? 5 : 2), Y + (dx ? 2 : 5), dx ? 4 : 5, dx ? 5 : 4, '#ffe88a'); const fx = x + dx * 6, fy = y + dy * 6; rect(fx - dy * 3 - .5, fy - dx * 3 - .5, 2, 2, '#fff'); rect(fx + dy * 3 - .5, fy + dx * 3 - .5, 2, 2, '#fff');
    if (q && (t >> 3) & 1) { const e = (d + q + 4) % 4; text('↑→↓←'[e], x + DV[e][0] * 13, y + DV[e][1] * 13 - 4, { al: 'c', col: '#ffe27a', ol: C.ink }); }
    if (stop && (t >> 4) & 1) text('¿← →?', x, y - 20, { al: 'c', col: '#fff', ol: C.ink });
    // hud
    win(2, 138, W - 4, 41, {}); const p = person(look, 'down', 0); rrect(7, 143, 26, 30, '#bfe0ea'); g.save(); g.beginPath(); g.rect(8, 144, 24, 28); g.clip(); g.drawImage(p, 0, 0, 16, 16, 4, 144, 32, 32); g.restore(); const hide = ride === 2 && age > 150 && !msgT; const S1 = msgT ? msg : flip ? ins?.en : hide ? '♪ …  (R: otra vez)' : ins?.es || ''; text(S1, 40, 146, { font: fit(S1, 262), col: msgT ? C.red : flip ? COL.en : C.ink }); if (ride === 0 && ins && !msgT) text(flip ? ins.es : ins.en, 40, 158, { font: 'tiny', col: C.soft });
    text(q < 0 ? '← izquierda' : q > 0 ? 'derecha →' : '↑ recto', 40, 168, { font: 'tiny', col: C.blue }); text(`${name ? name + ' · ' : ''}${wrong ? '✗'.repeat(Math.min(5, wrong)) : '★★★'}`, W - 10, 168, { font: 'tiny', al: 'r', col: wrong ? C.red : C.gold }); }, 78);
  I.clear(); await wait(250); d = start[2]; speak(); // the first node counts as already behind us
  // choose the first edge as if arriving at the start node
  const poll = () => { if (I.hit('left')) { q = q < 0 ? 0 : -1; snd('move'); } if (I.hit('right')) { q = q > 0 ? 0 : 1; snd('move'); } if (I.hit('up')) { q = 0; snd('move'); } if (I.hit('replay')) { if (ins) voice(vkey(who, ins.es)); age = 0; } if (I.hit('flip')) flip = !flip; if (I.hit('a')) { snd('voz'); honk = 1; } };
  const step1 = async () => { await tick(); poll(); age++; if (talk > 0) talk--; if (msgT > 0) msgT--; };
  // we begin on the edge that leads INTO the start node, so the player has time to listen
  { const a = Math.max(9, Math.min(W - 9, TX[i] - DV[d][0] * 34)), b = Math.max(9, Math.min(128, TY[j] - DV[d][1] * 26)); const n = ride === 2 ? 180 : 130; // always in sight
     for (let k = 0; k <= n; k++) { x = a + (TX[i] - a) * k / n; y = b + (TY[j] - b) * k / n; await step1(); } }
  for (; !done;) {
    const p = ruta(i, j, d, dest); if (!p.length) { done = true; break; } const want = p[0]; let m = q, nd = (d + m + 4) % 4; if (!okN(i + DV[nd][0], j + DV[nd][1])) { m = 0; nd = d; } if (!okN(i + DV[nd][0], j + DV[nd][1])) { stop = true; q = 0; while (true) { await step1(); if (q && okN(i + DV[(d + q + 4) % 4][0], j + DV[(d + q + 4) % 4][1])) break; if (q) { q = 0; snd('bump'); } } stop = false; m = q; nd = (d + m + 4) % 4; }
    const was = ins; d = nd; q = 0; i += DV[d][0]; j += DV[d][1]; const right = m === want; if (!right) { wrong++; snd('wrong'); const k = want < 0 && m > 0 ? 1 : want > 0 && m < 0 ? 2 : 0; msg = MAL[k]; voice(vkey(who, msg)); msgT = 60; shake(150, 1.5); } else if (m) { snd('good'); burst(x, y, 8, { c: ['#ffd84a', '#fff'] }); }
    const next = i === dest[0] && j === dest[1]; let said = false; if (right && !m && !next) ins = indic(ruta(i, j, d, dest)); /* one street fewer to count */ const ax = x, ay = y, len = Math.hypot(TX[i] - ax, TY[j] - ay); let k = 0; while (k < len) { if (!said && !next && (!msgT) && (m || !right || !was)) { said = true; speak(); } await step1(); k += (talk > 0 ? .16 : .44) * (I.down('down') ? .35 : 1); const u = Math.min(1, k / len); x = ax + (TX[i] - ax) * u; y = ay + (TY[j] - ay) * u; if (next) stop = false; }
  }
  for (const id of ['izquierda', 'derecha', 'recto']) R.grade(id, wrong < 2); snd('perfect'); burst(x, y, 30, { c: ['#ffd84a', '#fff', T[3]], v: 2 }); msg = ''; ins = { es: '¡Aquí! ¡Perfecto!', en: '' }; await wait(700); off(); return { wrong, stars: wrong === 0 ? 3 : wrong < 3 ? 2 : 1 };
}

// ---------------------------------------------------------------------------------------------- whisper
// susurro(s, 'la frase', {en}) : hold A to raise your voice, let go to lower it; keep it inside the "susurro" band and the letters come out. → number of times you shouted
export async function susurro(s, es, { en = '', title = 'Susurra' } = {}) {
  if (L.bot) return L.bot.roll() ? 0 : 1; let v = 8, vv = 0, prog = 0, c = 46, shouts = 0, red = 0, t0 = 0, hw = 13; const N = es.length, need = 34 * 6 + N * 5;
  const off = layer(t => { g.globalAlpha = .78; rect(0, 0, W, H, '#14141e'); g.globalAlpha = 1; win(24, 34, W - 48, 104, { bg: red ? '#f0c4c4' : '#e6e6ee', tab: title, tabc: '#6b6b7a' }); const n = Math.floor(prog / need * N), big = tw(es, 'big') < 240, f = big ? 'big' : 'main', x0 = W / 2 - tw(es, f) / 2; text(es, x0, 50, { font: f, col: '#c4c4d0' }); text(es.slice(0, n), x0, 50, { font: f, col: C.ink, wave: red ? t * .5 : 0 }); if (en) text(en, W / 2, 70, { al: 'c', font: 'tiny', col: C.soft });
    const X = 50, w = 220, Y = 92; rrect(X - 2, Y - 2, w + 4, 16, C.ink); rect(X, Y, w, 12, '#cfd4e4'); rect(X + (c + hw) * w / 100, Y, w - (c + hw) * w / 100, 12, '#e89a9a'); rect(X + (c - hw) * w / 100, Y, 2 * hw * w / 100, 12, '#9fdcb0'); const nx = X + v * w / 100; rect(nx - 1, Y - 4, 3, 20, C.ink); rect(nx, Y - 3, 1, 18, '#fff'); text('…', X + 6, Y + 18, { font: 'tiny', col: C.soft }); text('susurro', X + c * w / 100, Y + 18, { al: 'c', font: 'tiny', col: C.green }); text('¡GRITO!', X + w, Y + 18, { al: 'r', font: 'tiny', col: C.red }); text('hold Enter = louder  ·  let go = softer', W / 2, 126, { al: 'c', font: 'tiny', col: C.soft }); if (red) text('¡SHHHHH!', W / 2, 16, { al: 'c', font: 'big', col: '#fff', ol: C.red, wave: t }); }, 78);
  I.clear(); while (prog < need) { await tick(); t0++; vv += I.down('a') ? .13 : -.12; vv = Math.max(-1.5, Math.min(1.7, vv * .9)); v = Math.max(0, Math.min(100, v + vv)); if (v === 0) vv = Math.max(0, vv); c = 46 + Math.sin(t0 * .013) * 11; if (red) { red--; continue; } if (Math.abs(v - c) < hw) { prog++; if (t0 % 14 === 0) snd('blip'); } else if (v > c + 34) { red = 60; shouts++; hw = Math.min(20, 13 + shouts * 2); prog = Math.max(0, prog - need * .15); v = 10; vv = 0; snd('hush'); shake(200, 2); } if (t0 > 60 * 60) break; }
  voice(vkey('susurro', es)); snd('good'); await wait(450); off(); return shouts;
}

// ---------------------------------------------------------------------------------------------- tango
// tango(s, {rounds:[{n:3, set:['adelante','atras',…], rep:1}], look, partner}) : the maestro calls the steps, you answer them on the beat of the current track. → 0..1
export async function tango(s, { rounds, look = S.look, partner = 'astor', track = 'maestro' } = {}) {
  rounds ||= [{ n: 3, k: 1, set: ['adelante', 'atras', 'izquierda', 'derecha'] }, { n: 4, k: 2, set: ['adelante', 'atras', 'izquierda', 'derecha', 'gira'] }, { n: 4, k: 2, set: ['adelante', 'atras', 'izquierda', 'derecha', 'gira', 'para'] }];
  if (L.bot) { let k = 0; for (let i = 0; i < 12; i++) if (L.bot.roll()) k++; return k / 12; }
  music(track, { restart: true }); const t00 = L.t; await wait(120); const beats = () => A.cur && A.ctx && A.ctx.state === 'running' ? (A.ctx.currentTime - A.cur.t0) * A.cur.T.bpm / 60 : (L.t - t00) * 102 / 3600;
  let seq = [], res = [], mode = 'listen', cur = -1, score = 0, tot = 0, combo = 0, due = 0, easy = true, px = 0, py = 0, tx = 0, ty = 0, spin = 0, say1 = '', sayT = 0, judge = '', jT = 0, head = 'Escucha', foot = []; const cell = 26;
  const off = layer(t => { const b = beats(), pulse = 1 - (b - Math.floor(b)); rect(0, 0, W, H, '#1a0f26'); for (let y = 0; y < 6; y++) for (let x = 0; x < 11; x++) { const a = 24 + y * 5; void a; rect(17 + x * 26, 30 + y * 17, 25, 16, (x + y) % 2 ? '#6a3a2c' : '#7c4832'); rect(17 + x * 26, 30 + y * 17, 25, 1, '#96603f'); } for (let q = 0; q < 2; q++) { rect(q ? W - 15 : 0, 0, 15, 134, '#8a1f3c'); for (let k = 0; k < 3; k++) rect((q ? W - 15 : 0) + 2 + k * 5, 0, 2, 134, '#b8324e'); } rect(0, 0, W, 24, '#8a1f3c'); for (let k = 0; k < 20; k++) { rect(k * 16, 0, 8, 24, '#a42a48'); rrect(k * 16, 20, 15, 8, '#e8b23a'); }
    px += (tx - px) * .16; py += (ty - py) * .16; const X = W / 2 + px * cell, Y = 78 + py * 17; g.globalAlpha = .2 + pulse * .12; g.fillStyle = '#ffe9b0'; g.beginPath(); g.ellipse(X, Y + 24, 54, 17, 0, 0, 7); g.fill(); g.globalAlpha = 1; foot.forEach(f => { g.globalAlpha = Math.max(0, f.l / 160); f.l--; rect(f.x - 4, f.y, 3, 5, '#ffd9a0'); rect(f.x + 3, f.y + 2, 3, 5, '#ffd9a0'); }); g.globalAlpha = 1; foot = foot.filter(f => f.l > 0); const D = ['left', 'down', 'right', 'up'], sp = Math.floor(spin), bob = Math.round(pulse * 2); if (spin > 0) spin = Math.max(0, spin - .22); const p1 = person(partner, D[(2 + sp) % 4], sp ? 1 : (Math.floor(b) & 1) + 1), p2 = person(look, D[(0 + sp) % 4], sp ? 2 : (Math.floor(b) & 1) + 1); g.globalAlpha = .3; rrect(X - 26, Y + 24, 52, 7, '#140a1c'); g.globalAlpha = 1; g.drawImage(p1, X - 31, Y - 22 - bob, 32, 48); g.drawImage(p2, X - 1, Y - 22 - bob, 32, 48);
    if (sayT > 0) { sayT--; const w = tw(say1, 'big') + 18; rrect(X - 34 - w / 2, Y - 46, w, 20, C.ink); rrect(X - 33 - w / 2, Y - 45, w - 2, 18, '#fff'); text(say1, X - 34, Y - 41, { font: 'big', al: 'c', col: '#8a1f3c' }); } if (jT > 0) { jT--; text(judge, X + 56, Y - 12 - (40 - jT) / 5, { al: 'c', col: judge === '¡Perfecto!' ? '#ffe27a' : judge === '¡Bien!' ? '#9ff0b0' : '#ffb0b8', ol: C.ink }); }
    win(4, 136, W - 8, 41, { tab: head, tabc: mode === 'listen' ? '#8a5ad0' : '#c8436a' }); const n = seq.length, w = 44, x0 = W / 2 - n * w / 2; seq.forEach((m, i) => { const on = i === cur, r = res[i]; rrect(x0 + i * w + 2, 143, w - 4, 24, on ? C.gold : C.line); rrect(x0 + i * w + 3, 144, w - 6, 22, r === undefined ? on ? '#ffe7a3' : '#fffdf5' : r ? '#bdeeb8' : '#ffc4c4'); const show = r !== undefined || easy || mode === 'listen' && i <= cur; if (on && mode === 'dance' && r === undefined) { const p = Math.round(Math.max(0, Math.min(10, (due - b) * 12))); g.strokeStyle = p < 3 ? C.red : C.gold; g.lineWidth = 2; g.strokeRect(x0 + i * w + 2 - p, 143 - p, w - 4 + 2 * p, 24 + 2 * p); g.lineWidth = 1; } const G = { up: '↑', down: '↓', left: '←', right: '→', a: '○', null: '■' }[PASOS[m].k]; const gx = Math.round(x0 + i * w + w / 2); if (show && G === '○') { rrect(gx - 6, 149, 13, 13, C.ink); rrect(gx - 4, 151, 9, 9, '#ffd84a'); rect(gx + 2, 149, 5, 5, '#ffd84a'); } else if (show && G === '■') rect(gx - 5, 150, 11, 11, '#e0484f'); else if (show) text(G, gx, 147, { al: 'c', font: 'big', col: C.ink }); else text('?', x0 + i * w + w / 2, 147, { al: 'c', font: 'big', col: C.line }); }); text('←↑→↓   Enter = ¡Gira!   sin tocar nada = ¡Para!', W / 2, 169, { al: 'c', font: 'tiny', col: C.soft }); if (combo > 1) text('×' + combo, W - 12, 146, { al: 'r', font: 'main', col: combo > 2 ? C.red : C.soft }); }, 78);
  const until = async b => { while (beats() < b) await tick(); }; const move = m => { const k = PASOS[m].k; if (k === 'left') tx--; if (k === 'right') tx++; if (k === 'up') ty--; if (k === 'down') ty++; if (k === 'a') spin = 4; foot.push({ x: W / 2 + px * cell, y: 100 + py * 17, l: 160 }); tx = Math.max(-4, Math.min(4, tx)); ty = Math.max(-2, Math.min(1, ty)); };
  const pickSeq = R0 => { const o = []; let x = Math.round(tx), y = Math.round(ty); while (o.length < R0.n) { let m = R0.set[Math.random() * R0.set.length | 0]; if (o.length && o.at(-1) === m && Math.random() < .6) continue; if (m === 'para' && o.includes('para')) continue; if (m === 'izquierda' && x < -2 || m === 'derecha' && x > 2 || m === 'adelante' && y < -1 || m === 'atras' && y > 0) continue; if (m === 'izquierda') x--; if (m === 'derecha') x++; if (m === 'adelante') y--; if (m === 'atras') y++; o.push(m); } return o; };
  for (const R0 of rounds) for (let rep = 0; rep < R0.k; rep++) {
    easy = false; seq = pickSeq(R0); res = []; mode = 'listen'; cur = -1; head = 'Escucha'; let b0 = Math.ceil(beats() / 4) * 4 + 0; for (let i = 0; i < seq.length; i++) { await until(b0 + i * 2); cur = i; say1 = PASOS[seq[i]].es; sayT = 56; voice(vkey('astor', say1)); snd('combo', i * 2); } await until(b0 + seq.length * 2);
    mode = 'dance'; easy = R0 === rounds[0]; cur = -1; head = '¡Baila!'; b0 = Math.ceil((beats() + .8) / 2) * 2; for (let i = 0; i < seq.length; i++) { const at = b0 + i * 2, m = seq[i], want = PASOS[m].k; due = at; I.clear(); let hit; while (beats() < at + .95) { await tick(); if (beats() > at - .8) cur = i; if (beats() < at - .95) continue; for (const k of ['up', 'down', 'left', 'right', 'a']) if (I.hit(k) && hit === undefined) hit = [k, beats() - at]; if (hit && want) break; } const ok = want ? hit?.[0] === want : !hit; tot++; res[i] = ok; if (ok) { combo++; const pf = !hit || Math.abs(hit[1]) < .32; score += pf ? 1 : .8; judge = pf ? '¡Perfecto!' : '¡Bien!'; snd('letter', Math.min(12, combo)); move(m); burst(W / 2 + px * cell, 80 + py * 17, pf ? 12 : 5, { c: ['#ffd84a', '#ff6a8a', '#fff'], ch: pf ? '♥' : undefined }); } else { combo = 0; judge = want ? hit ? 'Uy…' : 'Tarde…' : '¡Sin moverte!'; snd('bump'); say1 = PASOS[m].es; sayT = 40; } jT = 40; R.grade(m === 'izquierda' || m === 'derecha' ? m : 'bailar', ok); }
    await wait(260);
  }
  cur = -1; const pct = score / tot; head = pct > .85 ? '¡Bravo!' : pct > .5 ? '¡Bien!' : 'Otra vez…'; if (pct > .5) { jingle('j_nivel'); for (let q = 0; q < 6; q++) { burst(40 + Math.random() * 240, 40 + Math.random() * 60, 16, { c: ['#ff5f8a', '#ffd84a', '#fff'], ch: q % 2 ? '♥' : undefined, v: 2 }); await wait(150); } } await wait(500); off(); return pct;
}

// ---------------------------------------------------------------------------------------------- the sphinx's tablets
// tablillas(s, [{r:'{respuesta|answer|n}', a:'quién'}], {words:[…5 question words]}) : she gives the ANSWER, you raise the right question word. → number right
export const PREGUNTAS = ['quién', 'qué', 'dónde', 'cuándo', 'por qué']; const PEN = { 'quién': 'who', 'qué': 'what', 'dónde': 'where', 'cuándo': 'when', 'por qué': 'why' };
export async function tablillas(s, items, { words = PREGUNTAS, sprite = 'esfinge' } = {}) {
  let ok = 0, sel = 2; const ids = { 'quién': 'quien', 'qué': 'que', 'dónde': 'donde', 'cuándo': 'cuando', 'por qué': 'por_que' }; for (let i = 0; i < items.length; i++) {
    const it = items[i]; if (L.bot) { const k = L.bot.roll(); R.grade(ids[it.a], k); if (k) ok++; continue; } let out, k = 1, eye = 0, res = null; const T = S.opts.relaxed ? Infinity : 780;
    const off = layer(t => { rect(0, 0, W, H, '#e2b070'); for (let q = 0; q < 6; q++) { g.globalAlpha = .5; rect(0, 84 + q * 9, W, 1, '#c98f52'); g.globalAlpha = 1; } rect(0, 0, W, 60, '#3a2a5c'); rect(0, 44, W, 16, '#6a3f6a'); rect(0, 54, W, 8, '#c0685c'); for (let q = 0; q < 26; q++) rect(q * 71 % W, q * 37 % 42, 1, 1, (t + q * 9) % 90 < 60 ? '#fff' : '#8a7ab0'); const o = OBJ[sprite] && objSprite(sprite, { awake: 1 }, 0); if (o) g.drawImage(o, W / 2 - o.width, 100 - o.height * 2 + 2, o.width * 2, o.height * 2);
      const s1 = plain(it.r), f = fit(s1, 250), w = tw(s1, f) + 24; rrect(W / 2 - w / 2, 94, w, 22, C.ink); rrect(W / 2 - w / 2 + 1, 95, w - 2, 20, '#fff8e4'); text(s1, W / 2, 101, { al: 'c', font: f }); text(`${i + 1}/${items.length}`, 12, 8, { col: '#fff' }); text('★'.repeat(ok), W - 10, 8, { al: 'r', col: '#ffe27a' }); if (T !== Infinity) { rect(60, 119, 200, 3, '#a8743c'); rect(60, 119, 200 * k, 3, k > .3 ? '#fff3c0' : '#e0484f'); }
      words.forEach((q, n) => { const on = n === sel, x = 6 + n * 62, y = 128 - (on ? 3 : 0); rrect(x, y, 60, 40, C.ink); rrect(x + 1, y + 1, 58, 38, res ? q === it.a ? '#bdeeb8' : on ? '#ffc4c4' : '#c9a878' : on ? '#ffe7a3' : '#d9b888'); const l = `¿${q}?`; text(l, x + 30, y + 10, { al: 'c', font: 'main', col: on ? C.ink : '#6a4a2c' }); if (S.stats.asked < 200 || res || R.stage(ids[q]) < 3) text(PEN[q] || '', x + 30, y + 29, { al: 'c', font: 'tiny', col: '#8a683c' }); }); void eye; }, 78);
    I.clear(); snd('open'); voice(vkey('esfinge', plain(it.r, { all: 'es' }))); let n = 0; for (; ;) { await tick(); n++; k = Math.max(0, 1 - n / T); if (I.rep('left')) { sel = (sel + words.length - 1) % words.length; snd('move'); } if (I.rep('right')) { sel = (sel + 1) % words.length; snd('move'); } for (let q = 0; q < words.length; q++) if (I.hit(String(q + 1))) { sel = q; out = q; } if (I.hit('a')) out = sel; if (out !== undefined || k <= 0) break; }
    const right = words[out] === it.a; res = 1; if (right) { ok++; snd('perfect'); burst(6 + sel * 62 + 30, 140, 20, { c: ['#ffd84a', '#fff'], up: 1 }); } else { snd('wrong'); shake(180, 2); } R.grade(ids[it.a], right); voice(vkey('word', it.a)); await wait(right ? 600 : 1300); off();
  } return ok;
}
// ---------------------------------------------------------------------------------------------- telling the time
// horas(s, [[h, m], …], title) : an analogue clock shows a time, pick the sentence. → number right
const HORA = ['', 'una', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
export const hora = (h, m) => { const v = m > 30 ? h % 12 + 1 : h; return `${v === 1 ? 'Es la' : 'Son las'} ${HORA[v]}${{ 0: ' en punto', 15: ' y cuarto', 30: ' y media', 45: ' menos cuarto' }[m]}.`; };
for (let h = 1; h <= 12; h++) for (const m of [0, 15, 30, 45]) line('bibliotecario', hora(h, m));
export async function horas(s, list, title = '¿Qué hora es?') {
  let ok = 0; for (const [h, m] of list) { if (L.bot) { const k = L.bot.roll(); R.grade('hora', k); if (k) ok++; continue; } const right = hora(h, m), ds = shuf([hora(h, [0, 15, 30, 45].filter(q => q !== m)[Math.random() * 3 | 0]), hora(h % 12 + 1, m), hora((h + 10) % 12 + 1, m), hora(m ? m / 5 : 12, 0)].filter((x, i, a) => x !== right && a.indexOf(x) === i)).slice(0, 3), ops = shuf([right, ...ds]); let sel = 0, res = null, sp = 0;
    const off = layer(t => { g.globalAlpha = .7; rect(0, 0, W, H, '#1c1530'); g.globalAlpha = 1; win(60, 22, 200, 148, { tab: title, tabc: '#8a5ad0' }); const cx = 160, cy = 63; sp = Math.min(1, sp + .04); g.fillStyle = C.ink; g.beginPath(); g.arc(cx, cy, 33, 0, 7); g.fill(); g.fillStyle = '#c79a2a'; g.beginPath(); g.arc(cx, cy, 32, 0, 7); g.fill(); g.fillStyle = '#fffdf4'; g.beginPath(); g.arc(cx, cy, 28, 0, 7); g.fill(); for (let i = 1; i <= 12; i++) { const a = i / 12 * 6.283 - 1.571; if (i % 3 === 0) text(String(i), cx + Math.cos(a) * 22, cy + Math.sin(a) * 22 - 3, { al: 'c', font: 'tiny', col: C.ink }); else rect(cx + Math.cos(a) * 24, cy + Math.sin(a) * 24, 1, 1, C.ink); }
      const k = E.out(sp), hand = (a, l, w, c) => { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * l, cy + Math.sin(a) * l); g.stroke(); g.lineWidth = 1; }; hand(((h % 12) + m / 60) / 12 * 6.283 * k - 1.571, 13, 3, C.red); hand(m / 60 * 6.283 * k - 1.571, 20, 2, C.ink); rect(cx - 1, cy - 1, 3, 3, C.gold);
      ops.forEach((o, i) => { const y = 100 + i * 16, on = i === sel; rrect(72, y, 176, 15, res ? o === right ? C.green : C.line : on ? C.gold : C.line); rrect(73, y + 1, 174, 13, res ? o === right ? '#bdeeb8' : on ? '#ffc4c4' : '#fffdf5' : on ? '#ffe7a3' : '#fffdf5'); text(o, 160, y + 4, { al: 'c' }); }); }, 78);
    I.clear(); for (; ;) { await tick(); if (I.rep('up')) { sel = (sel + 3) % 4; snd('move'); } if (I.rep('down')) { sel = (sel + 1) % 4; snd('move'); } if (I.hit('a')) break; } res = 1; voice(vkey('bibliotecario', right)); const k = ops[sel] === right; R.grade('hora', k); if (k) { ok++; snd('perfect'); burst(160, 63, 18, { c: ['#ffd84a', '#fff'] }); } else { snd('wrong'); shake(160, 2); } await wait(k ? 700 : 1500); off(); }
  return ok;
}
void [wrap, tween, drawPortrait, ask];
