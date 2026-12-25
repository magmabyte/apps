// Diglot markup: `{español|English|n}` — the disappearing subtitle. Pure (used by the TTS extractor too).
export function parse(line) { const out = []; let i = 0, lit = ''; const push = () => { if (lit) out.push({ lit }); lit = ''; }; while (i < line.length) { if (line[i] === '{') { let j = i + 1, d = 0; for (; j < line.length; j++) { if (line[j] === '<') d++; else if (line[j] === '>') d--; else if (line[j] === '}' && d <= 0) break; } const body = line.slice(i + 1, j); const p = []; let c = '', q = 0; for (const ch of body) { if (ch === '<') q++; if (ch === '>') q--; if (ch === '|' && q === 0) { p.push(c); c = ''; } else c += ch; } p.push(c); push(); out.push({ es: p[0], en: p[1] ?? p[0], n: p[2] === undefined ? 0 : +p[2] }); i = j + 1; } else lit += line[i++]; } push(); return out; }
export const gend = (s, g) => s.replace(/<([^|<>]*)\|([^<>]*)>/g, (_, o, a) => g === 'a' ? a : o);
export const isGend = s => /<[^|<>]*\|[^<>]*>/.test(s);
// what the actor says
export function spoken(line, g = 'o') { return gend(parse(line).map(c => c.lit ?? c.es).join(''), g).replace(/,?\s*<name>/g, '').replace(/\s+/g, ' ').replace(/\s+([,.!?…])/g, '$1').replace(/[♥♪★→←↑↓]/g, '').trim(); }
export const speakable = s => /[a-záéíóúñü]{2}/i.test(s.replace(/…/g, ''));
export const english = (line, g = 'o') => gend(parse(line).map(c => c.lit ?? c.en).join(''), g);
