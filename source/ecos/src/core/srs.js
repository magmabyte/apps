// The learner model: per-word spaced repetition, what to ask next and how, Spanish level, streaks.
// tools/learner.mjs plays a whole story against this file with a simulated learner; run it after every change here.
import { VOCAB, WORD } from '../data/vocab/index.js'; import { GRAMMAR } from '../data/grammar/index.js'; import { CARTA_IDS } from '../data/carta.js'; import { S } from './state.js';
export const now = {}; // the challenge on screen, for tools/keytest.mjs
export const strip = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[¡!¿?.,;:«»"'’…]/g, '').replace(/\s+/g, ' ').trim();
const MIN = 60e3, H = 3600e3;
// A word climbs from stage s when it is right again after GAP[s] questions or DUE[s] time; from «hoja» on only real time counts.
const GAP = [2, 5, 14, 40, 90, 200], DUE = [MIN, 3 * MIN, 15 * MIN, 8 * H, 72 * H, 240 * H];
export const STAGE = ['nueva', 'semilla', 'brote', 'hoja', 'flor', 'oro']; export const STAGE_EN = ['new', 'seed', 'sprout', 'leaf', 'flower', 'gold'];
export const w = id => S.words[id]; export const stage = id => S.words[id]?.s || 0; export const known = id => stage(id) >= 2;
export const seen = id => !!S.words[id];
export function learn(id) { if (!WORD[id] || S.words[id]) return false; const now = Date.now(); S.words[id] = { s: 0, r: 0, w: 0, q: S.q, t: now, n0: now, q1: S.q, t1: now }; return true; }
// q/t = last asked, q1/t1 = when it reached its stage. An early right answer never pushes the next promotion back.
const q1 = e => e.q1 ?? e.q, t1 = e => e.t1 ?? e.t;
const ripe = (e, now, k) => e.r === 0 || now - t1(e) >= DUE[e.s] * k || e.s < 3 && S.q - q1(e) >= GAP[e.s] * k;
// How it is going, 0 (struggling) … 1 (flying): the last ~25 word answers. A good learner wins faster and so sees fewer questions;
// pace gives that time back as new words, and turns recognition into recall sooner. Slips slow it down again by themselves.
const acc = () => S.acc ?? (S.stats.asked > 30 ? S.stats.right / S.stats.asked : .8); export const pace = () => Math.max(0, Math.min(1, (acc() - .66) / .18)); const mix = (a, b) => a + (b - a) * pace();
// strong = produced (typed), not picked from a list. returns {up, stage}
export function grade(id, ok, strong = false, typed = strong) {
  const now = Date.now(); S.q++; S.stats.asked++; if (ok) S.stats.right++; const k = ok || !typed ? .04 : .015; S.acc = acc() * (1 - k) + (ok ? k : 0); // (typing is harder: a slip there counts less)
  let e = S.words[id]; if (!e) { learn(id); e = S.words[id]; if (!e) return {}; }
  const s0 = e.s; let up = false;
  if (ok) { if (e.s < 5 && ripe(e, now, .75)) { e.s++; up = true; if (strong && e.s < 3 && e.r > 0) e.s++; } e.ok = (e.ok || 0) + 1; delete e.re; } else { e.w++; if (e.s > 0) e.s = Math.max(1, e.s - 1); e.ok = 0; e.re = 1; }
  e.r++; e.q = S.q; e.t = now; if (e.s !== s0 || !ok) { e.q1 = S.q; e.t1 = now; } bumpDay(); return { up, stage: e.s };
}
// Words used well inside a sentence are reviewed too: those that were due move up a stage (a wrong sentence costs them nothing).
const FORM = {}; export function credit(text, except) { const out = []; for (const q of new Set(text.split(/\s+/).map(bare))) { const v = (FORM[q] ||= VOCAB.find(v => v.es === q && !v.es.includes(' ')) || 0), e = v && S.words[v.id]; if (!e || v.id === except || e.re || !e.r || e.s < 1 || e.s > 4) continue; const now = Date.now(); if (ripe(e, now, 1)) { e.s++; e.q1 = S.q; e.t1 = now; out.push(v); } e.q = S.q; e.t = now; } return out; }
// how much a word wants to be asked: 1 = due now
export function need(e, now = Date.now()) { const g = S.q - e.q; if (e.re) return g < 3 ? 0 : 2.5 + Math.min(1, g / 40); const time = (now - t1(e)) / DUE[e.s]; return e.s < 3 ? Math.max((S.q - q1(e)) / GAP[e.s], time) : time; }
export const dueCount = () => Object.values(S.words).filter(e => e.s >= 2 && e.s < 5 && Date.now() - t1(e) > DUE[e.s]).length;
// ---- words that get mixed up. Never taught together; once both are solid they are played against each other on purpose.
const PAIRS = 'derecha izquierda|arriba abajo|subir bajar|abrir cerrar|entrar salir|ir venir|llevar traer|cerca lejos|delante detras|dentro fuera|antes despues|grande pequeno|bueno malo|caro barato|frio calor caliente|triste feliz contento|siempre nunca|todo nada algo|mucho poco|mas menos|con sin|desde hasta|rapido lento despacio|temprano tarde|empezar terminar|preguntar responder|comprar vender|recordar olvidar|perder encontrar|verdad mentira|ayer hoy manana|aqui alli ahi|ser estar|saber conocer|jugar tocar|pez pescado|hambre sed|mirar ver|hablar decir|pedir preguntar|norte sur|verano invierno otono primavera|lunes sabado domingo|cuchara cuchillo tenedor|vaso taza plato|desayuno almuerzo cena|usted ustedes tu|el_pron ella ellos|quien que cual|cuando cuanto como donde|por_que porque|buenos_dias buenas_tardes buenas_noches|hasta_luego adios|gracias de_nada|sol luna estrella|pared suelo techo|camisa falda vestido pantalon|brazo pierna|mano pie|valle colina montana|oreja ojo nariz boca|mojado seco|vivir vivo|tormenta aguacero|relampago trueno|ola oleaje marea|sueno sonar_n sonar';
const GROUP = {}; PAIRS.split('|').forEach((l, i) => l.split(' ').forEach(id => (GROUP[id] ||= new Set()).add(i)));
const near0 = new Map(), IDX = new Map(VOCAB.map((v, i) => [v, i]));
export function near(a, b) { if (a === b) return false; const k = IDX.get(a) * 1000 + IDX.get(b); let r = near0.get(k); if (r === undefined) { const x = bes(a), y = bes(b), n = Math.min(x.length, y.length); let p = 0; while (p < n && x[p] === y[p]) p++; r = [...(GROUP[a.id] || [])].some(i => GROUP[b.id]?.has(i)) || p >= 4 && p >= n - 2 || Math.abs(x.length - y.length) < 2 && n >= 3 && lev(x, y) <= (n > 5 ? 2 : 1); near0.set(k, r); } return r; }
// how a Spanish ear hears it (Latin American): h is silent, b = v, z = s, ll = y
export const sound = s => strip(s.normalize('NFC').replace(/ñ/gi, '9')).replace(/ch/g, '8').replace(/h/g, '').replace(/v/g, 'b').replace(/z/g, 's').replace(/c(?=[ei])/g, 's').replace(/ll/g, 'y').replace(/qu(?=[ei])/g, 'k').replace(/c/g, 'k').replace(/g(?=[ei])/g, 'j').replace(/x/g, 'ks');
// ---- what to ask next
let recent = []; const CARTA = new Set(CARTA_IDS); const NEWP = .97, newgap = () => Math.round(mix(4, 2)), weak = () => mix(24, 80); // at least newgap questions between two new words; no more while `weak` words are still shaky
const remember = (v, n) => { recent.push(v.id); while (recent.length > Math.max(0, Math.min(6, n - 1))) recent.shift(); };
const zoneOf = o => o.zone || S.zone; const maxZ = () => Math.max(S.zone || 1, S.gzone || 1);
function fresh1(pool, z) { // choose the new word: this zone first, letter words first, nothing that looks like a word still being learnt
  const shaky = VOCAB.filter(v => S.words[v.id] && S.words[v.id].s < 2); let best = null, bs = -1; for (const v of pool) { let k = v.z === z ? 3 : v.z === z - 1 ? 1.5 : 1; if (CARTA.has(v.id)) k *= 5; if (shaky.some(x => near(v, x))) k *= .02; const r = Math.random() ** (1 / k); if (r > bs) { bs = r; best = v; } } return best; }
const shaky = () => { let n = 0; for (const k in S.words) if (S.words[k].s < 2) n++; return n; };
// is this a good moment for a new word? not after a slip, not right after another one, not with too many still shaky
function calm(o) { if (o.noNew || o.tense) return false; for (const k in S.words) { const e = S.words[k]; if (e.re && S.q - e.q < mix(3, 1)) return false; } return shaky() < weak() && S.q - (S.nq ?? -99) >= (o.ids ? 1 : newgap()); }
// opts: type, ids, zone, noNew, tense (a boss, a last stand: only words already met)
export function pick(o = {}) {
  const z = zoneOf(o), inZ = v => S.words[v.id] || v.z <= z; let pool = o.ids ? o.ids.map(i => WORD[i]).filter(Boolean) : VOCAB.filter(v => (!o.type || v.type === o.type) && inZ(v)); if (!pool.length) pool = VOCAB.filter(inZ); const now = Date.now();
  let act = pool.filter(v => S.words[v.id]); const fresh = pool.filter(v => !S.words[v.id]); const free = act.filter(v => !recent.includes(v.id));
  let due = free.filter(v => need(S.words[v.id], now) >= 1);
  if (fresh.length && !o.noNew) { if (!act.length || calm(o) && (act.length < 3 || due.length < 3 || Math.random() < NEWP)) { const v = fresh1(fresh, z); S.nq = S.q; remember(v, act.length); return v; } }
  if (!act.length && !fresh.length) return pool[0];
  // a slip, or a word met a while ago and still shaky, cannot wait for a move of its own type
  if (!o.ids && Math.random() < .5) { const hot = VOCAB.filter(v => { const e = S.words[v.id]; return e && e.s < 3 && !recent.includes(v.id) && (e.re ? S.q - e.q >= 3 : e.s < 2 && need(e, now) >= 4); }); if (hot.length) { due = hot; act = hot; } }
  // nothing of this kind is ready: any other word that is overdue takes the turn, so no field is forgotten
  if (!o.ids && !due.length) { const all = VOCAB.filter(v => S.words[v.id] && !recent.includes(v.id) && need(S.words[v.id], now) >= 1); if (all.length) { due = all; act = all; } }
  if (!act.length) act = VOCAB.filter(v => S.words[v.id]); if (!act.length) { const v = fresh1(fresh, z); S.nq = S.q; return v; }
  const src = due.length ? due : free.length ? free : act; let best = null, bs = -1e9; for (const v of src) { const e = S.words[v.id]; const s = Math.min(4, need(e, now)) + (e.s === 2 ? 1.5 : 0) + (e.re ? 2 : 0) + (e.r ? 0 : 2) + Math.min(.8, e.w * .15) + (CARTA.has(v.id) ? .4 : 0) - (e.s === 5 ? .8 : 0) + Math.random() * .8; if (s > bs) { bs = s; best = v; } } remember(best, act.length); return best;
}
// a word as a present, after a fight that went well (right = share of right answers in it): from the field of the Eco that was beaten
export function gift(types, right) { if (S.q < 20 || right < .6 || pace() < .35 || shaky() >= weak()) return null; const z = maxZ(), f = VOCAB.filter(v => !S.words[v.id] && v.z <= z), same = f.filter(v => types.includes(v.type)); return f.length ? fresh1(same.length ? same : f, z) : null; }
// ---- the matching game: three half-known words and, when the moment is right, one the player has never seen. Everything else
// matched, only one meaning is left for it: that is how children guess new words. null when there is not enough to play with.
export const PAIRP = .45, BURSTP = .2; // how often a word move becomes the matching game, or (tried first) a burst
// the burst («ráfaga»): three words that are ready to be recalled, typed one after another. null when fewer than three are.
export function pickBurst(o = {}) {
  if (o.ids && o.ids.length < 8 || knownCount() < 15) return null; const now = Date.now(), c = (o.ids ? o.ids.map(i => WORD[i]).filter(Boolean) : VOCAB).filter(v => { const e = S.words[v.id]; return e && !e.re && e.s >= 2 && v.es.length > 2 && v.es.length < 11 && !v.es.includes(' ') && !recent.includes(v.id) && need(e, now) >= (e.s < 3 ? .8 : .6); }).map(v => [Math.min(3, need(S.words[v.id], now)) + (v.type === o.type ? .8 : 0) + Math.random(), v]).sort((a, b) => b[0] - a[0]);
  const out = []; for (const [, v] of c) { if (out.some(x => clash(x, v) || near(x, v))) continue; out.push(v); if (out.length === 3) break; } if (out.length < 3) return null; for (const v of out) remember(v, 99); return out;
}
export function pickPairs(o = {}) {
  const now = Date.now(), z = zoneOf(o); const c = (o.ids ? o.ids.map(i => WORD[i]).filter(Boolean) : VOCAB).filter(v => { const e = S.words[v.id]; return e && (e.s < 2 || e.s === 2 && Math.random() < .9 - z * .12) && !recent.includes(v.id) && need(e, now) >= .8; }).map(v => [Math.min(4, need(S.words[v.id], now)) + (S.words[v.id].s < 2 ? 3 : 0) + (S.words[v.id].re ? 2 : 0) + (S.words[v.id].r ? 0 : 2) + (v.type === o.type ? .6 : 0) + Math.random(), v]).sort((a, b) => b[0] - a[0]);
  const out = [], fits = v => !out.some(x => near(x, v) || clash(x, v)); const nw = calm(o) && !o.ids; for (const [, v] of c) { if (!fits(v)) continue; out.push(v); if (out.length === (nw ? 3 : 4)) break; } if (out.length < 3) return null; let fresh = null;
  if (nw) { let f = VOCAB.filter(v => !S.words[v.id] && v.z <= z && fits(v)); const same = f.filter(v => v.type === o.type); if (same.length) f = same; fresh = fresh1(f, z); if (fresh) { out.push(fresh); S.nq = S.q + out.length; } } for (const v of out) remember(v, 99); return { words: out, fresh };
}
// which way round it is played: read Spanish → meaning (pair), meaning → Spanish (pair-es), or only hear the Spanish (pair-ear)
export function pairMode({ words, fresh }, voice) { if (words.some(v => v !== fresh && stage(v.id) < 1)) return 'pair'; return roll([['pair', 3], ['pair-es', 4], ['pair-ear', voice && !fresh ? 4 : 0]]); }
// ---- how to ask it. Recognise → recall → in context → produce. env: {voice, keys}. kind: palabra | oido
const roll = t => { let r = Math.random() * t.reduce((a, q) => a + q[1], 0); for (const [m, k] of t) if ((r -= k) < 0) return m; return t[0][0]; };
export function mode(v, kind = 'palabra', env = {}) {
  const s = stage(v.id), first = !S.words[v.id]?.r, keys = env.keys !== false; const cz = blank(v) ? 1 : 0, spell = strip(v.es).length > 2 && keys ? 1 : 0;
  if (kind === 'oido' && env.voice) return first || s < 2 ? 'aud-en' : s === 2 ? roll([['aud-es', 5], ['aud-en', 1], ['aud-ex', 2], ['aud-type', 2 * mix(.5, 1.3) * spell]]) : roll([['aud-es', 2], ['aud-ex', 3], ['aud-type', 5 * spell]]);
  if (first || s === 0) return 'es-en'; const p = mix(.6, 1.2); if (s === 1) return roll([['en-es', 5], ['es-en', 3], ['letters', 2 * spell]]);
  if (s === 2) return roll([['en-es', 2], ['cloze', 2 * cz], ['letters', 4 * spell], ['cloze-type', 2 * p * cz * spell], ['type', (.8 + (maxZ() - 1) * .6) * p * spell]]);
  return s === 3 ? roll([['en-es', 1], ['cloze', cz], ['letters', 2 * spell], ['cloze-type', 3 * p * cz * spell], ['type', 4 * p * spell]]) : roll([['en-es', .6], ['letters', .6 * spell], ['cloze-type', 3 * cz * spell], ['type', 5 * spell]]);
}
// the example sentence with the word cut out (every time it appears); null when it is not there in exactly this form
const bare = s => s.toLowerCase().replace(/[^\p{L}]/gu, '');
export function blank(v) { if (v.es.includes(' ')) return null; let n = 0; const t = v.ex.split(/(\s+)/).map(q => bare(q) === v.es.toLowerCase() ? (n++, q.replace(/\p{L}+/u, '____')) : q).join(''); return n ? { t } : null; }
// ---- wrong options. Two words that share any meaning never meet, so there is always exactly one right answer.
const snd = v => v._s ||= sound(v.es), bes = v => v._e ||= strip(v.es), ben = v => v._n ||= strip(v.en); const glossOf = v => v._g ||= new Set([v.en, v.es, ...(v.alt || [])].map(strip));
export const clash = (a, b) => { if (snd(a) === snd(b)) return true; const G = glossOf(a); for (const g of glossOf(b)) if (G.has(g)) return true; return false; };
const inText = (v, T) => (v._g2 ||= [v.en, ...(v.alt || [])].map(g => strip(g.replace(/\([^)]*\)/g, '')).replace(/^to /, '')).filter(Boolean).map(g => ` ${g} `)).some(g => T.includes(g)); const flat = s => ` ${strip(s)} `;
// f 'en'|'es' = language of the options. ctx = English sentence shown with the question: words it mentions are no fair trap.
export function distract(v, n, f = 'en', { ctx, s = stage(v.id) } = {}) {
  const key = f === 'en' ? ben : bes, a = bes(v), T = ctx && flat(ctx); const look = x => { let k = Math.random() * 1.5; if (x.pos === v.pos) k += 3; if (x.type === v.type) k += 1; if (S.words[x.id]) k += 1.5; if (x.z <= maxZ() + 1) k += 1; const c = near(v, x); if (s < 2) { if (c) k -= 6; } else { if (c && S.words[x.id]) k += s >= 3 ? 3 : 1.5; if (f === 'es') { const b = bes(x); if (a[0] === b[0]) k += .7; if (a.slice(-2) === b.slice(-2)) k += .7; if (Math.abs(a.length - b.length) < 2) k += .4; } } return k; };
  const c = VOCAB.filter(x => x !== v && !clash(x, v) && !(T && inText(x, T))).map(x => [look(x), x]).sort((p, q) => q[0] - p[0]); const out = []; for (const [, x] of c) { if (out.some(y => key(y) === key(x))) continue; out.push(x); if (out.length >= n) break; } return out;
}
// other example sentences of about the same length, for "what did you hear?"
export function distractEx(v, n) { const c = VOCAB.filter(x => x !== v && !clash(x, v) && strip(x.exEn) !== strip(v.exEn) && !inText(v, flat(x.exEn))).map(x => [(S.words[x.id] ? 2 : 0) + (x.type === v.type ? 1 : 0) - Math.abs(x.exEn.length - v.exEn.length) * .15 + Math.random() * 2, x]).sort((a, b) => b[0] - a[0]); const out = []; for (const [, x] of c) { if (out.some(y => strip(y.exEn) === strip(x.exEn))) continue; out.push(x); if (out.length >= n) break; } return out; }
// nouns that are right with el AND la: never ask for their gender
export const TWO = new Set(['estudiante', 'turista', 'dentista', 'bebe', 'radio', 'mar', 'azucar']);
// ---- grammar topics
const gkey = (kind, z, it) => kind + z + (it.q || it.s || it.es); const GWAIT = [4, 40, 130, 350];
export function genderWhy(v) { const s = strip(v.es), a = v.art; if (/^(agua|ancla|hambre)$/.test(s)) return `Feminine, but EL before a stressed A- sound.`; if (a === 'la' && /(cion|sion|dad|tad)$/.test(s)) return 'Words in -ción and -dad are always la.'; if (a === 'el' && /ma$/.test(s)) return 'Greek words in -ma are el.'; if (a === 'el' && /a$/.test(s)) return 'A rebel: ends in -a, but it is el.'; if (a === 'la' && /o$/.test(s)) return 'A rebel: ends in -o, but it is la.'; return a === 'la' ? /a$/.test(s) ? 'Most words in -a are la.' : 'No clue in the ending: learn it with its la.' : /o$/.test(s) ? 'Most words in -o are el.' : 'No clue in the ending: learn it with its el.'; }
// the reflex el/la, played with the nouns this player is really learning
function genderItem() { let best = null, bs = -1e9; for (const v of VOCAB) { const e = S.words[v.id]; if (!v.art || !e || !e.r || TWO.has(v.id)) continue; const g = S.gram['gw' + v.id]; const gap = g ? S.q - g.q : 999, n = g?.n || 0; if (g && gap < GWAIT[Math.min(3, g.ok ? n : 0)]) continue; const reg = v.art === 'la' ? /a$/.test(v.es) : /o$/.test(v.es); const s = Math.random() * 2 + (g && !g.ok ? 3 : 0) + (reg ? 0 : .8) + (g ? 0 : 1) + (e.s < 3 ? .5 : 0); if (s > bs) { bs = s; best = v; } } return best && { it: { t: 'genero', q: '___ ' + best.es, a: best.art, b: best.art === 'el' ? 'la' : 'el', en: best.en, why: genderWhy(best), v: best }, k: 'gw' + best.id }; }
export function pickG(kind, o = {}) {
  const z = Math.max(1, Math.min(6, o.zone || S.gzone || S.zone)), T = o.topic && [].concat(o.topic); if (kind === 'guard' && (!T || T.includes('genero')) && Math.random() < (z < 3 ? .4 : .25)) { const g = genderItem(); if (g) return g; }
  let items = []; for (let i = 1; i <= z; i++) for (const it of GRAMMAR[i][kind]) if (!T || T.includes(it.t)) items.push([it, i, gkey(kind, i, it)]); if (!items.length && T) for (let i = 1; i <= 6; i++) for (const it of GRAMMAR[i][kind]) if (T.includes(it.t)) items.push([it, i, gkey(kind, i, it)]); if (!items.length) return pickG(kind, { ...o, topic: null });
  let best = null, bs = -1e9; for (const [it, i, k] of items) { const e = S.gram[k], top = S.topics[it.t]; let s = Math.random() * 1.6 + (i === z ? 1 : i === z - 1 ? .5 : .15); if (!top) s += .5; else { if (top.a > 3) s += (1 - top.r / top.a) * 1.3; if (top.a < 6) s += .6; } if (!e) s += .7; else { const gap = S.q - e.q, wait = GWAIT[Math.min(3, e.ok ? e.n || 1 : 0)]; s += gap < wait ? -6 + gap / wait : e.ok ? .6 : 2.2; } if (s > bs) { bs = s; best = { it, k }; } } return best;
}
export function gradeG(p, ok) { S.q++; S.stats.asked++; if (ok) S.stats.right++; const o = S.gram[p.k]; S.gram[p.k] = { q: S.q, ok: ok ? 1 : 0, n: ok ? (o?.n || 0) + 1 : 0 }; const t = S.topics[p.it.t] ||= { a: 0, r: 0 }; t.a++; if (ok) t.r++; if (t.a > 30) { t.a *= .7; t.r *= .7; } bumpDay(); if (ok && p.it.es) credit(p.it.es); }
export const topicSkill = id => { const t = S.topics[id]; return t && t.a >= 6 ? t.r / t.a : 0; };
// what a wrong form would have meant: «eres» = tú. Shown next to the right one after a mistake.
const NOFORM = new Set('tenes podo puedemos dorme sabo pono salo salge llove jugas hages haco empeza juegamos dizes deces peden sento quieremos tienemos buscé comaba hablía contía ía vía sababa brillía deciaba hablías tenimos abriaron podió dició hací daron dí subemos vo decí limons pans pezes sillaes flors limónes tomats tomatas pezs dulcos dulcas verda azulas verdos verdas grandos grandas'.split(' ')); const PAST1 = new Set('fui hice dije tuve pude supe vi oí'.split(' ')), PAST3 = new Set('fue hizo dijo tuvo pudo supo'.split(' ')), VERBS = new Set('ser querer ser_estar presente irregulares reflexivos ir_a tener_que imperativo preterito imperfecto pret_imp gustar'.split(' '));
const SMALL = { me: 'me, myself (yo)', te: 'you, yourself (tú)', se: 'himself, herself, themselves', nos: 'us, ourselves', su: 'his, her, their', mi: 'my', tu: 'your', 'tú': 'you', yo: 'I', el: 'masculine, one', la: 'feminine, one', los: 'masculine, several', las: 'feminine, several', un: 'a (masculine)', una: 'a (feminine)', unos: 'some (masculine)', unas: 'some (feminine)' };
export function describe(w, topic) {
  const f = w.toLowerCase(); if (NOFORM.has(f)) return 'this form does not exist'; if (/[aei]stes$/.test(f)) return 'no -s here: -aste, -iste'; if (SMALL[f]) return SMALL[f]; if (!VERBS.has(topic) || f.includes(' ') || /^(hay|recto|izquierd[oa]|derech[oa]|nosotros|ti|sí|él|di|en|con|por|para|que|a|de|gusto|clase|té|lo|mí)$/.test(f)) return ''; if (/ando$|iendo$/.test(f)) return '-ing form'; if (/[aeií]r(me|se)?$/.test(f) && f.length > 1) return 'infinitive: to …';
  const P = f === 'soy' || f === 'estoy' || f === 'voy' || f === 'sé' ? ['yo', 'now'] : f === 'eres' ? ['tú', 'now'] : f === 'es' ? ['él, ella, usted', 'now'] : /^(era|iba)|(aba|ía)(s|n|mos)?$|ábamos$|^(éra|íba)mos$/.test(f) ? [/mos$/.test(f) ? 'nosotros' : /n$/.test(f) ? 'ellos' : /s$/.test(f) ? 'tú' : 'yo, él, ella', 'used to / was …ing'] : PAST1.has(f) || /[éí]$/.test(f) ? ['yo', 'past, done'] : PAST3.has(f) || /ó$/.test(f) ? ['él, ella, usted', 'past, done'] : /ste$/.test(f) ? ['tú', 'past, done'] : /ron$/.test(f) ? ['ellos', 'past, done'] : /mos$/.test(f) ? ['nosotros', ''] : /n$/.test(f) ? ['ellos, ustedes', 'now'] : /[aeá]s$/.test(f) ? ['tú', 'now'] : /o$/.test(f) ? ['yo', 'now'] : /[aeá]$/.test(f) ? ['él, ella, usted', 'now'] : null; if (!P) return ''; return /^(imperativo|preterito|imperfecto|pret_imp)$/.test(topic) && P[1] ? `${P[0]} (${P[1]})` : P[0];
}
// ---- level: words mastered + grammar, floored by story progress
// Words ticked off by "I speak a little" already count through startLvl; only what grows afterwards adds points.
export const points = () => { let p = 0; for (const k in S.words) { const e = S.words[k]; p += S.startLvl && !e.n0 ? Math.max(0, e.s - 2) : e.s; } for (const k in S.topics) p += Math.min(10, S.topics[k].r) * .8; return Math.floor(p); };
export const need4 = l => Math.round(111 * (l - 1) + .25 * (l - 1) * (l - 1)); // points for level l
export function levelFor(p) { let l = 1; while (l < 30 && p >= need4(l + 1)) l++; return l; }
export function level() { const l = Math.max(levelFor(points()), S.floor || 1); return Math.min(30, l + (S.startLvl || 0)); }
export function progress() { const p = points(), l = levelFor(p); return Math.max(0, Math.min(1, (p - need4(l)) / (need4(l + 1) - need4(l)))); }
// honest estimate from words really known (A1 ≈ 500 words, A2 ≈ 1000): this game ends in early A2
export const CEFR = () => { const k = knownCount(); return k < 120 ? 'pre-A1' : k < 420 ? 'A1' : k < 620 ? 'A1+' : 'A2'; };
// ---- daily streak
const day = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
function bumpDay() { const t = day(); if (S.day.d !== t) { const y = new Date(); y.setDate(y.getDate() - 1); S.day.streak = S.day.d === day(y) ? S.day.streak + 1 : 1; S.day.d = t; S.day.n = 0; S.day.claimed = false; } S.day.n++; }
export const goldCount = () => Object.values(S.words).filter(e => e.s >= 5).length; export const knownCount = () => Object.values(S.words).filter(e => e.s >= 2).length; export const seenCount = () => Object.keys(S.words).length;
// ---- typed answers → 'ok' | 'syn' (another right word) | 'accent' | 'close' (one slip) | 'gender' | null
// Spanish synonyms and regional words listed in `alt` (the rest of `alt` is English and must not count)
const ES_ALT = new Set('valija refrigerador heladera tele pollera cuarto dormitorio ropero closet butaca marido piso tejado cobija frazada sortija tapete tapado andar aca alla ahi alli regresar volver detenerse caerse doblar carro auto colectivo camion boleto pasaje manejar huir escaparse jamas ordenador pizarron farol luego acabar comenzar aun vos lindo enfadado feliz contento hallar ocultar acordarse callarse olvidarse disculpe encantado letrero comprender contestar reirse celular movil parlante bocina charlar platicar castellano jitomate patata elote choclo morron plata cuenco zumo banano guineo mesero mozo torta tarta oliva prender alberca pileta regadera canilla mama papa tomar conversar cubeta balde balon neblina jaiba banador catarata yerba pasto bicho hongo coneja osa loba puerco chancho finca rancho chacra sembrar mona chango lora papagayo zancudo rabo culebra vibora alacran lagartija nopal colegio cerca basurero asno cabello rostro lanzar saludable colonia pildora cerro loma tecolote adelante atras adentro afuera bici derecho destino zapallo helar conductor cometa barca crema bloqueador muchacha muchacho'.split(' '));
const ES = {}; for (const v of VOCAB) (ES[strip(v.es)] ||= []).push(v);
export const byEs = s => { const n = s.toLowerCase().normalize('NFC').trim().replace(/^(el|la|los|las|un|una) /, ''); const l = ES[strip(n)]; return l && (l.find(v => v.es === n) || l[0]); };
export function checkTyped(inp, v) {
  const n = s => s.toLowerCase().normalize('NFC').replace(/[¡!¿?.,]/g, '').replace(/\s+/g, ' ').trim(), a = n(inp), b = a.replace(/^(el|la|los|las|un|una) /, ''), x = strip(b), y = strip(v.es); if (!x) return null;
  if (v.art && a !== b && a !== v.es) { const g = a.split(' ')[0]; if (!(g === v.art || g === 'un' && v.art === 'el' || g === 'una' && v.art === 'la' || TWO.has(v.id) && /^(el|la|un|una)$/.test(g))) return x === y ? 'gender' : null; }
  if (b === v.es || a === v.es) return 'ok'; if (x === y) return (ES[x] || []).some(o => o !== v && o.es === b) ? null : 'accent'; // sonar is not soñar
  const alt = v._a ||= (v.alt || []).map(strip); if (alt.includes(x) && (ES[x] ? v.alt.includes(b) && !(GROUP[v.id] && /^(saber|conocer)$/.test(v.id)) : ES_ALT.has(x)) || (ES[x] || []).some(o => o.pos === v.pos && strip(o.en) === strip(v.en))) return 'syn';
  if (ES[x] || x === strip(v.en) || alt.includes(x)) return null; // one letter away, but another word (puerta, puerto) or plain English (plate, plato)
  return y.length >= 5 && lev(x, y) === 1 ? 'close' : null;
}
function lev(a, b) { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; }
