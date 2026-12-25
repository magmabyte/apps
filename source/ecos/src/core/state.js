// The save game.
import { ECOS } from '../data/ecos.js'; import { MOVES } from '../data/moves.js'; import { dress } from '../data/art/people.js'; import { lookOf, split, ROPA, RECUERDOS } from '../data/ropa.js';
export let S = null; const KEY = 'ecos_isla_ene_v1', BAK = KEY + '_bak', OPT = KEY + '_opts';
export const fresh = () => ({ v: 1, name: '', g: 'o', look: 'player_a', map: null, x: 0, y: 0, dir: 'down', zone: 1, gzone: 1, floor: 1, startLvl: 0, flags: {}, party: [], box: [], dex: {}, items: {}, coins: 100, words: {}, gram: {}, topics: {}, labels: {}, q: 0, stats: { asked: 0, right: 0, caught: 0, battles: 0, steps: 0, best: 0, perfect: 0, shiny: 0 }, sellos: 0, pages: [], quests: {}, day: { d: '', streak: 0, n: 0, claimed: false }, fonda: null, time: 0, fonda_map: null, visited: {}, opts: { music: 6, sfx: 7, voice: 10, speed: 1, relaxed: false, shout: false, crt: false, mic: false, both: false, autorun: false }, got: {}, best: {}, closet: [], wear: {}, room: [] });
export function setS(s) { S = s; s.closet ||= []; s.wear ||= {}; s.room ||= []; dress(s.look); if (typeof window !== 'undefined') window.__S = S; } setS(fresh());
// Storage may be blocked (private mode, sandboxed frames) or full: then the game lives in memory and says so.
export const store = { mem: {}, cloud: null, blocked: false, get(k) { try { const v = localStorage.getItem(k); return store.mem[k] !== undefined && store.blocked ? store.mem[k] : v; } catch { store.blocked = true; return store.mem[k] ?? null; } }, set(k, v) { store.mem[k] = v; try { localStorage.setItem(k, v); store.blocked = false; return true; } catch { store.blocked = true; return false; } } };
// A script (dialogue, battle, cutscene) is a transaction: while one runs, saves wait for its end. Closing the page in the
// middle returns to the moment before it, never to a half-finished scene with its trigger already used up.
export const TX = { on: 0, dirty: false, last: 0 };
export function begin() { if (!TX.on && S.name && S.map && Date.now() - TX.last > 8000) save(); TX.on++; }
export function end() { TX.on = Math.max(0, TX.on - 1); if (!TX.on && TX.dirty) save(); }
export function save(force) {
  if (!S.name) { store.set(OPT, JSON.stringify(S.opts)); return !store.blocked; } // options changed before the first game: not a save game yet
  if (TX.on && force !== true) { TX.dirty = true; return !store.blocked; } TX.dirty = false; TX.last = Date.now(); S.savedAt = Date.now(); const j = JSON.stringify(S); const ok = store.set(KEY, j); store.cloud?.(j); return ok;
}
const kind = x => x === null ? 'null' : Array.isArray(x) ? 'array' : typeof x, num = (x, d = 0) => Number.isFinite(x) ? x : d;
// repair whatever can be repaired: a damaged field falls back to its default, a damaged creature is left out
export function mend(o) {
  if (kind(o) !== 'object' || !o.v) return null; const f = fresh(), r = { ...o }; for (const k in f) if (f[k] !== null && kind(o[k]) !== kind(f[k]) || typeof f[k] === 'number' && !Number.isFinite(o[k])) r[k] = f[k]; for (const k of ['opts', 'stats', 'day']) { r[k] = { ...f[k], ...r[k] }; for (const q in f[k]) if (typeof r[k][q] !== typeof f[k][q]) r[k][q] = f[k][q]; }
  const eco = c => { if (kind(c) !== 'object' || !Object.hasOwn(ECOS, c.id)) return null; const E = ECOS[c.id]; c.lvl = Math.max(1, Math.min(60, Math.round(num(c.lvl, 5)))); c.iv = num(c.iv, 8); c.u = num(c.u, Math.random() * 1e9 | 0); const lo = Math.floor(.8 * c.lvl ** 3 + 6 * c.lvl); if (!(c.xp >= lo)) c.xp = lo; const mx = Math.floor((2 * E.base.hp + c.iv) * c.lvl / 100) + c.lvl + 12; c.hp = Math.max(0, Math.min(mx, Math.round(num(c.hp, mx)))); c.moves = (Array.isArray(c.moves) ? c.moves : []).filter(m => Object.hasOwn(MOVES, m)).slice(0, 4); if (!c.moves.length) c.moves = E.learn.filter(([l]) => l <= c.lvl).slice(-4).map(x => x[1]); if (!c.moves.length) c.moves = [E.learn[0][1]]; return c; };
  r.party = r.party.map(eco).filter(Boolean); r.box = r.box.map(eco).filter(Boolean); while (r.party.length > 6) r.box.push(r.party.pop()); if (!r.party.length && r.box.length) r.party = r.box.splice(0, 6); if (r.party.length) r.flags.has_eco = true;
  r.closet = [...new Set(r.closet)].filter(split); r.wear = Object.fromEntries(Object.entries(r.wear).filter(([s, k]) => split(k) && ROPA[split(k)[0]].slot === s && r.closet.includes(k))); r.room = [...new Set(r.room)].filter(k => Object.hasOwn(RECUERDOS, k)); r.look = lookOf(/^player_[a-f]/.test(r.look) ? r.look : 'player_a', r.wear);
  for (const id in r.words) { const e = r.words[id]; if (kind(e) !== 'object') { delete r.words[id]; continue; } e.s = Math.max(0, Math.min(5, Math.round(num(e.s)))); for (const k of ['r', 'w', 'q', 't']) e[k] = num(e[k]); } for (const k of ['dex', 'topics', 'gram']) for (const id in r[k]) if (kind(r[k][id]) !== 'object') delete r[k][id]; for (const id in r.items) r.items[id] = Math.max(0, Math.round(num(r.items[id]))); for (const id in r.quests) if (typeof r.quests[id] !== 'string') delete r.quests[id];
  r.name = String(r.name).slice(0, 12); if (r.map !== null && typeof r.map !== 'string') r.map = null; if (!r.name) { if (!r.party.length && !Object.keys(r.words).length && !r.map) return null; r.name = 'Alex'; } return r;
}
const read = k => { const j = store.get(k); if (!j) return null; try { return mend(JSON.parse(j)); } catch { return null; } };
export const peek = () => read(KEY) || read(BAK); export const hasSave = () => !!peek();
export const damaged = () => !!store.get(KEY) && !read(KEY);
export function load(json) { try { const o = json ? mend(JSON.parse(json)) : peek(); if (!o) return false; setS(o); if (!json) store.set(BAK, JSON.stringify(o)); return true; } catch { return false; } }
export const savedOpts = () => { try { const o = JSON.parse(store.get(OPT)); if (kind(o) === 'object') { const f = fresh().opts; for (const k in f) if (typeof o[k] !== typeof f[k]) o[k] = f[k]; return o; } } catch { } return null; };
// save codes: short (gzip) when the browser can, old codes keep working
export const exportCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S)))); export const importCode = c => { try { return load(decodeURIComponent(escape(atob(c.replace(/\s+/g, ''))))); } catch { return false; } };
const pipe = async (u, T) => new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer());
export async function exportShort() { try { const u = await pipe(new TextEncoder().encode(JSON.stringify(S)), new CompressionStream('gzip')); let b = ''; for (let i = 0; i < u.length; i += 4096) b += String.fromCharCode(...u.subarray(i, i + 4096)); return 'ECOS2.' + btoa(b); } catch { return exportCode(); } }
export async function importAny(c) { c = String(c).replace(/\s+/g, ''); if (!c.startsWith('ECOS2.')) return importCode(c); try { const b = atob(c.slice(6)), u = Uint8Array.from(b, x => x.charCodeAt(0)); return load(new TextDecoder().decode(await pipe(u, new DecompressionStream('gzip')))); } catch { return false; } }
