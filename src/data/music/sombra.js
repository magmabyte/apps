// The tower, the dojo, and the worst sneaks in the world.
import { track, comp, bass, drums, seq, R, vol, echo, swing, duet } from './_kit.js';

// TORRE DEL SILENCIO — a heartbeat, a held breath, and the letter with its words missing.
const tP = 'Cm | Cm | A-/C | A-/C | Fm/C | Fm | G7b9/B | G7b9/B | D-M7 | D-M7 | G7sus | G7';
const tM = 'o4 l8 r2 g4 >e-4 | r1 | r2 <a-4 >e-4 | r4 d c r2 | r1 | r2 c4 <a-4 | b4 r4 r2 | r1 | r4 g4 >f4. e- | r1 | r2 d4 c4 | <b4 r4 r2';
const torre = track({ bpm: 60, ch: [
  { i: 'bell', v: .5, n: tM },
  { i: 'bell', v: .16, pan: .65, n: echo(tM, 1.5) },
  { i: 'choir', v: .3, pan: -.2, n: comp(tP, ['x-----..', '........', 'x-----..', '........', 'x-------', 'x-----..', 'x-----..', '........', 'x-------', '........', 'x-------', 'x-----..'], { c: 53, v: 6 }) },
  { i: 'strings', v: .14, pan: .4, n: seq(R(3), 'o6 g1', R(3), 'o6 r2 a-2', R(1), 'o6 r2 c2', 'o6 r1', 'o6 r1') },
  { i: 'bass', v: .55, n: bass(tP, ['1-..........1-..', '................', '1-..........1-..', '................', '1-....1-........', '1-..........1-..', '1-..............', '................', '1-..........1-..', '................', '1-....1-........', '1-..............'], { v: 7 }) },
  { i: 'drums', v: .4, n: drums(12, ['K.k.............', '........K.k.....', 'K.k.............', '................', 'K.k.........w...', 'K.k.....K.k.....', 'K.k.............', '................', 'K.k.............', '........K.k...w.', 'K.k.....K.k.....', 'K.k.............']) },
] }, 0);

// MAESTRO — polished floor, incense, someone very good at something is watching you.
const mA = 'Am | F | G | Am | Dm | Am/E | B7 | E7', mB = 'C | G/B | Dm/A | Am | F | C/E | Dm7 | E7', mP = [mA, mB, mA].join(' | ');
const mAm = 'o5 l8 a2 r16 a16 b16 >c16 d c | c4. <a f2 | b2 r16 g16 a16 b16 >c <b | >c16 <b16 a a2 r4 | >d2 r16 d16 e16 f16 e d | c4. <a e2 | f+4 a4 b4 >d+4 | e2. r4';
const mBm = 'o6 l8 c2 <g4 e4 | b2 g4 d4 | a4. g f4 d4 | e2. c4 | f4 a4 >c4 <a4 | g4. e c4 e4 | f4 a4 >d4 c4 | <b4 a4 g+2';
const maestro = track({ bpm: 102, ch: [
  { i: 'pulse50', v: .46, n: seq(mAm, vol(mBm, .5), mAm) },
  { i: 'flute', v: .36, pan: .2, n: seq(R(8), mBm, 'o5 l8 e2 e4 g4 | a2 f4 c4 | g4. d <b4 >d4 | e2 >c4 <b4 | f2 a4 >d4 | c2 e4 c4 | <f+2 a4 f+4 | g+4 b4 >d4 <b4') },
  { i: 'strings', v: .3, pan: -.2, n: comp(mP, ['x---x---*8', 'x-------*8', 'x---x-x-*8'], { c: 60 }) },
  { i: 'choir', v: .24, pan: .3, n: seq(R(8), comp(mB, 'x-------*8', { c: 55 }), comp(mA, 'x-------*8', { c: 55 })) },
  { i: 'pluck', v: .34, pan: -.35, n: comp(mP, ['0..1..2.*8', '01232123*8', '0.12.123*8'], { c: 60, n: 4 }) },
  { i: 'bass', v: .56, n: bass(mP, ['1--1..5-*7', '1-5-a-..', '1---5-3-*7', '1-3-5-a-', '1--1..5-*7', '1-5-8-5-']) },
  { i: 'drums', v: .34, n: drums(24, ['T..t..T.........*6', 'T..t..T.....t.t.', 'T..t..T.t.t.tttt', 'K...h...w...h...*7', 'K...h...T.t.tttt', 'T..t..T.S..s..S.*7', 'T..t..T.S.s.SsSs']) },
] }, 0);

// LOS CALLADOS — tiptoe, tiptoe, creaky board, "shhh!".
const kA = 'Am | Am | Am | E7 | Dm | Am | B7 . E7 . | Am', kB = 'F7 | F7 | E7 | E7 | Dm | B-7 | E7 | E7', kP = [kA, kB, kA].join(' | ');
const kAm = 'o4 l8 a r >c r <b b- a4 | e r e r r2 | a r >c r <b >c d+4 | e4 r4 r2 | f r d r e d+ d4 | <a r a r r2 | b r >d+ r e d <b g+ | a4 r4 r2';
const kBm = 'o5 l8 c c r e- r c <a4 | f4 r4 r2 | b b r >d r <b g+4 | e4 r4 r2 | >d r f r a4 g+ a | b-4. a- f4 d4 | e f e d+ e r g+ r | b4 r4 r2';
const callados = track({ bpm: 116, ch: [
  { i: 'pulse12', v: .52, n: swing([kAm, kBm, kAm]) },
  { i: 'marimba', v: .36, pan: .3, n: swing([R(8), duet(kBm, kB), kAm]) },
  { i: 'accordion', v: .24, pan: -.3, n: swing(['r1 | o4 l8 r2 r (g+b) r (a>c) | r1 | r2 (g+b>d) r (g+b>d) r | r1 | r2 r (a>c) r (a>c) | r1 | r2 (a>ce) r r4', 'r1 | o4 l8 r2 (a>ce-) r (a>ce-) r | r1 | r2 (g+b>d) r (g+b>d) r | r1 | r1 | r1 | r2 (g+b>d) r r4', 'o4 r1 | l8 r2 r (g+b) r (a>c) | r1 | r2 (g+b>d) r (g+b>d) r | r1 | r2 r (a>c) r (a>c) | r1 | r2 (a>ce) r r4']) },
  { i: 'bass', v: .62, n: swing(bass(kP, ['1...5...|1...d.a.*6', '1...1...', '1...d...', '1...5...|1...7.5.*6', '1.3.5.3.', '1.......', '1...5...|1...d.a.*6', '1...1...', '1.5.1...'])) },
  { i: 'drums', v: .26, n: swing2(24) },
] }, 0);
function swing2(n) { return drums(n, ['h..w.wh..h.w|h..w.wh.....*6', 'h..w.wh..h.w', 'h.....o-----', 'h..w.wh..h.w|h..w.w......*6', 's..s..s..s..', 'S.....o-----', 'k..w.wk..h.w|k..w.wh.....*6', 'k..w.wk..h.w', 'k.k.k.o-----']); }

export default { torre, maestro, callados };
