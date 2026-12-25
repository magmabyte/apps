// The towns: market (and its grey ghost), Andes, Caribbean, Río de la Plata, Andalusia.
import { track, comp, bass, drums, seq, R, vol, echo, duet } from './_kit.js';

// VILLA MERCADO — son jarocho: 6/8 and 3/4 arm-wrestling, trumpets in thirds, everyone shouting prices.
const mA = 'C | C | G7 | G7 | G7 | G7 | C | C | C7 | C7 | F | F | C/G | G7 | C | C', mB = 'Am | Am | E7 | E7 | E7 | E7 | Am | Am | Dm | Dm | Am | Am | F | G7 | C | G7';
export const MERCADO_P = mA, MERCADO = 'o5 l8 g e c e4 g | >c4. <g4. | f d <b >d4 f | b4. g4. | a4 g4 f4 | d4 f4 g4 | e f e c4. | r4 g a b >c | <b-4. g4 e | >c4. <b-4. | a g f a4 >c | c4. <a4. | e4 g4 >c4 | <b a g f e d | c4. g4. | >c4. r4.';
const mBm = 'o5 l8 a4. >c4 <b | a4. e4. | g+4 a b4 g+ | e2. | b4 >c d4 <b | g+4 b4 >e4 | <a4 b >c4 <a | a4. r4. | >d4. <a4 f | d4. f g a | >c4. <a4 e | c4. e f a | a4 g4 f4 | g4 f4 d4 | e4. c4. | r g a b >c d';
const mP = [mA, mB, mA].join(' | ');
const mercado = track({ bt: 3, bpm: 188, ch: [
  { i: 'pulse25', v: .48, n: seq(MERCADO, vol(mBm, .5), MERCADO) },
  { i: 'pulse25', v: .34, pan: .25, n: seq(duet(MERCADO, mA, { bt: 3 }), R(16, 3), duet(MERCADO, mA, { bt: 3 })) },
  { i: 'strings', v: .36, pan: -.1, n: seq(R(7, 3), 'o5 l8 g a b >c d e', R(7, 3), 'o6 l8 c <b a g+ a b', mBm, 'o5 l8 e2. | g4 e4 c4 | d2. | f4 d4 <b4 | >f2. | <b4 >d4 f4 | g2. | e4 d4 c4 | e2. | g4 e4 c4 | f2. | a4 g4 f4 | g2. | f2 d4 | e2. | r2.') },
  { i: 'pluck', v: .4, pan: -.35, n: comp(mP, 'x.yxy.|x.x.yy*48', { c: 60, n: 4, bt: 3 }) },
  { i: 'marimba', v: .22, pan: .45, n: seq(R(16, 3), comp(mB, '012321|0.1.2.*16', { c: 68, bt: 3 }), comp(mA, '012321|0.1.2.*16', { c: 66, bt: 3 })) },
  { i: 'bass', v: .58, n: bass(mP, '1.-5..|1.3.5.|1--5..|1.5.a.*48', { bt: 3 }) },
  { i: 'drums', v: .34, n: drums(48, ['K.mk.m|K.m.w.*14', 'K.m.w.', 'S.S.SS', 'K.mk.m|k.w.w.*14', 'K.mk.m', 'S.S.SS', 'K.mS.m|K.c.c.*14', 'K.mS.m', 'S.S.SS'], 3) },
] }, 2);

// MERCADO GRIS — the same tune, the names fallen out of it.
const gP = 'Cm | Cm | Gm/B- | Gm/B- | A-M7 | Fm7 | Cm | Cm | A- | A- | Fm | Fm | Cm/G | G7 | Cm | Cm | Cm | Cm | B- | B- | A- | A- | G7sus | G7';
const gM = 'o5 l8 g e- c e-4 g | >c4. <g4. | f d <b- >d4 f | b-4. g4. | >c4 <b-4 a-4 | f4 e-4 c4 | d e- d c4. | r2. | >c4. <a-4 e- | a-2. | a- g f a-4 f | c2. | e-4 g4 >c4 | <b4. g4. | >c4. <g4. | r2. | r4. g4. | e-2. | r4. f4. | d2. | r4. e-4. | c2. | <g4 >c4 d4 | <b2.';
const mercado_gris = track({ bt: 3, bpm: 84, ch: [
  { i: 'marimba', v: .46, n: gM },
  { i: 'flute', v: .14, pan: .5, n: echo(gM, 1.5, .8) },
  { i: 'pluck', v: .34, pan: -.3, n: comp(gP, ['0.....|..1.2.*16', '0.....|......*8'], { c: 55, bt: 3 }) },
  { i: 'strings', v: .22, n: comp(gP, ['......*8', 'x-----*8', 'x-----*8'], { c: 57, bt: 3, v: 6 }) },
  { i: 'tri', v: .42, n: bass(gP, '1-----*24', { bt: 3, v: 7 }) },
] }, 2);

// PUEBLO RAÍZ — huayno: one quarter, two sixteenths, forever uphill, smiling.
const rA = 'Am | C | G | Am | F | C | Em | Am', rB = 'C | G | Am | Em | F | C | G . Em . | Am', rC = 'Am | Am | C | C | G | Em | Am | Am';
export const RAIZ_P = rA, RAIZ = 'o5 l16 a8 a g a8 >c8 <a4 e4 | g8 g e g8 a8 g4 e4 | d8 d e g8 a8 g4 d4 | e8 d c d8 c8 <a2 | >a8 a g a8 >c8 <a4 >c4 | e8 d c <a8 >c8 <g4 e4 | g8 g e d8 e8 g4 e8 d8 | c8 d c <a8 >c8 <a2';
const rBm = 'o5 l8 e4. g e4 d c | d4. e d4 c d | e4. a g e d c | e2. r4 | a4. >c <a4 g a | g4. e g4 e d | d d16 e16 g4 e d <b4 | a2. r4';
const rCm = 'o5 l16 a8 a g a8 e8 r2 | >c8 <a g a4 r2 | g8 g a >c8 <g8 r2 | e8 g a g4 r2 | d8 d e g8 d8 e8 g8 a8 g8 | b8 a g e8 g8 e4 d4 | c8 d e a8 g8 e8 d8 c8 d8 | <a2. r4';
const rP = [rA, rA, rB, rC].join(' | ');
const raiz = track({ bpm: 112, ch: [
  { i: 'flute', v: .52, n: seq(RAIZ, RAIZ, rBm, rCm) },
  { i: 'flute', v: .3, pan: .3, n: seq(R(8), duet(RAIZ, rA, { scale: [0, 2, 4, 7, 9] }), R(8), 'o5 l16 r2 a8 a g a8 e8 | r2 >c8 <a g a4 | r2 g8 g a >c8 <g8 | r2 e8 g a g4', R(4)) },
  { i: 'pluck', v: .44, pan: -.25, n: comp(rP, ['x.yyx.yyx.yyxyyy*16', '0.1.2.1.3.1.2.1.*8', 'x.yyx.yyx.yyxyyy*8'], { c: 65, n: 4 }) },
  { i: 'strings', v: .2, pan: .2, n: seq(R(16), comp(rB, 'x-------*8', { c: 60 }), R(8)) },
  { i: 'bass', v: .56, n: bass(rP, ['1.585.58*16', '1---5-8-*7', '1.5.1.a.', '1.585.58*7', '1.5.1...']) },
  { i: 'drums', v: .34, n: drums(32, ['K...k.mmK...k.mm*15', 'K...k.mmt.t.t.t.', 'k...m...k.m.m...*7', 'k...m...t.t.tttt', 'K.mmk.ccK.mmk.cc*7', 'K.mmk.ccK...K...']) },
] }, 0);

// BAHÍA RITMO — son montuno. The bass never lands where you expect; that is why you move.
const bA = 'Am | Am | Dm | Dm | E7 | E7 | Am | Am | A7 | A7 | Dm | Dm | Am | E7 | Am | E7', bB = 'C | C | F | F | G7 | G7 | C | C | C | C | F | F | G7 | G7 | C | E7', bC = 'Dm7 | G7 | CM7 | Am7 | Dm7 | E7 | Am | E7';
const bAm = 'o5 l8 r e a >c r <b a4 | e4. c r d e4 | r f a >d r c <a4 | f4. d r e f4 | r e g+ b r >d <b4 | g+4. e r f g+4 | a4 r e a4 b4 | >c4. <a r2 | r a >c+ e r d c+4 | <a4. g r a b-4 | a4. f r d f4 | a2. r4 | r e a >c r <a e4 | r d g+ b r g+ e4 | a a r a r4 a4 | r1';
export const BAHIA_P = 'C | C | F | F | G7 | G7 | C | C', BAHIA = 'o5 l8 g g r g r a g4 | e4. c r2 | a a r a r >c <a4 | f4. c r2 | b b r b r >c <b4 | g4. f r d f4 | e g r >c r <g e4 | c2 r2';
const bB2 = BAHIA.split(' | ').slice(0, 6).join(' | ') + ' | e g r >c r4 c4 | <b4 g+4 e4 r4';
const bCm = 'o5 l8 a f d f a >d c <a | b g f d g b >d <b | >c <g e g >c e d c | <a >c e c <a e c e | d f a >d c <a f a | g+ b >d <b g+ e g+ b | >c4 <b4 a4 e4 | e r g+ r b r r4';
const bP = [bA, bB, bC].join(' | ');
const bahia = track({ bpm: 184, ch: [
  { i: 'pulse25', v: .46, n: seq(bAm, BAHIA, bB2, vol(bCm, 0)) },
  { i: 'pulse25', v: .32, pan: .3, n: seq(R(16), duet(BAHIA, BAHIA_P), duet(bB2, 'C | C | F | F | G7 | G7 | C | E7'), 'o5 l8 r f r f f4 r4 | r f r f f4 r4 | r e r e e4 r4 | r e r e e4 r4 | r f r f f4 r4 | r e r e e4 r4 | a4 g+4 e4 c4 | r1') },
  { i: 'flute', v: .46, pan: .1, n: seq(R(7), 'o6 l8 r2 r c <b a', R(4), 'o5 l8 r1 | r2 r4 b4', 'r1 | o5 l8 e g+ b >d r <b g+ e', 'r1 | o6 l8 r2 r c d e | r1 | r2 r c <a f | r1 | r1 | r1 | o6 l8 r4 e d c <g e4 | r1 | o6 l8 r2 r c d e | r1 | r2 r c <a f | r1 | r1 | r1 | r1', bCm) },
  { i: 'pluck', v: .46, pan: -.3, n: comp(bP, '0.y0.y0y|.y0y.y0y*40', { c: 65, n: 4, ant: 1 }) },
  { i: 'bass', v: .62, n: bass(bP, '...5--!-|---5--!-*40', { lo: 38 }) },
  { i: 'drums', v: .34, n: drums(40, ['..W.W...|W..W..W.*40']) },
  { i: 'drums', v: .26, pan: .2, n: drums(40, ['m.mmm.mmm.mmm.tt*15', 'm.mmm.mmS.S.SSSS', 'h.mmh.mmh.mmh.tt*15', 'h.mmh.mmS.S.S.S.', 'h.mmh.mmh.mmh.tt*6', 'S...S...S...S...', 'S...S...S...t.tt']) },
  { i: 'drums', v: .3, n: drums(40, ['...k..k.*16', '...K..K.*23', '........']) },
] }, 0);

// CIUDAD PLATA — tango under neon. Major only when it remembers.
const pA = 'Am | Am | E7 | E7 | E7/G+ | E7 | Am | Am', pA2 = 'A7 | Dm | G7 | C | F | Dm | E7 | Am', pB = 'A | A/C+ | Bm7 | E7 | D | A/E | E7 | A', pC = 'Am | F | Dm | E7 | Am | F | E7 | Am', pP = [pA, pA2, pB, pC].join(' | ');
const pAm = 'o5 l8 r e a b >c4. <b | a g+ a e c2 | r e g+ a b4. a | g+ a g+ d <b2 | >r e g+ b >d4. c | <b a g+ f e4 d4 | c e a >c <b a g+ b | a4 a a a4 r4';
export const PLATA_P = pA2, PLATA = 'o5 l8 r a >c+ d e4. c+ | d <a f a >d2 | r <g b >c d4. <b | >c <g e g >c2 | r <f a b >c4. <a | f e d f a2 | g+ b >d <b g+ f e d | c e a4 a4 r4';
const pBm = 'o5 l8 e2 c+4 e4 | a2. g+ a | b2 f+4 b4 | g+2. e4 | >d2 <a4 f+4 | e4. f+ a4 >c+4 | <b4 g+4 e4 d4 | c+2. r4';
const pCm = 'o5 l8 a a b >c c d e c | <a a >c <a f g a f | d e f d a g f d | e f g+ b r g+ e4 | >e e d c c <b a b | >c c <b a a g f a | g+ a b >d c <b a g+ | a4 e4 a4 r4';
const plata = track({ bpm: 120, ch: [
  { i: 'accordion', v: .56, n: seq(pAm, PLATA, vol(pBm, .55), pCm) },
  { i: 'strings', v: .42, pan: .25, n: seq(R(3), 'o6 l8 r2 e d c <b', R(3), 'o6 l8 r2 r4 e4', 'o5 l8 e2 g2 | f2 a2 | f2 d2 | e2 g2 | a2 f2 | a2 >d2 | <b2 g+2 | a4 e4 c4 r4', pBm, 'o5 l8 c2 e2 | f2 c2 | d2 f2 | g+2 b2 | >c2 <a2 | f2 a2 | b2 d2 | c4 <b4 >c4 r4') },
  { i: 'pluck', v: .38, pan: -.3, n: comp(pP, ['x.x.x.x.*15', 'x.x.x...', '0.12321.*8', 'x..x..x.*7', 'x.x.x...'], { c: 57, n: 4 }) },
  { i: 'bass', v: .58, n: bass(pP, ['1.1.1.1a|1.1.5.a.*6', '1.1.1.1a', '1.5.1...', '1.1.1.1a|1.1.5.a.*6', '1.1.1.1a', '1.5.1...', '1---5-3-*7', '1.5.1.a.', '1--1--5-*7', '1.5.1...']) },
  { i: 'drums', v: .24, n: drums(32, ['k...h...k...h.hh*7', 'k...k...S.......', 'k...h...k...h.ss*7', 'k...k...S.......', '....m.......m.m.*8', 'k..k.mk.w..w..w.*7', 'K...K...S.......']) },
] }, 0);

// ALHAMA BLANCA — bulería por medio: hands, heels, water in a courtyard. Compás of 12 across four bars.
const cE = 'E . F | F . . | G F . | E . .', cS = 'Am | G | F | E', cM = 'C | G7 | F | E', cD = 'Dm | Am | F | E', cF = 'F | E | F | E . .';
const aP = [cE, cE, cS, cS, cM, cD, cE, cE, cS, cS, cS, cF].join(' | ');
const f1 = 'o5 l8 e f g+ b >c4 | <a >c f e c <a | b4 a g f4 | g+4 e2', f2 = 'o5 l8 e f g+ b >c4 | f e d c <b a | b g a b >c <a | g+ f e2';
const s1 = 'o5 l8 a4. b >c <b | b a g2 | a g f4 a4 | g+ f e2', s2 = 'o6 l8 c4. d e c | d c <b2 | >c <b a4 >c4 | <b a g+2', s3 = 'o6 l8 c4 e4 d c | <b4 >d4 c <b | a4 >c4 <b a | g+2.', s4 = 'o6 l8 d4. c <b a | >c4. <b a e | f a g f e f | e2.';
const s6 = 'o5 l8 a >c <b a g a | g b a g f g | f a g f e f | e2. ', s7 = 'o5 l8 a4 g4 f4 | g+2. | >c <b a g f a | g+4 e4 e4';
const alhama = track({ bt: 3, bpm: 150, ch: [
  { i: 'pluck', v: .62, n: seq(f1, f2, R(8, 3), R(8, 3), f1, f2, comp([cS, cS].join('|'), '022212220222*8', { bt: 3, c: 60, n: 3 }), s6, s7) },
  { i: 'flute', v: .5, pan: .1, n: seq(R(8, 3), s1, s2, s3, s4, R(8, 3), 'o5 l8 e2. | d2. | c2. | <b2. | >a2. | g2 b4 | a2. | g+2 e4', vol(s6, .6), vol(s7, .8)) },
  { i: 'pluck', v: .34, pan: -.35, n: comp(aP, ['x...x.|......|x...x.|x.....*8', '0.1.2.*16', 'x.yyx.|x.yyyy|x.yyx.|x.x...*8', 'x.....*8', 'x.x.x.|x.xxx.|x.x.x.|x.x.x.', 'x.x.x.*4'], { bt: 3, c: 57, n: 4 }) },
  { i: 'choir', v: .17, pan: .25, n: seq(R(16, 3), comp([cM, cD].join('|'), 'x--*8', { bt: 3, c: 60 }), R(8, 3), comp([cS, cS, cS, cF].join('|'), 'x--*16', { bt: 3, c: 57, v: 6 })) },
  { i: 'bass', v: .54, n: bass(aP, ['1-----|1-----|1-----|1-----*8', '1---5-*16', '1-..1-|1---5-|1-1-..|1-----*8', '1-----*8', '1-..5-*8'], { bt: 3, lo: 40 }) },
  { i: 'drums', v: .3, n: drums(48, ['c...C.|c...C.|..C.c.|C...C.*8', 'c...C.|c.c.C.|c.C.cc|C...C.*24', 'k...w.|....w.|k...w.|w...w.*8', 'c.kkC.|c.c.C.|c.C.cc|C.k.C.*7', 'C.C.C.'], 3) },
] }, 0);

export default { mercado, mercado_gris, raiz, bahia, plata, alhama };
