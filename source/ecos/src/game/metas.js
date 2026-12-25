// Kind meta-loops: three small goals a day, a forgiving streak, Cuaderno rewards and "what is next" hints.
// Everything is derived from the save game (counters minus a morning snapshot), so no other module has to report anything.
import { S } from '../core/state.js'; import { L } from '../core/loop.js'; import { snd } from '../core/audio.js'; import { C } from '../core/gfx.js'; import * as R from '../core/srs.js'; import { M, OBJ } from './world.js'; import { ECOS, DEX } from '../data/ecos.js'; import { ITEMS } from '../data/items.js'; import { toast } from './ui.js'; import * as K from './creature.js'; import { golden, noteBook, pageDone } from './album.js'; import { gift } from './tienda.js'; import { nombre } from '../data/ropa.js';
const stamp = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; const ago = n => { const d = new Date(); d.setDate(d.getDate() - n); return stamp(d); }; const midnight = () => new Date().setHours(0, 0, 0, 0);
const friends = () => DEX.filter(i => S.dex[i]?.c).length, notes = () => Object.keys(S.labels).length; let noteMax = 0; const allNotes = () => noteMax ||= new Set(Object.values(OBJ).map(o => o.word).filter(Boolean)).size;
// id: [Spanish, English, amount, counter, absolute (no morning snapshot)]
const GOALS = {
  pasos: ['Camina 250 pasos', 'Walk 250 steps', 250, () => S.stats.steps], combates: ['Practica en 3 combates', 'Battle 3 times', 3, () => S.stats.battles],
  bien: ['Responde bien 20 veces', '20 right answers', 20, () => S.stats.right], repaso: ['Repasa 12 palabras', 'Review 12 different words', 12, () => { const m = midnight(); return Object.values(S.words).filter(e => e.t >= m && e.ok).length; }, true],
  nuevas: ['Aprende 5 palabras nuevas', 'Meet 5 new words', 5, () => R.seenCount()], amigo: ['Haz un amigo nuevo', 'Befriend an Eco', 1, () => S.stats.caught], notas: ['Pon 3 notas', 'Stick 3 notes on things', 3, notes], perfecto: ['5 respuestas perfectas', '5 perfect answers in battle', 5, () => S.stats.perfect],
};
const choose3 = d => { let h = 7; for (const c of d) h = (h * 31 + c.charCodeAt(0)) >>> 0; const one = a => { h = (Math.imul(h, 1103515245) + 12345) >>> 0; return a[(h >>> 8) % a.length]; }; if (!S.flags.has_eco) return ['notas', 'pasos', 'nuevas']; return [one(['pasos', 'combates']), one(['bien', 'repaso']), one(['nuevas', 'amigo', 'perfecto', ...(notes() < allNotes() * .7 ? ['notas'] : [])])]; };
export function daily() {
  const d = ago(0); let D = S.day.g; if (D?.d === d && Array.isArray(D.ids) && D.ids.every(i => GOALS[i])) return D;
  const old = S.day.d; if (S.day.streak > 1 && old === ago(2) && !(S.day.care > Date.now() - 6 * 864e5)) { S.day.d = ago(1); S.day.care = Date.now(); toast(`Rosa cuidó tu racha: ${S.day.streak} días`, 'You missed a day. No problem!', C.gold); } // one missed day a week is forgiven
  if (S.day.g) S.day.total = (S.day.total || 1) + 1; else S.day.total ||= 1; const ids = choose3(d); D = S.day.g = { d, ids, base: ids.map(i => GOALS[i][4] ? 0 : GOALS[i][3]()), done: [0, 0, 0], all: 0 }; return D;
}
export const racha = () => S.day.d === ago(0) || S.day.d === ago(1) ? S.day.streak || 0 : 0; // a row of days that is really still running
export const goals = () => { const D = daily(); return D.ids.map((id, i) => { const [es, en, n, f] = GOALS[id]; return { es, en, n, v: D.done[i] ? n : Math.max(0, Math.min(n, f() - D.base[i])), done: !!D.done[i] }; }); };
// Cuaderno rewards: [amount, item, how many] (item 'monedas' = coins)
export const PRIZES = [
  { id: 'eco', es: 'Ecos amigos', en: 'Ecos befriended', v: friends, st: [[3, 'te', 2], [6, 'lupa', 2], [10, 'caramelo', 1], [18, 'churro', 2], [28, 'caramelo', 2], [40, 'chocolate', 2], [55, 'caramelo', 3], [70, 'caramelo', 5], [DEX.length, 'ropa:corona.dorado', 1]] },
  { id: 'pal', es: 'Palabras que sabes', en: 'words you know', v: R.knownCount, st: [[10, 'te', 2], [25, 'monedas', 100], [50, 'caramelo', 1], [100, 'lupa', 3], [175, 'caramelo', 2], [250, 'churro', 3], [300, 'ropa:birrete.azul', 1], [350, 'caramelo', 3], [500, 'chocolate', 3], [650, 'monedas', 3000]] },
  { id: 'oro', es: 'Palabras de oro', en: 'golden words', v: R.goldCount, st: [[1, 'miel', 2], [5, 'caramelo', 1], [15, 'churro', 2], [40, 'caramelo', 2], [100, 'caramelo', 3], [250, 'monedas', 3000]] },
  { id: 'sh', es: 'Ecos de oro', en: 'golden Ecos', v: () => golden(), st: [[1, 'monedas', 300], [3, 'caramelo', 3], [6, 'monedas', 1500], [12, 'caramelo', 6], [25, 'monedas', 5000]] },
  { id: 'nota', es: 'Notas en la isla', en: 'sticky notes', v: notes, st: [[5, 'te', 1], [15, 'lupa', 1], [30, 'cafe', 2], [50, 'caramelo', 1], [80, 'caramelo', 2]] },
  { id: 'dia', es: 'Días en la isla', en: 'days you played', v: () => S.day.total || 1, st: [[2, 'miel', 1], [5, 'churro', 1], [10, 'caramelo', 1], [20, 'caramelo', 2], [40, 'caramelo', 3]] },
];
export const prizeName = ([, id, n]) => id.startsWith('ropa:') ? nombre(id.slice(5), 1) : id === 'monedas' ? `${n} monedas` : n === 1 ? `${ITEMS[id].art === 'la' ? 'una' : 'un'} ${ITEMS[id].es}` : `${n} × ${ITEMS[id].es}`;
const pay = (id, n) => { if (id.startsWith('ropa:')) { gift(id.slice(5)); return; } if (id === 'monedas') S.coins += n; else S.items[id] = (S.items[id] || 0) + n; };
export const nextPrize = p => { const v = p.v(); const i = p.st.findIndex(s => !S.got[p.id + s[0]]); return { v, i, s: p.st[i] || null, from: i > 0 ? p.st[i - 1][0] : 0 }; };
export function prime() { for (const p of PRIZES) for (const s of p.st) if (p.v() >= s[0] && !s[1].startsWith('ropa')) S.got[p.id + s[0]] = 1; } // a new game that starts with known words: no shower of presents
// one or two concrete, reachable next steps
export function hints() {
  const out = []; const c = S.party.map(c => [K.E(c).evo ? K.E(c).evo.lvl - c.lvl : 99, c]).sort((a, b) => a[0] - b[0])[0]; if (c && c[0] <= 3) out.push([c[0] <= 0 ? 0 : .2 * c[0], c[0] <= 0 ? `${K.name(c[1])} va a cambiar pronto` : `${K.name(c[1])} cambia en ${c[0]} nivel${c[0] > 1 ? 'es' : ''}`, 'evolves soon']);
  for (const p of PRIZES) { const q = nextPrize(p); if (!q.s || p.id === 'dia' || p.id === 'sh') continue; const left = q.s[0] - q.v; if (left > 0) out.push([left / (q.s[0] - q.from) + (left > 8 ? .5 : 0), `${left} ${{ eco: left > 1 ? 'Ecos' : 'Eco', pal: left > 1 ? 'palabras' : 'palabra', oro: 'de oro', nota: left > 1 ? 'notas' : 'nota' }[p.id]} más: ${prizeName(q.s)}`, p.en]); }
  const due = R.dueCount(); if (due >= 5) out.push([.3, `${due} palabras para repasar`, 'practise at any Fonda']); return out.sort((a, b) => a[0] - b[0]).slice(0, 3).map(([, es, en]) => ({ es, en }));
}
// quietly checks once a second while the player is walking
let wait = 0; L.up.push(() => {
  if (L.bot || !S.name || !S.map || M.lock || M.pending || ++wait < 60) return; wait = 0; const D = daily(); let won = 0;
  goals().forEach((q, i) => { if (!q.done && q.v >= q.n) { D.done[i] = 1; S.coins += 30; won = 1; toast('✓ ' + q.es, 'Daily goal: +30 monedas', C.green); } });
  if (!D.all && D.done.every(Boolean)) { D.all = 1; won = 1; pay('caramelo', 1); toast('★ ¡Las tres metas de hoy!', 'A present from Rosa: un caramelo', C.gold); }
  for (const p of PRIZES) { const q = nextPrize(p); if (q.s && q.v >= q.s[0]) { S.got[p.id + q.s[0]] = 1; pay(q.s[1], q.s[2]); won = 1; toast(`★ ${q.s[0]}: ${p.es}`, `Reward: ${prizeName(q.s)}`, C.gold); } }
  for (let z = 1; z <= 6; z++) if (!S.got['alb' + z] && noteBook()[z - 1].length && pageDone(z)) { S.got['alb' + z] = 1; S.coins += 400; won = 1; toast('★ ¡Página completa!', 'Álbum de notas: +400 monedas', C.gold); }
  if (S.flags.fin && !S.dex.silencio?.c) { S.dex.silencio = { s: 1, c: 1, t: Date.now() }; toast('Silencio está en tu Cuaderno', 'It rests now. You gave it a word.', C.gold); } // it can never be named in the grass: the story ends with it
  if (won) snd('coin');
});
