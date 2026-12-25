// Battles. Rule one: the first bar must make you lean forward.
import { track, comp, bass, drums, seq, R, tr, vol, echo, duet } from './_kit.js';
import { CARTA, CARTA_P, CARTA_m, CARTA_mP } from './_temas.js';

// BATALLA — wild encounter.
const bI = 'Am | Am | Am | E7', bA = 'Am | Am | F | G | Am | Am | F | E7', bA2 = 'Am | Am | F | G | Am | Am | Dm | E7', bB = 'C | G/B | Dm | Am | F | C/E | Dm | E7', bC = 'Am | Am | B- | B- | Am | Am | F | G';
const bIm = 'o6 l8 e d+ e d+ d c+ d c+ | c <b >c <b b- a b- a | r a >c e r e c <a | g+ b >d f e d <b g+';
const b5 = 'o5 l8 a4. e a b >c <a | b a g e r e g a | a4. f a >c <b a | b a g d r g a b | >c4. <a >c d e c | e d c <a r a b >c';
const bAm = seq(b5, 'o6 l8 c4. <a f g a f | g+ a b >d <b4 e4'), bA2m = seq(b5, 'o6 l8 d4. c <a b >c d | <b >c <b g+ e2');
const bBm = 'o6 l8 c4. <g4. >c e | d4. <b4. g b | >f4. d4. <a >d | c2 r <a b >c | c4. <a4. >c f | e4. c4. <g >c | d f e d c <a f a | b4 g+4 >e4 r4';
const bCm = 'o5 l8 a a r a r g a r | >c <b a g a4 r4 | b- b- r b- r a b- r | >d c <b- a b-4 r4 | >e e r e r d e r | e d c <b a4 r4 | >c c r c r <b >c <a | b b r >c r d <b g';
const bP = [bI, bA, bA2, bB, bC, bA2].join(' | ');
const batalla = track({ bpm: 178, intro: 16, ch: [
  { i: 'pulse25', v: .5, n: seq(bIm, bAm, bA2m, bBm, bCm, bA2m) },
  { i: 'pulse12', v: .34, pan: .3, n: seq('o5 l8 a a r a r a a r | a a r a r a a r | a e a e r e a e | b g+ b g+ e g+ b g+', comp(bA, '01210121*8', { c: 64 }), duet(bA2m, bA2), duet(bBm, bB), duet(bCm, bC), duet(bA2m, bA2)) },
  { i: 'strings', v: .3, pan: -.25, n: seq(R(12), 'o5 l8 e2 a2 | g2 e2 | f2 a2 | g2 d2 | e2 a2 | a2 e2 | f2 a2 | g+2 b2', comp(bB, 'x-------*8', { c: 62 }), R(4), comp('Am | Am | F | G', 'x-------*4', { c: 62 }), 'o5 l8 e2 a2 | g2 e2 | f2 a2 | g2 d2 | e2 a2 | a2 e2 | f2 a2 | g+2 b2') },
  { i: 'pluck', v: .36, pan: -.35, n: comp(bP, ['x.x.x.x.*2', 'x..x..x.*2', 'x..x..x.*16', '.x.x.x.x*8', 'x.xx.x..*8', 'x..x..xx*8'], { c: 58 }) },
  { i: 'bass', v: .6, n: bass(bP, ['11111111*3', '1.3.5.8.', '11811181*7', '1185138a', '11811181*7', '1185138a', '1.518.51*7', '1.351.a.', '11.11.11*7', '1.351.a.', '11811181*7', '1185138a']) },
  { i: 'drums', v: .38, n: drums(44, ['k...k...k...k...', 'k...k...k.k.k.k.', 'S...S...S.S.S.S.', 'S.S.S.S.SsSsSSSS', 'K.h.S.h.k.k.S.h.*7', 'K.h.S.h.k.S.SsSs', 'K.h.S.hkk.k.S.hs*7', 'K.S.S.S.t.t.SsSs', 'Y.h.k.h.S.h.k.k.', 'K.h.k.h.S.h.k.k.*6', 'K.S.K.S.SsSsStSt', 'K.kkS.k.k.K.S...*7', 'K.S.K.S.SsSsSSSS', 'Y.h.S.hkk.k.S.hs', 'K.h.S.hkk.k.S.hs*6', 'S.S.S.S.SsSsSSSS']) },
] }, 0);

// BATALLA RIVAL — trainers: swagger, 3+3+2, a grin.
const rI = 'Dm | Dm | Dm | A7', rA = 'Dm | B- | C | Dm | Gm | Dm/F | E7 | A7', rB = 'F | C/E | Gm | Dm | B- | F/A | Gm | A7', rC = 'B- | C | Am | Dm | B- | C | A7 | A7';
const rIm = 'o5 l8 d d f d g d a g | f d c d r2 | d d f d a d >c <a | >c+ <a g e c+ e g a';
const rAm = 'o5 l8 d a r a a4 g f | f4. d4. <b- >d | e g r g g4 f e | f4. d4. r a | b- b- r a b-4 >d4 | <a4. f4. d f | e g+ b e g+ b >d <b | >c+4. <a4. e c+';
const rBm = 'o6 l8 c4. <a >c4 f4 | e4. c <g2 | b-4. g b-4 >d4 | d4 c <a a2 | b-4. >c d4 f4 | f4. c <a2 | b- a g b- >d4 <b-4 | >c+4 <a4 >e4 c+4';
const rCm = 'o5 l8 d4. d4. f4 | e4. e4. g4 | e4. c4. e4 | f4. d4. a4 | b-4. b-4. >d4 | c4. <g4. >c4 | <a b- a g f e d c+ | e4 a4 >c+4 e4';
const rP = [rI, rA, rA, rB, rC, rA].join(' | ');
const batalla_rival = track({ bpm: 168, intro: 16, ch: [
  { i: 'pulse50', v: .5, n: seq(rIm, rAm, rAm, rBm, vol(rCm, .75), rAm) },
  { i: 'pulse25', v: .32, pan: .3, n: seq(R(4), R(8), duet(rAm, rA, { scale: [0, 2, 4, 5, 7, 9, 10] }), 'o4 l8 r2 r a >c4 | r2 r <g >c4 | r2 r <g b-4 | r4 f a >d4 <a4 | r2 r f b-4 | r2 r a >c4 | d2 d4 e4 | e2 g4 a4', 'o4 l8 b-4. b-4. >d4 | c4. c4. e4 | c4. <a4. >c4 | <a4. f4. >d4 | d4. d4. f4 | e4. c4. e4 | c+1 | c+4 e4 a4 r4', duet(rAm, rA, { scale: [0, 2, 4, 5, 7, 9, 10] })) },
  { i: 'strings', v: .28, pan: -.25, n: seq(R(4), comp(rA, 'x-------*8', { c: 62 }), comp(rA, 'x--x--x-*8', { c: 62 }), comp(rB, 'x-------*8', { c: 62 }), R(8), comp(rA, 'x--x--x-*8', { c: 64 })) },
  { i: 'pluck', v: .4, pan: -.35, n: comp(rP, ['........*2', 'x..x..x.*2', 'x..xx.x.*16', '01232123*8', 'x..x..x.*8', 'x..xx.x.*8'], { c: 61, n: 4 }) },
  { i: 'bass', v: .6, n: bass(rP, ['1.......', '1.a.1...', '1.......', '1.3.5.a.', '1..11.5.*7', '1.3.5.a.', '1..11.58*7', '1.3.5.a.', '1-1.5-5.*7', '1.3.5.a.', '1--1--5-*7', '1.3.5.8.', '1..11.58*7', '1.3.5.a.']) },
  { i: 'drums', v: .37, n: drums(44, ['K.......c.c.....', 'K.....c.S...S.S.', 'K.......c.c.....', 'K.S.K.S.SsSsSSSS', 'K.h.S.h.k.K.S.h.*7', 'K.S.S.t.t.t.S.S.', 'K.h.S.hkk.K.S.hh*7', 'K.S.S.t.SsSsSSSS', 'Y.h.k.h.S.h.k.h.', 'K.h.k.h.S.h.k.h.*6', 'K.h.k.h.S.S.SsSs', 'K..k..S..k..S.k.*6', 'S.S.S.S.S.S.S.S.', 'SsssSsssSsssSSSS', 'Y.h.S.hkk.K.S.hh', 'K.h.S.hkk.K.S.hh*6', 'K.S.S.t.S.S.S.S.']) },
] }, 0);

// BATALLA MAESTRO — a whole town in the balcony.
const mI = 'Am | F | Dm | E7', mA = 'Am | G/B | C | F | Dm | Am/C | B7 | E7', mA2 = 'Am | G/B | C | F | Dm | Am/C | E7 | Am', mB = 'F | G | C/E | Am | F | G | A | A', mC = 'Am | E7/G+ | Am/G | D7/F+ | F | C/E | B7/D+ | E7';
const mIm = 'o5 l8 a4. a a4 >c4 | <a2 f4 a4 | f4. f a4 >d4 | <b2 g+4 b4';
const mAm = 'o4 l8 a4. a16 b16 >c4 e4 | d4. c16 <b16 g4 b4 | >c4. c16 d16 e4 g4 | f4. e16 d16 c4 <a4 | >d4. e16 f16 a4 f4 | e4. d16 c16 <a4 >c4 | <b4. >c16 <b16 a4 f+4 | g+4 b4 >e2';
const mA2m = seq(mAm.split(' | ').slice(0, 6).join(' | '), 'o5 l8 e d <b g+ b4 >d4 | c <b a4 a4 r4');
const mBm = 'o5 l8 c2. <a >c | d2. <b >d | e4. d c4 g4 | e2. c e | f2. c f | g4. f d4 <b4 | >c+4. <a >c+4 e4 | a2. r4';
const mCm = 'o5 l8 e2 r c d e | d2 r <b >c d | c2 r <a b >c | <a2 r >d e f+ | a2 r f g a | g2 r e f g | f+4. <b4. >d+ f+ | g+4 b4 e4 r4', mCa = 'o4 l8 a >c e c <a >c e c | <g+ b >d <b g+ b >d <b | a >c e c <a >c e c | <a >c d f+ d c <a f+ | a >c f c <a >c f c | <g >c e c <g >c e c | <a b >d+ f+ d+ <b a f+ | g+ b >d <b g+4 r4';
const mS = 'o5 l8 c2 <a2 | g2 b2 | >e2 c2 | <a2 f2 | f2 >d2 | c2 e2 | <g+2 b2 | >c4 <e4 a4 r4'; // strings answer in long notes
const mP = [mI, mA, mA2, mB, mC, mA2].join(' | ');
const batalla_maestro = track({ bpm: 162, intro: 16, ch: [
  { i: 'pulse25', v: .5, n: seq(mIm, mAm, mA2m, mBm, mCm, mA2m) },
  { i: 'pulse12', v: .34, pan: .3, n: seq(duet(mIm, mI), comp(mA, '0121012101210121*8', { c: 63 }), duet(mA2m, mA2), duet(mBm, mB), mCa, duet(mA2m, mA2)) },
  { i: 'strings', v: .34, pan: -.25, n: seq(comp(mI, 'x-------*4', { c: 60 }), comp(mA, 'x---x---*8', { c: 60 }), mS, comp(mB, 'x-------*8', { c: 64 }), comp(mC, 'x-------*8', { c: 57 }), tr(mA2m, 12)) },
  { i: 'choir', v: .2, pan: .1, n: seq(comp(mI, 'x--x----*4', { c: 60 }), R(8), R(8), comp(mB, 'x-------*8', { c: 57 }), R(4), comp('F | C/E | B7/D+ | E7', 'x-------*4', { c: 57 }), comp(mA2, 'x-------*8', { c: 57 })) },
  { i: 'bass', v: .6, n: bass(mP, ['1--1----*3', '1.1.5.a.', '1.111.51*7', '1.3.5.a.', '1.111.58*7', '1.5.1...', '1.518.51*7', '1.3.5.a.', '11111111*7', '1.3.5.8.', '1.111.58*7', '1.5.1.5.']) },
  { i: 'drums', v: .38, n: drums(44, ['Y.....K.T.t.T.t.', 'K.....K.T.t.T.t.*2', 'S.S.SsSsSsSsSSSS', 'K.h.S.ssk.k.S.h.*7', 'K.h.S.h.t.t.SsSs', 'Y.h.S.ssk.k.S.hs', 'K.h.S.ssk.k.S.hs*6', 'K...S...S.S.SSSS', 'Y.h.k.h.S.h.k.kk', 'K.h.k.h.S.h.k.kk*6', 'S.S.S.S.SsSsSSSS', 'K.k.K.k.K.k.K.k.*4', 'K.k.S.k.K.k.S.k.*2', 'S.s.S.s.S.s.S.s.', 'SsSsSsSsSsSsSSSS', 'Y.h.S.sskkk.S.hs', 'K.h.S.sskkk.S.hs*6', 'K...S...T.t.T.t.']) },
] }, 3);

// BATALLA FINAL — the letter, in the Silence's mouth. Then in yours.
const fH = CARTA_mP, fD = 'F | G | Em | Am | F | G | E7/G+ | E7', fE = 'A- | B- | C | E7';
const fDm = 'o5 l8 a4 >c4. <b a4 | b4 >d4. c <b4 | b4. g e4 g4 | a4 e4 c4 e4 | a4 >c4. <b >c4 | d4. e f4 d4 | e2 d4 <b4 | g+4 b4 >e2';
const fEm = 'o6 l8 e-4. c <a-4 >c4 | d4. <b- f4 b-4 | g1 | g+4 b4 >d4 <b4';
const fP = [fH, fH, fD, CARTA_P, CARTA_P, fE].join(' | ');
const batalla_final = track({ bpm: 138, ch: [
  { i: 'pulse25', v: .5, n: seq(R(8), tr(CARTA_m, 12), vol(fDm, .85), CARTA, tr(CARTA, 12), fEm) },
  { i: 'bell', v: .42, pan: .2, n: seq(CARTA_m, R(8), R(8), R(8), 'o6 l8 r2 g4 r4 | r2 d4 r4 | r2 e4 r4 | r2 c4 r4 | r2 f4 r4 | r2 e4 r4 | r2 d4 r4 | c <g e g >c4 r4', R(4)) },
  { i: 'flute', v: .36, pan: .3, n: seq(R(8), R(8), duet(fDm, fD), 'o5 l8 e4 g4 >c2 | <b2 b4 g4 | a4 >c4 e2 | <a2 f2 | f2 a2 | g2 >c2 | <a4 >c4 <b2 | g4 e4 c4 r4', duet(tr(CARTA, 12), CARTA_P), duet(fEm, fE)) },
  { i: 'choir', v: .22, pan: -.1, n: seq(comp(fH, 'x-------*8', { c: 57, v: 6 }), comp(fH, 'x-------*8', { c: 57 }), comp(fD, 'x--x--x-*8', { c: 57 }), comp(CARTA_P, 'x-------*8', { c: 58 }), comp(CARTA_P, 'x-------*8', { c: 60 }), comp(fE, 'x-------*4', { c: 60 })) },
  { i: 'strings', v: .32, pan: -.3, n: seq(R(4), comp('Dm | Am/C | Dm E7 | Am', 'x-------*4', { c: 64, v: 5 }), comp(fH, 'x.x.xxx.*8', { c: 62 }), comp(fD, 'x-------*8', { c: 62 }), comp(CARTA_P, 'x-------*8', { c: 64 }), comp([CARTA_P, fE].join('|'), 'x---x-x-*12', { c: 64 })) },
  { i: 'pluck', v: .36, pan: .35, n: seq(R(8), comp([fH, fD, CARTA_P, CARTA_P, fE].join('|'), ['0121012101210121*8', '0121012101210121*8', '0123210123212321*20'], { c: 60, n: 4 })) },
  { i: 'bass', v: .6, n: bass(fP, ['1-------*4', '1-----5-*3', '1.1.1.1.', '11811181*7', '1.5.1.a.', '1.111.51*7', '1.3.5.a.', '1--11-5-*7', '1.3.5.1.', '1.518.51*7', '1.5.1.5.', '1-118-5-*3', '1.3.5.8.']) },
  { i: 'drums', v: .38, n: drums(44, ['K.k.............*4', 'K.k.....K.k.....*3', 'k.k.k.k.SsSsSSSS', 'K.h.S.h.k.k.S.h.*7', 'K.h.S.S.t.t.SsSs', 'K.k.S.k.K.k.S.kk*7', 'S.S.S.S.SsSsSSSS', 'Y.h.k.h.S.h.k.h.', 'K.h.k.h.S.h.k.h.*6', 'K.h.S.S.t.t.SsSs', 'Y.h.S.hkk.k.S.hs', 'K.h.S.hkk.k.S.hs*6', 'K.h.S.S.t.t.SsSs', 'Y..k..k.S..k..k.*2', 'Y..k..k.S..k..k.', 'K.......t.......']) },
] }, 0);

export default { batalla, batalla_rival, batalla_maestro, batalla_final };
