// The roads: harbour, routes, forest, mountain, cave, beach, desert.
import { track, comp, bass, drums, seq, R, tr, vol, echo, duet } from './_kit.js';

// PUERTO HOLA — sunny habanera. Gulls, rope, fresh bread.
export const PUERTO_P = 'C | C | F | C | Dm7 | G7 | C | G7', PUERTO_P2 = 'C | C | F | C | Dm7 | G7 | C . G7 . | C';
const pB = 'Am | Em | F | C | F | C/E | D7/F+ | G7';
const pA7 = 'o5 l8 g4. e g a g e | c2 r c d e | f4. e f a g f | e2. r4 | d4. c d f e d | b4. a g f e d';
export const PUERTO = seq(pA7, 'o5 l8 e4 c4 g4. f | f e d4 <g2'), PUERTO2 = seq(pA7, 'o5 l8 e g >c4 <b a g f | e4 c4 c2');
const pBm = 'o5 l8 a4 >c4. <b a4 | g4. e b2 | a4. g f4 a4 | g2. r4 | f4 a4 >c4 <a4 | g4. e c4 e4 | f+4. e d4 f+4 | g4 f4 e4 d4';
const pP = [PUERTO_P, PUERTO_P2, pB, PUERTO_P2].join(' | ');
const puerto = track({ bpm: 126, ch: [
  { i: 'pulse25', v: .46, n: seq(PUERTO, PUERTO2, vol(pBm, .55), PUERTO2) },
  { i: 'accordion', v: .34, pan: .25, n: seq(R(8), duet(PUERTO2, PUERTO_P2), R(8), duet(PUERTO2, PUERTO_P2)) },
  { i: 'flute', v: .36, pan: .15, n: seq(R(7), 'o5 l8 r2 r g a b', 'o6 l8 c2 r4 r c | r2 <e4 g4 | a2 >c2 | <g2 r g a b | >d2. c4 | <b2 g4 b4 | r2 r4 r b | >c4 <g4 e4 r4', pBm, 'o6 l8 r2 r <g >c e | e2 c4 <g4 | r2 a >c f4 | e2 c4 r4 | r2 <f a >d4 | d4 <b4 g4 r4 | r1 | r <g >c e g4 r4') },
  { i: 'pluck', v: .36, pan: -.3, n: comp(pP, ['..x.x.x.*8', '0.y1y.y.*8', '01232123*8', '0.y1y.y.*8'], { c: 59, n: 4 }) },
  { i: 'bass', v: .56, n: bass(pP, ['1--55-8-|1--5--a-*8', '1--58-5-*7', '1--5--a-', '1--5--8-*7', '1-3-5-a-', '1--58-5-*7', '1--55-5-'], { v: 8 }) },
  { i: 'drums', v: .28, n: drums(32, ['k.mmm.k.k.m.m.m.*7', 'k.mmm.k.k.w.w.ww', 'K.hmh.k.S.h.k.h.*7', 'K.hmh.k.S.S.t.tt', 'k.mmm.m.w.m.m.w.*7', 'k.mmm.m.s.s.S.SS', 'K.hmh.k.S.h.k.h.*7', 'K.hmh.k.S.t.S.t.']) },
] }, 3);

// RUTA 1 — the first step out of town. Boots, wind, everything ahead.
export const RUTA_P = 'C | G/B | Am | F | C/E | F | Dm7 | G7', RUTA_P2 = 'C | G/B | Am | F | C/E | F | Dm7 . G7 . | C';
const r6 = 'o5 l8 c4. g g4 e f | g4 b4 a g f d | e4. a a4 g e | f2 r c f a | g4. e c4 e g | a4 >c4 <a g f e';
export const RUTA = seq(r6, 'o5 l8 d4. e f g a f | g2. r4'), RUTA2 = seq(r6, 'o5 l8 d4 f a g4 b4 | >c2. r4');
const rB = 'F | G | Em | Am | F | G | C | C7', rC = 'Am | Am/G | F | C/E | Dm7 | Am/C | D7/F+ | G7';
const rBm = 'o5 l8 f4. >c c4 <a b | >d4. <b g4 r g | e4. b b4 g a | >c4. <a e4 r e | f4. >c c4 d e | d4. <b g4 b >d | e4. c <g4 >c e | e4 c4 <b-4 g4';
const rCm = 'o5 l8 a4. e e4 d e | c4. <a a4 b >c | f4. c c4 <a >c | e2 r e f g | a4. f d4 f a | >c4. <a e4 a >c< | a4 f+4 d4 e f+ | g4 g g g4 r <g';
const rP = [RUTA_P, RUTA_P2, rB, rC, RUTA_P2].join(' | ');
const ruta1 = track({ bpm: 148, ch: [
  { i: 'pulse25', v: .48, n: seq(RUTA, RUTA2, rBm, vol(rCm, .8), RUTA2) },
  { i: 'pulse12', v: .28, pan: .3, n: seq(R(7), 'o5 l16 r2 d8 e8 f8 b8', duet(RUTA2, RUTA_P2), duet(rBm, rB), R(8), duet(RUTA2, RUTA_P2)) },
  { i: 'strings', v: .32, pan: -.2, n: seq(R(8), 'o5 l8 e2 g2 | d2 g2 | c2 e2 | <a2 >c2 | <g2 >c2 | c2 f2 | f2 d2 | e2. r4', comp(rB, 'x-------*8', { c: 62 }), comp(rC, 'x---x---*8', { c: 60 }), 'o5 l8 e4 g4 >c2 | <b2 g2 | >c2 <a2 | a2 f2 | g2 >c2 | c2 <a2 | f2 g2 | e2. r4') },
  { i: 'pluck', v: .33, pan: -.3, n: comp(rP, ['x.xxx.xx*8', 'x.xxx.xx*8', '01232123*8', '..x...x.*8', 'x.xxx.xx*8'], { c: 58 }) },
  { i: 'bass', v: .56, n: bass(rP, ['1.5.8.5.*7', '1.5.1.2.', '1.518.5.*7', '1.5.1...', '1-118-5-*8', '1...5...*6', '1...5.5.', '1.1.5.a.', '1.518.5.*7', '1.5.1.1.']) },
  { i: 'drums', v: .34, n: drums(40, ['K...s.ssk.k.s...*7', 'K...s.ssS.S.SsSs', 'K.h.S.hsk.k.S.hh*15', 'K.h.S.S.SsSsStSt', 'k.h.h.h.s.h.h.h.*6', 'k.h.s.h.k.h.s.s.', 'S.sss.sss.s.SsSs', 'Y.h.S.hsk.k.S.hh', 'K.h.S.hsk.k.S.hh*6', 'K.h.S.S.S.t.t.t.']) },
] }, 0);

// BOSQUE SUSURRO — the bass walks down a step at a time; something is walking with you.
const bA = 'Am | Am/G | D/F+ | FM7 | Am | Am/G | D/F+ | E7', bB = 'C | G/B | B-M7 | A7 | Dm | Am/C | B7 | E7', bP = [bA, bB, bA].join(' | ');
const bM = seq('o5 l8 r4 e4 a4. b | >c2. <b g | a2 f+4 d4 | e1 | r4 e4 a4. b | >c4. d e4 c4 | d2 <a4 f+4 | b2 g+2', 'o6 l8 e4. d c4 <g4 | b2. g4 | a4. b- >d4 <a4 | g2 c+4 e4 | f4. e d4 a4 | a4 e4 c2 | d+4 f+4 a4. f+ | g+2. r4', 'o6 l8 r2 r4 e4 | <a1 | r2 >d4 <a4 | c2. r4 | r4 a4 >c4 e4 | <g2 e4 c4 | a2 f+2 | e4 g+4 b2');
const bosque = track({ bpm: 100, ch: [
  { i: 'flute', v: .46, n: bM },
  { i: 'flute', v: .17, pan: .55, n: echo(bM, .75, .8) },
  { i: 'marimba', v: .34, pan: -.3, n: comp(bP, ['0.21.20.*24'], { c: 57, n: 3 }) },
  { i: 'bell', v: .16, pan: .4, n: seq('r1 | r1 | r2 o6 l8 r f+ r4 | r1 | r1 | r2 r4 o6 l8 r e | r1 | r1', R(8), 'o6 l8 r a r4 r2 | r1 | r2 r f+ a4 | r1 | r1 | r e r4 r2 | r1 | r1') },
  { i: 'strings', v: .24, pan: .1, n: seq(R(4), comp('Am | Am/G | D/F+ | E7', 'x-------*4', { c: 58, v: 5 }), comp(bB, 'x-------*8', { c: 57 }), comp(bA, 'x-------*8', { c: 58, v: 5 })) },
  { i: 'bass', v: .5, n: bass(bP, ['1---..5-*7', '1---3-5-', '1-----5-*7', '1---5-a-', '1---..5-*7', '1---3-5-'], { v: 7 }) },
  { i: 'drums', v: .2, n: drums(24, ['..w.....m...w...|..w...w.m.......*8', 'k..m..w.k..m.w..*8', '..w.....m...w...|..w...w.m.....ww*8']) },
] }, 0);

// MONTE — a bass line that climbs a full octave, step after step after step.
const mA = 'Am | G/B | C | Dm | Em | F | G | Am', mB = 'F | G | Am | Am/C | F | G | C | E7', mC = 'D | F | G | Am | D | F | G | E7', mP = [mA, mA, mB, mC].join(' | ');
const mAm = 'o4 l8 a4 >c e a4. e | d4 <b >d g4. f | e4 g >c <g4 e4 | f4. e d4 a4 | g4 e g b4. g | a4 f a >c4. <a | b4 >c d <b4 g4 | a2. r4';
const mBm = 'o6 l8 c2 <a4 f4 | >d2 <b4 g4 | >e4. d c4 <b4 | a2. b >c | c4. <a f4 >c4 | <b4. g d4 b4 | g4 >c4 e4 <g4 | g+2 b4 >e4';
const mCm = 'o5 l8 a4. f+ a4 d4 | a4. f c4 f4 | b4. g d4 g4 | a2 e2 | f+ g a4 >d4 <a4 | a g f4 a4 >c4 | <b a g4 b4 >d4 | <b2 g+2';
const monte = track({ bpm: 132, ch: [
  { i: 'pulse50', v: .48, n: seq(mAm, mAm, mBm, vol(mCm, .5)) },
  { i: 'flute', v: .36, pan: .2, n: seq(R(8), 'o5 l8 r2 e2 | r2 b2 | >c2. <g4 | a2 f2 | b2 g2 | >c2 <a4 f4 | d2 g2 | e4 a4 >c4 r4', duet(mBm, mB), mCm) },
  { i: 'pluck', v: .36, pan: -.3, n: comp(mP, ['0.12.012*16', '01230123*8', 'x.xx.xx.*8'], { c: 58, n: 4 }) },
  { i: 'strings', v: .28, pan: -.1, n: seq(R(8), comp(mA, 'x-------*8', { c: 60 }), comp(mB, 'x-------*8', { c: 60 }), comp(mC, 'x--x--x-*8', { c: 60 })) },
  { i: 'bass', v: .56, n: bass(mP, ['1--15-1-*16', '1--18-5-*7', '1-3-5-a-', '1--1--5-*7', '1-5-8-5-'], { lo: 40 }) },
  { i: 'drums', v: .32, n: drums(32, ['K..k..h.k.h.w.w.*7', 'K..k..t.t.t.S.S.', 'K..k..h.S.h.k.h.*7', 'K..k..t.t.t.SsSs', 'Y.h.k.h.S.h.k.hh', 'K.h.k.h.S.h.k.hh*6', 'K.h.S.S.t.t.SsSs', 'K..k..k.S..k..k.*7', 'K..k..t.S.tttt..']) },
] }, 2);

// CUEVA ECO — three notes, and the dark repeats them back.
const cP = 'Em | Em | CM7 | CM7 | Am | Am | F+h7 | B7 | Em | G | C | Am | FM7 | FM7 | B7 | B7 | Em | Em | Em | Em';
const cM = 'o5 l8 b e r4 r2 | r1 | b g r4 r2 | r2 e4 r4 | a c r4 r2 | r2 e4 r4 | f+ a r4 e4 r4 | d+4 r4 r2 | g b >e4 r2 | <d4 r4 r2 | e g >c4 r2 | <e4 r4 r2 | a f r4 c4 r4 | r1 | d+ f+ a4 r2 | b4 r4 r2 | e4 r4 r2 | r2 b4 r4 | f+4 r4 r2 | r1';
const cueva = track({ bpm: 84, ch: [
  { i: 'bell', v: .70, n: cM },
  { i: 'bell', v: .36, pan: -.6, n: echo(cM, 1.5) },
  { i: 'bell', v: .18, pan: .6, n: echo(cM, 3) },
  { i: 'choir', v: .31, n: comp(cP, 'x-------*20', { c: 56, n: 3, v: 6 }) },
  { i: 'bass', v: .70, n: bass(cP, '1---....|......5-*20', { v: 7 }) },
  { i: 'drums', v: .31, n: drums(20, ['....w...........|...........w....|..............w.|......w.w.......|................*20']) },
] }, 0);

// PLAYA LARGA — steel drums and an off-beat guitar with sand in it.
const yA = 'C | F | G7 | C | C | F | G7 | C', yB = 'Am | Em | F | C | Dm7 | G7 | C | G7', yP = [yA, yA, yB, yA].join(' | ');
const yAm = 'o5 l8 g g r e g a r g | a >c r <a f4 r4 | f f r d f g r f | e g r e c4 r4 | g g r e g a r b | >c <a r f a4 r4 | g f r e d <b r >d | c4 r g >c4 r4';
const yBm = 'o6 l8 c4. <b a4 e4 | g4. e b4 g4 | a4. g f4 c4 | e2. r4 | f4. e d4 a4 | g4. f d4 <b4 | >c d e g >c4 <g4 | a g f d g4 r4';
const playa = track({ bpm: 124, ch: [
  { i: 'marimba', v: .54, n: seq(yAm, yAm, vol(yBm, .6), yAm) },
  { i: 'marimba', v: .32, pan: .3, n: seq(R(8), duet(yAm, yA), R(8), duet(yAm, yA)) },
  { i: 'flute', v: .38, pan: -.1, n: seq(R(8), 'r1 | o5 l8 r2 r4 >c4 | d2 <b4 g4 | r2 r4 e g | >c2. d4 | c2 <a4 f4 | r1 | r4 g4 e4 r4', yBm, 'r1 | o5 l8 r2 r4 >c4 | d2 <b4 g4 | r2 r4 e g | >c2. e4 | f2 c4 <a4 | r1 | r4 g4 >c4 r4') },
  { i: 'pulse12', v: .3, pan: -.35, n: comp(yP, ['..x...x.*16', '..xx..xx*8', '..x...x.*8'], { c: 62 }) },
  { i: 'bass', v: .58, n: bass(yP, ['1--5.3.5*16', '..1-..55|1--.5.a.*8', '1--5.3.5*8']) },
  { i: 'drums', v: .3, n: drums(32, ['k.h.m.hhk.h.w.h.*7', 'k.h.m.hhw.wwt.t.', 'K.h.c.hhk.khc.h.*7', 'K.h.c.hhs.sst.t.', '..h.m.h.K.h.m.hh*7', '..h.m.h.S.S.t.tt', 'K.h.c.hhk.khc.h.*7', 'K.h.c.hhs.sst.t.']) },
] }, 0);

// DESIERTO NADA — one flute, one fifth, and a very long horizon.
const dP = 'Am | Am | G | G | FM7 | FM7 | Em | Em | Am | C | D | F | Am | Am | Dm | Dm | FM7 | Em | Am | Am';
const dM = 'o4 l8 r4 a4 >e2 | d e c4 <a2 | r4 g4 >d2 | c d <b4 g2 | r4 >c4 a2 | g a f4 c2 | e4. d <b2 | r1 | r4 >a4 >c4. <b | g2 e2 | r4 a4 >d4. c | <a2. g4 | e1 | r1 | r4 f4 a4. g | f4 e4 d2 | c4. d f4 a4 | g2 e4 <b4 | a1 | r1';
const desierto = track({ bpm: 76, ch: [
  { i: 'flute', v: .5, n: dM },
  { i: 'flute', v: .13, pan: .6, n: echo(dM, 2, .8) },
  { i: 'strings', v: .2, pan: -.2, n: comp(dP, 'x---*20', { c: 64, n: 2, v: 6 }) },
  { i: 'pluck', v: .4, pan: -.3, n: comp(dP, '0.1.2...|......21*20', { c: 53, n: 3 }) },
  { i: 'tri', v: .42, n: bass(dP, '1-------*20', { v: 7 }) },
  { i: 'drums', v: .2, n: drums(20, 'k.......m.m.....|k.......m...m.m.*20') },
] }, 0);

export default { puerto, ruta1, bosque, monte, cueva, playa, desierto };
