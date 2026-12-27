// PEOPLE — parametric 16×24 chibi walkers. Everything is hand-placed pixels: each stamp is 16 columns wide,
// facing down / up / right (left is mirrored). Layers: back hair, legs, torso, arms, head, face, hair, hat, extras.
// Tone letters: skin zsSZ · hair Iih HJK · top utTYX · bottom vbBNM · accent-1 qaAQ · accent-2 xcCV · shoes oO · white wW · g gold
import { ROPA, split } from '../ropa.js';
const LEG = { z: 'skin:4', s: 'skin:3', S: 'skin:2', Z: 'skin:1', I: 'hair:5', i: 'hair:4', h: 'hair:3', H: 'hair:2', J: 'hair:1', K: 'hair:0', u: 'top:4', t: 'top:3', T: 'top:2', Y: 'top:1', X: 'top:0', v: 'bot:4', b: 'bot:3', B: 'bot:2', N: 'bot:1', M: 'bot:0', q: 'a:4', a: 'a:3', A: 'a:2', Q: 'a:1', x: 'c:4', c: 'c:3', C: 'c:2', V: 'c:1', o: 'shoe:3', O: 'shoe:1', w: 'white:4', W: 'white:2', g: 'gold:4', G: 'gold:2', k: 'ink:3', e: 'eye:3', r: 'blush:3', m: 'lip:3', p: 'paper:3', P: 'paper:2' };
const st = (f, y, s, map = LEG) => f.px(0, y, s.split('/'), map);

// ───────────────────────── HAIR: d(own) u(p) r(ight), each = [firstRow, 'rows']; b = drawn behind the body when facing down
const HAIR = {
  short: { d: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhH.../..hihhhhhhhhhH../..hhhhhhhhhhhH../..hhHhhhhHhhHH../..hH.HhhH..HHH../..H..........J..'],
    u: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..HhhhhhhhhHHJ../...HhHhhHhHHJ.../....JHHJHHJ.....'],
    r: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhHhhHH../..hhhhhHH.HH..../..HhhhH........./..JHhH........../...JH...........'] },
  buzz: { d: [2, '.....hhhhhh...../...hhiiHhhhh..../..hhiHhhHhhhhH../..hhhHhhhHhhHH../..hHHHHHHHHHHH../..H..........J..'], u: [2, '.....hhhhhh...../...hhiiHhhhh..../..hhiHhhHhhhhH../..hhhHhhhHhhHH../..hHhhhHhhhHhH../..hhhHhhhHhhHH../..HhhhhHhhhHHJ../...HHhhHhHHJ.../....SJHHHJS.....'], r: [2, '.....hhhhhh...../...hhiiHhhhh..../..hhiHhhHhhhhH../..hhhHhhhHhhHH../..hHhhhHHHHHH.../..hhhHhH......../..HhhhH........./...HHJ..........'] },
  messy: { d: [1, '....h..hh..h..../...hhhhhhhhhh.../..hhiiihhhhhhH../.hhiiihhhhhhhhH./..hihhhhhhhhhH../.hhhhhhhhhhhhhH./..hhHhhHhhHhHH../.hhH.hH.hH.HHHJ./..H..H..J...HJ..'],
    u: [1, '....h..hh..h..../...hhhhhhhhhh.../..hhiiihhhhhhH../.hhiiihhhhhhhhH./..hihhhhhhhhhH../.hhhhhhhhhhhhhH./..hhhhhhhhhhHH../.hhhhhhHhhhhHHJ./..HhhHhhhhHhHJ../...HHhhHhhHHJ.../....J.HJ.HJ.....'],
    r: [1, '...h..hh.h....../..hhhhhhhhhhh.../..hhiiihhhhhhhH./.hhiiihhhhhhhH../..hihhhhhhhhhhH./.hhhhhhhhhhhhH../..hhhhhhHhhHhH../.hhhhhH.HH.HH.../..HhhhH...H..J../.J.HhH........../...J.J..........'] },
  bowl: { d: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhH.../..hihhhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhhH../..hhHhHhhHhHHH../..hH........HJ..'],
    u: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..HhhhhhhhhHHJ../..JHHHHHHHHHJJ../...sSSSSSSSs....'],
    r: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhHhHhHH../..HhhhH........./..JHHJ..........'] },
  slick: { d: [2, '.....hhhhhh...../...hhhiiihhh..../..hhhhiiihhhH.../..hhhHhhhhhhHH../..hhH.sHhhhhHH../..hH.zss.HhhHH../..H.......HHHJ../..J..........J..'],
    u: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..HhhhhhhhhHHJ../...HHhhhhHHHJ.../....JJHHHJJ.....'],
    r: [2, '.....hhhhhh...../...hhiiihhhhh.../..hhiiihhhhhhH../..hihhhhhhhhhH../..hhhhhhhhHH..../..hhhhhhhH....../..hhhhhHH......./..HhhhH........./...HHJ..........'] },
  crop: { d: [0, '................/......hh.hhh..../....hhiihhhhhh../...hiiihhhhhH.../..hiiihhHhhhhH../..hihhhHhhhhhHh./..hhhhHhhhhhHH../..hhhhhhhH.hHH../.hhhhhhhH....H../..hhhhhH.....H../..hhhhHJ......../..HhhhHJ........'],
    u: [1, '.....hh.hh....../....hhhhhhhh..../...hhiiihhhhh.../..hhiiihhHhhhH../..hhihhhhHhhhH../..hhhHhhhHhhhH../..hhhHhhhhHhHH../..HhhHhhhhHhHH../...HhHhHhHhHJ.../....HJHHJHJJ..../.....SSSSSS.....'],
    r: [0, '................/....hhh.hhh...../..hhhiiihhhhh.../..hhiiihhHhhhhh../.hhihhhhHhhhhhH../..hhhhhhHhhhhHH./..hhhhhhHhhhhHH./..hhhhhHhhh.HH../.hHhhhhhhH....../..HhhhhHH......./..JHhhhHJ......./...HHHJ........./....J...........'] },
  balding: { d: [5, '..h..........H../..hh........HH../..hh........HJ../..hH........HJ../..H..........J..'],
    u: [5, '..h..........H../..hhh......HHH../..hhhhhhhhhhHH../..HhhhhhhhhHHJ../...HHhhhhHHHJ.../....JJHHHJJ.....'],
    r: [5, '..hh............/..hhhhh........./..hhhhhH......../..HhhhH........./..JHhH........../...JJ...........'] },
  bob: { d: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhHhhhhhhH../..hhHH.HhhhhHH../..hhH....HhhHH../..hh........HH../..hh........HH../..hH........HJ../..HH........JJ..'],
    u: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhHHJ../..hHhhHhhhHHHJ../..JHHJHHHJHJJ...'],
    r: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhHHhH../..hhhhhhhH..HH../..hhhhhhH......./..hhhhhhH......./..HhhhhHJ......./...HHHHJ........'] },
  long: { b: [8, '..hh........HH../..hh........HH../..hh........HH../..hh........HH../..hhhhhhhhhhHH../..hhhhhhhhhhHJ../..hhhhhhhhhhHJ../..HhhhhhhhhHHJ../...HHhhhhhHHJ.../....J......J....'],
    d: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhhHhhhhH../..hhhhH.HhhhHH../..hhH.....HhHH../..hh........HH../..hh........HH../..hh........HJ../..hh........HJ../..hH........HJ../...H........J...'],
    u: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhhHJ../..hhhhhhhhhhHJ../...hHhhhhHhHJ.../...HHhhhhHHHJ.../....HJHHJHJJ..../.....J..J..J....'],
    r: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhHhHH../..hhhhhhhH..HH../..hhhhhhH......./..hhhhhhH......./..hhhhhHJ......./..hhhhhHJ......./..hhhhHJ......../..HhhHJ........./..HhhHJ........./...HHJ........../....J...........'] },
  bun: { d: [0, '......hhhh....../.....hihhHH...../.....HhhHHJ...../....hhhhhhhh..../...hiiihhhhhH.../..hiihhhhhhhhH../..hihhhHHhhhhH../..hhhH..s.HhHH../..hH........HJ../..H..........J..'],
    u: [0, '......hhhh....../.....hihhHH...../.....HhhHHJ...../....hhJJJJhh..../...hiiihhhhhH.../..hiihhhhhhhhH../..hihhhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..HhhhhhhhhHHJ../...HHhhhhHHHJ.../....JJHHHJJ.....'],
    r: [0, '..hhhh........../.hihhHH........./.HhhHHJhhh....../..HJhhhhhhhh..../..hhiiihhhhhhH../..hiihhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhHH....../..hhhhhH......../..HhhhH........./...HHJ..........'] },
  pony: { b: null, d: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhHhhhhhH../..hhhHH.HhhhHH../..hhH....HHhHH../..hH........HJ../..H..........J..'],
    u: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhAaaAhhhH../..hhhhhhhhhhHH../..HhhhihhhHhHH../...HhhihhhHHJ.../....HhihhhH...../.....hihhhH...../.....hhhhhH...../.....hhhhhH...../.....HhhhHJ...../......HHHJ....../.......J........'],
    r: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../.ahhhhhhhhhhhH../hAhhhhhhhHhhHH../hhHhhhhHH.HHH.../hihHhhH........./hihHHJ........../hhhHH.........../HhhH............/.HHJ............'] },
  braid: { d: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhHHhhhhH../..hhhHH..HhhhH../..hhH.....HhHH../..hH......HhHH../..hH........HJ../..H.........hH../...........HhH../...........hHJ../...........HhH../...........hHJ../...........aAA../............h.../............J...'],
    u: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..HhhhhhhhhHHJ../...HHhhhhHHHJ.../.....JhhHJ....../......HhhJ....../......hhHJ....../......HhhJ....../......hhHJ....../......aaAA....../.......hH......./.......J........'],
    r: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../..hhhhhhhhhHHH../..hhhhhhhHH..H../..hhhhhHH......./..HhhhH........./..JhhH........../..hhHJ........../..HhhJ........../..hhHJ........../..HhhJ........../..aaAA........../...hH.........../...J............'] },
  afro: { d: [0, '....hhhhhhhh..../..hhiihihhhhhh../.hhiiihhhhhhhhH./.hiiihhihhhhhhH./hhiihhhhhhhhHhhH/hhihhhhhhhhhhhHH/hhhhhHhHhHhhhhHH/hhhHH......HHhHH/hhhH........HhHH/hhhH........HHHJ/.hhH........HHJ./.HhH........HHJ./..HH........JJ..'],
    u: [0, '....hhhhhhhh..../..hhiihihhhhhh../.hhiiihhhhhhhhH./.hiiihhihhhhhhH./hhiihhhhhhhhHhhH/hhihhhhhhhhhhhHH/hhhhhHhhhhhhhhHH/hhhhhhhhhhhHhhHH/hhhhhhhHhhhhhhHH/hhHhhhhhhhhhHHHJ/.hhhhhHhhhHhHHJ./.HhhHhhhhHhHHHJ./..HHhhHhHhHHJJ../....JJHHHHJJ....'],
    r: [0, '..hhhhhhhh....../.hhiihihhhhhh.../hhiiihhhhhhhhH../hiiihhihhhhhhH../hhihhhhhhhhhhHH./hhhhhhhhHhhhhhH./hhhhHhhhhhhHhHH./hhhhhhhhhHHHHH../hhhhhhhhH......./hHhhhhhhH......./hhhhhHhHJ......./HhhhhhhHJ......./.HHhHhHJ......../..JJHHJ.........'] },
  curly: { d: [0, '....hh.hhh.h..../..hhiihhhihhh.../.hhiihHhhhhhhhh./.hhhHhhhhHhhhhH./hhhhhhhHhhhhHhhH/.hhHhhhhhhhhhhH./hhhhhHhhHhHhhhHH/hhHhH..H..HhhHH./.hhH........HhHJ/hhhh........HHH./.HhH........HHHJ/..HH........HJ../...J........J...'],
    u: [0, '....hh.hhh.h..../..hhiihhhihhh.../.hhiihHhhhhhhhh./.hhhHhhhhHhhhhH./hhhhhhhHhhhhHhhH/.hhHhhhhhhhhhhH./hhhhhHhhhhHhhhHH/hhHhhhhHhhhhhHH./.hhhhHhhhhHhHhHJ/hhhHhhhhhhhhHHH./.HhhhhHhhHhhHHHJ/..HHhHhhhHhHHJ../...JHHhHHJHHJ.../.....J.HJ.J.....'],
    r: [0, '...hh.hhhh.h..../.hhiihhhhhhhh.../hhiihHhhhhhhhhh./.hhHhhhhHhhhhhH./hhhhhhHhhhhHhhH./hhHhhhhhhhhhhHH./.hhhhhhhHhHhhHH./hhhHhhHhH.HHHJ../.hhhhhhHJ......./hhhhHhhH......../.HhhhhHJ......../.JHhHhHJ......../..JHHHJ........./....J...........'] },
  twin: { b: [8, '.hh..........HH./hhh..........hHH/hihH........hihH/hhhH........HhhH/hhhH........HhhH/.hhH........HhH./.HHJ........HHJ./..J..........J..'], d: [2, '.....hhhhhh...../...hiiihhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhHhhHhhhH../..hhHH.HH.HhHH../.ahH........HHa./.aH..........JA.'],
    u: [2, '.....hhhhhh...../...hiihhhhhh..../..hiiihhhhhhhH../..hihhhhhhhhhH../..hhhhhHhhhhhH../..hhhhhHhhhhHH../.ahhhhhHhhhhHHa./.AhhhhhHhhhHHJA./hhhHhhhHhhHHhhHH/hihHJHHJHHJhihhH/hhhH........HhhH/hhhH........HhhH/.hhH........HhH./.HHJ........HHJ./..J..........J..'],
    r: [2, '.....hhhhhh...../...hhiiihhhh..../..hhiiihhhhhhH../..hhihhhhhhhhH../..hhhhhhhhhhhH../..hhhhhhhHhHhH../..haahhhHH..HH../..HaAhH........./..hhhHJ........./..hihhH........./..hhhhH........./..hhhhH........./..HhhHJ........./...HHJ........../....J...........'] },
  none: {},
  nape: { u: [5, '..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..hhhhhhhhhhHH../..HhhhhhhhhHHJ../...HHhhhhHHHJ.../....JJHHHJJ.....'], r: [5, '..hhhhhhh......./..hhhhhhH......./..hhhhhH......../..hhhhH........./..HhhhH........./...HHJ..........'] },
};

// ───────────────────────── HATS
const HATS = {
  bandana: { d: [1, '.....qaaaaa...../...qqaaaaaaA..../..qqaaaaaaaaA.../..qaaawaawaaAA../..aawaaaaaawaA../..AAAAAAAAAAQQ..'], u: [1, '.....qaaaaa...../...qqaaaaaaA..../..qqaaaaaaaaA.../..qaawaaaawaAA../..aaaaawaaaaaA../..AAAAAAAAAAQQ../.....aQQa......./....aA..Qa......'], r: [1, '.....qaaaaa...../...qqaaaaaaA..../..qqaaaaaaaaAA../..qaawaaaawaaA../..aaaaawaaaaaA../.aAAAAAAAAAAQQ../aaA............./.Aa.............'] },
  chullo: { d: [0, '.......cc......./......caac....../.....qaaaaA...../...qqaaaaaaA..../..xcxcxcxcxcxC../..aaaaaaaaaaAA../..wAwAwAwAwAwA../..aA........AA../..aA........AQ../...A........Q.../...c........C...'], u: [0, '.......cc......./......caac....../.....qaaaaA...../...qqaaaaaaA..../..xcxcxcxcxcxC../..aaaaaaaaaaAA../..wAwAwAwAwAwA../..aaaaaaaaaaAA../..AaaaaaaaaAAQ../...AQQAAAAQQ....'], r: [0, '......cc......../.....caac......./....qaaaaaA...../...qaaaaaaaA..../..xcxcxcxcxcxC../..aaaaaaaaaaAA../..wAwAwAwAwAwA../...aaaaaA......./....aaaA......../.....aA........./.....cc.........'] },
  fedora: { d: [0, '.....qaaaaa...../....qaaQaaaA..../....qaaaaaaA..../....ccccccCC..../.qqaaaaaaaaaaAA./..QQQQQQQQQQQQ..'], u: [0, '.....qaaaaa...../....qaaaaaaA..../....qaaaaaaA..../....ccccccCC..../.qqaaaaaaaaaaAA./..QQQQQQQQQQQQ..'], r: [0, '.....qaaaaa...../....qaaaaaaA..../....qaaaaaaA..../....ccccccCC..../.qqaaaaaaaaaaAA./..QQQQQQQQQQQQ..'] },
  wide: { d: [0, '.....qaaaaa...../....qaaQaaaA..../....qaaaaaaA..../....VVVVVVVV..../qqaaaaaaaaaaaaAA/.AQQQQQQQQQQQQQ.'], u: [0, '.....qaaaaa...../....qaaaaaaA..../....qaaaaaaA..../....VVVVVVVV..../qqaaaaaaaaaaaaAA/.AQQQQQQQQQQQQQ.'], r: [0, '.....qaaaaa...../....qaaaaaaA..../....qaaaaaaA..../....VVVVVVVV..../qqaaaaaaaaaaaaAA/.AQQQQQQQQQQQQQ.'] },
  straw: { d: [0, '.....pppppP...../....ppPppPpP..../....pPppPppP..../....aaaaaaAA..../pppPppPppPppPpPP/.PPPPPPPPPPPPPP.'], u: [0, '.....pppppP...../....ppPppPpP..../....pPppPppP..../....aaaaaaAA..../pppPppPppPppPpPP/.PPPPPPPPPPPPPP.'], r: [0, '.....pppppP...../....ppPppPpP..../....pPppPppP..../....aaaaaaAA..../pppPppPppPppPpPP/.PPPPPPPPPPPPPP.'] },
  cap: { d: [1, '.....qaaaaa...../...qqqaaaaaA..../..qqaaaccaaaA.../..qaaaaccaaaAA../..aaaaaaaaaaAA../...QQQQQQQQQQ.../....JJJJJJJJ....'], u: [1, '.....qaaaaa...../...qqqaaaaaA..../..qqaaaaaaaaA.../..qaaaaaaaaaAA../..aaaaaaaaaaAA../..AAAAAQQAAAQQ..'], r: [1, '.....qaaaaa...../...qqaaaaaaA..../..qqaaaaaaaaA.../..qaaaaaaaaaAA../..aaaaaaaaaaAAAA/..AAAAAAAAQQQQQ.'] },
  sailor: { d: [1, '....wwwwwwww..../...wwwwwwwwwW.../...wwwwwwwwWW.../...aaaaaaaaAA.../...aaaagGaaAA.../..QQQQQQQQQQQQ..'], u: [1, '....wwwwwwww..../...wwwwwwwwwW.../...wwwwwwwwWW.../...aaaaaaaaAA.../...aaaaaaaaAA.../...AAAAAAAAQQ...'], r: [1, '....wwwwwwww..../...wwwwwwwwwW.../...wwwwwwwwWW.../...aaaaaaaaAA.../...aaaaaaaagG.../....AAAAAQQQQQQ.'] },
  chef: { d: [0, '...wwwwwwwwww.../..wwwwwwwwwwwW../..wwwwWwwWwwWW../...wwwwwwwwWW.../...wwwwwwwwWW.../...WWWWWWWWWW...'], u: [0, '...wwwwwwwwww.../..wwwwwwwwwwwW../..wwwwWwwWwwWW../...wwwwwwwwWW.../...wwwwwwwwWW.../...WWWWWWWWWW...'], r: [0, '...wwwwwwwwww.../..wwwwwwwwwwwW../..wwwwWwwWwwWW../...wwwwwwwwWW.../...wwwwwwwwWW.../...WWWWWWWWWW...'] },
  helmet: { d: [1, '......qaaa....../....qqqaaaaA..../...qqaaaaaaaA.../..qqaaaaaaaaAA../..aaaaaaaaaaAA../..QQQQQQQQQQQQ..'], u: [1, '......qaaa....../....qqqaaaaA..../...qqaaaaaaaA.../..qqaaaaaaaaAA../..aaaaaaaaaaAA../..QQQQQQQQQQQQ..'], r: [1, '......qaaa....../....qqqaaaaA..../...qqaaaaaaaA.../..qqaaaaaaaaAA../..aaaaaaaaaaAAA./..QQQQQQQQQQQQQ.'] },
  beret: { d: [1, '.......aa......./....qqaaaaaaa.../..qqqaaaaaaaaA../..qaaaaaaaaaAA../...aaaaaaaaAA.../....QQQQQQQQ....'], u: [1, '.......aa......./...qqaaaaaaa..../..qqqaaaaaaaaA../..qaaaaaaaaaAA../...aaaaaaaaAA.../....QQQQQQQQ....'], r: [1, '.......aa......./...qqaaaaaaaa.../..qqqaaaaaaaaA../..qaaaaaaaaaAA../...aaaaaaaaAA.../....QQQQQQQQ....'] },
  hood: { d: [1, '.....uttttt...../...uutttttttT.../..uuttttttttTT../..utttTTTTttTT../..utTYYYYYYTtT../..tTY......YTT../..tT........TT../..tT........TT../..tT........TT../..TT........TY../..TTT......TTY..'], u: [1, '.....uttttt...../...uutttttttT.../..uuttttttttTT../..utttttttttTT../..uttttttttttT../..tttttttttttT../..tttttttttttT../..tttttttttTTT../..tttttttttTTT../..TtttttttttTY../..TTttttttTTTY../...TTTYYTTYY....'], r: [1, '.....uttttt...../...uuttttttt..../..uuttttttttTT../..uttttttttTTT../..ttttttttTYYY../..tttttttTY...../..ttttttTY....../..ttttttT......./..ttttttTT....../..TttttTT......./..TTTTTTY.......'] },
  visor: { d: [4, '..aaaaaaaaaaAA../...QQQQQQQQQQ...'], u: [4, '..aaaaaaaaaaAA..'], r: [4, '..aaaaaaaaaaAA../.........QQQQQQ.'] },
};

// presents for the player
HATS.birrete = { d: [0, '.....qqaaaa...../..qqaaaaaaaaAA../.qaaaaaaaaaaaaA./...QAAAAAAAAQ.g./...qaaaaaaaaA.g./...QQQQQQQQQQ.G.'], u: [0, '.....qqaaaa...../..qqaaaaaaaaAA../.qaaaaaaaaaaaaA./.g.QAAAAAAAAQ.../.g.qaaaaaaaaA.../.G.QQQQQQQQQQ...'], r: [0, '.....qqaaaa...../..qqaaaaaaaaAA../.qaaaaaaaaaaaaA./...QAAAAAAAAQ.../..gqaaaaaaaaA.../..GQQQQQQQQQQ...'] };
HATS.corona = Object.fromEntries(['d', 'u', 'r'].map(d => [d, [0, '...a...aa...a.../...aa.aaaa.aa.../...qaaaaaaaaA.../...qamaammaamA../...AAAAAAAAAA...'.replace('qamaammaamA..', d === 'u' ? 'qaaaaaaaaA...' : 'qamaaaamaA...')]]));

HATS.police = Object.fromEntries(Object.entries(HATS.sailor).map(([d, [y, r]]) => [d, [y, r.replace(/[wWaAQ]/g, c => ({ w: 'a', W: 'A', a: 'Q', A: 'Q', Q: 'k' })[c])]]));

// ───────────────────────── TORSOS (rows 13-18; long coats & dresses run lower). Legs are drawn first.
const TOP = {
  tee: { d: '.....TSSSST...../.....uttttT...../.....uttttT...../.....utttTT...../.....ttttTT...../.....TTTTTY.....', u: '.....TTTTTT...../.....uttttT...../.....uttttT...../.....utttTT...../.....ttttTT...../.....TTTTTY.....', r: '.....TTTTT....../.....utttt....../.....uttttT...../.....utttTT...../.....ttttTT...../.....TTTTTY.....' },
  stripe: { d: '.....TSSSST...../.....wwwwwW...../.....tttttT...../.....wwwwwW...../.....tttttT...../.....WwwwWW.....', u: '.....TTTTTT...../.....wwwwwW...../.....tttttT...../.....wwwwwW...../.....tttttT...../.....WwwwWW.....', r: '.....TTTTT....../.....wwwww....../.....tttttT...../.....wwwwwW...../.....tttttT...../.....WwwwWW.....' },
  hoodie: { d: '....TTuwwuTT..../.....twttwT...../.....uttttT...../.....uttttT...../.....tYYYYT...../.....TTTTTY.....', u: '....TuuuutTT..../.....TTTTTT...../.....uttttT...../.....uttttT...../.....ttttTT...../.....TTTTTY.....', r: '....uuTTTw....../.....utttt....../.....uttttT...../.....utttTT...../.....ttttYT...../.....TTTTTY.....' },
  jacket: { d: '.....tTSSTt...../.....uuccTT...../.....utccTT...../.....utccTT...../.....utccTT...../.....TYCCYY.....', u: '.....TTTTTT...../.....uttttT...../.....uttttT...../.....uttttT...../.....ttttTT...../.....TTTTTY.....', r: '.....TTTTC....../.....uttTc....../.....utttTc...../.....utttTc...../.....ttttTc...../.....TTTTYC.....' },
  shirt: { d: '.....wTSSTw...../.....utTtTT...../.....uttTtT...../.....utTtTT...../.....tttTTT...../.....TTTTTY.....', u: '.....wwwwww...../.....uttttT...../.....uttttT...../.....uttttT...../.....ttttTT...../.....TTTTTY.....', r: '.....TTTTw....../.....utttT....../.....uttttT...../.....utttTT...../.....ttttTT...../.....TTTTTY.....' },
  suit: { d: '.....tTwwTT...../.....utcwTT...../.....uutcTT...../.....uttTTT...../.....ttgTTT...../.....TTTTYY.....', u: '.....TTTTTT...../.....uttttT...../.....uttttT...../.....uttttT...../.....tttTTT...../.....TTTYTY.....', r: '.....TTTTw....../.....uttTw....../.....utttcT...../.....uttttT...../.....ttttTT...../.....TTTTTY.....' },
  coat: { d: '.....tTccTt...../.....uTccTT...../.....utccTT...../.....utccTT...../....uttCCTTT..../....uttNNTTT..../....utT..TTT..../....TTY..YTY....', u: '.....TTTTTT...../.....uttttT...../.....uttttT...../.....uttttT...../....uttttTTT..../....utttTtTT..../....uttTYtTT..../....TTTY.TTY....', r: '.....TTTTC....../.....uttTc....../.....utttTc...../.....utttTc...../.....uttttTC..../....uttttTTT..../....uttttTTT..../....TTTTTYY.....' },
  longcoat: { d: '.....tTTTTt...../.....utTYTT...../.....utgYTT...../.....uttYTT...../....utgYtTTT..../....uttYtTTT..../....uttYtTTT..../....uttYtTTT..../....TTYYTTYY....', u: '.....TTTTTT...../.....uttttT...../.....uttttT...../.....YYYYYY...../....uttttTTT..../....uttTtTTT..../....uttTYtTT..../....uttTYtTT..../....TTTYYTYY....', r: '.....TTTTT....../.....utttT....../.....utttTT...../.....utttTT...../.....uttttTT..../....utttttTT..../....utttttTT..../....uttttTTT..../....TTTTTYYY....' },
  dress: { d: '.....tSSSST...../.....uttttT...../.....uttttT...../.....aaaaAA...../....uttttTTT..../...uutttttTTT.../...utTttTtTTT.../...TTTTTTTTYY...', u: '.....tTTTTT...../.....uttttT...../.....uttttT...../.....aaaaAA...../....uttttTTT..../...uutttttTTT.../...utTttTtTTT.../...TTTTTTTTYY...', r: '.....tTTTS....../.....utttt....../.....utttTT...../.....aaaAAA...../....utttttTT..../...uuttttttTT.../...utTttTttTT.../...TTTTTTTTYY...' },
  gown: { d: '.....sSSSSs...../.....uttttT...../.....uttttT...../.....aaaaAA...../....uttttTTT..../...uutttttTTT.../...utTttTtTTT.../..uuttttttTtTT../..wwwwwwwwwwWW..', u: '.....sSSSSs...../.....uttttT...../.....uttttT...../.....aaaaAA...../....uttttTTT..../...uutttttTTT.../...utTttTtTTT.../..uuttttttTtTT../..wwwwwwwwwwWW..', r: '.....sSSSS....../.....utttt....../.....utttTT...../.....aaaAAA...../....utttttTT..../...uuttttttTT.../...utTttTttTT.../..uuttttttttTT../..wwwwwwwwwwWW..' },
  robe: { d: '.....tTccTt...../.....utccTT...../.....uttttT...../.....aaaaAA...../....uttttTTT..../....utTttTTT..../....utTttTTT..../...uutTttTTTT.../...TTTTTTTTYY...', u: '.....TTTTTT...../.....uttttT...../.....uttttT...../.....aaaaAA...../....uttttTTT..../....utTttTTT..../....utTttTTT..../...uutTttTTTT.../...TTTTTTTTYY...', r: '.....TTTTc....../.....utttc....../.....uttttT...../.....aaaaAA...../....uttttTTT..../....utTtttTT..../....utTttTTT..../...uutttttTTT.../...TTTTTTTTYY...' },
  overall: { d: '.....cSSSSC...../.....bccccB...../.....vbbbbB...../.....vbggbB...../.....vbbbBB...../.....bbbbBB.....', u: '.....cCCCCC...../.....bccccB...../.....cbccBC...../.....cvbbBC...../.....vbbbBB...../.....bbbbBB.....', r: '.....CCCCC....../.....cbccb....../.....cvbbbB...../.....vbbbBB...../.....vbbbBB...../.....bbbbBB.....' },
};
// legs: s(tand) 0, A(step) 1 — rows start at y18 when standing and y19 when stepping
const LEGS = {
  pants: { d0: '.....vbbbbB...../.....vbNNbB...../.....vb..bB...../.....bb..BB...../....ooo..ooO....', d1: '.....vbbbbB...../.....vb..BN...../....obb..OO...../....ooo..OO.....', r0: '.....vbbbbB...../.....vbbbbB...../......vbbB....../......bbbB....../......ooooO.....', r1: '.....vbbbbB...../....NNBvbbb...../...ONN..vbbb..../...OO....oooo...', r2: '.....vbbbbB...../....vbbNNNB...../...obb..NNNN..../...oo....OOOO...' },
  shorts: { d0: '.....vbbbbB...../.....vbNNbB...../.....ss..SS...../.....ww..WW...../....ooo..ooO....', d1: '.....vbbbbB...../.....vb..BN...../....oss..OO...../....ooo..OO.....', r0: '.....vbbbbB...../.....vbbbbB...../......sssS....../......wwwW....../......ooooO.....', r1: '.....vbbbbB...../....NNBvbbb...../...OZZ..ssss..../...OO....oooo...', r2: '.....vbbbbB...../....vbbNNNB...../...oss..ZZZZ..../...oo....OOOO...' },
  bare: { d0: '................/......s..S....../......s..S....../......s..S....../.....oo..oO.....', d1: '................/......s..Z....../.....os..OO...../.....oo..OO.....', r0: '................/................/.......sS......./.......sS......./.......oooO.....', r1: '................/.....ZZ..s....../....OZ....ss..../....OO....ooo...', r2: '................/.....ss..Z....../....os....ZZ..../....oo....OOO...' },
};
const SKIRT = { d: ['....vbbbbbBB..../...vvbbbbbbBB.../...vbBbbBbBBB.../...BBBBBBBBNN...'], r: ['.....vbbbbB...../....vbbbbbBB..../....vbBbbBbB..../....BBBBBBNN....'] };
const LSKIRT = { d: ['....vbbbbbBB..../...vvbbbbbBBB.../...vbBbbBbBBB.../...vbBbbBbBBB.../...aaaaaaaaAA...'], r: ['.....vbbbbB...../....vbbbbbBB..../....vbBbbBBB..../...vvbbbbbBBB.../...aaaaaaaaAA...'] };

// ───────────────────────── FACES (drawn over the head; row numbers absolute)
const HEAD = {
  d: [3, '....ssssssss..../...zzssssssss.../..zzssssssssss../..zsssssssssss../..zssssssssssS../..zssssssssssS../..SssssssssssS../..SssssssssssZ../...sssssssssS.../....SSSSSSSS....'],
  u: [3, '....ssssssss..../...ssssssssss.../..ssssssssssss../..ssssssssssss../..sssssssssssS../..sssssssssssS../..SssssssssssS../..SssssssssssZ../...SSSSSSSSSS.../....ZZZZZZZZ....'],
  r: [3, '.....sssssss..../...zzssssssss.../..zzssssssssss../..zsssssssssss../..ssssssssssss../..ssssssssssss../..sssssSssssss../..Sssssssssss.../...SsssssssS..../....SSSSSSS.....'],
};
const FACE = {
  d: { std: '....wk....kw..../....we....ew..../...r........r...', soft: '................/.....k....k...../...r........r...', dot: '.....k....k...../.....k....k...../...r........r...', shut: '................/....kk....kk..../...r........r...', keen: '.........kkkk.../..........ew..../..........ew....' },
  r: { std: '.........wk...../.........we...../........r.......', soft: '................/..........k...../........r.......', dot: '..........k...../..........k...../........r.......', shut: '................/.........kk...../........r.......', keen: '.........kkk..../.........we...../.........we.....' },
};

// the player's own hats and headphones bring their own colours, so they never repaint the backpack or a hair band
const HATLEG = { ...LEG, q: 'hat:4', a: 'hat:3', A: 'hat:2', Q: 'hat:1', x: 'hat2:4', c: 'hat2:3', C: 'hat2:2', V: 'hat2:1' }, EARLEG = { ...LEG, q: 'ear:4', a: 'ear:3', A: 'ear:2', Q: 'ear:1' };
function drawHead(f, L, d, fr) {
  let hr = HAIR[L.hs || 'short']; const hat = L.hat && HATS[L.hat], HM = L.hatC ? HATLEG : LEG; if (hat && L.hatC && hr[d]) { const [y, rows] = hr[d], cut = Math.max(0, hat[d][0] + 3 - y); hr = { [d]: [y + cut, rows.split('/').slice(cut).join('/')] }; } const has = k => L.acc && L.acc.includes(k);
  st(f, ...HEAD[d]);
  if (d !== 'u') {
    if (has('mustache')) st(f, 10, d === 'd' ? '.....hhhhhh...../.....H....H.....' : '.........hhhh.../.........H......');
    if (has('bigote')) st(f, 10, d === 'd' ? '......hhhh....../.....h....h.....' : '..........hhh.../.........h......');
    if (has('pencil')) st(f, 10, d === 'd' ? '......HHHH....../.....H....H.....' : '..........HHH.../.........H......');
    if (has('beard')) st(f, 9, d === 'd' ? '..h..........H../..hh.hhhhhh.HH../..hhhhHHHHhhHH../...hhhhhhhhHH.../....hhhhhhHJ..../.....HhhHJ.....' : '....hh........../....hhhh.hhhh.../....hhhhhHHhh.../.....hhhhhhhH.../......hhhhhH..../.......HHHJ.....');
    if (has('barba')) st(f, 10, d === 'd' ? '..h..........H../..hhh.HHHH.hHH../...hhhhhhhhHH.../....HHHHHHHJ....' : '..hhhh........../...hhhh...HHH.../....hhhhhhhhH.../.....HHHHHHJ....');
    if (has('stubble')) st(f, 11, d === 'd' ? '...S........S.../....S.SSSS.S....' : '.......S...SS.../........SSSS....');
    if (has('freckles')) st(f, 10, d === 'd' ? '...S.S....S.S...' : '........S.S.....');
  }
  if (hr[d]) st(f, ...hr[d]);
  // eyes go over the fringe, so nobody ever loses their expression to a haircut
  const eyes = () => { const e = FACE[d][L.face || 'std']; f.at(L.hat === 'hood' && d === 'r' ? 1 : 0, 0, () => st(f, L.face === 'keen' ? 7 : 8, L.blush === false ? e.replace(/r/g, '.') : e, { ...LEG, w: 'sclera:3' })); if (L.mouth) { if (d === 'd') f.dot(7, 11, 'skin:1').dot(8, 11, 'skin:1'); else f.dot(11, 11, 'skin:1'); } }; if (d !== 'u' && !has('shade')) eyes();
  if (d !== 'u' && has('shade')) { st(f, 5, d === 'd' ? '..XXXXXXXXXXXX../..XXXXXXXXXXXX../..XXXXXXXXXXXX../..XXXXXXXXXXXX../..XXXwXXXXwXXX../..XXXXXXXXXXXX../...XXXXXXXXXX.../....XXXXXXXX....' : '..XXXXXXXXXXXX../..XXXXXXXXXXXX../..XXXXXXXXXXXX../..XXXXXXXXXXXX../..XXXXXXXXwXXX../..XXXXXXXXXXX.../...XXXXXXXXX..../....XXXXXXX.....', { X: 'dark:3', w: 'glow:3' }); }
  if (d !== 'u' && has('glasses')) st(f, 7, d === 'd' ? '...PPPP..PPPP.../..PP..PPPP..PP../...P..P..P..P.../...PPPP..PPPP...' : '........PPPP..../.....PPPp.eP..../........P.kP..../........PPPP....', { P: L.gc || 'gold:3', p: '#e8f6ff', e: 'ink:3', k: 'eye:3' });
  if (d !== 'u' && has('shades')) { if (L.shC) st(f, 7, d === 'd' ? '...FFFFFFFFFF.../..FFwkkFFwkkFF../...FkkkFFkkkF.../....FFF..FFF....' : '........FFFFF.../.....FFFFwkkF.../........FkkkF.../.........FFF....', { F: 'glass:3', k: '#2a2440', w: '#7a8ad0' }); else st(f, 8, d === 'd' ? '...kkkkkkkkkk.../....kwk..kwk....' : '.....kkkkkkkk.../.........kwk....', { k: '#2a2440', w: '#7a8ad0' }); }
  if (hat) { st(f, ...hat[d], HM); if (L.hat === 'hood' && d === 'r') eyes(); }
  if (has('headphones')) st(f, d === 'r' ? 1 : 1, d === 'r' ? '.....aaA......../......aA......../......aA......../......aA......../......aA......../......aA......../.....aaaA......./.....aqaA......./.....aaAA......./......QQ........' : '....aaaaaaaa..../..qa........aA../.qa..........aA./.a............A./................/................/.aa..........aA./.aa..........aA./.aa..........AA./.QQ..........QQ.', L.earC ? EARLEG : LEG);
  if (has('flower')) st(f, 2, d === 'r' ? '....ww........../...wggw........./...wggw........./....ww..........' : d === 'd' ? '..........ww..../.........wggw.../.........wggw.../..........ww....' : '....ww........../...wggw........./...wggw........./....ww..........', { w: L.fc || '#ff5a8a', g: '#ffe070' });
  if (has('sunpin')) st(f, 1, d === 'r' ? '....g.........../...gwg........../....g...........' : d === 'd' ? '..........g...../.........gwg..../..........g.....' : '.....g........../....gwg........./.....g..........');
  if (has('sprout')) st(f, 1, d === 'u' ? '...l.l........../...lL.........../....L...........' : '..........l.l.../...........Ll.../...........L....', { L: '#3f8a3c', l: '#7cd060' });
  if (has('pen')) st(f, 2, d === 'u' ? '.b............../..b.............' : d === 'd' ? '..............b./.............b..' : '..b............./...b............', { b: '#4a5ae0' });
  if (has('bow')) st(f, 2, d === 'r' ? '..aa..a........./..aaaaa........./..Aa.AA.........' : '.........aa.aa../.........aaAaa../..........A.A...');
  if (has('earrings') && d !== 'u') { if (d === 'd') f.dot(2, 11, 'gold:4').dot(13, 11, 'gold:3'); else f.dot(6, 11, 'gold:4'); }
  if (has('kerchief')) st(f, 2, d === 'u' ? '.....qaaaaa...../...qaaaaaaaA..../..qaaaaaaaaaAA../..aaaaaaaaaaAA..' : '.....qaaaaa...../...qaawaawaaA.../..qaaaaaaaaaAA../..aA........AA..');
  if (has('band')) st(f, 5, d === 'd' ? '..qaaaaaaaaaaA..' : d === 'u' ? '..qaaaaaaaaaaA..' : '..qaaaaaaaaaaA..');
  if (has('scarfup')) st(f, 10, d === 'u' ? '..ccccccccccCC../..CccccccccCCV../...CCCCCCCCVV.../.........cC...../.........cC...../.........CV.....' : d === 'd' ? '..xcccccccccCC../..ccccccccccCC../..CcCccccCccCV../...CCCCCCCCVV.../....cC........../....cC........../....CV..........' : '..ccccccccccxx../..cccccccccccC../..CcccCcccccC.../...CCCCCCCCV..../..cCC.........../.cCV............');
  if (has('scarf')) st(f, 12, d === 'u' ? '...cccccccccC.../....CCCCCCCV..../.........cC...../.........CV.....' : d === 'd' ? '...xcccccccCC.../....CCCCCCCV..../.....cC........./.....cC........./.....CV.........' : '....cccccccC..../.....CCCCCC...../...cC.........../...CV...........', L.scarfC ? { ...LEG, x: 'fade:4', c: 'fade:3', C: 'fade:2', V: 'fade:1' } : LEG);
}

function sleeves(L) { const c = L.sleeve === 'short' ? 1 : L.sleeve === 'none' ? 0 : 9; const m = L.sm || (L.top_s === 'overall' ? 'c' : 'top'); return { c, m }; }
// an arm = 2×n px column with a darker inner side; hand is skin
function arm(f, x, y, n, L, dark, side) { const { c, m } = sleeves(L); const t = dark ? 2 : 3, glove = L.glove || 'skin';
  for (let j = 0; j < n; j++) { const cloth = j < c && j < n - 1; const q = cloth ? m : j === n - 1 ? glove : 'skin'; f.dot(x, y + j, `${q}:${side < 0 ? t + (j === 0 && !dark ? 1 : 0) : t}`); f.dot(x + 1, y + j, `${q}:${side < 0 ? t - 1 : t - 1}`); }
}
function drawArms(f, L, d, fr) {
  const { c, m } = sleeves(L); if (L.arms === false) return;
  if (d !== 'r') { // facing down or up. fr 1: screen-right arm swings forward (down view)
    if (fr === 0) { arm(f, 3, 14, 4, L, false, -1); f.flipped(7.5, () => arm(f, 3, 14, 4, L, true, 1)); return; }
    const A = () => { arm(f, 3, 14, 3, L, true, -1); }, B = () => { f.dot(3, 14, `${c > 0 ? m : 'skin'}:3`).dot(3, 15, `${c > 1 ? m : 'skin'}:2`); arm(f, 4, 14, 4, L, false, -1); f.dot(4, 18, (L.glove || 'skin') + ':2'); };
    if (d === 'd') { if (fr === 1) { A(); f.flipped(7.5, B); } else { B(); f.flipped(7.5, A); } } else if (fr === 1) { B0(f, L, -1); f.flipped(7.5, A); } else { A(); f.flipped(7.5, () => B0(f, L)); }
    return;
  }
  const seg = (pts) => pts.forEach(([x, y, k], i) => { const cloth = i < c && i < pts.length - 1, q = cloth ? m : i === pts.length - 1 ? (L.glove || 'skin') : 'skin'; f.dot(x - 1, y, `${cloth ? m : q}:${cloth ? 1 : 2}`); f.dot(x, y, `${q}:${k ?? 3}`); f.dot(x + 1, y, `${q}:3`); });
  if (fr === 0) seg([[7, 14, 4], [7, 15, 4], [7, 16], [7, 17]]);
  else if (fr === 1) { seg([[6, 14, 4], [5, 15, 4], [4, 16], [3, 17]]); f.dot(11, 16, `${c > 2 ? m : 'skin'}:2`).dot(12, 17, (L.glove || 'skin') + ':2').dot(11, 17, (L.glove || 'skin') + ':2'); }
  else { seg([[8, 14, 4], [9, 15, 4], [10, 16], [11, 16]]); f.dot(4, 16, `${c > 2 ? m : 'skin'}:2`).dot(3, 17, (L.glove || 'skin') + ':2').dot(4, 17, (L.glove || 'skin') + ':1'); }
}
const B0 = (f, L) => { arm(f, 3, 14, 5, L, false, -1); }; // seen from behind, the forward arm just hangs lower

const EXTRA = { // overlays on the torso
  apron: { d: [14, '.....p....P...../.....pppppP...../.....pppppP...../....ppPppPpP..../....ppppppPP..../....PPPPPPPP....'], u: [14, '.....p....P...../......p..P....../.....ppPPpP...../.......pP......./......p..P......'], r: [14, '........p......./........ppp...../........ppp...../........pppP..../........pppP..../........PPPP....'] },
  poncho: { d: [13, '....qaaaaaAA..../...qaaaaaaaAA.../..qxcxcxcxcxcC../..qaaaaaaaaaAA../..cwcwcwcwcwcw../..aaaaaaaaaaAQ../...Q.Q.Q.Q.Q....'], u: [13, '....qaaaaaAA..../...qaaaaaaaAA.../..qxcxcxcxcxcC../..qaaaaaaaaaAA../..cwcwcwcwcwcw../..aaaaaaaaaaAQ../...Q.Q.Q.Q.Q....'], r: [13, '....qaaaaaA...../....qaaaaaAA..../...qxcxcxcxC..../...qaaaaaaAA..../...cwcwcwcwcw.../...aaaaaaaaAA.../....Q.Q.Q.Q.....'] },
  shawl: { d: [12, '....wwwwwwww..../...wwwwWWwwwW.../..wwwwW..WwwWW../..wwWW....WWwW../..wW........WW../..W..........W..'], u: [12, '....wwwwwwww..../...wwwwwwwwwW.../..wwwwwwwwwwWW../..WwwwwwwwwWWW../....WwwwwWWW..../......WwWW....../.......W........'], r: [12, '....wwwwwww...../...wwwwwwwww..../...wwwwwwWWwW.../...WwwwWW..W..../....WwW........./.....W..........'] },
  pack: { d: [13, '....a......A..../....a......A..../....a......A..../....a......A....'], u: [12, '.....qaaaaA...../....qaaaaaaA..../....qaaaaaaA..../....cCccccCC..../....aqaaaaAA..../....aqaaaaAA..../.....AAAAQQ.....'], r: [13, '...qaa.a......../..qaaaA.a......./..qaaaA.a......./..caaaA.A......./..aaaaAA......../...AAQ..........'] },
  satchel: { d: [13, '.....a........../......a........./.......a......../........a......./.........qaaA.../.........aaAA...'], u: [13, '..........a...../.........a....../........a......./.......a......../...qaaA........./...aaAA.........'], r: [13, '.......a......../.......a......../................/................/....qaaaA......./....aaAAA.......'] },
  tie: { d: [13, '.......cc......./.......c......../.......c......../.......C........'] },
  neckerchief: { d: [13, '.....ccccCC...../......cccC....../.......cC.......'], u: [13, '.....ccccCC...../.......cC.......'], r: [13, '.....ccccC....../........cC......'] },
  hiviz: { d: [14, '.....xttttC...../.....xttttC...../.....xccccC.....'], u: [14, '.....xttttC...../.....xttttC...../.....xccccC.....'], r: [14, '......xttt....../......xttt....../.....xccccC.....'] },
  rose: { d: [14, '.........m....../.........l......'], r: [14, '.........m......'] },
  badge: { d: [14, '........g.......'] },
  camera: { d: [13, '.....k....k...../......k..k....../......kwwk....../......kekk......'], r: [13, '......k........./.......kk......./........kwk...../........kkk.....'] },
  belt: { d: [18, '.....QQggQQ.....'], u: [18, '.....QQQQQQ.....'], r: [18, '.....QQQQQg.....'] },
  flowers: { d: [13, '................/................/................/................/.....g...m....../......m...g.....'] },
  necklace: { d: [13, '......g..g....../.......gg.......'] },
  heart: { d: [15, '.........m......'] },
};
export const HELD = { // near-hand props (stand/step follow the body)
  ladle: { d: [10, '.wwW............/.wWW............/.WWW............/..W............./..G............./..G............./..G............./..G............./..G.............'], r: [11, '.............wwW/.............wWW/.............WWW/.............W../............G.../............G.../...........G..../...........G....'] },
  rod: { d: [3, '.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../..G............./..G............./..G............./..G............./..G............./..G............./..G............./..G.............'], u: [3, '..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./.............G../.............G../.............G../.............G../.............G../.............G../.............G../.............G..'], r: [3, '.............GG./............G.../............G.../................/................/................/................/................/................/................/................/..........G...../.........G....../.........G....../........G.......'] },
  book: { d: [15, '..........qaaA../..........qppA../..........aaAA..'], r: [15, '.......qaaa...../.......qppa...../.......aaaA.....'] },
  guitar: { u: [10, '..........GG..../..........G...../.........G....../.....cccG......./....cxccC......./....ccMMcC....../....ccMMcC....../.....cccC.......'], d: [11, '.............GG./............G..../................/....cc....G...../...cxcccGG....../...cckkcC......./...cccccC......./....CCC.........'], r: [13, '...........GG.../.........GG...../.....cccG......./....cckkC......./....ccccC......./.....CCC........'] },
  crook: { d: [5, '.GG............./.G.G............/.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G............../.G..............'], u: [5, '.............GG./............G.G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G./..............G.'], r: [5, '............GG../............G.G./............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G.../............G...'] },
};

const lum = h => { const n = parseInt(h.slice(1), 16); return (n >> 16) * .3 + (n >> 8 & 255) * .59 + (n & 255) * .11; };
export function drawPerson(f, L, dir = 'down', frame = 0) {
  if (typeof L === 'string') L = LOOKS[L]; if (dir === 'left') { f.flipped(7.5, () => drawPerson(f, L, 'right', frame)); return; }
  const M = { skin: L.skin || SK.b, hair: L.hair || '#4a3040', top: L.top || '#d84848', bot: L.bot || '#4a5a90', a: L.a || '#d84848', c: L.c || '#f0d070', shoe: L.shoe || '#5a4048' }; for (const k in M) f.mat(k, k === 'skin' ? SKIN[M[k]] || M[k] : M[k]);
  if (L.scarfC) f.mat('fade', L.scarfC); if (L.hatC) f.mat('hat', L.hatC).mat('hat2', L.hatC2 || '#4a3a50'); if (L.earC) f.mat('ear', L.earC); if (L.shC) f.mat('glass', L.shC); f.mat('white', '#f4f0ea').mat('gold', '#d89a38').mat('ink', ['#2a1c34', '#2a1c34', '#2a1c34', L.eyeInk || '#2a1c34', '#2a1c34', '#fff']).mat('paper', L.apron || '#f0e4c4').mat('dark', ['#1a1626', '#1a1626', '#1a1626', '#252036', '#1a1626', '#1a1626']).mat('glow', ['#cfd8f0', '#cfd8f0', '#cfd8f0', '#dfe6fa', '#fff', '#fff']);
  f.mat('sclera', ['#fff', '#fff', '#fff', L.sclera || (lum(L.skin || SK.b) < 130 ? '#f0dccc' : '#fffaf4'), '#fff', '#fff']); const ey = L.eye || '#5a3a4a'; f.mat('eye', [ey, ey, ey, ey, ey, ey]); const bl = L.blushC || '#f08878'; f.mat('blush', [bl, bl, bl, bl, bl, bl]); f.mat('lip', ['#c83850', '#c83850', '#c83850', '#d83858', '#f06078', '#fff']);
  const d = dir === 'down' ? 'd' : dir === 'up' ? 'u' : 'r', step = frame ? 1 : 0, k = L.kid ? 2 : 0; const top = TOP[L.top_s || 'tee'], hr = HAIR[L.hs || 'short'];
  const X = (n, order) => { const e = EXTRA[n] && EXTRA[n][d]; if (e) st(f, ...e, { ...LEG, l: '#4a9a50' }); };
  const under = d === 'd' && hr.b && !(L.hat === 'hood'); if (under) f.at(0, step + k, () => st(f, ...hr.b));
  // legs
  const lg = LEGS[L.legs || 'pants']; const long = L.legs === 'long';
  if (long) { const S = LSKIRT; if (d !== 'r') { f.at(0, 0, () => { if (!step) st(f, 22, '.....oo..oO.....'); else { const g = () => st(f, 22, '.....oo.........'); frame === 1 ? g() : f.flipped(7.5, g); } }); } else st(f, 22, !step ? '......oooO......' : frame === 1 ? '....OO....oo....' : '....oo....OO....'); f.at(0, 17 + step, () => { }); st(f, 17 + step, step ? (d === 'r' ? S.r[0] : S.d[0]).split('/').filter((_, i) => i !== 2).join('/') : (d === 'r' ? S.r[0] : S.d[0])); }
  else {
    const G = lg || LEGS.bare; if (d === 'r') st(f, step ? 19 : 18, step ? (frame === 1 ? G.r1 : G.r2) : G.r0); else if (!step) st(f, 18, G.d0); else { const g = () => st(f, 19, G.d1); (frame === 1) === (d === 'd') ? g() : f.flipped(7.5, g); }
    if (L.skirt) st(f, 17 + step + (k ? 1 : 0), d === 'r' ? SKIRT.r[0] : SKIRT.d[0]);
  }
  f.at(0, step + k, () => {
    let rows = top[d].split('/'); if (step || k) { const max = 22 - 13 - step - k; if (rows.length > max) rows = [...rows.slice(0, max - 1), rows[rows.length - 1]]; } if (long) rows = rows.slice(0, 5); if (k) rows = rows.slice(0, Math.max(5, rows.length - 1));
    if (d === 'u' && has(L, 'heldback')) X('guitar');
    const ex = (L.ex || []), pre = ex.filter(e => e !== 'poncho' && e !== 'shawl' && !(e === 'pack' && d === 'u')), post = ex.filter(e => !pre.includes(e));
    st(f, 13, rows.join('/')); pre.forEach(X); if (!ex.includes('poncho')) drawArms(f, L, d, frame); post.forEach(X);
    if (ex.includes('poncho')) { const q = d === 'r' ? (frame === 1 ? [[3, 19], [11, 19]] : frame === 2 ? [[10, 19]] : [[7, 19], [8, 19]]) : [[3, 19], [12, 19]]; if (!step) q.forEach(([x, y]) => f.dot(x, y, 'skin:3')); }
    if (L.held && HELD[L.held][d] && d === 'u') st(f, ...HELD[L.held][d]);
    f.at(L.stoop && d === 'r' ? 1 : 0, L.stoop ? 1 : 0, () => drawHead(f, L, d, frame));
    if (L.held && HELD[L.held][d] && d !== 'u') st(f, ...HELD[L.held][d]);
  });
}
const has = (L, k) => L.ex && L.ex.includes(k);

// ───────────────────────── WARDROBE
export const SK = { a: '#fbd3b4', b: '#f2bd94', c: '#dc9c6c', d: '#b87448', e: '#8a5238' };
// hand-tuned skin ramps (outline, shadow, mid, base, light, highlight): warm and never muddy. Shared with the portraits.
export const SKIN = {
  [SK.a]: ['#5a2a3a', '#d08a80', '#ecb49c', '#fbd8bc', '#ffe8d4', '#fff4e8'], [SK.b]: ['#53283a', '#c07a68', '#dfa280', '#f4c69c', '#fdddb8', '#ffeed8'],
  [SK.c]: ['#482236', '#a8604c', '#c98458', '#e2a672', '#f2c290', '#fbdcb4'], [SK.d]: ['#3a1c30', '#7e4238', '#a06040', '#bd7d50', '#d49a68', '#e8b888'],
  [SK.e]: ['#2c1628', '#5a2e34', '#764034', '#905642', '#aa7052', '#c48c68'],
};
export const LOOKS = {
  // six ways to be the exchange student
  player_a: { skin: SK.b, hair: '#6b4030', hs: 'messy', top_s: 'jacket', top: '#3f74d8', c: '#f6f0e4', bot: '#4a4a6a', shoe: '#e04848', a: '#f2b032', ex: ['pack'], eye: '#3a6a9a' },
  player_b: { skin: SK.a, hair: '#d8703a', hs: 'pony', top_s: 'jacket', top: '#e8584a', c: '#f8ecd8', bot: '#3f6a9a', legs: 'shorts', shoe: '#f2f0ea', a: '#38b0a0', ex: ['pack'], eye: '#3a8a5a', acc: ['freckles'] },
  player_c: { skin: SK.e, hair: '#33243a', hs: 'afro', top_s: 'hoodie', top: '#f0b030', bot: '#3a5a8a', shoe: '#e8e4e0', a: '#5a4ab8', c: '#f07050', ex: ['pack'], eye: '#6a3a20' },
  player_d: { skin: SK.d, hair: '#2c2238', hs: 'bob', top_s: 'dress', top: '#38a890', a: '#f6d060', legs: 'bare', shoe: '#c85040', c: '#f2f0ea', ex: ['pack'], eye: '#5a3020' },
  player_e: { skin: SK.c, hair: '#2a2838', hs: 'short', top_s: 'tee', top: '#48b060', bot: '#c8a878', legs: 'shorts', shoe: '#3a4a6a', a: '#e85838', c: '#f8e8c0', sleeve: 'short', acc: ['glasses'], gc: '#4a68d8', ex: ['pack'], eye: '#4a3028' },
  player_f: { skin: SK.a, hair: '#f0d078', hs: 'long', top_s: 'hoodie', top: '#9a6ad0', bot: '#4a4668', shoe: '#f0a0b0', a: '#e87898', c: '#f8d060', ex: ['pack'], eye: '#4a6ac8' },
  // cast
  rosa: { mouth: 1, skin: SK.b, hair: '#d8d6e4', hs: 'bun', top_s: 'tee', top: '#c8508a', bot: '#7a4a9a', a: '#c89ad8', legs: 'long', shoe: '#5a4048', apron: '#fbf3e4', ex: ['apron', 'flowers'], acc: ['sunpin'], stoop: 1, face: 'shut', kid: 0 },
  nico: { skin: SK.c, hair: '#2e2638', hs: 'messy', top_s: 'hoodie', top: '#e03c3c', bot: '#38507a', shoe: '#f0ece4', a: '#3aa8d8', acc: ['headphones'], eye: '#7a4a28' },
  pena: { skin: SK.b, hair: '#c86030', hs: 'curly', top_s: 'coat', top: '#f4f2f0', c: '#48a088', bot: '#5a4a7a', shoe: '#6a4838', acc: ['glasses', 'pen'], gc: '#e8b040' },
  lupe: { mouth: 1, skin: SK.d, hair: '#38242c', hs: 'pony', hat: 'bandana', a: '#e03a34', top_s: 'tee', top: '#f0ead8', sleeve: 'short', bot: '#6a3a3a', legs: 'long', apron: '#f08a3a', ex: ['apron'], held: 'ladle', eye: '#5a2a1a' },
  inti: { skin: SK.d, hair: '#c8c4cc', hs: 'nape', hat: 'chullo', a: '#c8404a', c: '#f0b840', top_s: 'tee', top: '#5a4a6a', bot: '#6a5040', shoe: '#8a6040', ex: ['poncho'], face: 'shut', acc: ['mustache', 'sprout'] },
  celia: { mouth: 1, skin: SK.e, hair: '#3a2430', hs: 'afro', acc: ['flower', 'earrings'], top_s: 'gown', top: '#ffc828', a: '#f07838', sleeve: 'none', legs: 'bare', shoe: '#f07838', eye: '#5a2a18', blushC: '#c85848' },
  astor: { skin: SK.a, hair: '#241f30', hs: 'slick', hat: 'fedora', a: '#33304a', c: '#c03048', top_s: 'suit', top: '#38344e', bot: '#33304a', shoe: '#1c1a28', ex: ['rose'], acc: ['pencil'], blush: false },
  alma: { skin: SK.a, hair: '#b0b0c4', hs: 'braid', top_s: 'robe', top: '#6a88c0', a: '#4a5a98', c: '#f0ece8', legs: 'bare', shoe: '#5a4a5a', ex: ['shawl'], face: 'shut' },
  vega: { skin: SK.a, hair: '#dfe4f6', hs: 'crop', top_s: 'longcoat', top: '#7c8296', c: '#5a5478', bot: '#3a3a50', shoe: '#2c2a3a', acc: ['scarfup'], face: 'keen', eye: '#3f62f0', glove: 'shoe', blush: false },
  nadie: { skin: SK.a, hair: '#c8c8d4', hs: 'nape', hat: 'wide', a: '#4c4c60', c: '#2c2a3c', top_s: 'longcoat', top: '#6a6a7e', bot: '#3a3a4c', shoe: '#24222e', acc: ['shade', 'scarf'], scarfC: '#9a96a6', glove: 'shoe' },
  mateo: { skin: SK.b, hair: '#ecebf2', hs: 'slick', top_s: 'longcoat', top: '#8a7a88', c: '#f0c050', bot: '#5a5060', shoe: '#5a4038', acc: ['mustache', 'scarf'], face: 'dot' },
  callado_m: { skin: SK.b, hair: '#5a5464', hs: 'none', hat: 'hood', top_s: 'hoodie', top: '#8e90a2', c: '#5c5670', bot: '#4c4c5e', shoe: '#34323e', acc: ['scarfup'], blush: false },
  callada_f: { skin: SK.c, hair: '#5a4458', hs: 'none', hat: 'hood', top_s: 'hoodie', top: '#a09cb0', c: '#74607e', bot: '#5a5a6c', skirt: 1, legs: 'bare', shoe: '#34323e', acc: ['scarfup'], blush: false },
  tomas: { mouth: 1, kid: 1, skin: SK.c, hair: '#7a4a2a', hs: 'bowl', top_s: 'stripe', top: '#48a0d8', sleeve: 'short', sm: 'top', bot: '#c86a3a', legs: 'shorts', shoe: '#e0483c' },
  don_paco: { mouth: 1, skin: SK.c, hair: '#f0eef0', hs: 'short', hat: 'sailor', a: '#2f4a7a', top_s: 'stripe', top: '#3a6ab0', bot: '#38486a', shoe: '#e8b030', acc: ['beard'], face: 'dot' },
  doctora: { skin: SK.d, hair: '#3f7f92', hs: 'bun', top_s: 'coat', top: '#d8f2e8', c: '#f07078', bot: '#f07078', legs: 'bare', shoe: '#f4f0ea', acc: ['band'], a: '#f07078' },
  tendero: { skin: SK.c, hair: '#4a3028', hs: 'slick', top_s: 'shirt', top: '#f0e8d8', bot: '#5a4a40', apron: '#4a9a6a', ex: ['apron'], acc: ['bigote'], shoe: '#4a342c' },
  tendera: { skin: SK.b, hair: '#8a4a30', hs: 'pony', top_s: 'shirt', top: '#f0d8a8', bot: '#5a5a80', a: '#4a9a6a', apron: '#4a9a6a', ex: ['apron'], acc: ['kerchief'], shoe: '#4a342c' },
  // islanders
  nino: { mouth: 1, kid: 1, skin: SK.d, hair: '#2e2430', hs: 'buzz', top_s: 'tee', top: '#f0a030', sleeve: 'short', bot: '#3f70b0', legs: 'shorts', shoe: '#e8e4e0' },
  nina: { mouth: 1, kid: 1, skin: SK.b, hair: '#5a3428', hs: 'twin', a: '#f05878', top_s: 'dress', top: '#f07898', legs: 'bare', shoe: '#c83a50', sleeve: 'short' },
  chico: { skin: SK.d, hair: '#3a2a30', hs: 'short', hat: 'cap', a: '#2f9a8a', c: '#f8f0e0', top_s: 'tee', top: '#f4ecd8', sleeve: 'short', bot: '#4a6aa0', shoe: '#e05a3a' },
  chica: { skin: SK.c, hair: '#3a2438', hs: 'long', top_s: 'tee', top: '#f07060', sleeve: 'short', bot: '#4878c0', skirt: 1, legs: 'bare', shoe: '#f0ece4', a: '#f27464', acc: ['band', 'earrings'] },
  hombre: { skin: SK.c, hair: '#38281f', hs: 'short', top_s: 'shirt', top: '#58a0c8', bot: '#7a6248', shoe: '#4a342c', acc: ['barba'] },
  mujer: { skin: SK.d, hair: '#2f2030', hs: 'bun', top_s: 'dress', top: '#a04890', a: '#f0c050', legs: 'bare', shoe: '#5a2a4a', acc: ['earrings'] },
  abuelo: { skin: SK.b, hair: '#e4e2ea', hs: 'balding', top_s: 'jacket', top: '#7a8a5a', c: '#f0e8d8', bot: '#6a5a50', shoe: '#4a3a34', acc: ['mustache'], face: 'shut', stoop: 1 },
  abuela: { mouth: 1, skin: SK.c, hair: '#cfcbd8', hs: 'bun', top_s: 'tee', top: '#4a8a98', bot: '#38607a', a: '#e8d8b0', legs: 'long', shoe: '#4a3a44', ex: ['shawl'], face: 'shut', stoop: 1 },
  pescador: { skin: SK.d, hair: '#4a3a38', hs: 'short', hat: 'straw', a: '#c84838', top_s: 'overall', c: '#e8e0c8', top: '#e8e0c8', bot: '#4a7a9a', shoe: '#e8b030', held: 'rod', acc: ['stubble'] },
  cocinero: { skin: SK.b, hair: '#3a2820', hs: 'short', hat: 'chef', top_s: 'shirt', top: '#f6f4f0', bot: '#5a6078', shoe: '#3a3440', c: '#e04a3c', ex: ['neckerchief'], acc: ['bigote'] },
  estudiante_m: { skin: SK.b, hair: '#4a3a5a', hs: 'bowl', top_s: 'suit', top: '#3a5a9a', c: '#d84848', bot: '#6a7088', shoe: '#3a2a2a', a: '#a86a3a', ex: ['satchel'], acc: ['glasses'], gc: '#b8c4e0' },
  estudiante_f: { skin: SK.d, hair: '#4a2c28', hs: 'twin', top_s: 'suit', top: '#3a5a9a', c: '#d84848', bot: '#6a7088', skirt: 1, legs: 'bare', shoe: '#3a2a2a', a: '#d84848' },
  musico: { skin: SK.e, hair: '#2a2028', hs: 'curly', top_s: 'shirt', top: '#e85a48', c: '#d8903a', bot: '#f0e8d8', shoe: '#7a4a30', held: 'guitar' },
  bailarina: { skin: SK.c, hair: '#2a1f2c', hs: 'bun', acc: ['flower', 'earrings'], top_s: 'gown', top: '#d8304a', a: '#30202c', sleeve: 'none', legs: 'bare', shoe: '#30202c' },
  turista: { mouth: 1, skin: SK.a, hair: '#e0b060', hs: 'short', hat: 'visor', a: '#f07a9a', top_s: 'tee', top: '#48c0b8', sleeve: 'short', bot: '#e8d8b0', legs: 'shorts', shoe: '#a87848', acc: ['shades'], ex: ['camera'], blushC: '#f07060' },
  obrero: { skin: SK.d, hair: '#3a2a28', hs: 'short', hat: 'helmet', a: '#f8c030', c: '#e8f048', top_s: 'tee', top: '#f07830', bot: '#48587a', shoe: '#8a5a30', ex: ['hiviz'], acc: ['stubble'] },
  policia: { skin: SK.c, hair: '#2a2430', hs: 'short', hat: 'police', a: '#3f62a8', top_s: 'shirt', top: '#4a7ac8', bot: '#2c3a5a', shoe: '#22202c', ex: ['badge', 'belt'], acc: ['bigote'] },
  granjera: { skin: SK.c, hair: '#a85a2a', hs: 'braid', hat: 'straw', a: '#50a058', top_s: 'overall', c: '#e85858', bot: '#4a70b0', shoe: '#7a5038', acc: ['freckles'] },
  pastor: { skin: SK.d, hair: '#3a3038', hs: 'short', hat: 'beret', a: '#5a6a48', top_s: 'jacket', top: '#efe6d4', c: '#8a5a3a', bot: '#5a4a48', shoe: '#6a4a34', held: 'crook', sm: 'c' },
  bibliotecario: { skin: SK.e, hair: '#8a8898', hs: 'balding', top_s: 'jacket', top: '#8a5a48', c: '#d8c8a0', bot: '#4a4658', shoe: '#3a2a28', acc: ['glasses'], gc: '#e0b050', a: '#3a7a88', held: 'book' },
};
// an outfit: 'player_a+camisa.rojo+gorra.azul' becomes a look of its own, so every screen that draws S.look shows the clothes
import { COLORES } from '../ropa.js';
export function dress(key) {
  if (LOOKS[key] || !key?.includes('+')) return LOOKS[key]; const [b, ...ks] = key.split('+'), L = { ...(LOOKS[b] || LOOKS.player_a) }; L.ex = [...(L.ex || [])]; L.acc = [...(L.acc || [])];
  const order = ['cuerpo', 'piernas', 'pies', 'cuello', 'cara', 'cabeza']; const W = ks.map(split).filter(Boolean).sort((a, b) => order.indexOf(ROPA[a[0]].slot) - order.indexOf(ROPA[b[0]].slot)); for (const [g, c] of W) ROPA[g].fit(L, COLORES[c].hex); return LOOKS[key] = L;
}
