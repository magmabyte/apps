// Grammar validator: node tools/grammar.mjs [-v]   (exit 1 on any error)
import { existsSync } from 'node:fs';
import FONTS from '../src/data/../core/fontdata.js';
const glyphs = new Set(Object.keys(FONTS.main.g)); glyphs.add(' ');
const verbose = process.argv.includes('-v'), errs = [], warns = [];
const MIN = { guard: 45, cloze: 30, frases: 24 }, MAX = { q: 16, opt: 12, why: 60, s: 42, en: 50, fr: 44, page: 46, short: 60 };
const norm = s => s.toLowerCase().replace(/[¡!¿?.,;:«»"…—]/g, '').replace(/\s+/g, ' ').trim(), toks = s => norm(s).split(' ');
const gender = {}; // cross-check el/la items with the vocabulary and the Ecos, when present
for (const t of ['fuego', 'agua', 'planta', 'tierra', 'aire', 'luz', 'sombra', 'hogar', 'ritmo']) { const p = new URL(`../src/data/vocab/${t}.js`, import.meta.url); if (existsSync(p)) for (const v of (await import(p)).default) if (v.art) gender[v.es] = v.art; }
const known = new Set(), keys = { guard: new Set(), cloze: new Set(), frases: new Set() }; let tot = 0;
for (let z = 1; z <= 6; z++) {
  const g = (await import(`../src/data/grammar/z${z}.js`)).default, E = (m, it) => errs.push(`z${z} ${m}: ${JSON.stringify(it)}`);
  const chars = (s, it) => { for (const c of s) if (!glyphs.has(c)) E(`glyph "${c}" missing`, it); };
  for (const [id, t] of Object.entries(g.topics)) { known.add(id); if (!t.title || !t.titleEn) E('topic title', id); if (t.short.length > MAX.short) E('short too long', t.short); if (t.page.length > 12) E('page lines', id); for (const l of t.page) { if (l.length > MAX.page) E(`page line ${l.length}`, l); chars(l, l); } }
  for (const kind of Object.keys(MIN)) { if (g[kind].length < MIN[kind]) E(`only ${g[kind].length} ${kind}`, '');
    for (const it of g[kind]) { tot++; if (!known.has(it.t)) E('unknown topic', it); if (!it.en || it.en.length > MAX.en) E('en length', it);
      const key = norm(it.q || it.s || it.es) + (kind === 'frases' ? '' : '|' + it.a); if (keys[kind].has(key)) E('duplicate', it); keys[kind].add(key);
      for (const v of [it.q, it.s, it.es, it.en, it.a, it.b, it.why, ...(it.o || []), ...(it.x || [])]) if (v) chars(v, it);
      if (kind !== 'frases') { const s = it.q || it.s; if (s.split('___').length !== 2) E('needs one ___', it); if (!it.why || it.why.length > MAX.why) E(`why ${it.why?.length}`, it); }
      if (kind === 'guard') { if (it.q.length > MAX.q) E(`q ${it.q.length}`, it); if (!it.a || !it.b || it.a === it.b) E('a/b', it); if (Math.max(it.a.length, it.b.length) > MAX.opt) E('option length', it); if (g.guard.filter(x => x.q === it.q).length > 1) E('q not unique in zone (SRS key)', it);
        const m = it.q.match(/^___ ([a-záéíóúñü]+)$/); if (m && ['el', 'la'].includes(it.a) && gender[m[1]] && gender[m[1]] !== it.a) E(`vocab says ${gender[m[1]]}`, it); }
      if (kind === 'cloze') { if (it.s.length > MAX.s) E(`s ${it.s.length}`, it); if (it.o?.length !== 3 || new Set([...it.o, it.a]).size !== 4) E('needs 3 distinct wrong options', it); if (g.cloze.filter(x => x.s === it.s).length > 1) E('s not unique', it); }
      if (kind === 'frases') { const w = toks(it.es); if (w.length < 3 || w.length > 8) E(`${w.length} words`, it); if (it.es.length > MAX.fr) E('es length', it); if (it.x?.length !== 2 || it.x[0] === it.x[1]) E('needs 2 decoys', it); for (const x of it.x) if (w.includes(norm(x)) || x.includes(' ')) E(`decoy ${x}`, it);
        for (const a of it.alt || []) if (toks(a).sort().join(' ') !== [...w].sort().join(' ') || norm(a) === norm(it.es)) E(`alt is not a reordering: ${a}`, it); } } }
  const by = {}; for (const k in MIN) for (const it of g[k]) (by[it.t] ||= { guard: 0, cloze: 0, frases: 0 })[k]++;
  console.log(`z${z}  guard ${g.guard.length}  cloze ${g.cloze.length}  frases ${g.frases.length}`, verbose ? JSON.stringify(by) : '');
}
warns.forEach(w => console.log('warn', w)); errs.forEach(e => console.log('ERROR', e)); console.log(errs.length ? `${errs.length} errors` : `OK, ${tot} items`); process.exit(errs.length ? 1 : 0);
