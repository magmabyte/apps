// Validates src/data/vocab/*.js and everything that points into it. Usage: node tools/check-vocab.mjs [--gloss]
import fs from 'node:fs';
import { VOCAB, WORD } from '../src/data/vocab/index.js'; import { ECOS } from '../src/data/ecos.js'; import { CARTA_IDS } from '../src/data/carta.js'; import { MOVES } from '../src/data/moves.js';
import { OBJECTS_OUT } from '../src/data/art/objects_out.js'; import { OBJECTS_IN } from '../src/data/art/objects_in.js'; import { strip } from '../src/core/srs.js';
const errs = [], err = (id, m) => errs.push(`${id}: ${m}`);
const POS = ['n', 'v', 'adj', 'adv', 'phr', 'num'], TYPES = ['hogar', 'fuego', 'agua', 'planta', 'tierra', 'aire', 'luz', 'sombra', 'ritmo'];
const LETTER = 'querido estudiante hoy llegar casa con maleta mucho pregunta hace ano yo tambien isla hablar espanol tener miedo nino ensenar primero palabra luz despues aprender otro mas mil error cada ser puerta ahora este hogar escuchar preguntar silencio dia entender carta ya extranjero familia querer'.split(' ');
// Diminutives, augmentatives and pejoratives teach morphology, not a headword.
const DERIVED = new Set('llamita gotita hojita gatito gatazo pajarito pajarraco piedrita burrito panecillo pececito tortuguita nubarron florecita perrito aranita ojazo papelon estrellita'.split(' '));
// Nouns whose gender does not follow the usual ending; keeps a typo in `art` from slipping through.
const FEM = new Set('noche leche carne sal sed miel cicatriz luz nieve red calle nube fuente llave pared piel sangre torre flor raiz nariz mujer gente voz frase vez mano radio tarde serpiente madre fiebre foto ene'.split(' '));
const MASC = new Set('dia mapa sofa problema idioma poema fantasma clima turista dentista agua ancla hambre paraguas estudiante'.split(' '));
// Forms of a headword that a regular stem comparison cannot find in its example.
const IRR = { ir: ['voy', 'vas', 'va', 'vamos', 'van'], ser: ['soy', 'eres', 'es', 'somos', 'son'], tener: ['tengo', 'tienes'], estar: ['estoy', 'estamos'], decir: ['dice'], nevar: ['nieva'], volver: ['vuelvo'], querer: ['quiero'], venir: ['vienes'], pensar: ['pienso'], reir: ['rien'], jugar: ['juegan'], poder: ['puedo'], saber: ['se'], dar: ['das'], hacer: ['haces'], morder: ['muerde'], hervir: ['hierve'], dormir: ['duerme'], encontrar: ['encuentro'], sentir: ['siento'], entender: ['entiendo'], seguir: ['sigue'], regar: ['riego'], doler: ['duelen'], volar: ['vuelan'], recordar: ['recuerda'] };
const FILES = Object.fromEntries(await Promise.all(TYPES.map(async t => [t, (await import(`../src/data/vocab/${t}.js`)).default])));
const seen = {}, es = {}, en = {};
if (VOCAB.length !== Object.values(FILES).flat().length) err('index', 'lost entries');
for (const [type, list] of Object.entries(FILES)) { let z = 0; for (const v of list) { const id = `${type}.${v.id}`;
  if (seen[v.id]) err(id, `id already in ${seen[v.id]}`); seen[v.id] = type;
  if (es[v.es]) err(id, `«${v.es}» already in ${es[v.es]}`); es[v.es] = id;
  const g = strip(v.en); if (en[g]) err(id, `gloss "${v.en}" already used by ${en[g]}`); en[g] = id;
  if (WORD[v.id]?.type !== type && seen[v.id] === type) err(id, 'WORD has the wrong type');
  if (!/^[a-z][a-z_]*$/.test(v.id)) err(id, 'id is not an ascii slug');
  if (!/^[a-záéíóúüñ]+( [a-záéíóúüñ]+)*$/.test(v.es)) err(id, `bad spelling chars in «${v.es}»`);
  if (/^(el|la) /.test(v.es)) err(id, 'article belongs in art');
  if (!POS.includes(v.pos)) err(id, `pos ${v.pos}`);
  if (v.pos === 'n' ? !['el', 'la'].includes(v.art) : v.art !== null) err(id, `art ${v.art} for pos ${v.pos}`);
  if (v.pos === 'n') { const head = v.es.split(' ')[0], k = strip(head); const want = MASC.has(k) ? 'el' : FEM.has(k) || /a$|(ci|si|saci)on$|dad$|tad$/.test(k) ? 'la' : 'el'; if (v.art !== want) err(id, `gender: ${v.art} ${v.es}?`); }
  if (v.pos === 'v') { if (!/([aeií]r)(se)?$/.test(v.es)) err(id, 'verb is not an infinitive'); if (!/^(to |can;)/.test(v.en)) err(id, 'verb gloss needs "to"'); }
  if (!(Number.isInteger(v.z) && v.z >= 1 && v.z <= 6)) err(id, `zone ${v.z}`); if (v.z < z) err(id, 'zones out of order'); z = v.z;
  if (!v.en || v.en.length > 18) err(id, `gloss length ${v.en?.length}`);
  if (!v.note) err(id, 'no note'); else if (v.note.length > 70) err(id, `note ${v.note.length} chars`);
  if (v.alt && (!Array.isArray(v.alt) || new Set(v.alt).size !== v.alt.length || v.alt.includes(v.en))) err(id, 'alt repeats itself');
  if (!v.ex || !v.exEn) { err(id, 'no example'); continue; }
  if (v.ex.split(/\s+/).length > 8) err(id, 'example over 8 words');
  for (const s of [v.ex, v.exEn]) { if (!/[.!?]["»]?$/.test(s)) err(id, `no final punctuation: ${s}`); if (/ {2}|^\s|\s$| [.,!?]/.test(s)) err(id, `spacing: ${s}`); }
  const n = c => v.ex.split(c).length - 1; if (n('¿') !== n('?') || n('¡') !== n('!')) err(id, `unpaired ¿? or ¡!: ${v.ex}`);
  if (/[¿¡]/.test(v.exEn)) err(id, 'Spanish punctuation in English');
  const toks = strip(v.ex).split(' '), head = strip(v.es).replace(/se$/, ''), stem = v.pos === 'v' ? head.slice(0, -2) : v.pos === 'n' || v.pos === 'adj' ? head.replace(/[aeoz]$/, '') : head;
  const ok = head.includes(' ') ? strip(v.ex).includes(head) : toks.some(t => t === head || (v.pos !== 'adv' && stem.length > 1 && t.startsWith(stem.slice(0, Math.max(3, stem.length - 1))) ) || IRR[v.id]?.includes(t));
  if (!ok) err(id, `example does not show the word: ${v.ex}`);
} }
// ---- one right answer: if two words can carry the same English, the distractor rule in srs.distract must separate them
const glosses = v => new Set([v.en, ...v.alt].map(strip));
const barred = (v, x, f) => { const key = q => strip(f === 'en' ? q.en : q.es), bad = new Set([key(v), ...v.alt.map(strip)]); return bad.has(key(x)) || x.alt.some(a => bad.has(strip(a))); };
let near = 0; for (const v of VOCAB) for (const x of VOCAB) { if (v === x) continue; const G = glosses(v); if ([...glosses(x)].some(g => G.has(g)) ) { near++; for (const f of ['en', 'es']) if (!barred(v, x, f)) err(`${v.type}.${v.id}`, `ambiguous with ${x.id} (${f})`); if (process.argv.includes('--gloss') && v.id < x.id) console.log(`${v.es} ~ ${x.es}`); } }
// ---- references into the vocabulary
for (const id of new Set([...LETTER, ...CARTA_IDS])) if (!WORD[id]) err('carta', `missing word ${id}`);
if (WORD.ano?.es !== 'año' || WORD.nino?.es !== 'niño') err('carta', 'año / niño');
for (const [f, O] of [['objects_out', OBJECTS_OUT], ['objects_in', OBJECTS_IN]]) for (const [k, o] of Object.entries(O)) if (o.word && !WORD[o.word]) err(f, `${k} → missing word ${o.word}`);
for (const id of DERIVED) if (!ECOS[id]) err('check', `DERIVED lists unknown eco ${id}`);
for (const e of Object.values(ECOS)) { const v = WORD[e.id]; if (!v) { if (!DERIVED.has(e.id)) err('ecos', `${e.id} has no word`); } else if (v.art !== e.art || v.es !== e.name.toLowerCase()) err('ecos', `${e.art} ${e.name} ≠ ${v.art} ${v.es}`); }
for (const m of Object.values(MOVES)) if (!es[m.es]) err('moves', `${m.es} is not taught`);
const Mdir = new URL('../src/data/maps/', import.meta.url); for (const f of fs.readdirSync(Mdir)) { const s = fs.readFileSync(new URL(f, Mdir), 'utf8'); for (const m of s.matchAll(/\.teach\(([^)]*)\)|\b(?:ids|items|pool):\s*\[((?:\s*'[^']*',?)*)\s*\]/g)) for (const q of (m[1] || m[2] || '').matchAll(/'([^']+)'/g)) if (!WORD[q[1]]) err('maps/' + f, `missing word ${q[1]}`); }
console.log(`${VOCAB.length} words; per zone (1-6):`); for (const t of TYPES) console.log(`  ${t.padEnd(7)} ${[1, 2, 3, 4, 5, 6].map(z => String(FILES[t].filter(v => v.z === z).length).padStart(3)).join('')}`);
console.log(`${near / 2} near-synonym pairs, all kept apart in quizzes unless listed below`);
if (errs.length) { console.error(errs.join('\n')); console.error(`\n${errs.length} problems`); process.exit(1); } console.log('vocab OK');
