// Evolution, credits and every little fanfare.
import { track, comp, bass, drums, seq, R, tr, vol, echo, duet, stretch } from './_kit.js';
import { CARTA, CARTA_P, CARTA_R, CARTA_T } from './_temas.js';
import { MAR, MAR_P } from './hogar.js';
import { RUTA2, RUTA_P2, PUERTO2, PUERTO_P2 } from './caminos.js';
import { MERCADO, MERCADO_P, RAIZ, RAIZ_P, BAHIA, BAHIA_P, PLATA, PLATA_P } from './pueblos.js';

// EVOLUCION — a word growing: each bar the same six notes, one step wider, one step brighter.
const eP = 'C | Dm | E- | F . G .';
const evolucion = track({ bpm: 120, ch: [
  { i: 'pulse25', v: .42, n: 'o5 l16 v4 c e g e c e g e v5 c e g >c <g e c e | v5 d f a f d f a f v6 d f a >d <a f d f | v6 e- g b- g e- g b- g v7 e- g b- >e- <b- g e- g | v7 f a >c <a f a >c <a v8 g b >d <b v9 g b >d g' },
  { i: 'bell', v: .36, pan: .3, n: 'o5 l8 r4 g4 r4 >c4 | r4 <a4 r4 >d4 | r4 <b-4 r4 >e-4 | r <a >c f r <b >d g' },
  { i: 'strings', v: .34, pan: -.25, n: seq('o4 v4 (ceg)1 | v5 (dfa)1 | v6 (e-gb-)1 | v7 (fa>c)2 v8 (gb>d)2') },
  { i: 'bass', v: .55, n: 'o3 l8 c4 r c c4 r c | c4 c c c4 c c | c c c c c c c c | c16 c16 c16 c16 c16 c16 c16 c16 <g16 g16 g16 g16 g16 g16 g16 g16' },
  { i: 'drums', v: .32, n: 'l8 v4 k4 r4 k4 r4 | v5 k4 k4 k4 k4 | v6 k k k k k k k k | v5 l16 s s s s v6 s s s s v7 s s s s v9 s s s s' },
] }, 0);

// CREDITOS — everyone you met, one after another, and then the letter, read aloud by the whole island.
const cI = 'C | F/C | Gsus | G7', cE = 'F . G . | Em7 . Am7 . | FM7 . G7sus . | C', cX = 'F | Fm6 | C | C';
const cIm = 'o5 l8 g4. g g4 >c4 | <a4. a a4 >f4 | d2 c2 | <b g b >d g4 r4';
const cEm = 'o5 l8 a4 >c4 <b4 g4 | >e4. d c4 <e4 | a4 b >c d4 <b4 | >c1';
const mer = s => stretch(s, 2 / 3), D2 = s => tr(s, 2);
const S8 = [CARTA_P, RUTA_P2, PUERTO_P2]; // straight 8-bar sections before the market
const up = [RAIZ_P, BAHIA_P, PLATA_P, MAR_P];
const quiet = [CARTA_T, cX].join(' | ');
const both = (f) => seq(f([cI, ...S8].join(' | '), 0), mer(f(MERCADO_P, 1)), f(up.join(' | '), 2), D2(f(CARTA_R, 3)), D2(f(cE, 4)), D2(f(quiet, 5)));
const creditos = track({ bpm: 126, ch: [
  { i: 'pulse25', v: .48, n: seq(cIm, tr(CARTA, 12), RUTA2, vol(duet(PUERTO2, PUERTO_P2), .6), mer(MERCADO), vol(duet(RAIZ, RAIZ_P, { scale: [0, 2, 4, 7, 9] }), .55), BAHIA, R(8), vol(duet(MAR, MAR_P), .6), D2(tr(CARTA, 12)), D2(cEm), R(12)) },
  { i: 'accordion', v: .5, pan: .15, n: seq(R(4), R(8), R(8), PUERTO2, vol(mer(duet(MERCADO, MERCADO_P, { bt: 3 })), .7), R(8), vol(duet(BAHIA, BAHIA_P), .7), PLATA, R(8), vol(D2(duet(tr(CARTA, 12), CARTA_R)), .6), vol(D2(duet(cEm, cE)), .6), R(12)) },
  { i: 'flute', v: .48, pan: -.1, n: seq(R(4), 'o5 l8 e4 g4 >c2 | <b2 b4 g4 | a4 >c4 e2 | <a2 f2 | f2 a2 | g2 >c2 | <a4 >c4 <b2 | g4 e4 c4 r4', vol(duet(RUTA2, RUTA_P2), .8), R(8), R(8), RAIZ, 'r1 | o6 l8 r2 r c d e | r1 | r2 r c <a f | r1 | o6 l8 r2 r d <b g | r1 | r4 e d c <g e4', 'o5 l8 e2 g2 | f2 a2 | f2 d2 | e2 g2 | a2 f2 | a2 >d2 | <b2 g+2 | a4 e4 c4 r4', MAR, D2('o6 l8 r2 r4 g4 | r2 r4 d4 | r2 r4 e4 | r2 r4 <a4 | r2 >c4 r4 | r2 <b4 r4 | r2 r4 b4 | r4 g >c e4 r4'), R(4), D2(CARTA), D2('o5 l8 a4 >c4 f4. e | d2 c4 <a-4 | g1 | r1')) },
  { i: 'bell', v: .3, pan: .4, n: seq(R(4), 'o6 l8 r2 r4 g4 | r1 | r2 r4 e4 | r1 | r1 | r1 | r1 | r e g >c4 r4 r', R(16), R(8), R(8), R(8), R(8), R(8), D2(echo(tr(CARTA, 12), .5, .5)), R(4), D2(comp(CARTA_T, '0.1.2.1.*8', { c: 74 })), D2('o6 l8 r c f a >c4 r4 | r <c f a- >c4 r4 | o6 g4 e4 d4 c4 | r2 o5 l16 g8 >e8 d8 c8')) },
  { i: 'pluck', v: .36, pan: -.3, n: both((p, k) => [() => comp(p, ['x..x..x.*4', '01232123*8', 'x.xxx.xx*8', '0.y1y.y.*8'], { c: 59, n: 4 }), () => comp(p, 'x.yxy.|x.x.yy*16', { c: 60, n: 4, bt: 3 }), () => comp(p, ['x.yyx.yyx.yyxyyy*8', '0.y0.y0y|.y0y.y0y*8', 'x.x.x.x.*7', 'x.x.x...', '0123210123212321*8'], { c: 60, n: 4 }), () => comp(p, '0123210123212321*8', { c: 60, n: 4 }), () => comp(p, 'x..x..x.*3|x-------'.split('|'), { c: 60, n: 4 }), () => comp(p, ['01232123*8', '01232123*2', '0123----', '........'], { c: 57, n: 4 })][k]()) },
  { i: 'strings', v: .32, pan: .25, n: both((p, k) => [() => comp(p, ['x-------*4', 'x---x---*8', 'x-------*8', 'x-------*8'], { c: 62 }), () => comp(p, 'x-----*16', { c: 62, bt: 3 }), () => comp(p, ['x-------*8', 'x..x..x.*8', 'x-------*8', 'x-------*8'], { c: 62 }), () => comp(p, 'x---x-x-*8', { c: 64 }), () => comp(p, 'x---x---*3|x-------'.split('|'), { c: 64 }), () => comp(p, 'x-------*12', { c: 59, v: 5 })][k]()) },
  { i: 'choir', v: .18, n: seq(comp(cI, 'x-------*4', { c: 57 }), comp(CARTA_P, 'x-------*8', { c: 57 }), R(56), D2(comp([CARTA_R, cE].join('|'), 'x---x---*12', { c: 59 })), R(4), D2(comp('F | C/E | Fm6 G7 | C', 'x-------*4', { c: 57, v: 5 })), D2(comp(cX, 'x-------*4', { c: 57, v: 5 }))) },
  { i: 'bass', v: .58, n: both((p, k) => [() => bass(p, ['1--1--5-*3', '1.3.5.a.', '1.518.51*7', '1.5.1.5.', '1.518.5.*7', '1.5.1.5.', '1--5--8-*7', '1.5.1...']), () => bass(p, '1.-5..|1.3.5.|1--5..|1.5.a.*16', { bt: 3 }), () => bass(p, ['1.585.58*8', '1..5--!-|1--5--!-*8', '1.1.1.1a|1.1.5.a.*6', '1.1.1.1a', '1.5.1...', '1.111.58*8']), () => bass(p, '1.518.51*8'), () => bass(p, ['1.1.5.a.*3', '1-------']), () => bass(p, ['1-----5-*7', '1-------', '1-------*4'], { v: 7 })][k]()) },
  { i: 'drums', v: .35, n: seq(drums(28, ['Y..k..k.S..k..k.', 'K..k..k.S..k..k.*2', 'S.S.S.S.SsSsSSSS', 'Y.h.S.hkk.k.S.hs', 'K.h.S.hkk.k.S.hs*6', 'K.S.S.t.t.t.SsSs', 'K...s.ssk.k.S.hh*7', 'K...s.ssS.S.SsSs', 'K.hmh.k.S.h.k.h.*7', 'K.hmh.k.S.t.S.t.']), drumTriplets(), drums(32, ['K...k.mmK...k.mm*7', 'K...k.mmt.t.t.t.', 'm.wmkmwmm.Wmk.Wm*7', 'm.wmkmwSS.S.SSSS', 'k...h...k...h.ss*7', 'k...k...S.......', 'K.h.s.hkk.h.S.h.*7', 'K.h.s.S.SsSsSSSS']), drums(24, ['Y.h.S.hkk.k.S.hs', 'K.h.S.hkk.k.S.hs*6', 'K.S.S.t.t.t.SsSs', 'Y..k..k.S..k..k.', 'K..k..k.S..k..k.', 'S.S.S.S.SsSsSSSS', 'Y...............', '................*7', '............m.m.', '................*4'])) },
] }, 0);
function drumTriplets() { return drums(16, ['K.mk.m|K.m.w.*14', 'K.m.w.', 'S.S.SS'], 2); }

// JINGLES
const J = (bpm, ch) => track({ bpm, loop: false, ch }, 0);
// befriended: the Eco says its own name back
const j_captura = J(152, [
  { i: 'pulse25', v: .5, n: 'o4 l16 g g g r >c4 <g4 >e4 | d8 c8 d8 e8 g2' },
  { i: 'pulse12', v: .32, pan: .3, n: 'o4 l16 e e e r g4 e4 >c4 | <b8 a8 b8 >c8 e2' },
  { i: 'bell', v: .3, pan: -.3, n: 'r1 | r2 o6 l16 c e g >c r4' },
  { i: 'strings', v: .3, n: 'o4 (ceg)1 | o3 (gb>d)2 (g>ce)2' },
  { i: 'bass', v: .56, n: 'o3 c4 c4 e4 c4 | <g4 g4 >c2' },
  { i: 'drums', v: .36, n: 'l16 s s s r k4 s4 k4 | k8 s8 k8 s8 v9 y2' },
]);
// passport stamp: the letter's sixth, in full brass
const j_sello = J(122, [
  { i: 'pulse25', v: .5, n: 'o5 g8. g16 >c4 <g8 >c8 e4 | f8. f16 e8 d8 e2' },
  { i: 'pulse50', v: .34, pan: .3, n: 'o5 e8. e16 g4 e8 g8 >c4 | <a8. a16 g8 f8 g2' },
  { i: 'strings', v: .34, pan: -.2, n: 'o4 (ceg)2 (eg>c)2 | (fa>c)4 (dgb)4 (eg>c)2' },
  { i: 'choir', v: .24, n: 'o3 (g>ce)1 | (a>cf)4 (gb>d)4 (g>ce)2' },
  { i: 'bell', v: .28, pan: .4, n: 'r1 | r2 o6 l16 g e g >c r4' },
  { i: 'bass', v: .58, n: 'o3 c8. c16 c4 c8 c8 <a4 | f4 g4 >c2' },
  { i: 'drums', v: .38, n: 't8. t16 k4 s8 s8 s4 | s8 s16 s16 s8 s8 v9 y2' },
]);
const j_nivel = J(150, [
  { i: 'pulse25', v: .5, n: 'o5 l16 c e g >c <e- g b- >e- <f a >c f e2' },
  { i: 'pulse12', v: .3, pan: .3, n: 'o4 l16 g >c e g <b- >e- g b- c f a >c <g2' },
  { i: 'strings', v: .3, n: 'o4 (ceg)4 (e-gb-)4 (fa>c)4 (eg>c)2' },
  { i: 'bass', v: .56, n: 'o3 c4 e-4 f4 c2' },
  { i: 'drums', v: .34, n: 'l8 k s k s s s16 s16 v9 y2' },
]);
const j_victoria = J(172, [
  { i: 'pulse25', v: .5, n: 'o5 l8 e f g r >c4 <g4 | a g f a g4 <b4 | >c e g >c c2' },
  { i: 'pulse12', v: .34, pan: .3, n: 'o5 l8 c d e r g4 e4 | f e c f d4 <g4 | g >c e g e2' },
  { i: 'strings', v: .32, pan: -.2, n: 'o4 (ceg)1 | (cfa)2 (<b>dg)2 | (ceg)1' },
  { i: 'bass', v: .58, n: 'o3 l8 c c c r c4 e4 | f4 f4 g4 <g4 | >c4 <g4 >c2' },
  { i: 'drums', v: .38, n: 'l8 k k s r k4 s4 | k4 s4 k s s s | s s s16 s16 s16 s16 v9 y2' },
]);
const j_objeto = J(150, [
  { i: 'marimba', v: .54, n: 'o5 l8 e g >c e d16 e16 g4.' },
  { i: 'pulse25', v: .3, pan: .25, n: 'o5 l8 c e g >c <b16 >c16 e4.' },
  { i: 'bass', v: .5, n: 'o3 c4 e4 g8 c4.' },
]);
const j_palabra = J(156, [
  { i: 'marimba', v: .54, n: 'o6 c16 e16 g8 >c4' },
  { i: 'bell', v: .3, n: 'o5 g8 >c8 e4' },
]);
const j_curar = J(100, [
  { i: 'bell', v: .5, n: 'o5 l16 f a >c e f4 <e g >c e g4' },
  { i: 'choir', v: .24, n: 'o4 (fa>ce)2 (eg>c)2' },
  { i: 'tri', v: .4, n: 'o3 f2 c2' },
]);
const j_dorado = J(124, [
  { i: 'bell', v: .46, n: 'o5 l16 c e g b >d <b >d f+ d f+ a f+ >c2' },
  { i: 'pulse12', v: .22, pan: .4, n: 'o5 l16 r c e g b >d <b >d f+ d f+ a g2' },
  { i: 'strings', v: .28, n: 'o4 (ceb)2. (eg>c)2' },
  { i: 'bass', v: .5, n: 'o3 c2. c2' },
  { i: 'drums', v: .22, n: 'l16 h h h h h h h h h h h h v9 y2' },
]);

export default { evolucion, creditos, j_captura, j_sello, j_nivel, j_victoria, j_objeto, j_palabra, j_curar, j_dorado };
