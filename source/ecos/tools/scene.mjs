// node tools/scene.mjs                 -> all built-in test scenes out/scene_<name>.png (3x)
// node tools/scene.mjs @beach,@city    -> only these test scenes      node tools/scene.mjs @objs[:id,id] -> object contact sheet
// node tools/scene.mjs <mapId> [scale] [frame] -> renders a real map from src/data/maps/z*.js
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath, pathToFileURL } from 'node:url';
import { Forge } from '../src/core/forge.js'; import { writePNG } from './png.mjs'; import { GROUND, drawGround, tileHash } from '../src/data/art/tiles.js';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))); const warned = new Set(); const warn = m => { if (!warned.has(m)) { warned.add(m); console.warn('! ' + m); } };
const lazy = async p => { const q = path.join(root, p); if (!fs.existsSync(q)) { warn('missing ' + p); return {}; } try { return await import(pathToFileURL(q)); } catch (e) { warn(`cannot load ${p}: ${e.message}`); return {}; } };
const { OBJECTS_OUT = {}, DECOR = {}, decorOpt } = await lazy('src/data/art/objects_out.js'); const { OBJECTS_IN = {} } = await lazy('src/data/art/objects_in.js'); const { drawBuilding } = await lazy('src/data/art/buildings.js'); const { drawPerson, LOOKS = {} } = await lazy('src/data/art/people.js');
const OBJ = { ...OBJECTS_OUT, ...OBJECTS_IN };

export function render(map, frame = 0) {
  const G = map.ground, h = G.length, w = Math.max(...G.map(r => r.length)), W = w * 16, HH = h * 16, buf = new Uint8ClampedArray(W * HH * 4);
  const blit = (s, X, Y) => { X = Math.round(X); Y = Math.round(Y); for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) { const a = X + x, b = Y + y; if (a < 0 || b < 0 || a >= W || b >= HH) continue; const k = (y * s.w + x) * 4, A = s.d[k + 3] / 255; if (!A) continue; const q = (b * W + a) * 4; for (let c = 0; c < 3; c++) buf[q + c] = buf[q + c] * (1 - A) + s.d[k + c] * A; buf[q + 3] = 255; } };
  const cell = (x, y) => y < 0 || y >= h || x < 0 || x >= w ? undefined : G[y][x] ?? ' ';
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const ch = cell(x, y); if (!GROUND[ch]) { warn(`unknown ground '${ch}' at ${x},${y}`); continue; } const f = new Forge(16, 16); let n = 0; drawGround(f, ch, { x, y, frame, rnd: k => Math.floor(tileHash(x, y, n++) * k), same: (a, b) => { const c = cell(x + a, y + b); return c === undefined || c === ch; }, ch: (a, b) => cell(x + a, y + b) }); blit(f, x * 16, y * 16); }
  const L = []; const put = (id, x, y, opt = {}) => { const o = OBJ[id]; if (!o) return warn('unknown object ' + id); const f = new Forge(o.sw, o.sh); o.draw(f, { seed: Math.floor(tileHash(x, y, 7) * 64), ...opt }, (opt.__f ?? frame) % (o.frames || 1)); if (!o.noOutline) f.outline(); L.push({ z: o.flatOnFloor ? -1 : (y + (o.sortRow !== undefined ? o.sortRow + 1 : o.h)) * 16 + (o.solid ? 0 : -8), f, X: x * 16 + (o.w * 16 - o.sw) / 2, Y: (y + o.h) * 16 - o.sh }); };
  (map.decor || []).forEach((r, y) => [...r].forEach((c, x) => { if (c === ' ' || c === '.') return; const id = DECOR[c]; if (!id) return warn(`unknown decor '${c}'`); put(id, x, y, decorOpt(map.decor, x, y)); }));
  for (const [id, x, y, opt] of map.objects || []) put(id, x, y, opt); for (const [x, y, t] of map.signs || []) put('cartel', x, y, { text: t }); for (const [x, y] of map.items || []) put('bolsa', x, y);
  for (const b of map.buildings || []) { if (!drawBuilding) { warn('no drawBuilding'); break; } const f = new Forge(b.w * 16, b.h * 16 + 24); drawBuilding(f, b); f.outline(); L.push({ z: (b.y + b.h) * 16, f, X: b.x * 16, Y: b.y * 16 - 24 }); }
  for (const n of map.npcs || []) { if (!drawPerson || !LOOKS[n.look]) { warn('no look ' + n.look); continue; } const f = new Forge(16, 24); drawPerson(f, LOOKS[n.look], n.dir || 'down', 0); f.outline(); const sh = { w: 14, h: 5, d: new Uint8ClampedArray(14 * 5 * 4) }; for (let y = 0; y < 5; y++) for (let x = 0; x < 14; x++) if (((x - 6.5) / 7) ** 2 + ((y - 2) / 2.5) ** 2 < 1) sh.d.set([30, 20, 50, 80], (y * 14 + x) * 4); L.push({ z: (n.y + 1) * 16 - 1, f, X: n.x * 16, Y: n.y * 16 - 10, sh }); }
  L.sort((a, b) => a.z - b.z); for (const s of L) { if (s.sh) blit(s.sh, s.X + 1, s.Y + 20); blit(s.f, s.X, s.Y); } return { w: W, h: HH, d: buf };
}
export function save(name, s, k = 3) { const o = new Uint8ClampedArray(s.w * s.h * k * k * 4); for (let y = 0; y < s.h * k; y++) for (let x = 0; x < s.w * k; x++) { const a = (Math.floor(y / k) * s.w + Math.floor(x / k)) * 4, q = (y * s.w * k + x) * 4; o[q] = s.d[a]; o[q + 1] = s.d[a + 1]; o[q + 2] = s.d[a + 2]; o[q + 3] = 255; } fs.mkdirSync(path.join(root, 'out'), { recursive: true }); const p = path.join(root, 'out', `scene_${name}.png`); writePNG(p, s.w * k, s.h * k, o); console.log(p, `${s.w * k}x${s.h * k}`); }

const N = (x, y, look, dir = 'down') => ({ id: look, look, x, y, dir });
const SCENES = {
  meadow: { ground: [
    '..................~~~~~~',
    '....mmmm..........~~~~~~',
    '...^^^^^^.....,,...~~~~~',
    '...^^^^^^....,,,,..v~~~~',
    '......--......,,...vv~~~',
    '......--...........vvv~~',
    '------------...__..vvv~~',
    '-------------.___...~~~~',
    '.....=====.--.__....~~~~',
    '.....=====..-.......~~~~',
    '.....=====..------------',
    '............------------',
    '..,,....................',
    '........................'], decor: [
    'T  T        T  T        ',
    '                        ',
    '          B        B    ',
    'T           T           ',
    '          N      T      ',
    ' T""""      N N         ',
    '                        ',
    '                 T      ',
    ' T                      ',
    '            R     oo    ',
    '                        ',
    ' o                      ',
    '      FFFFF     """"  T ',
    'T N          B  """"   T'], npcs: [N(8, 7, 'player_a'), N(7, 9, 'rosa')], objects: [['banco', 5, 10], ['fuente', 7, 8], ['farola', 11, 9], ['buzon', 4, 5]] },
  beach: { ground: [
    '....____~~~~~~~~~~~~~~~~',
    '...______vv~~~~~~~~~~~~~',
    '__________vvv~~~~~~~~~~~',
    '__________vvvv~~~~~~~~~~',
    '===-______vvbbbbbb~~~~~~',
    '===-________bbbbbb~~~~~~',
    '===-______vv~~bb~~~~^^^~',
    '......____v~~~bb~~~^^^^~',
    '.......__vv~~~bb~~~~^^~~',
    '=======v~~~~~~~~~~~~~~~~',
    '=======~~~~~~~~~~....~~~',
    '=======~~~~~~~~~......~~',
    '..,....~~~~~~~~~~....~~~'], decor: [
    'T    P                  ', ' ', '      P', ' ', ' ', ' ', '     P  ', 'T', '  B', ' ', '                  P', ' ', ' '], objects: [['sombrilla', 6, 3], ['toalla', 7, 3], ['concha', 8, 6], ['barco', 16, 2], ['ancla', 5, 10], ['red', 3, 10], ['barril', 1, 10], ['farola', 0, 5]], npcs: [N(14, 5, 'don_paco')] },
  city: { ground: [
    'pppppppppppppppppp',
    'pppppppppppppppppp',
    'aaaaaaazzaaaaaaaaa',
    'aaaaaaazzaaaaaaaaa',
    'aaaaaaazzaaaaaaaaa',
    'aaaaaaazzaaaaaaaaa',
    'pppppppppppaappppp',
    '...pppppp.paap....',
    '.........==aa==...'], objects: [['coche', 2, 3], ['autobus', 11, 3], ['semaforo', 6, 1], ['farola', 14, 1], ['telefono', 1, 1], ['parada', 10, 1], ['bicicleta', 4, 6], ['papelera', 9, 1], ['mesa_cafe', 6, 6], ['maceta', 9, 6], ['estatua', 15, 7]], npcs: [N(8, 5, 'astor')] },
  desert: { ground: ['dddddddddddddddd', 'dddddmmmmddddddd', 'ddd^^^^^^>^ddddd', 'ddd^^^^^^>^ddddd', 'ddddddddd-dddddd', 'dddddddd--dddddd', 'dd__ddd--ddddddd', '____------dddddd', '..___ddd-ddddddd'], decor: ['K', '            K', '', ' ', 'K           R', '     K', '             K', ' ', ' '], objects: [['hueso', 11, 6], ['hoguera', 6, 5], ['carro', 12, 6], ['roca', 6, 0]] },
  cave: { ground: ['CCCCCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCC', 'CCccccccCCCcccCC', 'CCcccccccccccccC', 'CCcccCCcccvvvccC', 'CCCccCCccvvvvccC', 'CCCCccccccvvcccC', 'CCCCCCCccccccCCC', 'CCCCCCCCCcCCCCCC'], objects: [['cristal', 3, 3], ['estalagmita', 5, 2], ['pagina', 8, 4], ['niebla', 9, 7], ['roca', 13, 5], ['cristal', 12, 2, { color: 'rosa' }]], npcs: [N(7, 6, 'player_b')] },
  indoor: { ground: ['WWWWWWWW WWWWWW', 'WffffffW WttttW', 'WfrrrrfWWWttttW', 'WfrrrrffffttttW', 'WfrrrrfWWWttttW', 'WffffffW WWDWWW', 'WWWDWWWW       '], npcs: [N(4, 3, 'rosa')] },
  market: { ground: ['................', '.==============.', '.==============.', '.==============.', '.==============.', '.==============.', '.==============.', '.==============.', '......----......'], decor: ['T   T      T   T', ' '], objects: [['puesto_fruta', 1, 2], ['puesto_pan', 4, 2], ['puesto_pescado', 7, 2], ['puesto_verdura', 10, 2], ['puesto_queso', 13, 2], ['papel_picado', 2, 5], ['papel_picado', 5, 5], ['papel_picado', 8, 5], ['pozo', 2, 5], ['carro', 5, 6], ['barril', 12, 5], ['maceta', 14, 5], ['mesa_cafe', 9, 6]], npcs: [N(8, 4, 'lupe'), N(11, 4, 'mujer')] },
  fiesta: { ground: ['..................', '..==============..', '..==============..', '..==============..', '..==============..', '..==============..', '..==============..', '..................'], objects: [['escenario', 6, 2], ['altavoz', 5, 4], ['altavoz', 12, 4], ['tambor', 8, 3], ['tronco', 2, 6], ['seta', 1, 6], ['nido', 0, 5], ['hamaca', 13, 6], ['columna', 3, 3], ['columna', 14, 3], ['bolsa', 7, 6], ['cartel', 4, 6]] },
  faro: { ground: ['~~~~~~~~~~~~', '~~~~~~~~~~~~', '~~~~~~~~~~~~', '~~~~~~~~~~~~', '~~~~~~~~~~~~', '~~~~~~~~~~~~', '~~^......^~~', '~~^......^~~', '~~^......^~~', '~~^^^>>^^^~~', '~~^^^>>^^^~~', '~~~~~bb~~~~~'], objects: [['faro', 4, 6, { lit: true }]] },
};
const args = process.argv.slice(2);
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const fr = +(args[2] || 0);
  if (!args[0] || args[0][0] === '@' && !args[0].startsWith('@objs')) { const pick = args[0] ? args[0].split(',').map(s => s.replace('@', '')) : Object.keys(SCENES); for (const n of pick) save(n + (fr ? '_f' + fr : ''), render(SCENES[n], fr), +(args[1] || 3)); }
  else if (args[0].startsWith('@objs')) { // contact sheet on grass
    const ids = args[0].includes(':') ? args[0].split(':')[1].split(',') : Object.keys(OBJECTS_OUT); let x = 1, y = 0, rowH = 0; const cols = +(args[3] || 20), objects = []; const items = ids.flatMap(id => { const o = OBJ[id]; return ids.length < 12 && o.frames > 1 ? Array.from({ length: o.frames }, (_, i) => [id, i]) : [[id, 0]]; }); let row = []; const flush = () => { for (const r of row) objects.push([r.id, r.x, y + rowH - OBJ[r.id].h, { seed: 0, __f: r.f }]); y += rowH; row = []; rowH = 0; x = 1; }; for (const [id, fi] of items) { const o = OBJ[id], cw = Math.ceil(o.sw / 16) + 1, chh = Math.ceil(o.sh / 16) + 1; if (x + cw > cols) flush(); row.push({ id, f: fi + fr, x: x + Math.floor((cw - o.w) / 2) }); x += cw; rowH = Math.max(rowH, chh); } flush(); const bg = args[4] || '='; save('objs', render({ ground: Array.from({ length: y + 1 }, () => bg.repeat(cols)), objects }, fr), +(args[1] || 3)); }
  else { let found; for (const file of fs.readdirSync(path.join(root, 'src/data/maps')).filter(n => /^z.*\.js$/.test(n))) { const m = await lazy('src/data/maps/' + file); if (m.maps && m.maps[args[0]]) found = m.maps[args[0]]; } if (!found) { console.error('map not found: ' + args[0]); process.exit(1); } save(args[0], render(found, fr), +(args[1] || 3)); }
}
