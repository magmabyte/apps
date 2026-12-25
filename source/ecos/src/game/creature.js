// Creature instances and ALL battle maths (pure functions, shared by battle.js and tools/sim.mjs).
import { ECOS } from '../data/ecos.js'; import { MOVES, eff } from '../data/moves.js'; import { S } from '../core/state.js';
export const MAXLVL = 60;
export const xpFor = l => Math.floor(.8 * l ** 3 + 6 * l); let uid = Date.now() % 1e9;
export const E = c => ECOS[c.id]; export const name = c => E(c).name;
// Ecos that never evolve mature slowly instead: 74% of their stats up to level 6, 100% from level 30 (otherwise an owl met in zone 2 beats everything until zone 5)
const grow = c => E(c).evo || E(c).from ? 1 : .74 + .26 * Math.max(0, Math.min(1, (c.lvl - 6) / 24));
export const maxhp = c => Math.floor((2 * E(c).base.hp * grow(c) + c.iv) * c.lvl / 100) + c.lvl + 12;
export const stat = (c, k) => Math.floor((2 * E(c).base[k] * grow(c) + c.iv) * c.lvl / 100) + 5;
export const isFree = id => MOVES[id].cost === 0 && MOVES[id].power > 0; // a creature must always keep one of these, or it could get stuck without VOZ

export function make(id, lvl, o = {}) {
  const E = ECOS[id]; if (!E) throw new Error('no eco ' + id);
  const c = { u: ++uid, id, lvl, xp: xpFor(lvl), iv: 4 + (Math.random() * 12 | 0), shiny: !!o.shiny, moves: [], st: null };
  for (const [l, m] of E.learn) if (l <= lvl && !c.moves.includes(m)) c.moves.push(m);
  if (c.moves.length > 4) { // newest sentence + newest grammar + best free moves (one per type first) + one support move
    const dmg = c.moves.filter(m => MOVES[m].power), sup = c.moves.filter(m => !MOVES[m].power), last = k => dmg.filter(m => MOVES[m].kind === k).pop(); const keep = [last('frase'), last('gramatica')].filter(Boolean), room = 4 - (sup.length ? 1 : 0);
    const free = dmg.filter(isFree).sort((a, b) => MOVES[b].power - MOVES[a].power); const add = m => { if (m && keep.length < room && !keep.includes(m)) keep.push(m); };
    add(free.find(m => E.types.includes(MOVES[m].type) && !keep.some(k => MOVES[k].type === MOVES[m].type))); free.forEach(add); dmg.reverse().forEach(add); if (sup.length) keep.push(sup.pop());
    c.moves = E.learn.map(x => x[1]).filter((m, i, a) => keep.includes(m) && a.indexOf(m) === i);
  }
  c.hp = maxhp(c); return c;
}
const ST = n => n >= 0 ? 1 + .3 * n : 1 / (1 - .3 * n);
export function damage(a, d, mv, as, ds, mult = 1) {
  const m = MOVES[mv]; if (!m.power) return { dmg: 0, e: 1 }; const e = eff(m.type, E(d).types), stab = E(a).types.includes(m.type) ? 1.3 : 1;
  const A = stat(a, 'atk') * ST(as.atk) * (a.st === 'quemado' ? .8 : 1), D = stat(d, 'def') * ST(ds.def);
  return { dmg: Math.max(1, Math.floor(((2 * a.lvl / 5 + 2) * m.power * A / D / 50 + 2) * e * stab * mult * (.92 + Math.random() * .16))), e };
}
export const spd = (c, s) => stat(c, 'spd') * ST(s.spd);
export const myFirst = (me, foe, ms, fs) => spd(me, ms) * (.9 + Math.random() * .2) >= spd(foe, fs) * .95;
// how much the player's answer is worth. r = {g:'perfect'|'good'|'bad', mult (GRITO), st (word stage)|undefined}
export const answerMult = (r, combo) => (r.g === 'perfect' ? 1.3 : r.g === 'good' ? 1 : .55) * (r.mult || 1) * (1 + Math.min(10, combo) * .03) * (r.st !== undefined ? 1 + .05 * r.st : 1.1);
// how well a rival's Eco stands up to a hit; who: 'wild'|'trainer'|'maestro'|'boss'
export const tough = (who, lvl) => { const t = { wild: 1.12, trainer: .82, maestro: .82, boss: .5 }[who]; return lvl > 11 || t > 1 ? t : 1.05 + (t - 1.05) * Math.max(0, lvl - 4) / 8; };
// how much of a foe's hit goes through (gentler in the first hours). guard: 'perfect'|'good'|'bad'
export const foeMult = (who, guard, kind, lvl) => ({ wild: .84, trainer: .92, maestro: 1.08, boss: 1 })[who] * Math.min(1, .56 + lvl * .024) * (guard === 'perfect' ? .45 : guard === 'good' ? .62 : 1) * (kind === 'frase' ? .72 : 1);
// Rivals play by the player's rules: they collect VOZ (one per turn) and need 3 for a sentence.
export function foePick(foe, me, fv, turns) {
  const hp = foe.hp / maxhp(foe); const ops = foe.moves.filter(id => MOVES[id].cost <= fv).map(id => {
    const m = MOVES[id]; let s = m.power ? m.power * eff(m.type, E(me).types) * (E(foe).types.includes(m.type) ? 1.3 : 1) : turns > 2 ? 8 : 34;
    if (m.healSelf) s = hp < .45 ? 90 : 0; if (m.voz > 0) s = fv < 2 ? 30 : 0; return [s * (.5 + Math.random()), id];
  }).sort((a, b) => b[0] - a[0]); return ops[0]?.[1] || foe.moves[0];
}
// stages a support move gives
export const upBy = (mv, side, g) => MOVES[mv].power || side === 'e' ? 1 : g === 'perfect' ? 3 : g === 'good' ? 2 : 1;
// XP. Beating a stronger Eco teaches more, a weaker one less: teams drift to the level of the place they are in, without grinding.
export const xpYield = (foe, wild, acc = 0) => E(foe).bst * foe.lvl / 29 * (wild ? 1 : 1.45) * (1 + acc * .4);
export const xpShare = (c, foe, base, active) => Math.max(1, Math.floor(base * (active ? 1 : .5) * Math.min(3, ((2 * foe.lvl + 10) / (foe.lvl + c.lvl + 10)) ** 2.5)));
export function gainXp(c, n) { if (c.lvl >= MAXLVL) { c.xp = xpFor(MAXLVL); return 0; } c.xp += n; let ups = 0; while (c.lvl < MAXLVL && c.xp >= xpFor(c.lvl + 1)) { const h = maxhp(c); c.lvl++; if (c.hp > 0) c.hp += maxhp(c) - h; ups++; } if (c.lvl >= MAXLVL) c.xp = xpFor(MAXLVL); return ups; }
export const xpFrac = c => c.lvl >= MAXLVL ? 1 : Math.max(0, Math.min(1, (c.xp - xpFor(c.lvl)) / (xpFor(c.lvl + 1) - xpFor(c.lvl))));
// moves learnt on reaching the current level (from: also those of levels skipped in one go)
export const newMoves = (c, from = c.lvl) => [...new Set(E(c).learn.filter(([l, m]) => l >= from && l <= c.lvl && !c.moves.includes(m)).map(x => x[1]))];
export function heal(party = S.party) { for (const c of party) { c.hp = maxhp(c); c.st = null; } }
export const canEvolve = c => !!E(c).evo && c.lvl >= E(c).evo.lvl;
