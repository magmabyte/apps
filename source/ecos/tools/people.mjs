// node tools/people.mjs walk [id,id|cast|players|generic|all] [scale=5]   -> out/people_walk_<..>.png  (rows of: down 0/1/2, up 0/1/2, right 0/1/2, left 0/1)
// node tools/people.mjs portraits [id,id|all] [moods|neutral] [scale=4]   -> out/people_portraits_<..>.png (one row per person, 5 moods)
// node tools/people.mjs lineup                                            -> every look facing down on grass, at 4x
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { Forge } from '../src/core/forge.js'; import { sheet, writePNG } from './png.mjs';
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url))); const [mode = 'lineup', sel = 'all', a3, a4] = process.argv.slice(2); fs.mkdirSync(path.join(root, 'out'), { recursive: true });
const out = (n, s) => { const p = path.join(root, 'out', n + '.png'); writePNG(p, s.w, s.h, s.d); console.log(p, s.w + 'x' + s.h); }; const tag = sel.replace(/,/g, '-').slice(0, 40);
const MOODS = ['neutral', 'happy', 'sad', 'angry', 'surprised'];
if (mode === 'portraits') {
  const { PORTRAITS } = await import('../src/data/art/portraits.js'); const ids = sel === 'all' ? Object.keys(PORTRAITS) : sel.split(','); const only = a3 && !/^\d+$/.test(a3) && a3 !== 'moods' ? a3.split(',') : MOODS; const k = +(a4 || (/^\d+$/.test(a3 || '') ? a3 : 4)); const S = [];
  for (const id of ids) for (const m of only) { const f = new Forge(64, 64); PORTRAITS[id](f, m); f.outline(); S.push(f); } out('people_portraits_' + tag + (only.length < 5 ? '_' + only.join('-') : ''), sheet(S, only.length === 1 ? Math.min(6, ids.length) : only.length * (ids.length > 4 ? 2 : 1), k, [191, 224, 234]));
} else {
  const { LOOKS, drawPerson } = await import('../src/data/art/people.js'); const all = Object.keys(LOOKS), players = all.filter(i => i.startsWith('player_')), gi = all.indexOf('nino'); const ids = sel === 'all' ? all : sel === 'players' ? players : sel === 'cast' ? all.slice(6, gi) : sel === 'generic' ? all.slice(gi) : sel.split(',');
  const mk = (id, d, fr) => { const f = new Forge(16, 24); drawPerson(f, LOOKS[id], d, fr); f.outline(); return f; };
  if (mode === 'lineup') out('people_lineup', sheet(ids.map(i => mk(i, 'down', 0)), 13, +(a3 || 6), [136, 202, 100], 4));
  else { const S = []; for (const id of ids) for (const [d, n] of [['down', 3], ['up', 3], ['right', 3], ['left', 2]]) for (let i = 0; i < n; i++) S.push(mk(id, d, i)); out('people_walk_' + tag, sheet(S, 11, +(a3 || 5), [136, 202, 100], 4)); }
}
