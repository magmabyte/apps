// Grammar examiner: node tools/check-grammar.mjs [-v]   exit 1 on any error.
// Structure and length, plus the ways an item can secretly have TWO right answers in the real UI:
//  · the guard panel does not show the English, so a guard must be decidable from the Spanish alone
//  · the sentence builder accepts only `es`, so no chunk may float (por favor, vocatives, "a y b") and no decoy may unlock the usted reading
import fs from 'node:fs';
import FONTS from '../src/core/fontdata.js'; import { GRAMMAR, TOPICS } from '../src/data/grammar/index.js'; import { VOCAB } from '../src/data/vocab/index.js';
const verbose = process.argv.includes('-v'), errs = []; let zone = 0, total = 0;
const E = (m, it) => errs.push(`z${zone} ${m}: ${typeof it === 'string' ? it : JSON.stringify(it)}`);
const F = FONTS.main, width = s => { let w = 0; for (const c of s) { const r = F.g[c]; w += r ? Math.max(...r.slice(1).map(q => q.length)) + 1 : F.sp; } return Math.max(0, w - 1); };
const norm = s => s.toLowerCase().replace(/[¡!¿?.,;:«»"…—]/g, '').replace(/\s+/g, ' ').trim(), toks = s => norm(s).split(' '), bag = s => toks(s).sort().join(' ');
const MIN = { guard: 45, cloze: 30, frases: 24 };
const gender = {}; for (const v of VOCAB) if (v.art) (gender[v.es] ||= new Set()).add(v.art);

// tú forms and the usted form that would be just as right for an English "you"
const USTED = { eres: 'es', hiciste: 'hizo', fuiste: 'fue', dijiste: 'dijo', tuviste: 'tuvo', pudiste: 'pudo', tu: 'su' };
const ustedOf = w => USTED[w] || (/[aeiouáéí]s$/.test(w) ? w.slice(0, -1) : /aste$/.test(w) ? w.replace(/aste$/, 'ó') : /iste$/.test(w) ? w.replace(/iste$/, 'ió') : null);
const NAMES = ['nico', 'rosa', 'lupe', 'inti', 'celia', 'astor', 'alma', 'vega', 'mateo', 'abuela', 'amigo', 'señora', 'señor', 'gracias'];
// what the tile layout of game/challenge.js does (two rows fit in the panel)
const rows = words => { let x = 12, n = 1; for (const w of words) { const k = width(w) + 12; if (x + k > 308) { x = 12; n++; } x += k + 4; } return n; };
// guards whose two options are both grammatical on their own: they need a word that decides (now, yesterday, a subject…)
const PAIRS = [['soy', 'estoy'], ['eres', 'estás'], ['es', 'está'], ['son', 'están'], ['somos', 'estamos'], ['por', 'para']];
const tense = w => /(aba|abas|aban|ábamos|ía|ías|ían|íamos)$|^(era|eran|iba|iban|íbamos)$/.test(w) ? 'imp' : /(é|ó|í|aste|iste|aron|ieron)$|^(fui|fue|hizo|vi|tuve|supe)$/.test(w) ? 'pret' : '';

for (const [id, t] of Object.entries(TOPICS)) { zone = t.zone; if (!t.title || !t.titleEn || !t.short) E('topic incomplete', id); if (t.short?.length > 60) E('short > 60', id); if (!t.page?.length || t.page.length > 12) E('page needs 1-12 lines', id); for (const l of t.page || []) if (l.length > 46) E(`page line ${l.length}`, l); }
if (Object.keys(GRAMMAR).join() !== '1,2,3,4,5,6') E('GRAMMAR must hold zones 1-6', '');
const per = {};
for (const z in GRAMMAR) { zone = +z; const g = GRAMMAR[z];
  for (const id in g.topics) if (TOPICS[id]?.zone !== zone) E('topic id used in two zones', id);
  const chars = (o, it) => { for (const v of o.flat()) if (typeof v === 'string') for (const c of v) if (c !== ' ' && !F.g[c]) E(`glyph "${c}" missing in font`, it); };
  for (const id in g.topics) chars([g.topics[id].title, g.topics[id].titleEn, g.topics[id].short, g.topics[id].page], id);
  for (const kind in MIN) { const list = g[kind]; if (list.length < MIN[kind]) E(`only ${list.length} ${kind}`, '');
    const seen = new Set();
    for (const it of list) { total++; const T = TOPICS[it.t]; if (!T) { E('unknown topic', it); continue; } if (T.zone > zone) E('topic from a later zone', it); ((per[it.t] ||= {})[kind] ||= []).push(it);
      const key = norm(it.q || it.s || it.es); if (seen.has(key)) E('duplicate (shared SRS key)', it); seen.add(key);
      chars(Object.values(it), it); if (!it.en || it.en.length > 50) E(`en ${it.en?.length}`, it);
      for (const v of Object.values(it).flat()) if (typeof v === 'string' && (v !== v.trim() || / {2}/.test(v))) E('stray space', it);
      const text = it.q || it.s || it.es; if (/\?/.test(text) !== /¿/.test(text) || /!/.test(text) !== /¡/.test(text)) E('unpaired ¿? or ¡!', it);
      if (kind !== 'frases') {
        if (text.split('___').length !== 2) E('needs exactly one ___', it); if (!it.why || it.why.length > 60) E(`why ${it.why?.length}`, it);
        const wrong = kind === 'guard' ? [it.b] : it.o; const start = /^(¿|¡|—)*___/.test(text);
        for (const w of [it.a, ...wrong]) { if (!w) { E('empty option', it); continue; } const cap = /^\p{Lu}/u.test(w); if (/[.!?…]\s*[¿¡]*___/.test(text) ? !cap : start ? cap !== /^\p{Lu}/u.test(it.a) : cap) E('capital letter gives it away', it); }
        if (new Set([it.a, ...wrong].map(w => w?.toLowerCase())).size !== wrong.length + 1) E('options repeat', it);
      }
      if (kind === 'guard') {
        if (width(it.q) > 205) E(`q is ${width(it.q)}px, panel holds 205`, it); for (const w of [it.a, it.b]) if (width(w) > 80) E(`option ${width(w)}px`, it);
        const m = it.q.match(/^___ ([a-záéíóúñü]+)$/), G = m && gender[m[1]]; if (G && ['el', 'la', 'un', 'una'].includes(it.a)) { const ok = it.a === 'el' || it.a === 'un' ? 'el' : 'la'; if (!G.has(ok)) E(`vocabulary says ${[...G]}`, it); if (G.size > 1) E('noun has both genders', it); }
        const a = it.a.toLowerCase(), b = it.b.toLowerCase(), n = toks(it.q.replace('___', '')).filter(Boolean).length;
        if (PAIRS.some(p => p.includes(a) && p.includes(b)) && n < 1) E('no context: both fit', it);
        if (tense(a) && tense(b) && tense(a) !== tense(b) && n < 2) E('two pasts without a word that decides', it);
        if (/^(me|te|se|nos)$/.test(a) && /^(me|te|le|lo|la|nos|os|les)$/.test(b) && !/^(yo|tú|él|ella|nosotros|ellos|a|hoy|no)\b/i.test(norm(it.q)) && !/sentar/.test(it.q)) E('pronoun guard without a subject', it);
      }
      if (kind === 'cloze') { if (it.o?.length !== 3) E('needs 3 wrong options', it); if (it.s.length > 42) E(`s ${it.s.length}`, it); for (const w of [it.a, ...it.o]) if (width(w) > 132) E(`option ${width(w)}px`, it); }
      if (kind === 'frases') { const w = toks(it.es), x = it.x || [];
        if (w.length < 3 || w.length > 8) E(`${w.length} words`, it); if (it.es.length > 44) E(`es ${it.es.length}`, it);
        if (x.length !== 2 || x[0] === x[1]) E('needs 2 decoys', it); for (const d of x) if (d.includes(' ') || w.includes(norm(d))) E(`decoy "${d}"`, it);
        if (rows([...w, ...x]) > 2) E('tiles need more than two rows', it);
        if (/\byou(r)?\b/i.test(it.en)) for (const d of x) if (w.some(q => ustedOf(q) === d) && !w.includes('tú')) E(`decoy "${d}" gives a correct usted sentence`, it);
        if (w.includes('buen') && x.includes('bueno') || w.includes('gran') && x.includes('grande')) E('adjective decoy also fits after the noun', it);
        if (/por favor/i.test(it.es)) E('"por favor" can go first or last', it);
        const parts = it.es.split(','); if (parts.length > 1 && parts.some(p => NAMES.includes(norm(p)))) E('vocative or thanks can float', it);
        if (/^(no )?es (el|la) \S+ de \S+$/.test(norm(it.es))) E('"es la casa de X" = "la casa es de X"', it);
        if (/^est[ea]s? (es|son) (mi|tu|su|el|la)s? /.test(norm(it.es))) E('copula reads both ways', it);
        if (/(^| )(un|una|dos|tres) \S+ [yo] (un|una|dos|tres) \S+$/.test(norm(it.es))) E('list can be swapped', it);
        for (const a of it.alt || []) if (bag(a) !== bag(it.es) || norm(a) === norm(it.es)) E(`alt is not a reordering: ${a}`, it); } } }
  if (verbose) console.log(`z${z}  guard ${g.guard.length}  cloze ${g.cloze.length}  frases ${g.frases.length}`);
}
zone = 0; for (const id in TOPICS) for (const k in MIN) if ((per[id]?.[k]?.length || 0) < 6) E(`topic has only ${per[id]?.[k]?.length || 0} ${k} (quizzes would repeat)`, id);
// every topic a map asks for must exist
const dir = new URL('../src/data/maps/', import.meta.url); if (fs.existsSync(dir)) for (const f of fs.readdirSync(dir)) if (f.endsWith('.js')) { const src = fs.readFileSync(new URL(f, dir), 'utf8'); for (const m of src.matchAll(/lesson\((['"`])([a-z_]+)\1\)|\btopic:\s*(['"`])([a-z_]+)\3|\btopic:\s*\[([^\]]*)\]/g)) for (const id of m[5] ? [...m[5].matchAll(/['"`]([a-z_]+)['"`]/g)].map(q => q[1]) : [m[2] || m[4]]) if (!TOPICS[id]) E(`${f} uses unknown topic`, id); }
errs.forEach(e => console.log('ERROR', e)); console.log(errs.length ? `${errs.length} errors in ${total} items` : `OK, ${total} items, ${Object.keys(TOPICS).length} topics`); process.exit(errs.length ? 1 : 0);
