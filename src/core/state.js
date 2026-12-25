// The save game.
export let S = null; const KEY = 'ecos_isla_ene_v1';
export const fresh = () => ({ v: 1, name: '', g: 'o', look: 'player_a', map: null, x: 0, y: 0, dir: 'down', zone: 1, gzone: 1, floor: 1, startLvl: 0, flags: {}, party: [], box: [], dex: {}, items: {}, coins: 100, words: {}, gram: {}, topics: {}, labels: {}, q: 0, stats: { asked: 0, right: 0, caught: 0, battles: 0, steps: 0, best: 0, perfect: 0, shiny: 0 }, sellos: 0, pages: [], quests: {}, day: { d: '', streak: 0, n: 0, claimed: false }, fonda: null, time: 0, fonda_map: null, visited: {}, opts: { music: 6, sfx: 7, voice: 10, speed: 1, relaxed: false, shout: false, crt: false, mic: false }, got: {}, best: {} });
export function setS(s) { S = s; if (typeof window !== 'undefined') window.__S = S; } setS(fresh());
export const store = { get(k) { try { return localStorage.getItem(k); } catch { return store.mem[k] || null; } }, set(k, v) { store.mem[k] = v; try { localStorage.setItem(k, v); return true; } catch { return false; } }, mem: {}, cloud: null };
export function save() { S.savedAt = Date.now(); const j = JSON.stringify(S); const ok = store.set(KEY, j); store.cloud?.(j); return ok; }
export const hasSave = () => !!store.get(KEY);
export function load(json) { try { const o = JSON.parse(json || store.get(KEY)); if (!o || !o.v) return false; const f = fresh(); setS({ ...f, ...o, opts: { ...f.opts, ...o.opts }, stats: { ...f.stats, ...o.stats }, day: { ...f.day, ...o.day } }); return true; } catch { return false; } }
export const peek = () => { try { return JSON.parse(store.get(KEY)); } catch { return null; } };
export const exportCode = () => btoa(unescape(encodeURIComponent(JSON.stringify(S)))); export const importCode = c => { try { return load(decodeURIComponent(escape(atob(c.trim())))); } catch { return false; } };
