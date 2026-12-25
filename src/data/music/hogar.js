// Title, home, letter, lab, inn, shop — the warm indoors of the island.
import { track, comp, bass, drums, seq, R, tr, vol, echo, swing, duet } from './_kit.js';
import { CARTA, CARTA_P, CARTA_R, CARTA_T, CARTA_3, CARTA_3P } from './_temas.js';

// TITULO — lighthouse at dawn: bells, the letter on a flute, then the whole sea opens.
export const MAR = `o5 l8 e4 >c4. <b a4 | a2. g f | g4 >c4. <b g4 | d2. e f | a4 >f4. e c4 | <b2. g b | a4 >d4. c <a4 | >c2 <b2`;
export const MAR_P = 'Am | F | C/E | G | F | Em7 | D7/F+ | Gsus . G .';
const T_IN = 'Cadd9 | FM7/C | Cadd9 | Gsus . G .';
const tP = [T_IN, CARTA_P, MAR_P, CARTA_R].join(' | ');
const titulo = track({ bpm: 92, ch: [
  { i: 'flute', v: .5, n: seq('r1 | r1 | o5 l8 r2 g4. e | d2. r4', CARTA, vol(MAR, .9), tr(CARTA, 12)) },
  { i: 'pulse25', v: .46, pan: .1, n: seq(R(12), tr(vol(MAR, .7), -12), vol(CARTA, .9)) },
  { i: 'strings', v: .34, pan: -.2, n: seq(comp([T_IN, CARTA_P].join('|'), 'x-------*12', { c: 60, v: 6 }), duet(MAR, MAR_P), 'o5 l8 r2 g2 | b2 a4 g4 | r4 g4 >c2 | <a2 >c4 <b4 | a2 b2 | g2 >c4 <b4 | a2 g4 f4 | e2. r4') },
  { i: 'bell', v: .3, pan: .35, n: seq('o5 l8 g >e d c <g >d c <g | a >e d c <a >c <a g | g >e d c <g >d c <g | >d c <b g d4 r4', echo(CARTA, .5, .45), R(8), 'o6 l8 r2 r4 c4 | r2 r4 <b4 | r2 r4 >c4 | r2 <a4 r4 | r1 | r2 r4 b4 | r1 | r4 g >c e4 r4') },
  { i: 'pluck', v: .33, pan: -.35, n: comp(tP, ['........*4', '01232123*8', '0123210123212321*8', '01232123*8'], { c: 58, n: 4 }) },
  { i: 'choir', v: .2, pan: .15, n: seq(R(20), comp(CARTA_R, 'x-------*8', { c: 59 })) },
  { i: 'bass', v: .55, n: bass(tP, ['1-------*4', '1-----5-*8', '1--15-8-*7', '1---5-3-', '1--15-8-*7', '1-------']) },
  { i: 'drums', v: .3, n: drums(28, ['................*2', '................', '........m.m.mmmm', 'k.m.m.m.k.m.m.m.*8', 'K.h.s.hkk.h.S.h.*7', 'K.h.s.hkkktts.SS', 'Y.h.s.hkk.h.S.h.', 'K.h.s.hkk.h.S.h.*6', 'K.......y.......']) },
] }, 2);

// CASA — waltz-bolero in Rosa's kitchen; the letter hums in the walls.
const cB = 'F | C/E | Dm7 | G7 | F | Em7 . A7 | Dm7 . G7 | C', cC = 'Am | Em/G | F | C/E | Dm7 | Em7 | F | G7';
const cBm = 'o5 l8 a4. g f e | g4. e c4 | f4. e d c | <b4 >d4 g4 | a4. g f a | g4. e c+4 | d e f4 <b4 | >c2.';
const cCm = 'o5 l8 c e a4 g e | g4. b g4 | a g f4 c4 | e2 g4 | f e d4 a4 | g4 e4 b4 | a g f4 a4 | g4 f4 d4';
const cP = [CARTA_3P, cB, CARTA_3P, cC].join(' | ');
const casa = track({ bt: 3, bpm: 116, ch: [
  { i: 'marimba', v: .5, n: seq(CARTA_3, vol(cBm, .7), CARTA_3, vol(cCm, .5)) },
  { i: 'flute', v: .36, pan: .2, n: seq(R(8, 3), cBm, 'o5 l8 r4 g4 e4 | g2 b4 | r4 >c4 <b4 | a2 f4 | c4 f4 a4 | g4 e4 c4 | d4 c4 <b4 | r4 g >c e4', cCm) },
  { i: 'accordion', v: .3, pan: -.25, n: comp(cP, '..x-x-*32', { bt: 3, c: 59 }) },
  { i: 'strings', v: .2, pan: .3, n: seq(R(8, 3), comp(cB, 'x--*8', { bt: 3, c: 62 }), duet(CARTA_3, CARTA_3P, { bt: 3 }), comp(cC, 'x--*8', { bt: 3, c: 62 })) },
  { i: 'bass', v: .55, n: bass(cP, ['1--*7', '1-a', '1-5*7', '1-a', '1--*7', '1-a', '1-5*6', '1-5', '153'], { bt: 3 }) },
  { i: 'drums', v: .24, n: drums(32, ['k.m.m.*7', 'k.mmm.', 'k.m.m.*23', 'kmmwm.'], 3) },
] }, 5);

// CARTA — the page itself. Almost nothing: a music box, a breath, and a chord that aches.
const kP = [CARTA_P, CARTA_T].join(' | ');
const carta = track({ bpm: 72, ch: [
  { i: 'flute', v: .5, n: seq(CARTA, CARTA) },
  { i: 'bell', v: .34, pan: .25, n: seq(comp(CARTA_P, '0.1.2.1.*7|0.12----'.split('|'), { c: 64 }), 'o5 l8 r2 r4 g4 | r2 r4 b4 | r2 r4 >c4 | r2 r4 <a4 | r1 | r2 e4 g4 | r2 r4 b4 | >c4 e4 g4 r4') },
  { i: 'pluck', v: .32, pan: -.25, n: seq(R(8), comp(CARTA_T, '01232123*7|0123----'.split('|'), { c: 57, n: 4 })) },
  { i: 'strings', v: .24, n: seq(R(4), comp(CARTA_P.split('|').slice(4).join('|'), 'x-------*4', { c: 58, v: 5 }), comp(CARTA_T, 'x---x---*8', { c: 58, v: 6 })) },
  { i: 'tri', v: .36, n: bass(kP, '1-------*16', { v: 7 }) },
] }, 2);

// LAB — Profesora Peña's bubbling, hiccuping curiosity (that II7 always means "¡Ajá!").
const lA = 'C6 | C6 | D7 | D7 | G7 | G7 | C . A7 . | Dm7 . G7 .', lB = 'F | F+o7 | C/G | A7 | D7 | G7 | C | G7';
const lAm = 'o5 l8 c r e r g e r g | a g r e c4 r4 | d r f+ r a f+ r a | >c <b r a f+4 r4 | b r a g r f e d | f r e d r <b >d f | e r g r e r c+ r | d c <a >c <b4 r4';
const lBm = 'o5 l8 a4 r a g f r c | a4 r a b >c r <a | g4 r e g >c r <g | e4 r c+ e g r a | f+ a r f+ d f+ r a | g b r g f d r <b | >c r g r >c4 r4 | r4 < g a b r g r';
const lP = [lA, lB, lA].join(' | ');
const lab = track({ bpm: 138, ch: [
  { i: 'marimba', v: .54, n: seq(lAm, lBm, lAm) },
  { i: 'pulse12', v: .3, pan: .3, n: seq(R(8), duet(lBm, lB), 'o6 l8 r4 r g r4 r e | r4 r c r2 | r4 r d r4 r < a | r4 r a r2 > | r4 r d r4 < r b | r4 r g r2 | r e r g r e r g | r f r d r < b r4') },
  { i: 'pluck', v: .28, pan: -.3, n: comp(lP, ['..x...x.*8', '.x.x.x.x*8', '..x...x.*8'], { c: 60 }) },
  { i: 'bass', v: .55, n: bass(lP, ['1...5...*7', '1.3.5.a.', '1.8.5.8.*7', '1.2.3.a.', '1...5...*7', '1.3.5.a.']) },
  { i: 'bell', v: .16, pan: .5, n: seq(R(7), 'r2 o6 l16 g > d <b > f r4', R(7), 'r1', R(7), 'r2 o6 l16 g > d <b > f r4') },
  { i: 'drums', v: .3, n: drums(24, ['w..m.w..m.w.w...*7', 'w..m.w..ww.wt.t.', 'k.h.w.hhk.h.w.h.*7', 'k.h.w.hhs.s.S...', 'k..m.w..k.w.w...*7', 'w..m.w..ww.wt.t.']) },
] }, 0);

// FONDA — a bossa for tired feet.
const fA = 'CM7 | A7 | Dm7 | G7 | Em7 | A7 | Dm7 . G7 . | C6', fB = 'FM7 | Fm6 | Em7 | A7 | Dm7 | D7/F+ | G7sus | G7';
const fAm = 'o5 l8 e4. g b4 a g | e4. c+ e2 | f4. a >c4 <b a | f4. d f2 | g4. b >d4 c <b | a4. g e4 c+4 | d e f a g4 f4 | e2. r4';
const fBm = 'o5 l8 a2 >c4 <a4 | a-2 f4 d4 | g2 b4 g4 | e2. c+4 | d4. f a4 f4 | f+4. a >c4 <a4 | g2. a4 | b4 g4 f4 d4';
const fP = [fA, fB, fA].join(' | ');
const fonda = track({ bpm: 118, ch: [
  { i: 'flute', v: .48, n: seq(fAm, vol(fBm, .8), fAm) },
  { i: 'marimba', v: .3, pan: .3, n: seq(R(8), duet(fBm, fB.replace('G7sus', 'G7')), 'o5 l8 r2 r4 r g | r4 a g e2 | r2 r4 r c | r4 b a g2 | r2 r4 r g | r4 c+ e a2 | r1 | r4 g a >c4 r4') },
  { i: 'pluck', v: .36, pan: -.25, n: comp(fP, 'x..x..x.|..x..x..*24', { c: 62, n: 4 }) },
  { i: 'bass', v: .52, n: bass(fP, '1--55--5*24', { v: 7 }) },
  { i: 'drums', v: .22, n: drums(24, 'm.mmm.mmm.mmm.mm|m.mmm.mmw.mmm.mm*24') },
] }, 0);

// TIENDA — four chords of ragtime and a till that never stops.
const nA = 'C | A7 | D7 | G7 | C | A7 | D7 . G7 . | C', nB = 'F | F+o7 | C/G | A7 | D7 | G7 | C | Dm7 . G7 .';
const nAm = 'o5 l8 g e g a r g e4 | g e c+ e r g e4 | f+ a >c <a r f+ d4 | g f d f b4 r4 | g e g a r g e4 | a g e c+ r e a4 | f+ a >d <a b g f d | c e g e >c4 r4';
const nBm = 'o5 l8 a a r >c r <a f4 | a a r >c r <a f+4 | g g r >c r <g e4 | c+ e g a r g e4 | d f+ a f+ r a >c4 | <b g f g r d f4 | e g >c <g e c d e | f4 a4 g4 r4';
const nP = [nA, nB, nA].join(' | ');
const tienda = track({ bpm: 152, ch: [
  { i: 'pulse25', v: .46, n: seq(nAm, nBm, nAm) },
  { i: 'marimba', v: .34, pan: .3, n: seq(R(8), duet(nBm, nB), duet(nAm, nA)) },
  { i: 'pluck', v: .32, pan: -.3, n: comp(nP, '..x...x.*24', { c: 60 }) },
  { i: 'bass', v: .55, n: bass(nP, ['1...d...*7', '1...5.a.', '1...5...*7', '1...5.a.', '1...d...*7', '1.5.1...']) },
  { i: 'drums', v: .28, n: drums(24, ['k.h.w.h.k.hhw.h.*7', 'k.h.w.h.s.s.S...', 'k.h.c.h.k.hhc.h.*7', 'k.h.s.h.ssssS...', 'k.h.w.h.k.hhw.h.*7', 'k.h.w.h.s.s.S...']) },
] }, 0);

export default { titulo, casa, carta, lab, fonda, tienda };
