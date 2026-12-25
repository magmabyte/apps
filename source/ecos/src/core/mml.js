// MML → note events. Returns {ev:[{t,d,f:[midi..]|drum, v}], len} in beats (quarter = 1)
const SEMI = { c: 0, d: 2, e: 4, f: 5, g: 7, a: 9, b: 11 };
export function expand(s) { let g = 0; while (s.includes('[')) { if (g++ > 200) throw new Error('mml: loop'); const n = s.replace(/\[([^\[\]]*)\](\d*)/, (_, b, c) => (b + ' ').repeat(+c || 2)); if (n === s) throw new Error('mml: unbalanced ['); s = n; } return s; }
export function parseMML(src, drums = false) {
  const s = expand(src).replace(/[|\s]+/g, ' '); let i = 0, o = 4, l = 8, v = 7, t = 0; const ev = [];
  const num = () => { let n = ''; while (s[i] >= '0' && s[i] <= '9') n += s[i++]; return n ? +n : null; };
  const len = () => { let n = num() ?? l, d = 4 / n, a = d; while (s[i] === '.') { a /= 2; d += a; i++; } while (s[i] === '^') { i++; const m = num() ?? l; let e = 4 / m, b = e; while (s[i] === '.') { b /= 2; e += b; i++; } d += e; } return d; };
  const note = c => { let n = 12 * (o + 1) + SEMI[c]; while (s[i] === '+' || s[i] === '#' || s[i] === '-') { n += s[i] === '-' ? -1 : 1; i++; } return n; };
  while (i < s.length) {
    const c = s[i++];
    if (c === ' ') continue;
    if (c === 'l') { l = num(); continue; } if (c === 'v') { v = num(); continue; }
    if (drums) { if (c === 'r') { t += len(); continue; } if ('kshocmtwy'.includes(c)) { const d = len(); ev.push({ t, d, k: c, v: v / 9 }); t += d; continue; } throw new Error(`mml drums: '${c}' at ${i}`); }
    if (c === 'o') { o = num(); continue; } if (c === '>') { o++; continue; } if (c === '<') { o--; continue; }
    if (c === 'r') { t += len(); continue; }
    if (c === '(') { const f = []; const o0 = o; while (s[i] !== ')') { if (i >= s.length) throw new Error('mml: ( unclosed'); const q = s[i++]; if (q === ' ') continue; if (q === '>') { o++; continue; } if (q === '<') { o--; continue; } if (!(q in SEMI)) throw new Error('mml chord: ' + q); f.push(note(q)); } i++; o = o0; const d = len(); ev.push({ t, d, f, v: v / 9 }); t += d; continue; }
    if (c in SEMI) { const n = note(c), d = len(); ev.push({ t, d, f: [n], v: v / 9 }); t += d; continue; }
    throw new Error(`mml: '${c}' at ${i} near "${s.slice(Math.max(0, i - 12), i + 6)}"`);
  }
  return { ev, len: t };
}
